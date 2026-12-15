import { renderToString } from "react-dom/server";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Copy, Link2, Menu, Minus, Plus, RotateCcw, Trash2, Volume2, VolumeX, X } from "lucide-react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/data/routes.ts
var ROUTES = [
	{
		path: "/",
		navLabel: "Dice Roller",
		title: "Tabletop Dice — Free Online D&D & RPG Dice Roller",
		metaDescription: "Roll fair D&D and RPG dice online from d4 to d100. Supports dice notation, advantage or disadvantage, modifiers, and local roll history with zero ads.",
		h1: "Tabletop Dice Roller",
		intro: "Build any dice pool from d4 to d100 or type custom dice notation for instant, cryptographically fair rolls powered by your browser.",
		initialNotation: "1d20",
		initialMode: "normal",
		howToSteps: [
			"Click any polyhedral die in the tray (d4 through d100) or use the +/- steppers to build a custom pool.",
			"Adjust the modifier from -20 to +20, or switch a single d20 between Normal, Advantage, and Disadvantage.",
			"Type expressions like 4d6kh3 or 1d8+2d6+2 directly into the notation bar, then press Roll, Space, or Enter."
		],
		probabilityTable: {
			heading: "Standard Polyhedral Dice Reference",
			caption: "Exact minimum, maximum, expected average, and single-die max odds for all seven tabletop dice.",
			columns: [
				"Die",
				"Range",
				"Average",
				"Max Roll Odds"
			],
			rows: [
				[
					"d4",
					"1–4",
					"2.50",
					"25.00% (1 in 4)"
				],
				[
					"d6",
					"1–6",
					"3.50",
					"16.67% (1 in 6)"
				],
				[
					"d8",
					"1–8",
					"4.50",
					"12.50% (1 in 8)"
				],
				[
					"d10",
					"1–10",
					"5.50",
					"10.00% (1 in 10)"
				],
				[
					"d12",
					"1–12",
					"6.50",
					"8.33% (1 in 12)"
				],
				[
					"d20",
					"1–20",
					"10.50",
					"5.00% (1 in 20)"
				],
				[
					"d100",
					"1–100",
					"50.50",
					"1.00% (1 in 100)"
				]
			]
		},
		whenToUseHeading: "Built for Every Tabletop Session",
		whenToUse: [
			{
				title: "Dungeons & Dragons 5e & Pathfinder",
				description: "Resolve attack rolls with Advantage, rolling ability scores with 4d6kh3, and mixed weapon-plus-elemental damage pools in one click."
			},
			{
				title: "Powered by the Apocalypse & Board Games",
				description: "Switch instantly to 2d6 presets or build multi-d6 damage pools for Fireball, Savage Worlds, and classic board games."
			},
			{
				title: "Percentile & Random Tables",
				description: "Roll fair 1–100 results for Call of Cthulhu skill checks, Wild Magic surges, and wandering encounter tables."
			}
		],
		faq: [
			{
				question: "Are the dice rolls truly random and unbiased?",
				answer: "Yes. Every die roll uses window.crypto.getRandomValues with rejection sampling so every face from 1 to N has an exact equal probability without modulo bias."
			},
			{
				question: "Does Tabletop Dice save my roll history?",
				answer: "Your roll history and session statistics are stored locally in your browser via localStorage. Nothing is sent to a server or tracked externally."
			},
			{
				question: "Can I share a pre-filled roll with my table?",
				answer: "Yes. Click Copy link to copy a URL with the ?roll= query parameter so players open the exact same dice pool or notation ready to roll."
			}
		]
	},
	{
		path: "/d20-roller",
		navLabel: "d20 Roller",
		title: "Online d20 Roller with Advantage & Disadvantage",
		metaDescription: "Roll a fair 20-sided die online with modifiers, Advantage, and Disadvantage. Highlights natural 20s and natural 1s automatically for D&D and d20 RPGs.",
		h1: "Online d20 Dice Roller",
		intro: "Preloaded with a 20-sided die, Advantage and Disadvantage toggles, automatic Natural 20 and Natural 1 callouts, and modifier steppers.",
		initialNotation: "1d20",
		initialMode: "normal",
		howToSteps: [
			"Start with 1d20 ready in the tray and use the modifier stepper to add your attack bonus, skill rank, or saving throw.",
			"Select Advantage to roll two d20s and keep the higher result, or Disadvantage to keep the lower result with the dropped die struck through.",
			"Watch the result tray for automatic NAT 20 critical success and NAT 1 critical fumble badges, or press Space to re-roll quickly."
		],
		probabilityTable: {
			heading: "d20 Odds: Normal vs. Advantage & Disadvantage",
			caption: "Exact probabilities across all 20 outcomes (Normal) and 400 ordered pairs (Advantage / Disadvantage).",
			columns: [
				"Mode",
				"Average",
				"Roll 11+ (50% DC)",
				"Natural 20",
				"Natural 1"
			],
			rows: [
				[
					"Normal (1d20)",
					"10.50",
					"50.00%",
					"5.00%",
					"5.00%"
				],
				[
					"Advantage (2d20kh1)",
					"13.83",
					"75.00%",
					"9.75%",
					"0.25%"
				],
				[
					"Disadvantage (2d20kl1)",
					"7.18",
					"25.00%",
					"0.25%",
					"9.75%"
				]
			]
		},
		whenToUseHeading: "When to Roll a d20",
		whenToUse: [
			{
				title: "Attack Rolls & Initiative",
				description: "Combine 1d20 with your weapon or spell attack bonus to check against Armor Class, or roll unmodified 1d20 plus Dexterity for turn order."
			},
			{
				title: "Ability Checks & Saving Throws",
				description: "Test Perception, Stealth, Persuasion, or Constitution concentration saves against a Difficulty Class set by your Game Master."
			},
			{
				title: "Advantage & Disadvantage",
				description: "Handle flanking, invisibility, prone targets, or poisoned conditions cleanly with side-by-side kept and dropped d20 faces."
			}
		],
		faq: [
			{
				question: "How much does Advantage improve a d20 roll on average?",
				answer: "Rolling two d20s and keeping the higher value raises the average from 10.50 to 13.83—an average boost of +3.33, peaking around +5 near the middle of the range."
			},
			{
				question: "What are the odds of rolling a Natural 20 with Advantage?",
				answer: "With Advantage, your chance of rolling at least one 20 rises from 5.00% to 9.75%, while the chance of rolling a Natural 1 drops from 5.00% to 0.25%."
			},
			{
				question: "Can I roll multiple d20s without Advantage rules?",
				answer: "Yes. Switch the toggle to Normal and tap the + button on the d20 tile, or type 3d20 directly in the notation input to sum multiple d20s."
			}
		]
	},
	{
		path: "/d6-roller",
		navLabel: "d6 Roller",
		title: "Online d6 Roller — Roll Single or Multiple Six-Sided Dice",
		metaDescription: "Roll one or more 6-sided dice online with instant totals, modifiers, and 4d6 drop lowest support. Ideal for RPG damage, ability scores, and board games.",
		h1: "Online d6 Dice Roller",
		intro: "Roll a single six-sided die or stack handfuls of d6s for spell damage, sneak attacks, character creation, and classic tabletop board games.",
		initialNotation: "1d6",
		initialMode: "normal",
		howToSteps: [
			"Press Roll immediately for a fast 1d6 result, or click the d6 die repeatedly to build pools like 3d6, 6d6, or 8d6.",
			"Use the Ability score (4d6kh3) or Fireball (8d6) preset chips for instant D&D multi-d6 configurations.",
			"Add flat modifiers with the +/- stepper or combine d6s with other dice in the notation field, such as 1d8+2d6+3."
		],
		probabilityTable: {
			heading: "Multi-d6 Pools & Drop-Lowest Math",
			caption: "Exact ranges, expected averages, total combinations, and maximum-roll probabilities for common d6 pools.",
			columns: [
				"Pool",
				"Range",
				"Average",
				"Combinations",
				"All-6s Odds"
			],
			rows: [
				[
					"1d6",
					"1–6",
					"3.50",
					"6",
					"16.67%"
				],
				[
					"2d6",
					"2–12",
					"7.00",
					"36",
					"2.78%"
				],
				[
					"3d6",
					"3–18",
					"10.50",
					"216",
					"0.46%"
				],
				[
					"4d6kh3 (drop lowest)",
					"3–18",
					"12.24",
					"1,296",
					"1.62%"
				],
				[
					"8d6 (Fireball)",
					"8–48",
					"28.00",
					"1,679,616",
					"0.00006%"
				]
			]
		},
		whenToUseHeading: "Where Six-Sided Dice Shine",
		whenToUse: [
			{
				title: "D&D Character Creation (4d6kh3)",
				description: "Roll four d6s and keep the highest three six times to generate classic heroic ability scores averaging 12.24 per stat."
			},
			{
				title: "High-Volume Spell & Rogue Damage",
				description: "Quickly sum 8d6 Fireball blasts, Lightning Bolt damage, or multi-die Sneak Attack pools without counting dozens of pips by hand."
			},
			{
				title: "Shadowrun, Year Zero & Board Games",
				description: "Roll large d6 dice pools while viewing every individual die result clearly so you can count 5s and 6s at a glance."
			}
		],
		faq: [
			{
				question: "How do I roll 4d6 drop lowest here?",
				answer: "Click the Ability score (4d6kh3) preset chip or type 4d6kh3 into the notation bar. All four d6 faces appear, with the lowest die clearly struck through."
			},
			{
				question: "Why does 4d6kh3 average 12.24 instead of 10.50?",
				answer: "Dropping the lowest of four dice eliminates many low rolls, shifting the expected value from 10.50 (for 3d6) up to 12.24."
			},
			{
				question: "How many d6 dice can I roll at once?",
				answer: "You can roll up to 100 dice in a single term (and up to 200 dice total across mixed pools) with every individual result displayed."
			}
		]
	},
	{
		path: "/d100-roller",
		navLabel: "d100 Roller",
		title: "Online d100 Percentile Dice Roller (1–100)",
		metaDescription: "Roll a fair 100-sided percentile die online from 1 to 100. Built for Call of Cthulhu, Warhammer RPG, D&D Wild Magic tables, and random percentage checks.",
		h1: "Online d100 Percentile Roller",
		intro: "Generate crisp, uniform 1–100 percentile results for skill-under systems, loot tables, and random percentage checks without reading physical tens dice.",
		initialNotation: "d100",
		initialMode: "normal",
		howToSteps: [
			"Click Roll or press Space to generate a uniform number from 1 to 100 using cryptographic randomness.",
			"Need to roll multiple percentile checks at once? Tap + on the d100 tile or enter 2d100 in the notation bar.",
			"Combine d100 with modifiers if your table uses percentage shifts, such as d100+10 or d100-15."
		],
		probabilityTable: {
			heading: "d100 Percentile Threshold Odds",
			caption: "Every outcome from 1 to 100 has an exact 1.00% chance, making percentage target numbers direct.",
			columns: [
				"Target Condition",
				"Winning Outcomes",
				"Exact Probability",
				"Typical Table Use"
			],
			rows: [
				[
					"Roll 01 or 100",
					"1 outcome",
					"1.00%",
					"Critical success / fumble"
				],
				[
					"Roll ≤ 10",
					"1–10",
					"10.00%",
					"Extreme (1/5th) 50% skill check"
				],
				[
					"Roll ≤ 25",
					"1–25",
					"25.00%",
					"Hard (1/2) 50% skill check"
				],
				[
					"Roll ≤ 50",
					"1–50",
					"50.00%",
					"Standard 50% skill check or 50/50"
				],
				[
					"Roll ≤ 75",
					"1–75",
					"75.00%",
					"Trained percentile skill check"
				]
			]
		},
		whenToUseHeading: "Common Uses for d100 Dice",
		whenToUse: [
			{
				title: "Call of Cthulhu & Basic Roleplaying",
				description: "Roll d100 against your character’s skill percentage—equal or under succeeds, with halves and fifths marking Hard and Extreme successes."
			},
			{
				title: "Warhammer Fantasy & Mothership",
				description: "Resolve percentile combat, sanity checks, and panic tables cleanly with instant session history tracking."
			},
			{
				title: "D&D Wild Magic, Cleric Divine Intervention & Loot",
				description: "Look up D&D 5e Wild Magic Surges, magic item tables, or weather charts where every single percent matters."
			}
		],
		faq: [
			{
				question: "Does d100 roll 0 to 99 or 1 to 100?",
				answer: "This d100 roller outputs integers from 1 to 100 inclusive, matching standard tabletop rules where \"00\" on physical percentile dice counts as 100."
			},
			{
				question: "Is d100 mathematically uniform?",
				answer: "Yes. Rejection sampling discards out-of-range 32-bit integers before taking modulo 100, ensuring every number from 1 to 100 has exactly a 1 in 100 chance."
			},
			{
				question: "How do I type a percentile roll in dice notation?",
				answer: "Type d100 or 1d100 in the notation bar. You can also write expressions like d100+20 or 3d100."
			}
		]
	},
	{
		path: "/2d6-roller",
		navLabel: "2d6 Roller",
		title: "Online 2d6 Dice Roller — Two Six-Sided Dice",
		metaDescription: "Roll 2d6 online with individual die faces, bell-curve odds, and modifiers. Great for Powered by the Apocalypse, Traveller, Catan, and greatsword damage.",
		h1: "Online 2d6 Dice Roller",
		intro: "Start with two six-sided dice ready to roll—displaying each die individually alongside the combined 2–12 sum and any stat modifier.",
		initialNotation: "2d6",
		initialMode: "normal",
		howToSteps: [
			"Click Roll or press Space to cast two fair six-sided dice and inspect both individual values and their sum.",
			"Use the modifier stepper (-20 to +20) for PbtA stat bonuses like 2d6+2 or Traveller skill checks.",
			"Check the roll history panel to track streaks, session averages, and copy exact results to Discord or VTT chat."
		],
		probabilityTable: {
			heading: "Exact 2d6 Probability Distribution",
			caption: "All 36 equally likely outcomes of rolling two six-sided dice, centered on an average of 7.00.",
			columns: [
				"2d6 Total",
				"Ways to Roll",
				"Exact Probability",
				"Cumulative ≥ Total"
			],
			rows: [
				[
					"2",
					"1 in 36",
					"2.78%",
					"100.00%"
				],
				[
					"3",
					"2 in 36",
					"5.56%",
					"97.22%"
				],
				[
					"4",
					"3 in 36",
					"8.33%",
					"91.67%"
				],
				[
					"5",
					"4 in 36",
					"11.11%",
					"83.33%"
				],
				[
					"6",
					"5 in 36",
					"13.89%",
					"72.22%"
				],
				[
					"7",
					"6 in 36",
					"16.67%",
					"58.33%"
				],
				[
					"8",
					"5 in 36",
					"13.89%",
					"41.67%"
				],
				[
					"9",
					"4 in 36",
					"11.11%",
					"27.78%"
				],
				[
					"10",
					"3 in 36",
					"8.33%",
					"16.67%"
				],
				[
					"11",
					"2 in 36",
					"5.56%",
					"8.33%"
				],
				[
					"12",
					"1 in 36",
					"2.78%",
					"2.78%"
				]
			]
		},
		whenToUseHeading: "Systems Built Around 2d6",
		whenToUse: [
			{
				title: "Powered by the Apocalypse (Dungeon World, Masks)",
				description: "Roll 2d6 + Stat where 6 or less is a miss, 7–9 is a mixed success, and 10+ is a full triumph (58.33% for 7+ unmodified)."
			},
			{
				title: "Traveller & Cepheus Engine",
				description: "Test skills against a standard 8+ target number using two d6s plus characteristic and skill modifiers."
			},
			{
				title: "D&D Greatsword Damage & Catan",
				description: "Roll 2d6+Strength for heavy two-handed weapons or use it as a reliable, neutral resource roller for board games."
			}
		],
		faq: [
			{
				question: "What are the odds of rolling 7 or higher on 2d6?",
				answer: "Unmodified, 21 out of 36 outcomes total 7 or more—an exact 58.33% probability. With a +1 modifier, rolling 7+ rises to 72.22%."
			},
			{
				question: "Why does 2d6 feel more predictable than 1d12?",
				answer: "While 1d12 is flat (8.33% per number), 2d6 forms a triangular bell curve where 7 occurs six times more often than 2 or 12."
			},
			{
				question: "Can I see whether I rolled doubles?",
				answer: "Yes. Both individual d6 faces are shown clearly above or beside the total, making doubles and boxcars immediately visible."
			}
		]
	},
	{
		path: "/dnd-dice-roller",
		navLabel: "D&D Roller",
		title: "D&D Dice Roller — Complete 5e Polyhedral Set",
		metaDescription: "Complete D&D 5e online dice roller with d4–d100, Advantage/Disadvantage, 4d6 drop lowest stats, attack modifiers, and Fireball presets in one clean tray.",
		h1: "D&D 5e Dice Roller",
		intro: "Everything a 5th Edition player or Dungeon Master needs at the table: full seven-die polyhedral tray, Advantage/Disadvantage, Nat 20 highlights, and one-tap presets.",
		initialNotation: "1d20+5",
		initialMode: "normal",
		howToSteps: [
			"Start with a classic 1d20+5 attack check, or click any preset chip for Ability scores (4d6kh3), Advantage, or Fireball (8d6).",
			"Mix weapon and bonus dice directly in the tray or notation bar—like 1d8+1d6+4 for a longsword with Hunter’s Mark.",
			"Copy formatted roll summaries from your local history straight into Discord, Roll20, or campaign notes."
		],
		probabilityTable: {
			heading: "Common D&D 5e Roll Benchmarks",
			caption: "Expected averages and score ranges for the most frequent rolls in a 5e Dungeons & Dragons session.",
			columns: [
				"Roll Type",
				"Notation",
				"Range",
				"Average"
			],
			rows: [
				[
					"Ability Score",
					"4d6kh3",
					"3–18",
					"12.24"
				],
				[
					"Level 1–4 Attack",
					"1d20+5",
					"6–25",
					"15.50"
				],
				[
					"Advantage Attack",
					"2d20kh1+5",
					"6–25",
					"18.83"
				],
				[
					"Greatsword Hit",
					"2d6+3",
					"5–15",
					"10.00"
				],
				[
					"Level 5 Sneak Attack",
					"1d8+3d6+4",
					"8–30",
					"19.00"
				],
				[
					"Fireball (3rd Level)",
					"8d6",
					"8–48",
					"28.00"
				]
			]
		},
		whenToUseHeading: "Built for Players & Dungeon Masters",
		whenToUse: [
			{
				title: "Character Creation & Session Zero",
				description: "Generate six stats rapidly using the 4d6kh3 preset while reviewing each dropped lowest die right in the tray."
			},
			{
				title: "Fast Combat Turns",
				description: "Roll d20 attacks with Advantage or Disadvantage, spot Natural 20 critical hits instantly, and stack extra crit dice cleanly."
			},
			{
				title: "DM Monster & Encounter Rolls",
				description: "Save common monster multi-attacks or spell pools as shareable URLs so you can switch monsters between turns effortlessly."
			}
		],
		faq: [
			{
				question: "Does this roller support 5e Advantage and Disadvantage?",
				answer: "Yes. Whenever 1d20 is selected, toggle Advantage or Disadvantage to roll two d20s automatically and cross out the dropped die."
			},
			{
				question: "How do I roll mixed damage like 1d10+2d6+4?",
				answer: "Either click one d10 and two d6s in the tray with +4 modifier, or type 1d10+2d6+4 into the notation field and hit Enter."
			},
			{
				question: "Are Natural 20s and Natural 1s highlighted?",
				answer: "Yes. Any d20 landing on 20 receives a NAT 20 badge and emerald highlight, while a 1 receives a NAT 1 badge in burgundy."
			}
		]
	},
	{
		path: "/dice-notation",
		navLabel: "Dice Notation",
		title: "Dice Notation Roller & Syntax Guide (4d6kh3, kl1)",
		metaDescription: "Roll custom dice expressions like 4d6kh3, 2d20kl1, 1d8+2d6+2, and d100 online. Includes full syntax reference, validation, and live probability averages.",
		h1: "Dice Notation Roller & Guide",
		intro: "Type any standard tabletop RPG dice formula—from simple modifiers to keep-highest, keep-lowest, and mixed polyhedral pools—with instant validation.",
		initialNotation: "4d6kh3",
		initialMode: "normal",
		howToSteps: [
			"Enter an expression such as 4d6kh3, 2d20kl1, d100, or 1d8+2d6+2 in the notation bar.",
			"Press Enter or click Roll to evaluate the formula; invalid syntax shows a clear inline explanation immediately.",
			"Compatible expressions stay synced with the visual dice tray and modifier stepper, and update the shareable ?roll= link."
		],
		probabilityTable: {
			heading: "Supported Dice Notation Syntax",
			caption: "Core operators supported by the parser along with exact expected averages.",
			columns: [
				"Expression",
				"Meaning",
				"Average",
				"Kept Dice"
			],
			rows: [
				[
					"d100",
					"Shorthand for 1d100",
					"50.50",
					"1 of 1"
				],
				[
					"2d6+3",
					"Two d6 plus flat +3 modifier",
					"10.00",
					"2 of 2"
				],
				[
					"4d6kh3",
					"Four d6, keep highest 3",
					"12.24",
					"3 of 4"
				],
				[
					"2d20kl1",
					"Two d20, keep lowest 1 (Disadvantage)",
					"7.18",
					"1 of 2"
				],
				[
					"1d8+2d6+2",
					"Mixed pool plus +2 modifier",
					"13.50",
					"3 of 3"
				],
				[
					"1d20-2",
					"Single d20 minus 2",
					"8.50",
					"1 of 1"
				]
			]
		},
		whenToUseHeading: "Mastering RPG Dice Expressions",
		whenToUse: [
			{
				title: "Keep Highest (kh) & Keep Lowest (kl)",
				description: "Append khN or klN directly after a die term—like 4d6kh3 for stat rolling or 2d20kl1 for Disadvantage—to inspect kept and dropped dice."
			},
			{
				title: "Mixed Damage & Bonus Dice",
				description: "Chain multiple die sizes with + or - operators (for example, 1d12+2d6+5 or 2d8-1d4+3) to resolve complex spells in one roll."
			},
			{
				title: "Shareable Bookmarks & Macro Links",
				description: "Copy the URL query link (?roll=...) for any valid expression so your favorite formulas open pre-parsed in one click."
			}
		],
		faq: [
			{
				question: "What does kh and kl mean in dice notation?",
				answer: "kh stands for \"keep highest\" and kl stands for \"keep lowest\". For example, 4d6kh3 rolls four 6-sided dice and sums only the highest three."
			},
			{
				question: "Can I omit the 1 before a single die like d20 or d100?",
				answer: "Yes. Writing d20, d100, or d6+2 automatically defaults the count to 1 die."
			},
			{
				question: "What happens if I type an invalid dice formula?",
				answer: "The input displays a specific inline error message—such as keeping more dice than rolled or using fewer than 2 sides—without disrupting your last roll."
			}
		]
	}
];
var ROUTE_MAP = Object.fromEntries(ROUTES.map((r) => [r.path, r]));
var HEADER_NAV_ROUTES = ROUTES.filter((r) => [
	"/d20-roller",
	"/2d6-roller",
	"/d100-roller",
	"/dnd-dice-roller",
	"/dice-notation"
].includes(r.path));
var NOT_FOUND_META = {
	title: "Page Not Found — Tabletop Dice",
	metaDescription: "The dice roller page you requested could not be found. Return to Tabletop Dice to roll d4 through d100, custom notation, and Advantage rolls."
};
function normalizePathname(pathname) {
	if (!pathname || pathname === "/") return "/";
	return pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
}
// src/lib/diceEngine.ts
var STANDARD_DICE = [
	4,
	6,
	8,
	10,
	12,
	20,
	100
];
var PRESET_ROLLS = [
	{
		id: "ability",
		label: "Ability score (4d6kh3)",
		notation: "4d6kh3",
		mode: "normal"
	},
	{
		id: "attack",
		label: "Attack (1d20+5)",
		notation: "1d20+5",
		mode: "normal"
	},
	{
		id: "advantage",
		label: "Advantage",
		notation: "1d20",
		mode: "advantage"
	},
	{
		id: "disadvantage",
		label: "Disadvantage",
		notation: "1d20",
		mode: "disadvantage"
	},
	{
		id: "fireball",
		label: "Fireball (8d6)",
		notation: "8d6",
		mode: "normal"
	},
	{
		id: "percentile",
		label: "Percentile (d100)",
		notation: "d100",
		mode: "normal"
	},
	{
		id: "2d6",
		label: "2d6",
		notation: "2d6",
		mode: "normal"
	}
];
var MAX_DIE_SIDES = 1e3;
function createEmptyPool() {
	return {
		4: 0,
		6: 0,
		8: 0,
		10: 0,
		12: 0,
		20: 0,
		100: 0
	};
}
/**
* Cryptographically fair integer in [1, sides] using rejection sampling
* to eliminate modulo bias.
*/
function rollFairDie(sides, getRandomValues) {
	if (!Number.isInteger(sides) || sides < 2 || sides > 1e3) throw new Error(`Die sides must be an integer between 2 and ${MAX_DIE_SIDES}.`);
	const rng = getRandomValues ?? ((arr) => {
		if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") return globalThis.crypto.getRandomValues(arr);
		throw new Error("Secure crypto.getRandomValues is unavailable.");
	});
	const maxUint32PlusOne = 4294967296;
	const limit = maxUint32PlusOne - maxUint32PlusOne % sides;
	const buffer = /* @__PURE__ */ new Uint32Array(1);
	while (true) {
		rng(buffer);
		const sample = buffer[0];
		if (sample < limit) return sample % sides + 1;
	}
}
function isStandardDie(sides) {
	return STANDARD_DICE.includes(sides);
}
/**
* Parse dice notation such as:
* "2d6+3", "1d20+5", "4d6kh3", "2d20kl1", "d100", "1d8+2d6+2", "1d20-2"
*/
function parseDiceNotation(rawInput) {
	const cleaned = rawInput.replace(/\s+/g, "").toLowerCase();
	if (!cleaned) return {
		ok: false,
		error: "Enter dice notation (for example, 2d6+3 or 1d20)."
	};
	if (!/^[0-9dkhl+\-]+$/.test(cleaned)) return {
		ok: false,
		error: "Invalid characters in notation. Use digits, d, kh/kl, +, and -."
	};
	const tokens = [];
	let current = "";
	for (let i = 0; i < cleaned.length; i += 1) {
		const ch = cleaned[i];
		if ((ch === "+" || ch === "-") && i > 0) {
			tokens.push(current);
			current = ch;
		} else current += ch;
	}
	if (current) tokens.push(current);
	const terms = [];
	let totalDiceCount = 0;
	let totalModifier = 0;
	let hasKeepRule = false;
	let hasDiceTerm = false;
	for (const token of tokens) {
		if (token === "+" || token === "-") return {
			ok: false,
			error: `Incomplete expression near "${token}".`
		};
		const sign = token.startsWith("-") ? -1 : 1;
		const body = token.startsWith("+") || token.startsWith("-") ? token.slice(1) : token;
		if (!body) return {
			ok: false,
			error: "Incomplete term in dice expression."
		};
		if (body.includes("d")) {
			const match = /^(\d*)d(\d+)(?:(kh|kl)(\d+))?$/.exec(body);
			if (!match) return {
				ok: false,
				error: `Invalid dice term "${body}". Try formats like 2d6, d100, or 4d6kh3.`
			};
			const count = match[1] === "" ? 1 : Number.parseInt(match[1], 10);
			const sides = Number.parseInt(match[2], 10);
			const keepType = match[3];
			const keepCount = match[4] ? Number.parseInt(match[4], 10) : void 0;
			if (count < 1 || count > 100) return {
				ok: false,
				error: `Dice count must be between 1 and 100 (got ${count}).`
			};
			if (sides < 2 || sides > 1e3) return {
				ok: false,
				error: `Die sides must be between 2 and ${MAX_DIE_SIDES} (got d${sides}).`
			};
			totalDiceCount += count;
			if (totalDiceCount > 200) return {
				ok: false,
				error: `Maximum 200 dice per roll.`
			};
			const diceTerm = {
				type: "dice",
				count,
				sides,
				sign
			};
			if (keepType && keepCount !== void 0) {
				if (keepCount < 1 || keepCount > count) return {
					ok: false,
					error: `Cannot keep ${keepCount} dice when rolling ${count}d${sides}.`
				};
				hasKeepRule = true;
				if (keepType === "kh") diceTerm.keepHighest = keepCount;
				else diceTerm.keepLowest = keepCount;
			}
			hasDiceTerm = true;
			terms.push(diceTerm);
		} else {
			if (!/^\d+$/.test(body)) return {
				ok: false,
				error: `Invalid modifier "${body}".`
			};
			const mod = sign * Number.parseInt(body, 10);
			totalModifier += mod;
			terms.push({
				type: "modifier",
				value: mod
			});
		}
	}
	if (!hasDiceTerm) return {
		ok: false,
		error: "Include at least one die (for example, 1d20 or 2d6)."
	};
	if (totalModifier < -1e3 || totalModifier > 1e3) return {
		ok: false,
		error: "Modifier must be between -1000 and +1000."
	};
	return {
		ok: true,
		value: {
			normalized: formatParsedExpression(terms),
			terms,
			totalModifier,
			hasKeepRule
		}
	};
}
function formatParsedExpression(terms) {
	const parts = [];
	for (const term of terms) if (term.type === "dice") {
		const prefix = term.sign === -1 ? "-" : parts.length > 0 ? "+" : "";
		const keepSuffix = term.keepHighest !== void 0 ? `kh${term.keepHighest}` : term.keepLowest !== void 0 ? `kl${term.keepLowest}` : "";
		parts.push(`${prefix}${term.count}d${term.sides}${keepSuffix}`);
	} else if (term.value !== 0) parts.push(term.value > 0 ? parts.length > 0 ? `+${term.value}` : `${term.value}` : `${term.value}`);
	return parts.join("") || "0";
}
function poolToNotation(pool, modifier) {
	const parts = [];
	for (const sides of STANDARD_DICE) {
		const count = pool[sides];
		if (count > 0) parts.push(`${count}d${sides}`);
	}
	if (parts.length === 0) return "";
	let result = parts.join("+");
	if (modifier > 0) result += `+${modifier}`;
	else if (modifier < 0) result += `${modifier}`;
	return result;
}
/**
* Attempts to map a parsed expression back onto the standard dice tray + modifier + mode.
* Returns null if the expression uses non-standard dice sides, subtracted dice terms, or custom keep rules
* (except 2d20kh1 / 2d20kl1 which map cleanly to single-d20 Advantage / Disadvantage!).
*/
function expressionToTrayState(parsed) {
	const pool = createEmptyPool();
	const diceTerms = parsed.terms.filter((t) => t.type === "dice");
	if (diceTerms.length === 1 && diceTerms[0].sign === 1 && diceTerms[0].count === 2 && diceTerms[0].sides === 20 && (diceTerms[0].keepHighest === 1 || diceTerms[0].keepLowest === 1)) {
		pool[20] = 1;
		return {
			pool,
			modifier: clampModifier(parsed.totalModifier),
			mode: diceTerms[0].keepHighest === 1 ? "advantage" : "disadvantage",
			exactPoolMatch: true
		};
	}
	let exactPoolMatch = true;
	for (const term of diceTerms) if (term.sign === 1 && !term.keepHighest && !term.keepLowest && isStandardDie(term.sides)) pool[term.sides] = Math.min(100, pool[term.sides] + term.count);
	else {
		exactPoolMatch = false;
		if (isStandardDie(term.sides) && term.sign === 1) pool[term.sides] = Math.min(100, pool[term.sides] + term.count);
	}
	if (parsed.totalModifier < -20 || parsed.totalModifier > 20) exactPoolMatch = false;
	return {
		pool,
		modifier: clampModifier(parsed.totalModifier),
		mode: "normal",
		exactPoolMatch
	};
}
function clampModifier(value) {
	return Math.max(-20, Math.min(20, value));
}
function canUseAdvantageMode(pool) {
	return STANDARD_DICE.reduce((sum, s) => sum + pool[s], 0) === 1 && pool[20] === 1;
}
/**
* Executes a roll from a parsed expression and optional single-d20 Advantage/Disadvantage mode.
*/
function executeRoll(parsed, mode = "normal", dieRoller = rollFairDie) {
	const diceOutcomes = [];
	let subtotal = 0;
	const diceTerms = parsed.terms.filter((t) => t.type === "dice");
	const isSingleD20 = diceTerms.length === 1 && diceTerms[0].count === 1 && diceTerms[0].sides === 20 && diceTerms[0].sign === 1 && !diceTerms[0].keepHighest && !diceTerms[0].keepLowest;
	const effectiveMode = isSingleD20 ? mode : "normal";
	if (isSingleD20 && (effectiveMode === "advantage" || effectiveMode === "disadvantage")) {
		const r1 = dieRoller(20);
		const r2 = dieRoller(20);
		const keepFirst = effectiveMode === "advantage" ? r1 >= r2 : r1 <= r2;
		diceOutcomes.push({
			id: `d20-0`,
			sides: 20,
			value: r1,
			kept: keepFirst,
			sign: 1,
			isNat20: r1 === 20,
			isNat1: r1 === 1
		});
		diceOutcomes.push({
			id: `d20-1`,
			sides: 20,
			value: r2,
			kept: !keepFirst,
			sign: 1,
			isNat20: r2 === 20,
			isNat1: r2 === 1
		});
		subtotal = keepFirst ? r1 : r2;
	} else {
		let idx = 0;
		for (const term of parsed.terms) {
			if (term.type !== "dice") continue;
			const rawRolls = [];
			for (let i = 0; i < term.count; i += 1) rawRolls.push({
				index: i,
				value: dieRoller(term.sides)
			});
			const keptSet = /* @__PURE__ */ new Set();
			if (term.keepHighest !== void 0) {
				const sorted = [...rawRolls].sort((a, b) => b.value - a.value);
				for (let k = 0; k < term.keepHighest; k += 1) keptSet.add(sorted[k].index);
			} else if (term.keepLowest !== void 0) {
				const sorted = [...rawRolls].sort((a, b) => a.value - b.value);
				for (let k = 0; k < term.keepLowest; k += 1) keptSet.add(sorted[k].index);
			} else for (const r of rawRolls) keptSet.add(r.index);
			for (const r of rawRolls) {
				const kept = keptSet.has(r.index);
				if (kept) subtotal += term.sign * r.value;
				diceOutcomes.push({
					id: `d${term.sides}-${idx}`,
					sides: term.sides,
					value: r.value,
					kept,
					sign: term.sign,
					isNat20: term.sides === 20 && r.value === 20,
					isNat1: term.sides === 20 && r.value === 1
				});
				idx += 1;
			}
		}
	}
	const modifier = parsed.totalModifier;
	const total = subtotal + modifier;
	const displayNotation = effectiveMode === "advantage" ? `${parsed.normalized} (Adv)` : effectiveMode === "disadvantage" ? `${parsed.normalized} (Dis)` : parsed.normalized;
	return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		notation: displayNotation,
		mode: effectiveMode,
		dice: diceOutcomes,
		subtotal,
		modifier,
		total,
		timestamp: Date.now()
	};
}
function computeSessionStats(history) {
	if (history.length === 0) return {
		count: 0,
		average: 0,
		highest: null,
		lowest: null
	};
	let sum = 0;
	let highest = -1e400;
	let lowest = 1e400;
	for (const item of history) {
		sum += item.total;
		if (item.total > highest) highest = item.total;
		if (item.total < lowest) lowest = item.total;
	}
	return {
		count: history.length,
		average: Number((sum / history.length).toFixed(1)),
		highest,
		lowest
	};
}
function formatRollCopyText(roll) {
	const faces = roll.dice.map((d) => {
		const val = d.sign === -1 ? `-${d.value}` : `${d.value}`;
		return d.kept ? val : `~${val}~`;
	}).join(", ");
	const modPart = roll.modifier > 0 ? ` + ${roll.modifier}` : roll.modifier < 0 ? ` - ${Math.abs(roll.modifier)}` : "";
	return `${roll.notation}: [${faces}]${modPart} = ${roll.total}`;
}
// src/components/Header.tsx
var Header = ({ currentPath, onNavigate, onCopyLink, linkCopied }) => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const handleLinkClick = (e, path) => {
		e.preventDefault();
		setMobileMenuOpen(false);
		onNavigate(path);
	};
	return /* @__PURE__ */ jsxs("header", {
		className: "border-b border-[#E5DFD3] bg-[#FAF8F4]",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/",
					onClick: (e) => handleLinkClick(e, "/"),
					className: "inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1C1B18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded",
					children: [/* @__PURE__ */ jsxs("svg", {
						viewBox: "0 0 32 32",
						className: "h-6 w-6 shrink-0",
						fill: "none",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ jsx("polygon", {
								points: "16,2 28,9 28,23 16,30 4,23 4,9",
								fill: "#1B4D3E",
								stroke: "#143B2F",
								strokeWidth: "1.5",
								strokeLinejoin: "round"
							}),
							/* @__PURE__ */ jsx("polygon", {
								points: "16,8 23,20.5 9,20.5",
								stroke: "#FAF8F4",
								strokeWidth: "1.2",
								strokeLinejoin: "round"
							}),
							/* @__PURE__ */ jsx("line", {
								x1: "16",
								y1: "2",
								x2: "16",
								y2: "8",
								stroke: "#FAF8F4",
								strokeWidth: "1.1"
							})
						]
					}), /* @__PURE__ */ jsx("span", { children: "Tabletop Dice" })]
				}),
				/* @__PURE__ */ jsx("nav", {
					"aria-label": "Primary",
					className: "hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]",
					children: HEADER_NAV_ROUTES.map((route) => {
						const isActive = currentPath === route.path;
						return /* @__PURE__ */ jsx("a", {
							href: route.path,
							onClick: (e) => handleLinkClick(e, route.path),
							"aria-current": isActive ? "page" : void 0,
							className: `whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1C1B18] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded ${isActive ? "text-[#1B4D3E] font-semibold underline decoration-2 underline-offset-4" : ""}`,
							children: route.navLabel
						}, route.path);
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: onCopyLink,
						className: "inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC2] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1B18] transition-colors hover:border-[#1B4D3E] hover:text-[#1B4D3E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0 cursor-pointer",
						children: linkCopied ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Check, {
							className: "h-3.5 w-3.5 text-[#1B4D3E]",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", { children: "Link copied" })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Link2, {
							className: "h-3.5 w-3.5 text-[#57534E]",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", { children: "Copy link" })] })
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setMobileMenuOpen((prev) => !prev),
						"aria-expanded": mobileMenuOpen,
						"aria-label": mobileMenuOpen ? "Close navigation menu" : "Open navigation menu",
						className: "inline-flex md:hidden items-center justify-center rounded-lg border border-[#D5CFC2] bg-white p-2 text-[#1C1B18] hover:border-[#1B4D3E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] cursor-pointer",
						children: mobileMenuOpen ? /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Menu, { className: "h-4 w-4" })
					})]
				})
			]
		}), mobileMenuOpen && /* @__PURE__ */ jsx("nav", {
			"aria-label": "Mobile",
			className: "md:hidden border-t border-[#E5DFD3] bg-[#F2EFE9] px-4 py-3",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-x-5 gap-y-2",
				children: [/* @__PURE__ */ jsx("a", {
					href: "/",
					onClick: (e) => handleLinkClick(e, "/"),
					className: `text-sm font-medium py-1 whitespace-nowrap ${currentPath === "/" ? "text-[#1B4D3E] font-semibold underline underline-offset-4" : "text-[#57534E]"}`,
					children: "Dice Roller"
				}), HEADER_NAV_ROUTES.map((route) => {
					const isActive = currentPath === route.path;
					return /* @__PURE__ */ jsx("a", {
						href: route.path,
						onClick: (e) => handleLinkClick(e, route.path),
						className: `text-sm font-medium py-1 whitespace-nowrap ${isActive ? "text-[#1B4D3E] font-semibold underline underline-offset-4" : "text-[#57534E]"}`,
						children: route.navLabel
					}, route.path);
				})]
			})
		})]
	});
};
// src/components/Footer.tsx
var Footer = ({ currentPath, onNavigate }) => {
	const handleLinkClick = (e, path) => {
		e.preventDefault();
		onNavigate(path);
	};
	return /* @__PURE__ */ jsx("footer", {
		className: "border-t border-[#E5DFD3] bg-[#F2EFE9] mt-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-6 md:flex-row md:items-start md:justify-between",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-sm",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-base font-bold text-[#1C1B18]",
						children: "Tabletop Dice"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1.5 text-sm leading-relaxed text-[#57534E]",
						children: "Free, ad-free polyhedral dice roller powered by cryptographic browser randomness. All history stays locally on your device."
					})]
				}), /* @__PURE__ */ jsx("nav", {
					"aria-label": "Footer",
					className: "grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3",
					children: ROUTES.map((route) => {
						const isActive = currentPath === route.path;
						return /* @__PURE__ */ jsx("a", {
							href: route.path,
							onClick: (e) => handleLinkClick(e, route.path),
							"aria-current": isActive ? "page" : void 0,
							className: `text-sm whitespace-nowrap transition-colors hover:text-[#1C1B18] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded ${isActive ? "font-semibold text-[#1B4D3E]" : "text-[#57534E]"}`,
							children: route.navLabel
						}, route.path);
					})
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-8 border-t border-[#E5DFD3] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#78716C]",
				children: [/* @__PURE__ */ jsx("span", { children: "Standard polyhedral dice · d4, d6, d8, d10, d12, d20, d100" }), /* @__PURE__ */ jsx("span", { children: "Shortcuts: Space or Enter to roll" })]
			})]
		})
	});
};
// src/lib/sound.ts
var sharedAudioContext = null;
function getAudioContext() {
	if (typeof window === "undefined") return null;
	const AudioCtx = window.AudioContext || window.webkitAudioContext;
	if (!AudioCtx) return null;
	if (!sharedAudioContext) sharedAudioContext = new AudioCtx();
	if (sharedAudioContext.state === "suspended") sharedAudioContext.resume().catch(() => {});
	return sharedAudioContext;
}
/**
* Plays a short, crisp tactile WebAudio dice click (no external audio files).
*/
function playDiceClick(enabled, pitchMultiplier = 1) {
	if (!enabled) return;
	const ctx = getAudioContext();
	if (!ctx) return;
	try {
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(340 * pitchMultiplier, now);
		osc.frequency.exponentialRampToValueAtTime(110 * pitchMultiplier, now + .045);
		gain.gain.setValueAtTime(.08, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .05);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .055);
	} catch {}
}
/**
* Plays a quick multi-tap clatter when rolling dice.
*/
function playDiceRollClatter(enabled, reducedMotion = false) {
	if (!enabled) return;
	if (reducedMotion) {
		playDiceClick(true, 1.05);
		return;
	}
	const delays = [
		0,
		55,
		115,
		185
	];
	const pitches = [
		1.1,
		.92,
		1.24,
		.85
	];
	delays.forEach((delay, idx) => {
		setTimeout(() => {
			playDiceClick(true, pitches[idx]);
		}, delay);
	});
}
// src/components/DieShape.tsx
var DieShape = ({ sides, label, size = "md", variant = "tray", rolling = false, className = "" }) => {
	const dimensions = size === "sm" ? "w-10 h-10 text-xs" : size === "lg" ? "w-16 h-16 text-lg" : "w-12 h-12 text-sm";
	const palette = (() => {
		switch (variant) {
			case "active": return {
				fill: "#1B4D3E",
				stroke: "#143B2F",
				facet: "rgba(250, 248, 244, 0.28)",
				text: "#FAF8F4"
			};
			case "nat20": return {
				fill: "#1B4D3E",
				stroke: "#B45309",
				facet: "rgba(250, 248, 244, 0.35)",
				text: "#FAF8F4"
			};
			case "nat1": return {
				fill: "#FEF2F2",
				stroke: "#991B1B",
				facet: "rgba(153, 27, 27, 0.22)",
				text: "#991B1B"
			};
			case "dropped": return {
				fill: "#F2EFE9",
				stroke: "#D6CFC2",
				facet: "rgba(87, 83, 78, 0.16)",
				text: "#78716C"
			};
			case "result": return {
				fill: "#FFFFFF",
				stroke: "#1B4D3E",
				facet: "rgba(27, 77, 62, 0.14)",
				text: "#1C1B18"
			};
			default: return {
				fill: "#FFFFFF",
				stroke: "#C9C1B2",
				facet: "rgba(28, 27, 24, 0.11)",
				text: "#1C1B18"
			};
		}
	})();
	const labelStr = String(label);
	const compactText = labelStr.length >= 4 ? "text-[11px]" : labelStr.length === 3 ? "text-xs" : "";
	return /* @__PURE__ */ jsxs("div", {
		className: `relative inline-flex items-center justify-center select-none shrink-0 ${dimensions} ${rolling ? "animate-die-tumble" : ""} ${className}`,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxs("svg", {
			viewBox: "0 0 64 64",
			className: "w-full h-full overflow-visible",
			fill: "none",
			children: [
				sides === 4 && /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("polygon", {
						points: "32,6 58,54 6,54",
						fill: palette.fill,
						stroke: palette.stroke,
						strokeWidth: "2.5",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "6",
						x2: "32",
						y2: "54",
						stroke: palette.facet,
						strokeWidth: "1.4"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "19",
						y1: "30",
						x2: "45",
						y2: "30",
						stroke: palette.facet,
						strokeWidth: "1.2"
					})
				] }),
				sides === 6 && /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("rect", {
					x: "9",
					y: "9",
					width: "46",
					height: "46",
					rx: "10",
					fill: palette.fill,
					stroke: palette.stroke,
					strokeWidth: "2.5"
				}), /* @__PURE__ */ jsx("rect", {
					x: "14",
					y: "14",
					width: "36",
					height: "36",
					rx: "6",
					stroke: palette.facet,
					strokeWidth: "1.2"
				})] }),
				sides === 8 && /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("polygon", {
						points: "32,4 58,32 32,60 6,32",
						fill: palette.fill,
						stroke: palette.stroke,
						strokeWidth: "2.5",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "6",
						y1: "32",
						x2: "58",
						y2: "32",
						stroke: palette.facet,
						strokeWidth: "1.3"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "4",
						x2: "32",
						y2: "60",
						stroke: palette.facet,
						strokeWidth: "1.1"
					})
				] }),
				(sides === 10 || sides === 100) && /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("polygon", {
						points: "32,4 56,26 48,48 32,60 16,48 8,26",
						fill: palette.fill,
						stroke: palette.stroke,
						strokeWidth: "2.5",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("polyline", {
						points: "8,26 32,38 56,26",
						stroke: palette.facet,
						strokeWidth: "1.4",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "4",
						x2: "32",
						y2: "38",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "38",
						x2: "32",
						y2: "60",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					sides === 100 && /* @__PURE__ */ jsx("polygon", {
						points: "32,9 51,26 32,54 13,26",
						stroke: palette.facet,
						strokeWidth: "1",
						strokeDasharray: "2 2"
					})
				] }),
				sides === 12 && /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("polygon", {
						points: "32,5 57,23 48,53 16,53 7,23",
						fill: palette.fill,
						stroke: palette.stroke,
						strokeWidth: "2.5",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("polygon", {
						points: "32,16 46,27 41,44 23,44 18,27",
						stroke: palette.facet,
						strokeWidth: "1.4",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "5",
						x2: "32",
						y2: "16",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "57",
						y1: "23",
						x2: "46",
						y2: "27",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "7",
						y1: "23",
						x2: "18",
						y2: "27",
						stroke: palette.facet,
						strokeWidth: "1.2"
					})
				] }),
				(sides === 20 || sides !== 4 && sides !== 6 && sides !== 8 && sides !== 10 && sides !== 12 && sides !== 100) && /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("polygon", {
						points: "32,5 56,18.5 56,45.5 32,59 8,45.5 8,18.5",
						fill: palette.fill,
						stroke: palette.stroke,
						strokeWidth: "2.5",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("polygon", {
						points: "32,15 47,41 17,41",
						stroke: palette.facet,
						strokeWidth: "1.4",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "5",
						x2: "32",
						y2: "15",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "8",
						y1: "18.5",
						x2: "32",
						y2: "15",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "56",
						y1: "18.5",
						x2: "32",
						y2: "15",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "8",
						y1: "45.5",
						x2: "17",
						y2: "41",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "56",
						y1: "45.5",
						x2: "47",
						y2: "41",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "59",
						x2: "17",
						y2: "41",
						stroke: palette.facet,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ jsx("line", {
						x1: "32",
						y1: "59",
						x2: "47",
						y2: "41",
						stroke: palette.facet,
						strokeWidth: "1.2"
					})
				] })
			]
		}), /* @__PURE__ */ jsx("span", {
			className: `absolute inset-0 flex items-center justify-center font-mono-tabular font-bold tracking-tight ${sides === 4 ? "pt-3" : ""} ${compactText} ${variant === "dropped" ? "line-through" : ""}`,
			style: { color: palette.text },
			children: label
		})]
	});
};
// src/components/DiceRoller.tsx
var DiceRoller = ({ notation, mode, onNotationChange, onRollComplete, lastResult, soundEnabled, onToggleSound }) => {
	const [pool, setPool] = useState(() => {
		const parsed = parseDiceNotation(notation);
		return parsed.ok ? expressionToTrayState(parsed.value).pool : createEmptyPool();
	});
	const [modifier, setModifier] = useState(() => {
		const parsed = parseDiceNotation(notation);
		return parsed.ok ? expressionToTrayState(parsed.value).modifier : 0;
	});
	const [inputText, setInputText] = useState(notation);
	const [errorText, setErrorText] = useState(null);
	const [isRolling, setIsRolling] = useState(false);
	const [animatedFaces, setAnimatedFaces] = useState(null);
	const [resultCopied, setResultCopied] = useState(false);
	const rollTimerRef = useRef(null);
	const tickIntervalRef = useRef(null);
	useEffect(() => {
		setInputText(notation);
		const parsed = parseDiceNotation(notation);
		if (parsed.ok) {
			const tray = expressionToTrayState(parsed.value);
			setPool(tray.pool);
			setModifier(tray.modifier);
			setErrorText(null);
		}
	}, [notation]);
	useEffect(() => {
		return () => {
			if (rollTimerRef.current !== null) window.clearTimeout(rollTimerRef.current);
			if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
		};
	}, []);
	const totalDiceInPool = STANDARD_DICE.reduce((acc, s) => acc + pool[s], 0);
	const singleD20Selected = canUseAdvantageMode(pool);
	const triggerRoll = (overrideNotation, overrideMode) => {
		const targetText = overrideNotation !== void 0 ? overrideNotation : inputText;
		const targetMode = overrideMode !== void 0 ? overrideMode : mode;
		const parsed = parseDiceNotation(targetText);
		if (!parsed.ok) {
			setErrorText(parsed.error);
			return;
		}
		setErrorText(null);
		if (rollTimerRef.current !== null) window.clearTimeout(rollTimerRef.current);
		if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
		const finalResult = executeRoll(parsed.value, targetMode);
		const reducedMotion = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		playDiceRollClatter(soundEnabled, reducedMotion);
		if (reducedMotion) {
			setIsRolling(false);
			setAnimatedFaces(null);
			onRollComplete(finalResult);
			return;
		}
		setIsRolling(true);
		const genTempFaces = () => finalResult.dice.map((d) => Math.floor(Math.random() * d.sides) + 1);
		setAnimatedFaces(genTempFaces());
		tickIntervalRef.current = window.setInterval(() => {
			setAnimatedFaces(genTempFaces());
		}, 65);
		rollTimerRef.current = window.setTimeout(() => {
			if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
			setIsRolling(false);
			setAnimatedFaces(null);
			onRollComplete(finalResult);
		}, 240);
	};
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.metaKey || e.ctrlKey || e.altKey) return;
			const target = e.target;
			if (!target) return;
			const tag = target.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || tag === "A") return;
			if (e.code === "Space" || e.key === "Enter") {
				e.preventDefault();
				triggerRoll();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	});
	const applyPoolUpdate = (nextPool, nextModifier, nextMode) => {
		setPool(nextPool);
		setModifier(nextModifier);
		const built = poolToNotation(nextPool, nextModifier);
		if (built) {
			setInputText(built);
			setErrorText(null);
			onNotationChange(built, nextMode);
		} else {
			setInputText("");
			setErrorText(null);
			onNotationChange("", "normal");
		}
	};
	const adjustDieCount = (sides, delta) => {
		playDiceClick(soundEnabled, delta > 0 ? 1.08 : .9);
		const nextPool = { ...pool };
		const current = nextPool[sides];
		nextPool[sides] = Math.max(0, Math.min(100, current + delta));
		const nextMode = canUseAdvantageMode(nextPool) ? mode : "normal";
		applyPoolUpdate(nextPool, modifier, nextMode);
	};
	const handleClearPool = () => {
		playDiceClick(soundEnabled, .8);
		const empty = createEmptyPool();
		setPool(empty);
		setModifier(0);
		setInputText("");
		setErrorText(null);
		onNotationChange("", "normal");
	};
	const handleModifierDelta = (delta) => {
		playDiceClick(soundEnabled, delta > 0 ? 1.15 : .95);
		const nextMod = clampModifier(modifier + delta);
		if (totalDiceInPool === 0) {
			const nextPool = createEmptyPool();
			nextPool[20] = 1;
			applyPoolUpdate(nextPool, nextMod, mode);
		} else applyPoolUpdate(pool, nextMod, mode);
	};
	const handleModeSelect = (nextMode) => {
		playDiceClick(soundEnabled, 1.05);
		if (nextMode !== "normal" && !singleD20Selected) {
			const nextPool = createEmptyPool();
			nextPool[20] = 1;
			applyPoolUpdate(nextPool, modifier, nextMode);
			return;
		}
		onNotationChange(inputText.trim() || poolToNotation(pool, modifier) || "1d20", nextMode);
	};
	const handleInputChange = (val) => {
		setInputText(val);
		if (!val.trim()) {
			setErrorText(null);
			setPool(createEmptyPool());
			setModifier(0);
			onNotationChange("", "normal");
			return;
		}
		const parsed = parseDiceNotation(val);
		if (parsed.ok) {
			setErrorText(null);
			const tray = expressionToTrayState(parsed.value);
			setPool(tray.pool);
			setModifier(tray.modifier);
			onNotationChange(val.trim(), tray.mode);
		} else setErrorText(parsed.error);
	};
	const handlePresetClick = (preset) => {
		playDiceClick(soundEnabled, 1.1);
		setInputText(preset.notation);
		const parsed = parseDiceNotation(preset.notation);
		if (parsed.ok) {
			const tray = expressionToTrayState(parsed.value);
			setPool(tray.pool);
			setModifier(tray.modifier);
			setErrorText(null);
			onNotationChange(preset.notation, preset.mode);
			triggerRoll(preset.notation, preset.mode);
		}
	};
	const handleFormSubmit = (e) => {
		e.preventDefault();
		triggerRoll();
	};
	const handleCopyResult = async () => {
		if (!lastResult || typeof navigator === "undefined" || !navigator.clipboard) return;
		try {
			await navigator.clipboard.writeText(formatRollCopyText(lastResult));
			setResultCopied(true);
			window.setTimeout(() => setResultCopied(false), 1800);
		} catch {}
	};
	const modifierLabel = modifier >= 0 ? `+${modifier}` : `${modifier}`;
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": "Dice Roller",
		className: "rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 shadow-[0_2px_12px_rgba(28,27,24,0.04)]",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5DFD3]",
				children: [/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap items-center gap-2",
					role: "group",
					"aria-label": "Quick presets",
					children: PRESET_ROLLS.map((preset) => {
						const isSelected = inputText.trim().toLowerCase() === preset.notation.toLowerCase() && mode === preset.mode;
						return /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => handlePresetClick(preset),
							className: `rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${isSelected ? "border-[#1B4D3E] bg-[#ECF3F0] text-[#1B4D3E] font-semibold" : "border-[#E5DFD3] bg-[#FAF8F4] text-[#44403C] hover:border-[#C9C1B2] hover:bg-[#F2EFE9]"}`,
							children: preset.label
						}, preset.id);
					})
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onToggleSound,
					"aria-pressed": soundEnabled,
					className: "inline-flex items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#C9C1B2] hover:text-[#1C1B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0 cursor-pointer",
					children: soundEnabled ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Volume2, {
						className: "h-3.5 w-3.5 text-[#1B4D3E]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: "Sound on" })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(VolumeX, {
						className: "h-3.5 w-3.5 text-[#78716C]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: "Sound off" })] })
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "pt-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-4 mb-3",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-sm font-semibold text-[#1C1B18]",
						children: "Dice Tray"
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-4 text-xs text-[#57534E]",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-mono-tabular",
							children: totalDiceInPool === 0 ? "No dice selected" : `${totalDiceInPool} ${totalDiceInPool === 1 ? "die" : "dice"} in pool`
						}), /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: handleClearPool,
							disabled: totalDiceInPool === 0 && modifier === 0 && inputText === "",
							className: "inline-flex items-center gap-1 font-medium text-[#57534E] hover:text-[#1C1B18] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded px-1 py-0.5",
							children: [/* @__PURE__ */ jsx(RotateCcw, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Clear pool" })]
						})]
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7",
					children: STANDARD_DICE.map((sides) => {
						const count = pool[sides];
						const isActive = count > 0;
						return /* @__PURE__ */ jsxs("div", {
							className: `flex flex-col items-center justify-between rounded-xl border p-3 transition-colors ${isActive ? "border-[#1B4D3E] bg-[#ECF3F0]/60" : "border-[#E5DFD3] bg-[#FAF8F4]"}`,
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => adjustDieCount(sides, 1),
								"aria-label": `Add d${sides} to pool`,
								className: "group flex flex-col items-center gap-1.5 w-full pb-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded-lg",
								children: [/* @__PURE__ */ jsx(DieShape, {
									sides,
									label: `d${sides}`,
									size: "md",
									variant: isActive ? "active" : "tray",
									className: "transition-transform group-hover:scale-105 group-active:scale-95"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs font-medium text-[#57534E]",
									children: sides === 100 ? "Percentile" : `${sides}-sided`
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between w-full border-t border-[#E5DFD3] pt-2 mt-1",
								children: [
									/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => adjustDieCount(sides, -1),
										disabled: count === 0,
										"aria-label": `Remove one d${sides}`,
										className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] hover:text-[#1B4D3E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
										children: /* @__PURE__ */ jsx(Minus, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ jsx("span", {
										className: "font-mono-tabular text-sm font-semibold text-[#1C1B18] min-w-[2ch] text-center",
										"aria-label": `d${sides} count`,
										children: count
									}),
									/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => adjustDieCount(sides, 1),
										"aria-label": `Add one d${sides}`,
										className: "inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] hover:text-[#1B4D3E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
										children: /* @__PURE__ */ jsx(Plus, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})
									})
								]
							})]
						}, sides);
					})
				})]
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleFormSubmit,
				className: "mt-6 space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "lg:col-span-3",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "block text-xs font-semibold text-[#57534E] mb-1.5",
								children: [
									"Modifier (",
									-20,
									" to +",
									20,
									")"
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-2 py-1.5",
								children: [
									/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => handleModifierDelta(-1),
										disabled: modifier <= -20,
										"aria-label": "Decrease modifier",
										className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
										children: /* @__PURE__ */ jsx(Minus, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ jsx("span", {
										className: "font-mono-tabular text-base font-bold text-[#1C1B18] px-3",
										"data-testid": "modifier-value",
										children: modifierLabel
									}),
									/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => handleModifierDelta(1),
										disabled: modifier >= 20,
										"aria-label": "Increase modifier",
										className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
										children: /* @__PURE__ */ jsx(Plus, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})
									})
								]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "lg:col-span-4",
							children: [/* @__PURE__ */ jsx("span", {
								className: "block text-xs font-semibold text-[#57534E] mb-1.5",
								children: "Single d20 Mode"
							}), /* @__PURE__ */ jsx("div", {
								role: "group",
								"aria-label": "d20 roll mode",
								className: "grid grid-cols-3 gap-1 rounded-xl border border-[#E5DFD3] bg-[#F2EFE9] p-1",
								children: [
									"advantage",
									"normal",
									"disadvantage"
								].map((option) => {
									const active = mode === option;
									return /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => handleModeSelect(option),
										"aria-pressed": active,
										className: `rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${active ? "bg-[#1B4D3E] text-[#FAF8F4] shadow-xs" : "text-[#57534E] hover:text-[#1C1B18]"}`,
										children: option === "advantage" ? "Advantage" : option === "disadvantage" ? "Disadvantage" : "Normal"
									}, option);
								})
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "lg:col-span-5",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "dice-notation-input",
								className: "block text-xs font-semibold text-[#57534E] mb-1.5",
								children: "Dice Notation (e.g. 2d6+3, 4d6kh3, 1d8+2d6+2)"
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex items-stretch gap-2.5",
								children: [/* @__PURE__ */ jsx("input", {
									id: "dice-notation-input",
									type: "text",
									value: inputText,
									onChange: (e) => handleInputChange(e.target.value),
									placeholder: "1d20+5",
									spellCheck: false,
									autoComplete: "off",
									"aria-invalid": errorText ? "true" : "false",
									"aria-describedby": errorText ? "notation-error" : void 0,
									className: `min-w-0 flex-1 rounded-xl border bg-[#FAF8F4] px-3.5 py-2.5 font-mono-tabular text-base font-semibold text-[#1C1B18] placeholder:text-[#A8A29E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${errorText ? "border-[#991B1B]" : "border-[#D5CFC2]"}`
								}), /* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: Boolean(errorText) || !inputText.trim(),
									className: "inline-flex items-center justify-center rounded-xl bg-[#1B4D3E] px-7 py-2.5 text-base font-bold tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#143B2F] active:scale-[0.99] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0",
									children: isRolling ? "Rolling..." : "ROLL"
								})]
							})]
						})
					]
				}), errorText && /* @__PURE__ */ jsx("p", {
					id: "notation-error",
					role: "alert",
					className: "rounded-lg border border-[#991B1B]/30 bg-[#FEF2F2] px-3.5 py-2 text-sm font-medium text-[#991B1B]",
					children: errorText
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-live": "polite",
				"data-testid": "roll-result-stage",
				className: "mt-6 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 sm:p-6",
				children: !lastResult && !isRolling ? /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
						className: "text-sm font-semibold text-[#1C1B18]",
						children: ["Ready to roll ", /* @__PURE__ */ jsx("span", {
							className: "font-mono-tabular text-[#1B4D3E]",
							children: inputText || "dice"
						})]
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-[#57534E]",
						children: "Click ROLL or press Space / Enter to cast your dice with fair cryptographic randomness."
					})] }), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => triggerRoll(),
						disabled: Boolean(errorText) || !inputText.trim(),
						className: "inline-flex items-center justify-center rounded-lg border border-[#1B4D3E] bg-white px-4 py-2 text-sm font-semibold text-[#1B4D3E] hover:bg-[#ECF3F0] disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
						children: "Roll now"
					})]
				}) : /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-5 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "space-y-3 min-w-0 flex-1",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-[#57534E]",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "font-mono-tabular font-semibold text-[#1C1B18]",
									children: isRolling ? inputText : lastResult?.notation
								}),
								/* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ jsxs("span", { children: [
									"Subtotal:",
									" ",
									/* @__PURE__ */ jsx("strong", {
										className: "font-mono-tabular text-[#1C1B18]",
										children: isRolling ? "—" : lastResult?.subtotal
									})
								] }),
								lastResult && lastResult.modifier !== 0 && !isRolling && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ jsxs("span", { children: [
									"Modifier:",
									" ",
									/* @__PURE__ */ jsx("strong", {
										className: "font-mono-tabular text-[#1C1B18]",
										children: lastResult.modifier > 0 ? `+${lastResult.modifier}` : lastResult.modifier
									})
								] })] })
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap items-center gap-3",
							"data-testid": "individual-dice-results",
							children: isRolling && animatedFaces ? animatedFaces.map((face, i) => /* @__PURE__ */ jsx("div", {
								className: "flex flex-col items-center gap-1",
								children: /* @__PURE__ */ jsx(DieShape, {
									sides: lastResult?.dice[i]?.sides ?? 20,
									label: face,
									size: "lg",
									variant: "result",
									rolling: true
								})
							}, `anim-${i}`)) : lastResult?.dice.map((die) => {
								const variant = !die.kept ? "dropped" : die.isNat20 ? "nat20" : die.isNat1 ? "nat1" : "result";
								return /* @__PURE__ */ jsxs("div", {
									className: "flex flex-col items-center gap-1",
									"data-die-kept": die.kept ? "true" : "false",
									children: [
										/* @__PURE__ */ jsx(DieShape, {
											sides: die.sides,
											label: die.sign === -1 ? `-${die.value}` : die.value,
											size: "lg",
											variant
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "text-[11px] font-medium text-[#57534E]",
											children: [
												"d",
												die.sides,
												!die.kept && " · dropped"
											]
										}),
										die.kept && die.isNat20 && /* @__PURE__ */ jsx("span", {
											className: "text-[11px] font-bold tracking-wide text-[#1B4D3E]",
											children: "NAT 20"
										}),
										die.kept && die.isNat1 && /* @__PURE__ */ jsx("span", {
											className: "text-[11px] font-bold tracking-wide text-[#991B1B]",
											children: "NAT 1"
										})
									]
								}, die.id);
							})
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between md:flex-col md:items-end gap-3 border-t border-[#E5DFD3] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6 shrink-0",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "md:text-right",
							children: [/* @__PURE__ */ jsx("span", {
								className: "block text-xs font-medium text-[#57534E]",
								children: "Grand Total"
							}), /* @__PURE__ */ jsx("span", {
								"data-testid": "grand-total",
								className: "font-mono-tabular text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1B18]",
								children: isRolling ? "..." : lastResult?.total
							})]
						}), lastResult && !isRolling && /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: handleCopyResult,
							className: "inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC2] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1B18] hover:border-[#1B4D3E] hover:text-[#1B4D3E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
							children: resultCopied ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Check, {
								className: "h-3.5 w-3.5 text-[#1B4D3E]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Copied" })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Copy, {
								className: "h-3.5 w-3.5 text-[#57534E]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Copy result" })] })
						})]
					})]
				})
			})
		]
	});
};
// src/components/HistoryPanel.tsx
var HistoryPanel = ({ history, onClearHistory }) => {
	const [copiedId, setCopiedId] = useState(null);
	const stats = computeSessionStats(history);
	const handleCopy = async (item) => {
		if (typeof navigator === "undefined" || !navigator.clipboard) return;
		try {
			await navigator.clipboard.writeText(formatRollCopyText(item));
			setCopiedId(item.id);
			window.setTimeout(() => setCopiedId((prev) => prev === item.id ? null : prev), 1500);
		} catch {}
	};
	const formatTime = (timestamp) => {
		try {
			return new Intl.DateTimeFormat(void 0, {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			}).format(new Date(timestamp));
		} catch {
			return "";
		}
	};
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": "Session History and Statistics",
		className: "mt-8 rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5DFD3]",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-lg font-bold text-[#1C1B18]",
					children: "Roll History"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xs text-[#57534E] mt-0.5",
					children: "Saved locally in your browser across reloads."
				})] }), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: onClearHistory,
					disabled: history.length === 0,
					className: "inline-flex items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#991B1B]/40 hover:text-[#991B1B] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
					children: [/* @__PURE__ */ jsx(Trash2, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: "Clear history" })]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-4 py-4 border-b border-[#E5DFD3] sm:grid-cols-4",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "block text-xs text-[#57534E]",
						children: "Total Rolls"
					}), /* @__PURE__ */ jsx("span", {
						className: "font-mono-tabular text-xl font-bold text-[#1C1B18]",
						"data-testid": "stat-count",
						children: stats.count
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "block text-xs text-[#57534E]",
						children: "Session Average"
					}), /* @__PURE__ */ jsx("span", {
						className: "font-mono-tabular text-xl font-bold text-[#1C1B18]",
						"data-testid": "stat-avg",
						children: stats.count > 0 ? stats.average : "—"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "block text-xs text-[#57534E]",
						children: "Highest Total"
					}), /* @__PURE__ */ jsx("span", {
						className: "font-mono-tabular text-xl font-bold text-[#1B4D3E]",
						"data-testid": "stat-high",
						children: stats.highest !== null ? stats.highest : "—"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "block text-xs text-[#57534E]",
						children: "Lowest Total"
					}), /* @__PURE__ */ jsx("span", {
						className: "font-mono-tabular text-xl font-bold text-[#1C1B18]",
						"data-testid": "stat-low",
						children: stats.lowest !== null ? stats.lowest : "—"
					})] })
				]
			}),
			history.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "py-8 text-center text-sm text-[#78716C]",
				children: "No rolls recorded yet. Roll any dice above to build your session log."
			}) : /* @__PURE__ */ jsx("ul", {
				className: "divide-y divide-[#E5DFD3]",
				"data-testid": "history-list",
				children: history.map((item) => /* @__PURE__ */ jsxs("li", {
					className: "flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "min-w-0 flex-1 space-y-1",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2 text-sm",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "font-mono-tabular font-semibold text-[#1C1B18]",
									children: item.notation
								}),
								/* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									className: "text-[#A8A29E]",
									children: "·"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "text-xs text-[#78716C] font-mono-tabular",
									children: formatTime(item.timestamp)
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-1.5 text-xs text-[#57534E] font-mono-tabular",
							children: [
								/* @__PURE__ */ jsx("span", { children: "Dice:" }),
								item.dice.map((d, idx) => /* @__PURE__ */ jsxs("span", {
									className: `${!d.kept ? "line-through text-[#A8A29E]" : d.isNat20 ? "font-bold text-[#1B4D3E]" : d.isNat1 ? "font-bold text-[#991B1B]" : "text-[#1C1B18]"}`,
									children: [d.sign === -1 ? `-${d.value}` : d.value, idx < item.dice.length - 1 ? "," : ""]
								}, d.id)),
								item.modifier !== 0 && /* @__PURE__ */ jsxs("span", {
									className: "text-[#57534E]",
									children: [
										"(",
										item.modifier > 0 ? `+${item.modifier}` : item.modifier,
										")"
									]
								})
							]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between sm:justify-end gap-4 shrink-0",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "font-mono-tabular text-xl font-bold text-[#1C1B18]",
							children: ["= ", item.total]
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => handleCopy(item),
							"aria-label": `Copy ${item.notation} result ${item.total}`,
							className: "inline-flex items-center gap-1 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#1B4D3E] hover:text-[#1B4D3E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
							children: copiedId === item.id ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Check, {
								className: "h-3.5 w-3.5 text-[#1B4D3E]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Copied" })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Copy, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Copy" })] })
						})]
					})]
				}, item.id))
			})
		]
	});
};
// src/components/SeoContent.tsx
var SeoContent = ({ route, onNavigate }) => {
	return /* @__PURE__ */ jsxs("div", {
		className: "mt-14 space-y-14",
		children: [
			/* @__PURE__ */ jsxs("section", {
				"aria-labelledby": "how-to-use-heading",
				className: "border-t border-[#E5DFD3] pt-10",
				children: [/* @__PURE__ */ jsxs("h2", {
					id: "how-to-use-heading",
					className: "font-display text-2xl font-bold text-[#1C1B18]",
					children: ["How to Use the ", route.navLabel]
				}), /* @__PURE__ */ jsx("ol", {
					className: "mt-5 grid grid-cols-1 gap-6 md:grid-cols-3",
					children: route.howToSteps.map((step, idx) => /* @__PURE__ */ jsxs("li", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "font-mono-tabular text-xs font-semibold text-[#1B4D3E]",
							children: [
								"0",
								idx + 1,
								"."
							]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-relaxed text-[#44403C]",
							children: step
						})]
					}, idx))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-labelledby": "probability-heading",
				className: "border-t border-[#E5DFD3] pt-10",
				children: [
					/* @__PURE__ */ jsx("h2", {
						id: "probability-heading",
						className: "font-display text-2xl font-bold text-[#1C1B18]",
						children: route.probabilityTable.heading
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm text-[#57534E] max-w-2xl",
						children: route.probabilityTable.caption
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-5 overflow-x-auto rounded-xl border border-[#E5DFD3] bg-white",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
								className: "border-b border-[#E5DFD3] bg-[#F2EFE9] text-[#1C1B18]",
								children: route.probabilityTable.columns.map((col, idx) => /* @__PURE__ */ jsx("th", {
									className: "px-4 py-3 font-semibold whitespace-nowrap",
									children: col
								}, idx))
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-[#E5DFD3]",
								children: route.probabilityTable.rows.map((row, rIdx) => /* @__PURE__ */ jsx("tr", {
									className: "hover:bg-[#FAF8F4]",
									children: row.map((cell, cIdx) => /* @__PURE__ */ jsx("td", {
										className: `px-4 py-3 ${cIdx === 0 ? "font-semibold text-[#1C1B18]" : "font-mono-tabular text-[#44403C]"}`,
										children: cell
									}, cIdx))
								}, rIdx))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-labelledby": "when-to-use-heading",
				className: "border-t border-[#E5DFD3] pt-10",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "when-to-use-heading",
					className: "font-display text-2xl font-bold text-[#1C1B18]",
					children: route.whenToUseHeading
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-5 grid grid-cols-1 gap-6 md:grid-cols-3",
					children: route.whenToUse.map((item, idx) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-[#E5DFD3] bg-white p-5 space-y-2",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "text-base font-bold text-[#1C1B18]",
							children: item.title
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-relaxed text-[#57534E]",
							children: item.description
						})]
					}, idx))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-labelledby": "faq-heading",
				className: "border-t border-[#E5DFD3] pt-10",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "faq-heading",
					className: "font-display text-2xl font-bold text-[#1C1B18]",
					children: "Frequently Asked Questions"
				}), /* @__PURE__ */ jsx("dl", {
					className: "mt-5 divide-y divide-[#E5DFD3] rounded-xl border border-[#E5DFD3] bg-white",
					children: route.faq.map((entry, idx) => /* @__PURE__ */ jsxs("div", {
						className: "p-5 sm:p-6",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "text-base font-bold text-[#1C1B18]",
							children: entry.question
						}), /* @__PURE__ */ jsx("dd", {
							className: "mt-2 text-sm leading-relaxed text-[#57534E]",
							children: entry.answer
						})]
					}, idx))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-labelledby": "related-rollers-heading",
				className: "border-t border-[#E5DFD3] pt-10",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "related-rollers-heading",
					className: "text-base font-bold text-[#1C1B18]",
					children: "Explore Specialized Dice Rollers"
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-3 flex flex-wrap gap-x-6 gap-y-2",
					children: ROUTES.filter((r) => r.path !== route.path).map((other) => /* @__PURE__ */ jsx("a", {
						href: other.path,
						onClick: (e) => {
							e.preventDefault();
							onNavigate(other.path);
						},
						className: "text-sm font-medium text-[#1B4D3E] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded",
						children: other.h1
					}, other.path))
				})]
			})
		]
	});
};
// src/components/NotFoundPage.tsx
var NotFoundPage = ({ onNavigate }) => {
	return /* @__PURE__ */ jsxs("section", {
		className: "mx-auto max-w-xl py-16 text-center space-y-5",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "flex justify-center",
				children: /* @__PURE__ */ jsx(DieShape, {
					sides: 20,
					label: "1",
					size: "lg",
					variant: "nat1"
				})
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] [text-wrap:balance]",
				children: "Critical Miss — Page Not Found"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-base text-[#57534E] leading-relaxed",
				children: "The dice roller page you requested does not exist. Head back to the main tray to roll d4 through d100 or custom dice notation."
			}),
			/* @__PURE__ */ jsx("div", {
				className: "pt-2",
				children: /* @__PURE__ */ jsxs("a", {
					href: "/",
					onClick: (e) => {
						e.preventDefault();
						onNavigate("/");
					},
					className: "inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#143B2F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]",
					children: [/* @__PURE__ */ jsx(ArrowLeft, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: "Back to Tabletop Dice" })]
				})
			})
		]
	});
};
// src/App.tsx
var HISTORY_STORAGE_KEY = "tabletop-dice:history:v1";
var SOUND_STORAGE_KEY = "tabletop-dice:sound:v1";
var MAX_HISTORY_ITEMS = 50;
function App({ initialPath }) {
	const [currentPath, setCurrentPath] = useState(() => {
		if (initialPath !== void 0) return normalizePathname(initialPath);
		if (typeof window !== "undefined") return normalizePathname(window.location.pathname);
		return "/";
	});
	const activeRoute = ROUTE_MAP[currentPath];
	const [notation, setNotation] = useState(() => activeRoute?.initialNotation ?? "1d20");
	const [mode, setMode] = useState(() => activeRoute?.initialMode ?? "normal");
	const [lastResult, setLastResult] = useState(null);
	const [history, setHistory] = useState([]);
	const [soundEnabled, setSoundEnabled] = useState(false);
	const [linkCopied, setLinkCopied] = useState(false);
	useEffect(() => {
		try {
			const savedHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
			if (savedHistory) {
				const parsed = JSON.parse(savedHistory);
				if (Array.isArray(parsed)) setHistory(parsed.slice(0, MAX_HISTORY_ITEMS));
			}
			if (window.localStorage.getItem(SOUND_STORAGE_KEY) === "true") setSoundEnabled(true);
		} catch {}
		const rollParam = new URLSearchParams(window.location.search).get("roll");
		if (rollParam) {
			const parsed = parseDiceNotation(rollParam);
			if (parsed.ok) {
				const tray = expressionToTrayState(parsed.value);
				setNotation(rollParam.trim());
				setMode(tray.mode);
			}
		}
	}, []);
	useEffect(() => {
		const handlePopState = () => {
			const nextPath = normalizePathname(window.location.pathname);
			setCurrentPath(nextPath);
			const nextRoute = ROUTE_MAP[nextPath];
			const rollParam = new URLSearchParams(window.location.search).get("roll");
			if (rollParam) {
				const parsed = parseDiceNotation(rollParam);
				if (parsed.ok) {
					const tray = expressionToTrayState(parsed.value);
					setNotation(rollParam.trim());
					setMode(tray.mode);
					document.title = nextRoute ? nextRoute.title : NOT_FOUND_META.title;
					return;
				}
			}
			if (nextRoute) {
				setNotation(nextRoute.initialNotation);
				setMode(nextRoute.initialMode);
				document.title = nextRoute.title;
			} else document.title = NOT_FOUND_META.title;
			setLastResult(null);
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	const handleNavigate = (targetPath) => {
		const normalized = normalizePathname(targetPath);
		if (normalized === currentPath && !window.location.search) {
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
			return;
		}
		const nextRoute = ROUTE_MAP[normalized];
		window.history.pushState({}, "", normalized);
		setCurrentPath(normalized);
		if (nextRoute) {
			setNotation(nextRoute.initialNotation);
			setMode(nextRoute.initialMode);
			document.title = nextRoute.title;
		} else document.title = NOT_FOUND_META.title;
		setLastResult(null);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleNotationChange = (nextNotation, nextMode) => {
		setNotation(nextNotation);
		setMode(nextMode);
	};
	const handleRollComplete = (result) => {
		setLastResult(result);
		setHistory((prev) => {
			const updated = [result, ...prev].slice(0, MAX_HISTORY_ITEMS);
			try {
				window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
			} catch {}
			return updated;
		});
	};
	const handleClearHistory = () => {
		setHistory([]);
		try {
			window.localStorage.removeItem(HISTORY_STORAGE_KEY);
		} catch {}
	};
	const handleToggleSound = () => {
		setSoundEnabled((prev) => {
			const next = !prev;
			try {
				window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
			} catch {}
			return next;
		});
	};
	const getShareableExpression = () => {
		const trimmed = notation.trim();
		if (!trimmed) return activeRoute?.initialNotation ?? "1d20";
		const parsed = parseDiceNotation(trimmed);
		if (!parsed.ok) return activeRoute?.initialNotation ?? "1d20";
		const diceTerms = parsed.value.terms.filter((t) => t.type === "dice");
		const isSingleD20 = diceTerms.length === 1 && diceTerms[0].count === 1 && diceTerms[0].sides === 20 && diceTerms[0].sign === 1 && !diceTerms[0].keepHighest && !diceTerms[0].keepLowest;
		if (isSingleD20 && mode === "advantage") {
			const mod = parsed.value.totalModifier;
			return mod > 0 ? `2d20kh1+${mod}` : mod < 0 ? `2d20kh1${mod}` : "2d20kh1";
		}
		if (isSingleD20 && mode === "disadvantage") {
			const mod = parsed.value.totalModifier;
			return mod > 0 ? `2d20kl1+${mod}` : mod < 0 ? `2d20kl1${mod}` : "2d20kl1";
		}
		return parsed.value.normalized;
	};
	const handleCopyLink = async () => {
		if (typeof window === "undefined") return;
		const expr = getShareableExpression();
		const targetUrl = `${window.location.origin}${currentPath}?roll=${encodeURIComponent(expr)}`;
		window.history.replaceState({}, "", `${currentPath}?roll=${encodeURIComponent(expr)}`);
		try {
			if (navigator.clipboard) await navigator.clipboard.writeText(targetUrl);
			setLinkCopied(true);
			window.setTimeout(() => setLinkCopied(false), 1800);
		} catch {
			setLinkCopied(true);
			window.setTimeout(() => setLinkCopied(false), 1800);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1B18]",
		children: [
			/* @__PURE__ */ jsx(Header, {
				currentPath,
				onNavigate: handleNavigate,
				onCopyLink: handleCopyLink,
				linkCopied
			}),
			/* @__PURE__ */ jsx("main", {
				className: "mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10",
				children: activeRoute ? /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsxs("div", {
						className: "mb-7 max-w-3xl",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1B18] [text-wrap:balance]",
							children: activeRoute.h1
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2.5 text-base leading-relaxed text-[#57534E]",
							children: activeRoute.intro
						})]
					}),
					/* @__PURE__ */ jsx(DiceRoller, {
						notation,
						mode,
						onNotationChange: handleNotationChange,
						onRollComplete: handleRollComplete,
						lastResult,
						soundEnabled,
						onToggleSound: handleToggleSound
					}),
					/* @__PURE__ */ jsx(HistoryPanel, {
						history,
						onClearHistory: handleClearHistory
					}),
					/* @__PURE__ */ jsx(SeoContent, {
						route: activeRoute,
						onNavigate: handleNavigate
					})
				] }) : /* @__PURE__ */ jsx(NotFoundPage, { onNavigate: handleNavigate })
			}),
			/* @__PURE__ */ jsx(Footer, {
				currentPath,
				onNavigate: handleNavigate
			})
		]
	});
}
// src/site.ts
var SITE_ORIGIN = "https://tabletop-dice.vercel.app";
var SITE_NAME = "Tabletop Dice";
var OG_IMAGE_PATH = "/og-image.svg";
// src/entry-server.tsx
function escapeHtml(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function renderRoute(rawPath) {
	const path = normalizePathname(rawPath);
	const route = ROUTE_MAP[path];
	const html = renderToString(/* @__PURE__ */ jsx(App, { initialPath: path }));
	if (!route) {
		const title = escapeHtml(NOT_FOUND_META.title);
		const desc = escapeHtml(NOT_FOUND_META.metaDescription);
		return {
			html,
			headTags: [
				`<title>${title}</title>`,
				`<meta name="description" content="${desc}" />`,
				`<meta name="robots" content="noindex, nofollow" />`,
				`<meta property="og:type" content="website" />`,
				`<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
				`<meta property="og:title" content="${title}" />`,
				`<meta property="og:description" content="${desc}" />`
			].join("\n    ")
		};
	}
	const canonicalUrl = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
	const ogImageUrl = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;
	const title = escapeHtml(route.title);
	const desc = escapeHtml(route.metaDescription);
	const jsonLdScripts = [];
	if (route.path === "/") {
		const webAppSchema = {
			"@context": "https://schema.org",
			"@type": "WebApplication",
			name: SITE_NAME,
			url: SITE_ORIGIN,
			applicationCategory: "GameApplication",
			operatingSystem: "All",
			browserRequirements: "Requires JavaScript",
			description: route.metaDescription,
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "USD"
			}
		};
		jsonLdScripts.push(`<script type="application/ld+json">${JSON.stringify(webAppSchema)}<\/script>`);
	}
	if (route.faq.length > 0) {
		const faqSchema = {
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: route.faq.map((item) => ({
				"@type": "Question",
				name: item.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.answer
				}
			}))
		};
		jsonLdScripts.push(`<script type="application/ld+json">${JSON.stringify(faqSchema)}<\/script>`);
	}
	return {
		html,
		headTags: [
			`<title>${title}</title>`,
			`<meta name="description" content="${desc}" />`,
			`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
			`<meta property="og:type" content="website" />`,
			`<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
			`<meta property="og:title" content="${title}" />`,
			`<meta property="og:description" content="${desc}" />`,
			`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
			`<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
			`<meta name="twitter:card" content="summary_large_image" />`,
			`<meta name="twitter:title" content="${title}" />`,
			`<meta name="twitter:description" content="${desc}" />`,
			`<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
			...jsonLdScripts
		].join("\n    ")
	};
}
export { ROUTES, SITE_ORIGIN, renderRoute };
