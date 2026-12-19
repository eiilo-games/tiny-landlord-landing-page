#!/usr/bin/env bash
# Builds the site's game images and fonts from the three game repos next to
# this one:
#   img/<game>-icon-512.png, -180.png, -32.png   each game's Play listing icon
#                                                (store/general/icon_512.png)
#   img/<game>-shot-N.webp      each game's Play screenshots, 1080x1920
#                               (the screenshot viewer opens these)
#   img/<game>-shot-N-sm.webp   the same at 360x640 (the strip on the page)
#   img/tycoon-map.webp         the city, 1600 px wide: the Tycoon hero's ground
#   img/tycoon-icon-halloween.png   the Tycoon's seasonal icon ("Seasons")
#   img/portraits/*.png         the tenants' 32x32 faces the pages and the
#                               sample deck use (drawn large, pixelated)
#   img/emotes/*.png            the mood badges on the sample deck's card
#   img/social.png, img/social-idle.png, img/social-tycoon.png
#                               each game's 1200x630 share card, from its Play
#                               feature graphic (smooth art)
#   fonts/*.woff2               the games' two typefaces, and their licences
#
# Needs ImageMagick 7, and woff2_compress (the "woff2" package) for the
# fonts: without it the fonts are left as they are. With --capture it first
# re-renders the Tycoon's store images from the current game (Godot 4.7 and a
# display needed): the Play screenshots and the feature graphic. The capture
# uses a throwaway save and trophy store, so the player's user:// files are
# never touched.
#
#   tools/build-art.sh [--capture]
set -euo pipefail

SITE="$(cd "$(dirname "$0")/.." && pwd)"
CLASSIC="$(cd "$SITE/../tiny-landlord" && pwd)"
IDLE="$(cd "$SITE/../tiny-landlord-idle" && pwd)"
TYCOON="$(cd "$SITE/../tiny-landlord-tycoon" && pwd)"

if [ "${1:-}" = "--capture" ]; then
	# --disable-vsync: a capture window hidden behind others gets no frames
	# from the compositor and would stall (playbook §14).
	godot --audio-driver Dummy --disable-vsync --path "$TYCOON" -s store/screenshots/capture.gd -- --no-ads \
		| grep -E '\.png' || true
	"$TYCOON/store/general/feature_graphic.sh"
fi

# --- Icons -------------------------------------------------------------------
for pair in classic:tiny-landlord tycoon:tiny-landlord-tycoon idle:tiny-landlord-idle; do
	name=${pair%%:*}
	src="$SITE/../${pair#*:}/store/general/icon_512.png"
	magick "$src" -strip "$SITE/img/$name-icon-512.png"                    # JSON-LD image
	magick "$src" -resize 180x180 -strip "$SITE/img/$name-icon-180.png"    # apple-touch-icon, hero, games bar, family list
	magick "$src" -resize 32x32 -strip "$SITE/img/$name-icon-32.png"       # favicon
done

# --- Screenshots, in each Play listing's order -------------------------------
# Remove the old ones first, so a shot dropped from a listing goes too.
# If a listing's shots change in number or content, update that page's .shots
# captions and alt texts, its JSON-LD "screenshot" list and the sitemap's
# image:image entries (README, "Art").
shots() {   # shots <name> <files...>
	local name=$1 n=0 f
	shift
	rm -f "$SITE"/img/"$name"-shot-*.webp
	for f in "$@"; do
		n=$((n + 1))
		magick "$f" -strip -quality 85 "$SITE/img/$name-shot-$n.webp"
		magick "$f" -resize 360x640 -strip -quality 82 "$SITE/img/$name-shot-$n-sm.webp"
	done
	echo "$name: $n screenshots"
}
shots classic "$CLASSIC"/store/screenshots/[1-9]_*.png
shots tycoon "$TYCOON"/store/screenshots/[1-9]_*.png
shots idle "$IDLE"/store/screenshots/0[1-9]_*.png

# --- The city map behind the Tycoon's hero -----------------------------------
# The frame capture.gd renders for the feature graphic (2048x1000), before the
# title is drawn on it. 1600 px wide at quality 72 is about 210 KB.
magick "$TYCOON/store/screenshots/raw/feature.png" -resize 1600x -strip -quality 72 "$SITE/img/tycoon-map.webp"

# --- The Tycoon's seasonal icon (its "Seasons" row) --------------------------
magick "$TYCOON/assets/icon/season/halloween_512.png" -resize 180x180 -strip "$SITE/img/tycoon-icon-halloween.png"

# --- Portraits and mood badges ------------------------------------------------
# 32x32 pixel art, copied as it is and enlarged by the stylesheet
# (image-rendering: pixelated). Only the faces in use: the ones the pages
# name, then each sample card's blink and mood face (deck-cards.js). The
# Tycoon repo has every face, the managers and the place tiles included.
FACES="basement_thing bee_collective building city dr_fang ferdinand fernando gary
	ghost_3b grandma_mittens madame_pigeon moving_box mushroom_family neighborhood
	ricky seasons slime_family stan_super swamp_prince unit_7 wendell"
CARD_FACES="basement_thing_blink dr_fang_blink ghost_3b_blink grandma_mittens_blink
	madame_pigeon_blink madame_pigeon_suspicious ricky_blink ricky_mad
	slime_family_blink slime_family_happy wendell_blink wendell_sad"
rm -rf "$SITE/img/portraits" "$SITE/img/emotes"
mkdir -p "$SITE/img/portraits" "$SITE/img/emotes"
for face in $FACES $CARD_FACES; do
	magick "$TYCOON/assets/portraits/$face.png" -strip "$SITE/img/portraits/$face.png"
done
for emote in anger exclaim heart question sparkle tear; do
	magick "$CLASSIC/assets/emotes/$emote.png" -strip "$SITE/img/emotes/$emote.png"
done

# --- Share cards, 1200x630, from each game's 1024x500 feature graphic --------
# Tycoon and Idle: scaled to 630 px high, then the middle 1200 px.
magick "$TYCOON/store/general/feature_graphic.png" -resize x630 -gravity center -crop 1200x630+0+0 +repage -strip \
	"$SITE/img/social-tycoon.png"
magick "$IDLE/store/general/feature_graphic.png" -resize x630 -gravity center -crop 1200x630+0+0 +repage -strip \
	"$SITE/img/social-idle.png"
# The classic's two request cards reach the sides, and that crop cuts into
# them. It is fitted to the width instead (1200x586) and the sky, one flat
# colour along the top edge, goes 44 px higher.
classic_fg="$CLASSIC/store/general/feature_graphic.png"
magick "$classic_fg" -resize 1200x -background "$(magick "$classic_fg" -format '%[pixel:p{0,0}]' info:)" \
	-gravity south -extent 1200x630 +repage -strip "$SITE/img/social.png"

# --- Fonts: the classic game's own files, as WOFF2 ----------------------------
# Kenney Future (titles, names, buttons) and Atkinson Hyperlegible (reading
# text), converted and nothing else: no subsetting, no renaming. Their licence
# texts go beside them; fonts/README.txt (written by hand) credits them.
if command -v woff2_compress >/dev/null; then
	tmp="$(mktemp -d)"
	cp "$CLASSIC/assets/fonts/kenney_future.ttf" "$tmp/kenney-future.ttf"
	cp "$CLASSIC/assets/fonts/atkinson_regular.ttf" "$tmp/atkinson-400.ttf"
	cp "$CLASSIC/assets/fonts/atkinson_bold.ttf" "$tmp/atkinson-700.ttf"
	for f in "$tmp"/*.ttf; do woff2_compress "$f" >/dev/null 2>&1; done
	mkdir -p "$SITE/fonts"
	cp "$tmp"/*.woff2 "$SITE/fonts/"
	cp "$CLASSIC/data/licenses/CC0-1.0.txt" "$SITE/fonts/kenney-future-LICENSE.txt"
	cp "$CLASSIC/data/licenses/OFL-atkinson-hyperlegible.txt" "$SITE/fonts/atkinson-LICENSE.txt"
	rm -rf "$tmp"
else
	echo "woff2_compress not found: fonts/ left as it is"
fi

echo "site art built"
