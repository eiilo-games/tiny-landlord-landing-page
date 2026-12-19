// Screenshots to look at (playbook §11): each page at a computer size (1440
// wide) and a phone size (390 wide, 2x), as screen-high slices that stay
// readable, plus one full-page image of each. Prints every console error,
// page error, failed request and 4xx or 5xx answer on the way: a clean run
// prints one line per page and nothing else.
//
//   node tools/screenshots.mjs <base url> <out dir> [path ...]
//     defaults: http://localhost:8000, /tmp/tl-shots,
//     and the paths / /tycoon/ /idle/ /privacy/ /404.html
//   options (anywhere): --phone-only  --desktop-only  --slices=N (default 4)  --full-only
//
// Needs playwright-core and a Chromium, given as tools/mobile-check.mjs takes
// them (PLAYWRIGHT and CHROMIUM, see its header).
import { mkdirSync } from "node:fs";

const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright-core");
const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith("--"));
const [base = "http://localhost:8000", out = "/tmp/tl-shots", ...rest] = args.filter((a) => !a.startsWith("--"));
const paths = rest.length ? rest : ["/", "/tycoon/", "/idle/", "/privacy/", "/404.html"];
const slices = Number((flags.find((f) => f.startsWith("--slices=")) ?? "--slices=4").split("=")[1]);
const fullOnly = flags.includes("--full-only");
const sizes = [
	!flags.includes("--phone-only") && { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false },
	!flags.includes("--desktop-only") && { name: "phone", width: 390, height: 844, scale: 2, mobile: true },
].filter(Boolean);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
for (const size of sizes) {
	const context = await browser.newContext({
		viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.scale,
		isMobile: size.mobile, hasTouch: size.mobile,
	});
	const page = await context.newPage();
	page.on("console", (m) => { if (m.type() === "error") console.log(`  console error: ${m.text()}`); });
	page.on("pageerror", (e) => console.log(`  page error: ${e.message}`));
	page.on("requestfailed", (r) => console.log(`  failed: ${r.url()}`));
	page.on("response", (r) => { if (r.status() >= 400) console.log(`  ${r.status()}: ${r.url()}`); });
	for (const path of paths) {
		const slug = path.replace(/\W+/g, "_").replace(/^_|_$/g, "") || "home";
		await page.goto(base + path, { waitUntil: "networkidle" });
		const height = await page.evaluate(async () => {
			document.documentElement.style.scrollBehavior = "auto";
			for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
			window.scrollTo(0, 0);
			await document.fonts.ready;
			return document.documentElement.scrollHeight;
		});
		await page.waitForLoadState("networkidle");
		await page.waitForTimeout(250);
		await page.screenshot({ path: `${out}/${size.name}-${slug}-full.png`, fullPage: true });
		if (!fullOnly) {
			const n = Math.min(slices, Math.ceil(height / size.height));
			for (let i = 0; i < n; i++) {
				await page.evaluate((y) => window.scrollTo(0, y), i * size.height);
				await page.waitForTimeout(200);
				await page.screenshot({ path: `${out}/${size.name}-${slug}-${i + 1}.png` });
			}
		}
		console.log(`${size.name} ${path}  ${size.width}x${height}`);
	}
	await context.close();
}
await browser.close();
