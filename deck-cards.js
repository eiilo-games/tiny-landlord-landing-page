// Sample cards for the page's little deck (deck.js): real cards from Tiny
// Landlord (tiny-landlord/data/cards/*.json), text, choices and effects
// unchanged. Effects are the game's: each needle runs 0 to 100 and starts at
// 50. The first card is the one written in index.html, for visitors without
// JavaScript: keep the two the same. Each card's faces are
// img/portraits/<id>.png, <id>_blink.png and, for a mood deck.js maps to a
// face (happy, mad, sad, suspicious, scared), <id>_<face>.png: a new card
// needs its faces added to tools/build-art.sh.
window.TL_CARDS = [
	{
		id: "ghost_3b", name: "The Ghost of 3B", apt: "Apt 3B", mood: "smug",
		text: "I use no hot water. I generate my own cold. Surely that earns a deceased-tenant discount on the rent?",
		left: { label: "Charge full rent", effects: { cash: 14, happy: -6, weird: -3 } },
		right: { label: "Give a discount", effects: { cash: -8, happy: 6, weird: 3 } },
	},
	{
		id: "grandma_mittens", name: "Grandma Mittens", apt: "Apt 2B", mood: "smug",
		text: "The city's pet census is due, dear. Four cats. Write four. Here, I made you a scarf. No reason.",
		left: { label: "Report the truth", effects: { rep: 6, happy: -9 } },
		right: { label: "Write four", effects: { happy: 8, rep: -5 } },
	},
	{
		id: "wendell", name: "Wendell, Retired Wizard", apt: "Apt 5C", mood: "sad",
		text: "Small confession. The lint trap in the laundry room is a portal now. Only a little one. Seal it, or leave it?",
		left: { label: "Seal it", effects: { cash: -9, weird: -12 } },
		right: { label: "Leave it open", effects: { weird: 15 } },
	},
	{
		id: "ricky", name: "Ricky, Union Rep", apt: "Basement office", mood: "mad",
		text: "The union's demands: better lighting, lower rent, and a shrine to the dumpster. Non-negotiable. Okay, negotiable. Your move.",
		left: { label: "Reject the list", effects: { happy: -8, cash: 7 } },
		right: { label: "Negotiate it down", effects: { cash: -9, happy: 9 } },
	},
	{
		id: "dr_fang", name: "Dr. Fang", apt: "Apt 4B", mood: "smug",
		text: "Allow me to offer free checkups to every tenant. Healthy necks. Teeth. Healthy teeth. Forgive me.",
		left: { label: "Turn him down", effects: { happy: -5, rep: 4, weird: -3 } },
		right: { label: "Accept the offer", effects: { happy: 6, weird: 5, rep: -5 } },
	},
	{
		id: "madame_pigeon", name: "Madame Pigeon", apt: "Apt 4F", mood: "suspicious",
		text: "The pigeons heard something. About the man from the city. For a small bag of seed, it is yours.",
		left: { label: "Refuse the gossip", effects: { rep: 4, weird: -3 } },
		right: { label: "Buy the seed", effects: { cash: -5, weird: 5 } },
	},
	{
		id: "slime_family", name: "The Slime Family", apt: "Apt 2A", mood: "happy",
		text: "Winter is coming, so we'd like to merge into one big slime. Cheaper heating! We're already combining. One rent, then?",
		left: { label: "Keep five leases", effects: { happy: -6, cash: 7, weird: -5 } },
		right: { label: "Accept one rent", effects: { cash: -8, happy: 8, weird: 6 } },
	},
	{
		id: "basement_thing", name: "The Basement Thing", apt: "Door 0", mood: "friendly",
		text: "MAY I HAVE ONE EXTENSION CORD, RUN UNDER THE DOOR? FOR A LAMP. ABYSSES GET DARK.",
		left: { label: "Refuse the cord", effects: { happy: -3, weird: -5 } },
		right: { label: "Allow one lamp", effects: { cash: -3, happy: 5, weird: 8 } },
	},
];
