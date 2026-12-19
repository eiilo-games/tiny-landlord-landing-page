#!/usr/bin/env python3
"""Writes proposals/index.html, the chooser: one plain page that shows the
directions side by side, each with its name, one line, what it is, why pick
it, what it costs, its palette and type, a computer and a phone picture, and
links to the running copy. Pictures come from gallery-shots.mjs
(proposals/shots/). Run again after editing the list:

    python3 tools/proposals/gallery.py [folder]

The list below is the round of 2026-12-19 (ten directions; 01, Brick & Butter,
was chosen and is the site's look). It is kept as a worked example: replace
it, and the notes at the foot of the page, for the next round.
"""
import html, pathlib, sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parents[2] / "proposals").resolve()
if not ROOT.is_dir():
    sys.exit(f"{ROOT}: no such folder (make proposals/ and git-ignore it first)")

PROPOSALS = [
    dict(id="01", slug="brick-and-butter", name="Brick & Butter",
         line="The game's own skin.",
         what="The site looks like the game: the brick front of 44 Maple, butter panels with cocoa outlines, the game's two typefaces, and a request card you can swipe.",
         why="No gap between the store screenshots, the game and the site. The safest choice, and the one a player recognises at once.",
         cost="The least surprising of the ten.",
         palette=[("#F6E8D6", "page"), ("#FBEED3", "butter"), ("#5C4238", "cocoa"), ("#E07A5F", "brick"), ("#E9B44C", "honey"), ("#9A7BD0", "lavender")],
         fonts="Kenney Future, Atkinson Hyperlegible (both from the game)"),
    dict(id="02", slug="drizzle-terrace", name="Drizzle Terrace",
         line="One building, roof to basement, at dusk.",
         what="You scroll down through 44 Maple in the rain, from a rooftop billboard to the basement and Door 0. Each section is a lit room on its own floor, and the header links are the lift buttons.",
         why="The most atmospheric. The building itself becomes the navigation, and the Idle page's ten floors fall into place.",
         cost="The most drawing to keep up when sections change, and the header takes two rows at every width.",
         palette=[("#27304F", "dusk"), ("#34425A", "wall"), ("#FFE9B8", "lit room"), ("#FFD27A", "lamp"), ("#6E9B78", "moss"), ("#C9A55A", "brass")],
         fonts="Shantell Sans, Atkinson Hyperlegible"),
    dict(id="03", slug="the-residences", name="The Residences at 44 Maple",
         line="A deadpan luxury listing.",
         what="An estate agent's brochure, played straight: a framed photograph with a TO LET sticker, a building performance certificate for the four needles, a floor plan of the third floor with a cold spot in 3B.",
         why="The funniest on first read, and nothing like another game's site.",
         cost="The joke carries the page; the pixel art plays a smaller part.",
         palette=[("#F4F6F2", "porcelain"), ("#1D3B2F", "estate green"), ("#A8853F", "brass"), ("#7B2D26", "oxblood"), ("#5E6F66", "grey-green")],
         fonts="Bodoni Moda, Jost"),
    dict(id="04", slug="notice-board", name="The Lobby Notice Board",
         line="Everything is pinned to the corkboard.",
         what="Every block is a paper someone in the building pinned up: the management's typed notices, the union rep's pink flyer, polaroids, key fobs for the three games, and a flyer whose tear-off tabs are the section links.",
         why="Warm and tactile, and each tenant gets a paper in their own voice.",
         cost="Busy by nature; new content needs a steady hand.",
         palette=[("#B58255", "cork"), ("#6B4630", "frame"), ("#FBF8EF", "paper"), ("#F6DF84", "index card"), ("#F2A3B5", "flyer"), ("#27358F", "ballpoint")],
         fonts="Special Elite, Anton, Caveat"),
    dict(id="05", slug="super-lease-boy", name="Super Lease Boy",
         line="Four greens, 1989.",
         what="The whole site in four greens on an 8 px grid: a title screen with PRESS START, the request card as a dialogue box with segmented bars, the tenants as a pick-a-face screen, the three games as cartridges.",
         why="The most memorable single screenshot, and the lightest pages.",
         cost="It hides the game's real colours until a screenshot is opened, and pixel type makes the policy pages long.",
         palette=[("#E0F8D0", "lightest"), ("#88C070", "light"), ("#346856", "dark"), ("#081820", "darkest")],
         fonts="Press Start 2P, VT323"),
    dict(id="06", slug="rent-noir", name="Rent Noir",
         line="2 a.m., a VACANCY sign, one streetlamp.",
         what="A dark street in the rain: a neon NO VACANCY sign, a cone of sodium light on the title, the building as a silhouette with a few lit windows. The request card is a newsprint clipping, the screenshots are the evidence and the tenants are a line-up.",
         why="Mood. It makes the Idle game's line land: every tenant runs a racket.",
         cost="The furthest from the game's cosy look. The header takes two rows on narrower laptops.",
         palette=[("#12171C", "night"), ("#252C33", "concrete"), ("#F3B340", "sodium"), ("#FF4D6D", "neon"), ("#DDD5C2", "newsprint"), ("#8FA3B5", "fog")],
         fonts="Tilt Neon, Spectral"),
    dict(id="07", slug="landlords-tarot", name="The Landlord's Tarot",
         line="The tenants as arcana, the needles as suits.",
         what="A three-card spread on indigo cloth with a playable middle card. Tenants are numbered arcana, the four needles are Coins, Hearts, Stars and Eyes, the Tycoon's endings are fates.",
         why="It is a card game: the cast gets the spotlight and every tenant looks collectible.",
         cost="Leans on the weird side more than the cosy one. On the home page the store badges come after the spread, a screen down.",
         palette=[("#17133A", "indigo"), ("#2A1D52", "plum"), ("#D8B25A", "gold"), ("#F2E8D0", "bone"), ("#D36C8C", "rose")],
         fonts="IM Fell English, IM Fell English SC, EB Garamond"),
    dict(id="08", slug="tenants-bulletin", name="The Tenants' Bulletin",
         line="A two-ink newsletter from the tenants' union.",
         what="A risograph zine: blue and pink ink on paper, overprinted, with halftone dots and very large condensed headlines. The card is this week's dispute.",
         why="Loud and graphic, strong on a phone, and easy to extend: it is a grid of articles.",
         cost="Pink and blue are far from the game's palette.",
         palette=[("#F1ECDF", "paper"), ("#2637C9", "ink blue"), ("#FF4F84", "ink pink"), ("#261168", "overprint")],
         fonts="Archivo, Reenie Beanie"),
    dict(id="09", slug="blueprint", name="Sheet A-3B",
         line="The architect's blueprint, with the landlord's red pencil.",
         what="Each page is a drawing sheet: an annotated elevation of 44 Maple, lettered details, a title block, an occupancy schedule. The Tycoon gets a white-line city plan, and the policies' version tables become revision tables.",
         why="A game about a building, told as its drawing set. Dry, exact, and the Tycoon's city plan fits it well.",
         cost="One blue; the pixel art comes in as taped inserts. The header takes two rows on narrower laptops.",
         palette=[("#1E4C8A", "blueprint"), ("#163A6C", "deep"), ("#EAF2FB", "line"), ("#A7C8EC", "cyan"), ("#FF6A5B", "red pencil"), ("#F4E7B5", "tracing")],
         fonts="Architects Daughter, Barlow, Barlow Condensed"),
    dict(id="10", slug="board-book", name="Board Book",
         line="A chunky picture book about property management.",
         what="One idea per page, one flat colour per page, very large type and one tenant looking at you. Details hide under lift-the-flap panels.",
         why="The closest to the game's own pitch, the simplest, and the most at home on a phone.",
         cost="It reads young.",
         palette=[("#F2B441", "honey"), ("#F2789F", "peach jam"), ("#74B66B", "fern"), ("#9A7BD0", "lavender"), ("#E4694C", "brick"), ("#FFF8E7", "milk")],
         fonts="Bagel Fat One, Gabarito"),
]

CSS = """
:root { --bg: #E8EAED; --ink: #14171B; --soft: #565D66; --panel: #FFFFFF; --line: #CDD2D8; }
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 4.5rem; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 400 1rem/1.55 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
a { color: inherit; }
a:focus-visible, summary:focus-visible { outline: 3px solid #1F5FD0; outline-offset: 2px; }
.wrap { max-width: 88rem; margin: 0 auto; padding: 0 clamp(1rem, 3vw, 2.5rem); }
.intro { padding-block: clamp(2rem, 6vw, 4.5rem) 1.5rem; }
h1 { font-size: clamp(2rem, 5vw, 3.4rem); line-height: 1.05; letter-spacing: -0.02em; margin: 0 0 1rem; font-weight: 750; }
.intro p { max-width: 62ch; margin: 0 0 0.7rem; color: var(--soft); }
.intro code { background: #fff; border: 1px solid var(--line); border-radius: 5px; padding: 0.1em 0.4em; font-size: 0.92em; color: var(--ink); }
.index { position: sticky; top: 0; z-index: 5; background: color-mix(in srgb, var(--bg) 92%, transparent); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
.index ol { list-style: none; margin: 0 auto; padding: 0.4rem clamp(1rem, 3vw, 2.5rem); max-width: 88rem; display: flex; gap: 0.3rem; overflow-x: auto; scrollbar-width: none; }
.index a { display: flex; align-items: baseline; gap: 0.45rem; white-space: nowrap; text-decoration: none; padding: 0.65rem 0.75rem; border-radius: 8px; font-size: 0.9rem; color: var(--soft); }
.index a b { color: var(--ink); font-variant-numeric: tabular-nums; }
.index a:hover { background: #fff; color: var(--ink); }
.sheet { list-style: none; margin: 0; padding-block: 1.75rem 0.5rem; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr)); gap: 1.1rem; }
.sheet a { display: block; text-decoration: none; font-size: 0.92rem; color: var(--soft); }
.sheet img { display: block; width: 100%; height: auto; border-radius: 8px; border: 1px solid var(--line); margin-bottom: 0.4rem; background: #fff; }
.sheet b { color: var(--ink); font-variant-numeric: tabular-nums; margin-right: 0.4rem; }
.sheet a:hover img { border-color: var(--ink); }
.sheet a:hover { color: var(--ink); }
.proposal { padding: clamp(2.5rem, 6vw, 5rem) 0; border-bottom: 1px solid var(--line); }
.proposal .head { display: grid; grid-template-columns: auto 1fr; column-gap: clamp(1rem, 2vw, 1.75rem); align-items: baseline; margin-bottom: 1.5rem; }
.num { font-size: clamp(2.4rem, 6vw, 4.2rem); font-weight: 750; line-height: 0.9; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; color: #9AA1AA; }
h2 { font-size: clamp(1.6rem, 3.6vw, 2.6rem); line-height: 1.08; letter-spacing: -0.015em; margin: 0; font-weight: 720; }
.line { grid-column: 2; margin: 0.35rem 0 0; font-size: clamp(1.05rem, 1.6vw, 1.3rem); color: var(--soft); }
.body { display: grid; gap: clamp(1.5rem, 3vw, 3rem); }
@media (min-width: 64rem) { .body { grid-template-columns: minmax(17rem, 24rem) minmax(0, 1fr); align-items: start; } .meta { position: sticky; top: 4.5rem; } }
.meta dl { margin: 0 0 1.25rem; }
.meta dt { font-weight: 650; font-size: 0.88rem; color: var(--soft); margin-top: 0.9rem; }
.meta dd { margin: 0.1rem 0 0; }
.swatches { list-style: none; display: flex; flex-wrap: wrap; gap: 0.5rem 0.9rem; margin: 0.4rem 0 0; padding: 0; }
.swatches li { display: flex; align-items: center; gap: 0.4rem; font-size: 0.82rem; color: var(--soft); }
.swatches i { width: 1.35rem; height: 1.35rem; border-radius: 50%; border: 1px solid rgba(20, 23, 27, 0.22); flex: none; }
.open { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.4rem; }
.open a { display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 0.95rem; border-radius: 9px; border: 1px solid var(--line); background: var(--panel); text-decoration: none; font-weight: 600; font-size: 0.95rem; }
.open a:first-child { background: var(--ink); border-color: var(--ink); color: #fff; }
.open a:hover { border-color: var(--ink); }
.port { font-size: 0.85rem; color: var(--soft); margin: 0.6rem 0 0; }
.shots { min-width: 0; }
.stage { position: relative; padding: 0 clamp(0rem, 9%, 7rem) clamp(1.5rem, 5%, 3.5rem) 0; }
.stage .desk { display: block; border-radius: 10px; overflow: hidden; border: 1px solid var(--line); box-shadow: 0 18px 40px -18px rgba(20, 23, 27, 0.45); background: #fff; }
.stage .phone { position: absolute; right: 0; bottom: 0; width: clamp(6.5rem, 21%, 13rem); border-radius: clamp(10px, 1.6vw, 22px); overflow: hidden; border: clamp(3px, 0.45vw, 6px) solid #14171B; box-shadow: 0 16px 34px -12px rgba(20, 23, 27, 0.6); background: #14171B; }
.shots img { display: block; width: 100%; height: auto; }
.more { list-style: none; margin: 1.1rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr)); gap: 0.8rem; }
.more a { display: block; text-decoration: none; font-size: 0.85rem; color: var(--soft); }
.more img { border-radius: 7px; border: 1px solid var(--line); margin-bottom: 0.3rem; background: #fff; }
.more a:hover { color: var(--ink); }
.more a:hover img { border-color: var(--ink); }
.notes { padding-block: clamp(2rem, 5vw, 4rem) 5rem; }
.notes h2 { font-size: 1.4rem; margin-bottom: 0.8rem; }
.notes ul { max-width: 70ch; padding-left: 1.2rem; margin: 0; color: var(--soft); }
.notes li { margin-bottom: 0.5rem; }
"""


def esc(s):
    return html.escape(s, quote=True)


def proposal(p):
    port = 8100 + int(p["id"])
    base = f"http://localhost:{port}"
    sw = "".join(f'<li><i style="background:{c}"></i>{esc(n)} {c}</li>' for c, n in p["palette"])
    more = "".join(
        f'<li><a href="{base}{path}"><img src="shots/{p["id"]}-{shot}.webp" alt="{esc(p["name"])}: {label}" width="{w}" height="{h}" loading="lazy">{label}</a></li>'
        for shot, path, label, w, h in (
            ("tycoon", "/tycoon/", "Tycoon", 1440, 900), ("idle", "/idle/", "Idle", 1440, 900),
            ("privacy", "/privacy/", "A privacy policy", 1440, 900), ("404", "/no-such-flat", "The 404 page", 1440, 900)))
    return f"""
<article class="proposal" id="p{p['id']}">
	<div class="wrap">
		<div class="head">
			<span class="num" aria-hidden="true">{p['id']}</span>
			<h2>{esc(p['name'])}</h2>
			<p class="line">{esc(p['line'])}</p>
		</div>
		<div class="body">
			<div class="meta">
				<dl>
					<dt>What it is</dt><dd>{esc(p['what'])}</dd>
					<dt>Why pick it</dt><dd>{esc(p['why'])}</dd>
					<dt>What it costs</dt><dd>{esc(p['cost'])}</dd>
					<dt>Type</dt><dd>{esc(p['fonts'])}</dd>
					<dt>Colours</dt><dd><ul class="swatches">{sw}</ul></dd>
				</dl>
				<div class="open">
					<a href="{base}/">Open the site</a>
					<a href="{base}/tycoon/">Tycoon</a>
					<a href="{base}/idle/">Idle</a>
					<a href="{base}/terms/">Terms</a>
				</div>
				<p class="port">Runs at localhost:{port}, from <code>proposals/{p['id']}-{p['slug']}/</code></p>
			</div>
			<div class="shots">
				<div class="stage">
					<a class="desk" href="shots/{p['id']}-home-full.webp"><img src="shots/{p['id']}-home.webp" alt="{esc(p['name'])}: the home page on a computer" width="1440" height="900"></a>
					<a class="phone" href="shots/{p['id']}-home-phone-full.webp"><img src="shots/{p['id']}-home-phone.webp" alt="{esc(p['name'])}: the home page on a phone" width="780" height="1688" loading="lazy"></a>
				</div>
				<ul class="more">{more}</ul>
			</div>
		</div>
	</div>
</article>"""


def main():
    sheet = "".join(
        f'<li><a href="#p{p["id"]}"><img src="shots/{p["id"]}-home.webp" alt="" width="1440" height="900"><b>{p["id"]}</b>{esc(p["name"])}</a></li>'
        for p in PROPOSALS)
    index = "".join(f'<li><a href="#p{p["id"]}"><b>{p["id"]}</b>{esc(p["name"])}</a></li>' for p in PROPOSALS)
    page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<link rel="icon" href="data:,">
<title>Tiny Landlord: ten directions for the website</title>
<style>{CSS}</style>
</head>
<body>
<header class="intro wrap">
	<h1>Ten directions for tiny-landlord.com</h1>
	<p>Each one is a complete copy of the site: the three game pages, the six policy and terms pages and the 404, on phones and computers. Click a picture to see the whole home page, or open the running site.</p>
	<p>The running sites need the local server: <code>python3 tools/proposals/serve.py</code> (this page is then at <a href="http://localhost:8100/">localhost:8100</a>).</p>
</header>
<nav class="index" aria-label="The ten directions"><ol>{index}</ol></nav>
<main>
<ul class="sheet wrap">{sheet}</ul>{"".join(proposal(p) for p in PROPOSALS)}
</main>
<section class="notes wrap">
	<h2>The same in all ten</h2>
	<ul>
		<li>New content the current site does not have: a sample deck of eight real cards to swipe, the tenants with their own lines, and screenshots on the Tiny Landlord and Idle pages (the Tycoon already had them).</li>
		<li>Kept: every page address, the titles, descriptions and share cards, the policy and terms text, the stores' own badge artwork and the trademark lines.</li>
		<li>No third-party requests: fonts are open-licence files served from the site, each with its licence text.</li>
		<li>The current design with the new content, for comparison, is at <a href="http://localhost:8111/">localhost:8111</a>.</li>
	</ul>
</section>
</body>
</html>
"""
    (ROOT / "index.html").write_text(page)
    print(f"wrote {ROOT / 'index.html'} ({len(PROPOSALS)} proposals)")


if __name__ == "__main__":
    main()
