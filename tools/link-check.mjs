// Link check: every address the site gives to one of its own files must lead
// to a file. No browser and no server needed. It reads every .html page,
// style.css, sitemap.xml and the sample deck's cards, and looks up:
//   - href, src and srcset values that start with "/";
//   - url(/...) in the stylesheet;
//   - every https://<the domain in CNAME>/... address (canonical, og:image,
//     JSON-LD, sitemap);
//   - "#id" and "/page/#id" in href: the page must have that id (a "#name" in
//     JSON-LD is an identifier, not a link, and is left alone);
//   - the faces deck.js builds while it runs: /img/portraits/<id>.png,
//     <id>_blink.png and the mood face of each card in deck-cards.js.
// Prints what is missing and exits 1; otherwise one line with the count. It
// also lists the files of img/ that nothing points at (not a failure: take
// them out of tools/build-art.sh, or use them).
//
//   node tools/link-check.mjs
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKIP = new Set([".git", "tools", "proposals", "node_modules"]);
const origin = `https://${readFileSync(join(ROOT, "CNAME"), "utf8").trim()}`;
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

function walk(dir, keep, out = []) {
	for (const name of readdirSync(join(ROOT, dir))) {
		if (!dir && SKIP.has(name)) continue;
		const rel = dir ? `${dir}/${name}` : name;
		if (statSync(join(ROOT, rel)).isDirectory()) walk(rel, keep, out);
		else if (keep(name)) out.push(rel);
	}
	return out;
}

const pages = walk("", (name) => name.endsWith(".html"));
const idsOf = new Map();
const ids = (rel) => {
	if (!idsOf.has(rel)) idsOf.set(rel, new Set([...read(rel).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
	return idsOf.get(rel);
};

const missing = [];
const used = new Set();
let checked = 0;

// address: as written in `from` (a file of the site, relative to its root).
// anchors: also look for the id after "#".
function check(address, from, anchors = false) {
	let a = address.trim().replace(/&amp;/g, "&");
	if (a.startsWith(origin)) a = a.slice(origin.length) || "/";
	let file = from;
	const [path, hash] = a.split("#");
	if (path) {
		if (!path.startsWith("/") || path.startsWith("//")) return;   // another site, mailto:, data:
		file = decodeURIComponent(path.split("?")[0]).replace(/^\//, "");
		if (file === "" || file.endsWith("/")) file += "index.html";
		checked++;
		used.add(file);
		if (!existsSync(join(ROOT, file)) || statSync(join(ROOT, file)).isDirectory()) {
			missing.push(`${from}: ${address} (no ${file})`);
			return;
		}
	} else if (hash === undefined || !from.endsWith(".html")) return;
	if (anchors && hash && file.endsWith(".html")) {
		checked++;
		if (!ids(file).has(hash)) missing.push(`${from}: ${address} (no id="${hash}" in ${file})`);
	}
}

for (const rel of pages) {
	const html = read(rel);
	for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) check(m[1], rel, true);
	for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) for (const part of m[1].split(",")) check(part.trim().split(/\s+/)[0], rel);
	for (const m of html.matchAll(new RegExp(`${origin.replace(/[.]/g, "\\.")}/[^"'<\\s]*`, "g"))) check(m[0], rel);
}
for (const m of read("style.css").matchAll(/url\(\s*["']?(\/[^)"']+)/g)) check(m[1], "style.css");
for (const m of read("sitemap.xml").matchAll(/<(?:loc|image:loc)>([^<]+)</g)) check(m[1], "sitemap.xml");

// The deck's faces: deck.js builds their names from each card's id and mood.
if (existsSync(join(ROOT, "deck-cards.js"))) {
	const sandbox = { window: {} };
	vm.runInNewContext(read("deck-cards.js"), sandbox);
	const faces = vm.runInNewContext(`(${read("deck.js").match(/const FACE = (\{[^}]*\})/)[1]})`);
	for (const card of sandbox.window.TL_CARDS) {
		for (const suffix of new Set(["", "_blink", faces[card.mood] ?? ""])) check(`/img/portraits/${card.id}${suffix}.png`, "deck-cards.js");
	}
}

const unused = walk("img", () => true).filter((rel) => !used.has(rel));
if (unused.length) console.log(`not used by any page, stylesheet or card: ${unused.join(" ")}`);
if (missing.length) {
	for (const line of missing) console.log(`MISSING  ${line}`);
	console.log(`${missing.length} of ${checked} addresses lead nowhere`);
	process.exit(1);
}
console.log(`ok  ${checked} addresses in ${pages.length} pages, style.css, sitemap.xml and the deck all lead to a file`);
