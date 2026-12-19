// Use check: does what a visitor does, at a computer and a phone size, and
// fails if any of it does not work.
//   - The sample deck on the home page: answers every card with the two
//     buttons (and, on the computer, an arrow key), sees the end panel, deals
//     again and is back on day 1.
//   - The screenshot viewer on each game page: opens on the first screenshot,
//     closes on Esc.
//   - The header's store button on each game page: it leads to #get and is 44
//     px tall or more.
//   - No console error and no page error on the way.
// One line per page and size; a line that does not start with "ok" is a
// failure, and the exit code is then 1.
//
// Needs playwright-core and a Chromium, given as tools/mobile-check.mjs takes
// them (PLAYWRIGHT and CHROMIUM, see its header):
//   python3 -m http.server 8000 &
//   node tools/use-check.mjs http://localhost:8000
const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright-core");
const base = process.argv[2] ?? "http://localhost:8000";
const pages = ["/", "/tycoon/", "/idle/"];
const sizes = [
	{ name: "computer", context: { viewport: { width: 1440, height: 900 } } },
	{ name: "phone", context: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
let failures = 0;
for (const size of sizes) {
	for (const path of pages) {
		const context = await browser.newContext(size.context);
		const page = await context.newPage();
		const problems = [];
		const notes = [];
		page.on("console", (m) => { if (m.type() === "error") problems.push(`console error: ${m.text()}`); });
		page.on("pageerror", (e) => problems.push(`page error: ${e.message}`));
		try {
			await page.goto(base + path, { waitUntil: "networkidle" });

			// The sample deck, where the page has one.
			const deck = page.locator("[data-deck]").first();
			if (await deck.count()) {
				await deck.scrollIntoViewIfNeeded();
				await page.waitForSelector("[data-deck][data-ready]", { timeout: 5000 });
				const end = page.locator("[data-deck-end]").first();
				const limit = Number(await deck.getAttribute("data-deck-limit")) || 8;
				let answers = 0;
				for (; answers < limit + 4 && !(await end.isVisible()); answers++) {
					if (answers % 3 === 2 && size.name === "computer") {
						await page.locator("[data-deck-card]").first().focus();
						await page.keyboard.press("ArrowLeft");
					} else {
						await page.locator(`[data-choice="${answers % 2 ? "left" : "right"}"]`).first().click({ timeout: 4000 });
					}
					await page.waitForTimeout(650);
				}
				if (!(await end.isVisible())) problems.push(`deck: no end panel after ${answers} answers`);
				else if (answers !== limit) problems.push(`deck: ended after ${answers} answers, not ${limit}`);
				else {
					await page.locator("[data-deck-restart]").first().click({ timeout: 4000 });
					await page.waitForTimeout(700);
					const day = (await page.locator("[data-deck-day]").first().innerText()).replace(/\s+/g, " ").trim();
					if (await end.isVisible()) problems.push("deck: the end panel stays after dealing again");
					if (!/\b1$/.test(day)) problems.push(`deck: dealing again shows "${day}", not day 1`);
				}
				notes.push(`deck ${answers} answers`);
			}

			// The screenshot viewer.
			const shot = page.locator(".shots a[href]").first();
			if (await shot.count()) {
				await shot.scrollIntoViewIfNeeded();
				await shot.click({ timeout: 4000 });
				await page.waitForTimeout(500);
				const viewer = page.locator("dialog.lightbox[open]");
				if (!(await viewer.count())) problems.push("viewer: did not open");
				else {
					await page.keyboard.press("Escape");
					await page.waitForTimeout(300);
					if (await viewer.count()) problems.push("viewer: Esc did not close it");
				}
				notes.push("viewer");
			} else problems.push("no screenshots (.shots) on the page");

			// The header's store button.
			const get = await page.locator("header.top a.get").first()
				.evaluate((a) => ({ href: a.getAttribute("href"), height: Math.round(a.getBoundingClientRect().height) }));
			if (get.href !== "#get") problems.push(`store button leads to ${get.href}, not #get`);
			if (!(await page.locator("#get").count())) problems.push("no #get on the page");
			if (get.height < 44) problems.push(`store button is ${get.height} px tall`);
			notes.push(`store button ${get.height} px`);
		} catch (e) {
			problems.push(String(e).split("\n")[0]);
		}
		failures += problems.length;
		console.log(`${problems.length ? "FAIL" : "ok  "} ${size.name.padEnd(8)} ${path.padEnd(9)} ${problems.length ? problems.join("; ") : notes.join(", ")}`);
		await context.close();
	}
}
await browser.close();
process.exit(failures ? 1 : 0);
