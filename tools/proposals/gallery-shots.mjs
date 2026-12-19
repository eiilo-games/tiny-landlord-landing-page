// The chooser page's pictures: for each trial copy served by serve.py, the
// first screen of the main pages at a computer and a phone size, and the whole
// home page, as WebP in proposals/shots/. Then run gallery.py.
//
//   node tools/proposals/gallery-shots.mjs [out dir] [NN ...]
//     defaults: proposals/shots, and every NN-* folder of proposals/
//
// Needs the copies running (serve.py), ImageMagick 7, and playwright-core and
// a Chromium given as tools/mobile-check.mjs takes them.
import { mkdirSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright-core");
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "proposals");
const [out = join(root, "shots"), ...only] = process.argv.slice(2);
const ids = (only.length ? only : readdirSync(root).filter((d) => /^\d\d-/.test(d)).map((d) => d.slice(0, 2))).sort();
mkdirSync(out, { recursive: true });

const views = [
	{ name: "home", path: "/", width: 1440, height: 900 },
	{ name: "tycoon", path: "/tycoon/", width: 1440, height: 900 },
	{ name: "idle", path: "/idle/", width: 1440, height: 900 },
	{ name: "privacy", path: "/privacy/", width: 1440, height: 900 },
	{ name: "404", path: "/no-such-flat", width: 1440, height: 900 },
	{ name: "home-phone", path: "/", width: 390, height: 844, phone: true },
	{ name: "tycoon-phone", path: "/tycoon/", width: 390, height: 844, phone: true },
	{ name: "idle-phone", path: "/idle/", width: 390, height: 844, phone: true },
	{ name: "home-full", path: "/", width: 1440, height: 900, full: true },
	{ name: "home-phone-full", path: "/", width: 390, height: 844, phone: true, full: true },
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
for (const id of ids) {
	const base = `http://localhost:${8100 + Number(id)}`;
	for (const v of views) {
		const context = await browser.newContext({
			viewport: { width: v.width, height: v.height }, deviceScaleFactor: v.phone ? 2 : 1,
			isMobile: !!v.phone, hasTouch: !!v.phone, reducedMotion: "reduce",
		});
		const page = await context.newPage();
		await page.goto(base + v.path, { waitUntil: "networkidle" });
		if (v.full) {
			await page.evaluate(async () => {
				document.documentElement.style.scrollBehavior = "auto";
				for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
				window.scrollTo(0, 0);
			});
		}
		await page.evaluate(() => document.fonts.ready);
		await page.waitForTimeout(300);
		const png = join(out, `${id}-${v.name}.png`);
		await page.screenshot({ path: png, fullPage: !!v.full });
		// WebP stops at 16383 px a side, and a long page on a 2x phone is taller than that.
		execFileSync("magick", [png, "-strip", ...(v.full ? ["-resize", "x16000>"] : []), "-quality", v.full ? "78" : "86", png.replace(/\.png$/, ".webp")]);
		execFileSync("rm", [png]);
		await context.close();
	}
	console.log(`${id} done`);
}
await browser.close();
