# Tiny Landlord — website

The one site for the whole Tiny Landlord family, three games by eiilo
games for Android, iPhone and iPad. **All three games are presented as
released** (on Google Play since 2026-10-29, on the App Store since
2026-12-13): "Out now on iOS and Android", the two store badges in each
hero and About section, one download button in each header and on each
family-list card, and a download list per store in the footer (see "Store
links"). The Tycoon page also has screenshots with a full-screen viewer.
One privacy policy per app for Google Play, the App Store and AdMob (each
covers its in-app purchases), and one terms and conditions page per app.
No playable port.

Plain static files, no build step, no third-party requests.

## One franchise, one site (rule)

Every Tiny Landlord game lives on this site, one **path** per game.
Paths are preferred over subdomains: one domain to buy, one DNS zone, one
GitHub Pages repo, one Search Console property, and every page shares the
domain's trust and links. A new game in the series gets a new folder here,
not a new domain or a `<game>.tiny-landlord.com` subdomain.

| Path | Game (repo) | Package | Privacy policy | Terms |
|---|---|---|---|---|
| `/` | Tiny Landlord, the classic (`../tiny-landlord`) | `com.eiilo.games.tinylandlord` | `/privacy/` | `/terms/` |
| `/tycoon/` | Tiny Landlord: Tycoon (`../tiny-landlord-tycoon`) | `com.eiilo.games.tinylandlord.tycoon` | `/tycoon/privacy/` | `/tycoon/terms/` |
| `/idle/` | Tiny Landlord: Idle (`../tiny-landlord-idle`) | `com.eiilo.games.tinylandlord.idle` | `/idle/privacy/` | `/idle/terms/` |

- The root is both the classic game's page and the family hub: its
  "The Tiny Landlord games" section (`/#games`) lists all three, and its
  hero has a "New: Tycoon is out" link.
- Every game page ends with the same family list, and every policy links
  the other two.
- The classic game's terms folder is `terms/` at the root (next to
  `privacy/`), so its archived versions are `terms/<YYYY-MM-DD>.html`.

## Navigation (the same three blocks on every page)

1. **Games bar** (`<nav class="games" id="top">`, dark): the three games
   with their icons. The current game is `aria-current="page"` on its own
   page and `aria-current="true"` on its policy and its terms.
2. **Page header** (`<header class="top">`, sticky): the game's brand, the
   page's section links (`<nav class="sections">`, in-page `#anchors` plus
   Privacy and Terms) and the game's small `.get` download button (on its
   page, its policy and its terms; see "Store links"). On phones the section links are one row that scrolls sideways.
   `nav.js` keeps anchors below the sticky header (`--header-h`) and marks
   the section being read (`aria-current="location"`).
3. **Footer** (dark): the games, the three privacy policies, the three
   terms pages, a download
   button per game for each store (the App Store's list first), contact,
   "Back to the top" (`#top`) and the two stores' trademark lines (required
   with the badges). Six blocks, three a row on a wide screen.

A new page or game copies all three from an existing page. A new section
on a game page gets a link in its header's `.sections`.

## Store links

| Game | App Store | Google Play |
|---|---|---|
| Tiny Landlord | `https://apps.apple.com/app/tiny-landlord/id6840363268` | `com.eiilo.games.tinylandlord` |
| Tiny Landlord: Tycoon | `https://apps.apple.com/app/tiny-landlord-tycoon/id6840363368` | `com.eiilo.games.tinylandlord.tycoon` |
| Tiny Landlord: Idle | `https://apps.apple.com/app/tiny-landlord-idle/id6840363431` | `com.eiilo.games.tinylandlord.idle` |

The App Store links carry no country code, so Apple sends each visitor to
their own storefront. To check an app is live (the store page itself
answers 429 to `curl`):
`curl -s "https://itunes.apple.com/lookup?id=6840363268&country=us"`.

Where they are on a page:

- **The two badges** (`.stores`, hero and About of each game page): the
  stores' own artwork, unaltered, `img/app-store.svg` and
  `img/google-play.png`. The stores' rules, which `style.css` ("Store
  badges") follows: both badges the same height, the App Store badge
  first, clear space of a quarter of the badge height around it, never
  under 40 px tall. The pair shrinks together to stay on one row and
  stacks on a 320 px screen. The hero's pair is `id="get"`.
- **One download button** (`.get`) in each header and on each family-list
  card: "Get the game" / "Install" / "Get it". There is room for one
  button there, so it carries both addresses (`data-ios`, `data-android`)
  and `nav.js` points it at the visitor's own store on an iPhone, an iPad
  or an Android device. On a computer, and without JavaScript, it keeps
  its `href`: the game page's `#get`, where the two badges are.
- **The footer** has a plain list per store.
- **A Smart App Banner** on each game page
  (`<meta name="apple-itunes-app" content="app-id=…">`): Safari on iPhone
  and iPad shows its own bar for that page's game.

Both builds have the same ads, purchases, leaderboards and achievements
(Game Center on iPhone and iPad, Google Play Games on Android). One
difference is on the site: the Tycoon's home-screen icon dresses up for
the seasons on Android only. Reread each game's README for "Android only"
before writing that something is in the game.

The live policy and terms pages carry the same header and footer, so a
change to those is made on them too. Their archived versions
(`<date>.html`) are never touched.
- **One `app-ads.txt` at the root serves all three apps** (same AdMob
  publisher). AdMob reads it from the developer website's root, so all
  three Play listings use `https://tiny-landlord.com` as the website.
- JSON-LD: the root defines the shared `WebSite` (`/#website`) and
  `Organization` (`/#eiilo`); each game page has a `WebPage` that
  `isPartOf` the website and one `["VideoGame", "MobileApplication"]`
  (`/tycoon/#game`, `/idle/#game`) authored and published by `/#eiilo`.
- Each page uses its own game's favicon and share image.

```
index.html                  classic game + family hub: hero, the game, the stats, about, the Tiny Landlord games
privacy/index.html          classic policy, served at /privacy/
tycoon/index.html           Tiny Landlord: Tycoon (released): hero, screenshots, the game, the city, every day, endings, free to play, about
tycoon/privacy/index.html   Tycoon policy, served at /tycoon/privacy/
idle/index.html             Tiny Landlord: Idle coming-soon page
idle/privacy/index.html     Idle policy, served at /idle/privacy/
terms/index.html            classic terms and conditions, served at /terms/
tycoon/terms/index.html     Tycoon terms, served at /tycoon/terms/
idle/terms/index.html       Idle terms, served at /idle/terms/
404.html                    not-found page (noindex), lists the three games
style.css                   one stylesheet for every page
nav.js                      store links for the visitor's device, sticky-header anchor offset and the section highlight (every page)
lightbox.js                 screenshot viewer, copied from mooddude.app: each .shots link opens a swipeable full-screen carousel
img/                        per-game icons, the Tycoon's screenshots and share card, the two store badges (see "Art" below)
tools/build-art.sh          rebuilds the game images from the game repos (--capture re-renders the Tycoon's first)
tools/mobile-check.mjs      the playbook §11 phone check on all ten pages
tools/policy.mjs            privacy policy versions: list, date (first publication), new, check
tools/terms.mjs             terms and conditions versions: list, new, check
app-ads.txt                 AdMob authorised-seller line for all three apps (same eiilo publisher as the other games)
robots.txt, sitemap.xml, CNAME, .nojekyll
```

## IMPORTANT: the domain is a candidate

**`tiny-landlord.com` is NOT purchased yet** (still not in the OVH
account on 2026-10-29, so there is no DNS zone to set up). It is written into `CNAME`,
every `canonical`/OG URL, the sitemap, robots.txt, the three privacy
policies and the `hello@tiny-landlord.com` addresses. Confirm it is still
available, buy it at OVH, and set up e-mail forwarding for `hello@`
**before deploying**; if a different domain is chosen, search-and-replace
`tiny-landlord.com` across this repo and the three games' `RELEASE.md`
first.

## Art

Every game image comes from the game repos, by one command:

```sh
tools/build-art.sh              # convert what is in the games' store/ folders
tools/build-art.sh --capture    # first re-render the Tycoon's Play screenshots and feature graphic from the current game
```

- Icons: each game's `store/general/icon_512.png` (the Play listing icon)
  as `img/<game>-icon-512.png` (JSON-LD), `-180.png` (apple-touch-icon,
  hero, games bar, family list) and `-32.png` (favicon).
- Tycoon screenshots: the Play listing's `store/screenshots/[1-7]_*.png`
  (rendered by the game's `store/screenshots/capture.gd`, fixed seed) as
  `img/tycoon-shot-N.webp` (1080x1920, opened by the viewer) and
  `img/tycoon-shot-N-sm.webp` (360x640, the strip and the hero's srcset).
  If the listing's shots change in number or content, update the
  `.shots` captions and alt texts, the JSON-LD `screenshot` list and the
  sitemap's `image:image` entries.
- `img/social.png`, `img/social-idle.png`, `img/social-tycoon.png`: each
  game's 1200x630 share card (`og:image`, the picture a chat or social app
  shows with a link to that game's page), made from its Play feature
  graphic (1024x500, smooth art, no `-filter point`). The Tycoon's and
  Idle's are scaled to 630 px high and centre-cropped. The classic's two
  request cards reach the sides and that crop cut into them, so it is
  fitted to the width and its flat sky goes 44 px higher. Look at each
  card after rebuilding: a feature graphic with something at its edges
  needs the classic's treatment.
- `img/google-play.png`: Google's official badge (270x80).
  `img/app-store.svg`: Apple's "Download on the App Store" badge (black,
  US-UK), unchanged from
  `https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg`.
  Both stores' trademark lines are in every footer.

Run the game capture with nothing else needing the display; it uses a
throwaway save and trophy store, so the player's files are never touched.

## TODO before deploy

- [ ] Buy the domain (above) and set up `hello@` forwarding to an inbox
      you read.
- [ ] Fill in the trader details in the three terms pages (see "Terms
      and conditions" below); `node tools/terms.mjs check` fails until then.
- [ ] Date each privacy policy before its URL goes into Play Console /
      AdMob: `node tools/policy.mjs date <classic|tycoon|idle> <YYYY-MM-DD>`
      (see "Privacy policies" below). Before that, fix or accept the open
      points listed there.
- [x] The three 1200x630 share cards (`img/social.png`,
      `img/social-idle.png`, `img/social-tycoon.png`) are built by
      `tools/build-art.sh` from each game's feature graphic (see "Art").
      The classic's and Idle's were missing until 2026-12-19: both pages
      named a file that returned 404, so their links were shared without a
      picture. After a deploy that changes a card, re-scrape the page in
      Facebook's Sharing Debugger.
- [ ] Screenshots on the classic and Idle pages once their store
      screenshots are final, the Tycoon's way (`.shots` strip,
      `lightbox.js`, JSON-LD `screenshot`, sitemap `image:image`).
- [ ] Mobile check at 320, 390 and 412 px wide before every deploy:
      `tools/mobile-check.mjs` (usage in its header) fails on sideways
      scroll, a broken image or a tap target under 44 px. Last passed
      2026-10-29 on all seven pages of then (the three terms pages were
      added on 2026-11-14). Look at its screenshots too.
- [ ] Validate: `xmllint --noout sitemap.xml`, parse the JSON-LD on every
      page, `node tools/policy.mjs check`, `node tools/terms.mjs check`. Bump `lastmod` in the sitemap
      whenever a page changes.

## Privacy policies

One policy per game, at the URL its Play listing links:
`/privacy/` (Tiny Landlord), `/tycoon/privacy/` and `/idle/privacy/`.
Each was checked line by line against its game's code on 2026-10-29
(save files, ads.gd, the consent flow, the Firebase plugin, play_services.gd,
store.gd and the merged Android manifest) and rewritten to match.

**Versions** (`tools/policy.mjs`, adapted from mooddude.app's). In each
policy folder, `index.html` is the version in effect and
`<YYYY-MM-DD>.html` is each earlier version, named by the date it took
effect; old versions are never deleted.

```sh
node tools/policy.mjs list                                  # each policy, its date, its past versions
node tools/policy.mjs date tycoon 2026-11-01                # first publication: sets the first effective date
node tools/policy.mjs new tycoon 2026-12-01 "Added crash reporting."   # every change after that
node tools/policy.mjs check                                 # before every deploy (--draft while some are undated)
```

- Until `date`, a policy reads "Not yet published" and may be edited in
  place. Run `date` when its URL first goes into Play Console / AdMob.
- After that, never edit a policy in place. `new` archives the current
  page (`noindex`, no canonical or `og:url`, an "old version" notice with
  its dates and a link to the current one), moves `index.html` to the new
  date, adds a row on top of its "Changes and past versions" table and
  bumps the sitemap. Then edit `index.html` with the new wording and run
  `check`.
- Publish the new version before the app version that needs it ships, and
  update that app's Data safety form in Play Console to match.
- Keep the markers the tool relies on: `<p class="date"><time
  class="effective" datetime="…">`, `<tbody data-versions>` and the one
  `<tr data-current>` row.

**What would need a new version** (each policy describes the code as of
2026-10-29): new SDKs or plugins (crash reporting, another ad network,
mediation, notifications, cloud saves); new data in the save; new
products; a change to ad placements, the consent flow or the Play Games
features; and any code fix below that changes behaviour the policy
describes.

**Open points to decide before dating the policies** (found in the code
audit; the policies describe the code as it is):

- **Consent fallback (all three games, and the shipped games' `ads.gd`
  too):** the 8 s `CONSENT_TIMEOUT` starts the ads SDK even while the
  consent form is still on screen, and after a failed consent request.
  The policies now say so. Fixing it (cancel the timer once the form
  shows, check `can_request_ads`) is better, and would need the
  consent paragraph changed back.
- **Remove Ads still loads ads in the background** (`_on_sdk_ready` loads
  the interstitial and rewarded ads without a `no_ads()` check). The
  policies say so; skipping those loads is a one-line fix per game.
- **Firebase is not in any build yet:** each game needs its
  `google-services.json` (RELEASE.md) before the "Usage statistics"
  section is true. No consent-mode defaults are set, so Firebase counts
  the first launch before the consent form; the policies say so.
- **No in-app link to the policy.** Play's User Data policy expects one;
  the Settings or Credits screen could link it.

## Terms and conditions

One terms page per game, the URL to give Google Play and any trader (EU
DSA) declaration: `https://tiny-landlord.com/terms/` (Tiny Landlord),
`https://tiny-landlord.com/tycoon/terms/` and
`https://tiny-landlord.com/idle/terms/`. Each was written on 2026-11-14
from the shared eiilo games master text (French law), with the game's ads,
purchases, restore behaviour, Play Games features and save taken from its
privacy policy (and its `store.gd`), and links that game's privacy policy.
The terms use hi@eiilo.com, the trader e-mail, not hello@.

**Versions** (`tools/terms.mjs`, the same scheme as the privacy policies).
In each terms folder, `index.html` is the version in effect and
`<YYYY-MM-DD>.html` is each earlier version, named by the date it took
effect; old versions are never deleted.

```sh
node tools/terms.mjs list                                   # each game's terms, its date, its past versions
node tools/terms.mjs new tycoon 2026-12-01 "What changed"   # every change: classic, tycoon or idle
node tools/terms.mjs check                                  # before every deploy
```

- Never edit a live version in place. `new` archives the current page
  (`noindex`, no canonical or `og:url`, an "old version" notice at the
  `<!-- archived-notice -->` marker with its dates and a link to the
  current terms), moves `index.html` to the new date, adds a row on top of
  its "Changes and past versions" table and bumps the sitemap. Then edit
  `index.html` with the new wording and run `check`.
- Keep the markers the tool relies on: `<time class="effective"
  datetime="…">` reading "Effective D Month YYYY", the
  `<!-- archived-notice -->` comment right after it, `<tbody
  data-versions>` and the one `<tr data-current>` row.

**Before going live:** replace the four placeholders in each of the three
pages, `[[TRADER_NAME]]`, `[[TRADER_ADDRESS]]`, `[[TRADER_REGISTRATION]]`
and `[[CONSUMER_MEDIATOR]]`, with the details declared to Google Play as
the trader; `check` fails while any is left. The pages are dated
14 November 2026; as long as no archived version exists yet, that date
may be moved by hand to the real first-publication date (the
`<time class="effective">` datetime and text, the `(this version)` row
and the sitemap `lastmod`).

## Run locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

Links are root-absolute (`/privacy/`, `/style.css`), so the site must be
served from the root of a domain.

## Deploy (GitHub Pages)

No build step: what is in `main` is what is served.

1. Push to a public repository `eiilo-games/tiny-landlord-landing-page`.
2. Settings > Pages > Build and deployment: Source "Deploy from a branch",
   branch `main`, folder `/ (root)`.
3. Custom domain: `tiny-landlord.com` (already in `CNAME`). Once the DNS
   below resolves and the certificate is issued, tick **Enforce HTTPS**.
4. Verify the domain for the organisation, so no other GitHub account can
   claim it: org Settings > Pages > Verified domains > Add a domain, then
   add the `_github-pages-challenge-eiilo-games` TXT record it shows at
   OVH and click Verify.

DNS at OVH (Web Cloud > Domain names > `tiny-landlord.com` > DNS zone):

| Host  | Type  | Target                   |
|-------|-------|--------------------------|
| (apex)| A     | `185.199.108.153`        |
| (apex)| A     | `185.199.109.153`        |
| (apex)| A     | `185.199.110.153`        |
| (apex)| A     | `185.199.111.153`        |
| (apex)| AAAA  | `2606:50c0:8000::153`    |
| (apex)| AAAA  | `2606:50c0:8001::153`    |
| (apex)| AAAA  | `2606:50c0:8002::153`    |
| (apex)| AAAA  | `2606:50c0:8003::153`    |
| `www` | CNAME | `eiilo-games.github.io.` |

Delete OVH's default apex A record (`213.186.33.5`) and any default `www`
record (A, AAAA or CNAME) first; leftovers break the certificate. GitHub
redirects `www.tiny-landlord.com` to the apex.

## After it is live (day one)

- **Search Console**: add a Domain property for `tiny-landlord.com` (DNS TXT
  record at OVH; it covers every path), submit `sitemap.xml` the same day,
  then URL-inspect `/`, `/tycoon/`, `/idle/`, the three privacy pages and
  the three terms pages and
  click **Request indexing**. Pre-launch 404 entries: click **Validate
  fix** once live (playbook §11).
- Same in Bing Webmaster Tools (import from Search Console).
- **Link this site from eiilo.com** (all three game pages) — that is how
  Google discovers and trusts a new game domain.
- In Play Console, for each of the three apps (once it exists), set the
  developer website to `https://tiny-landlord.com` (AdMob checks
  `https://tiny-landlord.com/app-ads.txt`, at the root, for all three) and
  the privacy policy to that app's own URL: `/privacy/`, `/tycoon/privacy/`
  or `/idle/privacy/`. Use the same URL in AdMob and keep each app's Data
  safety form in line with its policy. Wherever Play Console or the trader
  declaration asks for terms, give that app's terms URL: `/terms/`,
  `/tycoon/terms/` or `/idle/terms/`.
- After any `img/social*.png` ever changes, re-scrape that page in
  Facebook's Sharing Debugger; chat apps cache the old one.
