# Building one design proposal for tiny-landlord.com

> The brief every direction was built from in the round of 2026-12-19 (ten
> directions, one agent each; 01, Brick & Butter, was chosen). Kept as a
> template for the next round: the constraints still hold, the facts and the
> asset list must be checked against the games' data again, and `_base/` is
> a copy of the site as it is on the day, with whatever new content every
> direction is to share.

Ten proposals, one folder each: `proposals/NN-slug/`. Each is a complete,
running copy of the site in a new artistic direction. Your folder already
holds a full copy of `proposals/_base/` (the current design plus the new
shared content). You rebuild its look and layout for your direction.

Work only inside your own folder. Never touch the live site files in the
repo root, `_base/`, `tools/`, another proposal, or git. Do not start or stop
servers, publish anything, or spawn agents.

## What to deliver

1. `style.css`, rewritten from scratch for the direction. One stylesheet for
   every page.
2. `index.html`, `tycoon/index.html`, `idle/index.html`: the `<body>`
   re-authored for the direction (hero, structure, sections). Keep the
   `<head>` as it is (title, description, canonical, Open Graph, Twitter,
   JSON-LD, `apple-itunes-app`); change only `theme-color`, and the
   stylesheet, script and font-preload links.
3. The six policy and terms pages, their archived versions (`<date>.html`)
   and `404.html` must look right in the new design. Their text inside
   `<main>` stays exactly as it is (the 404's `<main>` you may redo). If you
   keep the chrome markup (games bar, header, footer) they need no edit; if
   you change the chrome, apply it to every page with a script and leave
   `<main>` alone.
4. The three game pages feel like one site, each with its own hero idea.

## Hard constraints (technical, not design)

- Plain static files. No build step, no framework, no third-party request
  of any kind (fonts, scripts, images all self-hosted). Small vanilla JS
  only. Root-absolute links (`/img/..`, `/privacy/`).
- Fonts: copy the woff2 files you use from `proposals/_fonts/<slug>/` into your
  `fonts/` folder together with that font's `*-LICENSE.txt`, and paste its
  `font-face.css` into `style.css`. Preload at most the one or two fonts
  used above the fold. These are Latin subsets: no arrows (U+2190/2192), so
  draw arrows in CSS or SVG instead of typing them.
- Navigation keeps its three jobs on every page:
  1. switch between the three games, the current one marked
     (`aria-current`);
  2. the page's section links plus Privacy and Terms, always within reach.
     `nav.js` expects `header.top` and `nav.sections` (anchor offset, section
     highlight with `aria-current="location"`); keep those hooks or adapt
     `nav.js`;
  3. one download button (`a.get` with `data-ios`, `data-android`,
     `href="#get"`) in the header and on each card of the family list.
- Store badges: the stores' own artwork, `img/app-store.svg` and
  `img/google-play.png`, unaltered. No recolour, filter, crop, rotation,
  animation or effect on the artwork. App Store badge first, both the same
  height, never under 40 px tall, clear space of a quarter of the height
  around each. The pair in the hero has `id="get"`; a second pair sits near
  the end of the page. Keep their alt texts. The base stylesheet's "Store
  badges" block (container query, `clamp`) is a mechanism you can reuse.
- Footer: the same site map on every page (games, three privacy policies,
  three terms pages, a download list per store with the App Store's first,
  contact, back to top) and the trademark lines word for word.
- Phones first. No sideways scroll at 320, 390 and 412 px. Tap targets of
  44 px or more. The phone check measures `.games a, header a,
  .store-badge, .get, .fam, footer a`: keep those hooks so it keeps
  measuring. Policy tables: `overflow-wrap: normal` on cells. Body text on
  policy pages must stay readable (the check cannot see contrast: look).
- Accessibility floor: skip link, one `h1`, visible keyboard focus,
  `prefers-reduced-motion` respected, body text at AA contrast, real alt
  text, buttons are buttons.
- Screenshots open in the viewer: keep `lightbox.js`, each strip a
  `<figure class="shots" data-title="...">` of `<a href="big"><img
  src="small">`, and restyle `.lightbox` / `.lb-*` for the direction.
- Weight: fonts under about 200 KB in total, no hero image over 300 KB
  (use the `-sm` files and `srcset`).

## Content

- Keep every fact. You may retitle headings and re-voice short labels for
  the direction, reorder and restructure sections, and use the extra
  content below. Do not invent features, numbers or claims. Never "coming
  soon": all three games are out on the App Store and Google Play.
- Keep the fine print: "Free, by eiilo games. Contains ads and optional
  in-app purchases." (Tycoon adds "Plays offline.")
- Voice: plain and dry. The comedy is the tenants' own lines; the page does
  not explain the joke.
- Design guidance: the frontend-design skill text in this conversation.
  Spend the boldness in one place. Avoid its listed tells: tracked all-caps
  eyebrow labels over every heading, "A · B · C" meta strings, an arrow
  appended to link text, one accented word in a headline, identical rounded
  cards with one soft grey shadow.

## What is in your folder

- `deck.js` + `deck-cards.js`: an optional playable sample deck of eight
  real cards (`TL_CARDS`) and the cast (`TL_CAST`, 15 tenants with
  apartment, bio and a real line). The script holds no looks; its header
  lists every hook. The base `index.html` shows the markup, and the end of
  the base `style.css` a minimal styling. Without JS the first card must
  read as plain content.
- `lightbox.js`, `nav.js`.
- `img/portraits/<id>.png` (32x32 pixel art; also `_happy`, `_mad`, `_sad`,
  `_surprised`, `_suspicious`, `_blink`). Ids: basement_thing,
  bee_collective, building, city, clockmaker, doppel, dr_fang, ferdinand,
  fernando, gary, ghost_3b, grandma_mittens, helene_1c, madame_echo,
  madame_pigeon, mino, moving_box, mushroom_family, neighborhood, ricky,
  seasons, slime_family, stan_super, static_choir, swamp_prince, unit_7,
  wendell. Show them with `image-rendering: pixelated`, at whole multiples
  of 32 px where you can.
- `img/emotes/*.png` (16x16): anger dots exclaim heart note question
  sparkle sweat tear.
- Screenshots, 1080x1920 `.webp` and 360x640 `-sm.webp`:
  `classic-shot-1..6`, `tycoon-shot-1..7`, `idle-shot-1..8` (captions and
  alt texts are in the base pages).
- `img/tycoon-map.webp` (2048x1000, the city without UI) and
  `tycoon-map-sm.webp` (1024 wide). `img/social.png`, `social-tycoon.png`,
  `social-idle.png` (1200x630 title art). Icons `img/<game>-icon-512/180/32.png`,
  and the Tycoon's seasonal icons `img/tycoon-icon-halloween|spring|winter.png`.
- ImageMagick (`magick`) is there if your direction needs a processed copy
  of an image (a recoloured portrait sheet, a duotone map). Keep the
  originals for the screenshot viewer.

The game's own look, for reference ("Brick & Butter"): butter `#FBEED3`,
page `#F6E8D6`, milk `#FFFDF6`, cocoa text and outlines `#5C4238`, brick
`#E07A5F`, honey (cash, buttons) `#E9B44C`, peach jam (happiness)
`#F2789F`, fern (reputation) `#7FB069`, lavender (weirdness) `#9A7BD0`.
Fonts: Kenney Future for titles, Atkinson Hyperlegible for text.

## Extra facts you may use (all from the games' data)

Tiny Landlord: Idle, the ten floors of 44 Maple from the bottom up, with
the tenant who runs each and the manager you hire:

1. Laundry-Room Coin-Op, the building itself, managed by Stan the Super.
   "Quarters in, clean socks out. Usually the same socks."
2. Artisanal Rainwater, Ferdinand, managed by Fernando the Ficus. "I bottle
   the rain. This week's is a cheeky little drizzle, with notes of gutter."
3. The Jelly Stand, the Slimes, managed by Grandma Mittens. "We sell jelly.
   It is not us. Please stop asking if it is us."
4. Rooftop Honey, the Bee Collective, managed by Hélène of 1C. "One label,
   forty thousand of us: ROOFTOP MELANCHOLY. It sells out every June."
5. Pigeon Courier Network, Madame Pigeon, managed by Ricky. "Anything,
   anywhere, by noon. Discretion costs extra. Gossip is free."
6. Wendell's Potions, Wendell, managed by the Clockmaker. "Mild tonics.
   Hair, luck, minor flight. The teapot does quality control."
7. The Night Clinic, Dr. Fang, managed by Gary. "Dental care, after dark.
   Strictly dental. Please stop looking at my teeth."
8. Séance Tours, the Ghost of 3B, managed by Madame Echo. "Guided tours of
   my apartment. Cold spots included. I am the cold spots."
9. The Mushroom Farm, the Mushroom Family, managed by the Swamp Prince.
   "Gourmet produce, grown in the dark, for restaurants that don't ask."
10. Warm Antique Coins, the Basement Thing, managed by Unit-7. "WARM COINS
    FROM NO EMPIRE A HISTORIAN CAN NAME. THE DEALER ASKS NOTHING."

(The game now calls floor 2 "Artisanal Rainwater"; its older store
screenshots still say "Rain-Barrel Vintages". Use the new name in text.)

Tiny Landlord: Tycoon, the seven districts: Old Town, Market Row,
Riverside, the Docks, Uptown, the Foundry, the Hollows. Staff you can hire:
Stan the Super (handyman), Madame Pigeon (leasing), Unit-7 (accountant),
Hélène of 1C (manager), Dr. Fang (legal), Ricky (tenant liaison). Places on
the map: City Hall, Foundry Station, the Covered Market, the Inspector's
Office, the Block Association, the Deli, Riverside Drive, Willow
Embankment, Maple Street, Mill Street.

Tiny Landlord: the four needles are Cash, Happiness, Reputation and
Weirdness. A run ends when one hits the floor: bankruptcy, a tenant
revolt, the city condemns the building, or the weird takes over. One
in-game day is about thirty seconds. Some tenants move in later: the Bee
Collective around day 10, Gary day 15, Unit-7 day 20, the Basement Thing
day 30, the Mushroom Family day 40.

## How to work

Your site is already served at `http://localhost:81NN/` (NN = your folder
number; nothing is cached, so a reload shows your edits). Use your own
scratch folder for screenshots, outside the repo.

```sh
# PLAYWRIGHT and CHROMIUM as in the header of tools/mobile-check.mjs
node tools/screenshots.mjs http://localhost:81NN <scratch>/shots / /tycoon/ /idle/     # computer + phone slices, console errors, failed requests
node tools/screenshots.mjs http://localhost:81NN <scratch>/shots2 /privacy/ /tycoon/terms/ /nope --slices=2
node tools/mobile-check.mjs http://localhost:81NN <scratch>/mobile                     # all ten pages at 320/390/412: every line must say ok
node tools/use-check.mjs http://localhost:81NN                                         # the deck, the screenshot viewer, the store button
```

1. Write the design tokens first (palette, type scale, spacing), then the
   chrome, then the home page, then Tycoon and Idle.
2. Shoot, then look at the slices with the Read tool, desktop and phone.
   Critique them as a design lead would: hierarchy, rhythm, contrast,
   anything that reads as a template, anything broken. Fix. Do at least
   two rounds, and look at a policy page, a terms page and the 404.
3. Run the phone check until all thirty lines say ok, and look at its
   320 px screenshots of the home page and one policy.
4. No console errors, no failed requests.

## Final report (your last message, short)

The direction's name; the palette as hex values with their roles; the
fonts and their roles; the one signature element; what each of the three
heroes is; anything you changed in the chrome markup or in `nav.js`; the
phone-check result; known rough edges. Facts only.
