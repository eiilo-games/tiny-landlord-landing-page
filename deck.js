// The sample deck: a few real Tiny Landlord cards to swipe on the page.
// Drag the card, press an arrow key, or use the two buttons. Nothing is
// stored or sent. Without JavaScript the first card stays as plain text.
// A run is data-deck-limit cards long: the first is always the card written
// in the page, the others are drawn at random from the rest of deck-cards.js.
//
// This script holds no looks. It only writes text, attributes and custom
// properties; the stylesheet draws everything:
//
//   [data-deck]                 the widget
//     data-lean="left|right"    while the card is dragged past the dead zone
//     data-over                 once the sample run has ended
//   [data-needle="cash|happy|rep|weird"]
//     --v                       its level, 0 to 100 (starts at 50)
//     data-preview="up|down"    while the leaning choice would move it
//     data-moved="up|down"      for a moment after it moved
//   [data-deck-card]            the card
//     data-mood                 the tenant's mood on this card (friendly, smug,
//                               mad, sad, happy, suspicious, scared)
//     --dx, --tilt              drag offset (px) and tilt (deg): use them in
//                               transform, e.g. translateX(var(--dx, 0px))
//                               rotate(var(--tilt, 0deg))
//     data-dragging             while held
//     data-out="left|right"     while it flies away (220 ms)
//     data-in                   while the next card arrives (one frame on)
//   [data-card-portrait] [data-card-name] [data-card-apt] [data-card-text]
//   [data-choice="left|right"]  the two buttons; their text is the choice
//   [data-deck-day]             "Day 3"
//   [data-deck-log]             aria-live line: what the last choice did
//   [data-deck-end]             hidden until the run ends; [data-deck-days]
//                               inside it gets the day count, and
//                               [data-deck-restart] deals again
(() => {
	const NAMES = { cash: "Cash", happy: "Happiness", rep: "Reputation", weird: "Weirdness" };
	const FACE = { happy: "_happy", mad: "_mad", sad: "_sad", suspicious: "_suspicious", scared: "_surprised", surprised: "_surprised" };
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");

	for (const deck of document.querySelectorAll("[data-deck]")) {
		const all = window.TL_CARDS || [];
		const card = deck.querySelector("[data-deck-card]");
		if (!all.length || !card) continue;
		let cards = all;
		const $ = (sel) => deck.querySelector(sel);
		const needles = Object.fromEntries([...deck.querySelectorAll("[data-needle]")].map((n) => [n.dataset.needle, n]));
		const buttons = { left: $('[data-choice="left"]'), right: $('[data-choice="right"]') };
		const limit = Math.min(Number(deck.dataset.deckLimit) || all.length, all.length);
		let i = 0, day = 1, levels, busy = false;

		const face = (c, suffix) => `/img/portraits/${c.id}${suffix ?? FACE[c.mood] ?? ""}.png`;

		function show() {
			const c = cards[i];
			const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
			const img = $("[data-card-portrait]");
			if (img) img.src = face(c);
			card.dataset.mood = c.mood || "";   // for the mood badge on the portrait
			set("[data-card-name]", c.name);
			set("[data-card-apt]", c.apt);
			set("[data-card-text]", c.text);
			if (buttons.left) buttons.left.textContent = c.left.label;
			if (buttons.right) buttons.right.textContent = c.right.label;
			set("[data-deck-day]", `Day ${day}`);
		}

		function paint() {
			for (const [k, n] of Object.entries(needles)) {
				n.style.setProperty("--v", levels[k]);
				n.setAttribute("aria-valuenow", levels[k]);
			}
		}

		function lean(side) {
			if (side) deck.dataset.lean = side; else delete deck.dataset.lean;
			const fx = side ? cards[i][side].effects : {};
			for (const [k, n] of Object.entries(needles)) {
				if (fx[k]) n.dataset.preview = fx[k] > 0 ? "up" : "down"; else delete n.dataset.preview;
			}
		}

		// The page's own card first, then the rest in a new order each deal.
		function shuffled() {
			const rest = all.slice(1);
			for (let a = rest.length - 1; a > 0; a--) {
				const b = Math.floor(Math.random() * (a + 1));
				[rest[a], rest[b]] = [rest[b], rest[a]];
			}
			return [all[0], ...rest];
		}

		function reset() {
			cards = shuffled();
			i = 0; day = 1; levels = { cash: 50, happy: 50, rep: 50, weird: 50 };
			delete deck.dataset.over;
			const end = $("[data-deck-end]");
			if (end) end.hidden = true;
			card.hidden = false;
			for (const b of Object.values(buttons)) if (b) b.hidden = false;
			const log = $("[data-deck-log]");
			if (log) log.textContent = "";
			show(); paint();
		}

		function finish() {
			deck.dataset.over = "";
			const end = $("[data-deck-end]");
			if (!end) { reset(); return; }
			const days = end.querySelector("[data-deck-days]");
			if (days) days.textContent = day - 1;
			card.hidden = true;
			for (const b of Object.values(buttons)) if (b) b.hidden = true;
			end.hidden = false;
			(end.querySelector("[data-deck-restart]") || end).focus?.({ preventScroll: true });
		}

		function choose(side) {
			if (busy || deck.dataset.over !== undefined) return;
			busy = true;
			const c = cards[i], fx = c[side].effects;
			lean(null);
			card.dataset.out = side;
			setTimeout(() => {
				const moved = [];
				for (const [k, d] of Object.entries(fx)) {
					levels[k] = Math.max(0, Math.min(100, levels[k] + d));
					moved.push(`${NAMES[k]} ${d > 0 ? "+" : "\u2212"}${Math.abs(d)}`);
					const n = needles[k];
					if (n) { n.dataset.moved = d > 0 ? "up" : "down"; setTimeout(() => delete n.dataset.moved, 900); }
				}
				paint();
				const log = $("[data-deck-log]");
				if (log) log.textContent = `${c.name}: ${c[side].label.toLowerCase()}. ${moved.join(", ")}.`;
				i++; day++;
				delete card.dataset.out;
				card.style.removeProperty("--dx");
				card.style.removeProperty("--tilt");
				busy = false;
				if (i >= limit || Object.values(levels).some((v) => v <= 0 || v >= 100)) { finish(); return; }
				show();
				card.dataset.in = "";
				requestAnimationFrame(() => requestAnimationFrame(() => delete card.dataset.in));
			}, reduced.matches ? 0 : 220);
		}

		// Drag. Sideways moves the card; up and down still scroll the page
		// (give the card touch-action: pan-y).
		let startX = 0, startY = 0, dragging = false, moved = false;
		card.addEventListener("pointerdown", (e) => {
			if (busy || e.button > 0) return;
			startX = e.clientX; startY = e.clientY; dragging = true; moved = false;
		});
		card.addEventListener("pointermove", (e) => {
			if (!dragging) return;
			const dx = e.clientX - startX;
			if (!moved) {
				if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
				moved = true;
				card.setPointerCapture(e.pointerId);
				card.dataset.dragging = "";
			}
			card.style.setProperty("--dx", `${dx}px`);
			card.style.setProperty("--tilt", `${Math.max(-14, Math.min(14, dx / 14))}deg`);
			lean(Math.abs(dx) > 28 ? (dx < 0 ? "left" : "right") : null);
		});
		const drop = (e) => {
			if (!dragging) return;
			dragging = false;
			delete card.dataset.dragging;
			if (!moved) return;
			const dx = e.clientX - startX;
			if (e.type === "pointerup" && Math.abs(dx) > Math.min(110, card.offsetWidth / 3)) choose(dx < 0 ? "left" : "right");
			else { lean(null); card.style.removeProperty("--dx"); card.style.removeProperty("--tilt"); }
		};
		card.addEventListener("pointerup", drop);
		card.addEventListener("pointercancel", drop);

		for (const [side, b] of Object.entries(buttons)) {
			if (!b) continue;
			b.addEventListener("click", () => choose(side));
			b.addEventListener("pointerenter", () => { if (!dragging && !busy) lean(side); });
			b.addEventListener("pointerleave", () => { if (!dragging) lean(null); });
			b.addEventListener("focus", () => { if (!dragging && !busy) lean(side); });
			b.addEventListener("blur", () => { if (!dragging) lean(null); });
		}
		deck.addEventListener("keydown", (e) => {
			if (e.key === "ArrowLeft") { e.preventDefault(); choose("left"); }
			if (e.key === "ArrowRight") { e.preventDefault(); choose("right"); }
		});
		$("[data-deck-restart]")?.addEventListener("click", () => { reset(); (buttons.right || card).focus?.({ preventScroll: true }); });

		// The tenant blinks now and then, as in the game.
		if (!reduced.matches) {
			setInterval(() => {
				const img = $("[data-card-portrait]");
				if (!img || busy || card.hidden || document.hidden) return;
				const c = cards[i], open = img.src;
				img.src = face(c, "_blink");
				setTimeout(() => { if (cards[i] === c && !busy) img.src = open; }, 140);
			}, 3600);
		}

		deck.dataset.ready = "";
		reset();
	}
})();
