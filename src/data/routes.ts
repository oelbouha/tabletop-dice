import type { RollMode } from '../lib/diceEngine';

export type RoutePath =
  | '/'
  | '/d20-roller'
  | '/d6-roller'
  | '/d100-roller'
  | '/2d6-roller'
  | '/dnd-dice-roller'
  | '/dice-notation';

export interface ProbabilityTable {
  heading: string;
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface UseCaseItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RouteConfig {
  path: RoutePath;
  navLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  initialNotation: string;
  initialMode: RollMode;
  howToSteps: string[];
  probabilityTable: ProbabilityTable;
  whenToUseHeading: string;
  whenToUse: UseCaseItem[];
  faq: FaqItem[];
}

export const ROUTES: RouteConfig[] = [
  {
    path: '/',
    navLabel: 'Dice Roller',
    title: 'Tabletop Dice — Free Online D&D & RPG Dice Roller',
    metaDescription:
      'Roll fair D&D and RPG dice online from d4 to d100. Supports dice notation, advantage or disadvantage, modifiers, and local roll history with zero ads.',
    h1: 'Tabletop Dice Roller',
    intro:
      'Build any dice pool from d4 to d100 or type custom dice notation for instant, cryptographically fair rolls powered by your browser.',
    initialNotation: '1d20',
    initialMode: 'normal',
    howToSteps: [
      'Click any polyhedral die in the tray (d4 through d100) or use the +/- steppers to build a custom pool.',
      'Adjust the modifier from -20 to +20, or switch a single d20 between Normal, Advantage, and Disadvantage.',
      'Type expressions like 4d6kh3 or 1d8+2d6+2 directly into the notation bar, then press Roll, Space, or Enter.',
        'Read the per-die breakdown to see which dice counted, copy the result for your game chat, or use Copy link to share the same pool with your table before you roll again.',
    ],
    probabilityTable: {
      heading: 'Standard Polyhedral Dice Reference',
      caption: 'Exact minimum, maximum, expected average, and single-die max odds for all seven tabletop dice.',
      columns: ['Die', 'Range', 'Average', 'Max Roll Odds'],
      rows: [
        ['d4', '1–4', '2.50', '25.00% (1 in 4)'],
        ['d6', '1–6', '3.50', '16.67% (1 in 6)'],
        ['d8', '1–8', '4.50', '12.50% (1 in 8)'],
        ['d10', '1–10', '5.50', '10.00% (1 in 10)'],
        ['d12', '1–12', '6.50', '8.33% (1 in 12)'],
        ['d20', '1–20', '10.50', '5.00% (1 in 20)'],
        ['d100', '1–100', '50.50', '1.00% (1 in 100)'],
      ],
    },
    whenToUseHeading: 'Built for Every Tabletop Session',
    whenToUse: [
      {
        title: 'Dungeons & Dragons 5e & Pathfinder',
        description:
          'Resolve attack rolls with Advantage, rolling ability scores with 4d6kh3, and mixed weapon-plus-elemental damage pools in one click.',
      },
      {
        title: 'Powered by the Apocalypse & Board Games',
        description:
          'Switch instantly to 2d6 presets or build multi-d6 damage pools for Fireball, Savage Worlds, and classic board games.',
      },
      {
        title: 'Percentile & Random Tables',
        description:
          'Roll fair 1–100 results for Call of Cthulhu skill checks, Wild Magic surges, and wandering encounter tables.',
      },
    ],
    faq: [
      {
        question: 'Are the dice rolls truly random and unbiased?',
        answer:
          'Yes. Every die roll uses window.crypto.getRandomValues with rejection sampling so every face from 1 to N has an exact equal probability without modulo bias.',
      },
      {
        question: 'Does Tabletop Dice save my roll history?',
        answer:
          'Your roll history and session statistics are stored locally in your browser via localStorage. Nothing is sent to a server or tracked externally.',
      },
      {
        question: 'Can I share a pre-filled roll with my table?',
        answer:
          'Yes. Click Copy link to copy a URL with the ?roll= query parameter so players open the exact same dice pool or notation ready to roll.',
      },
      {
        question: 'How do Advantage and Disadvantage work here?',
        answer:
          'With a single d20 in the pool, choose Advantage to roll two d20s and keep the higher result, or Disadvantage to keep the lower one. Both dice stay visible in the result breakdown, so your table can see exactly which die counted and which was dropped.',
      },
      {
        question: 'What dice notation can I type?',
        answer:
          'Use expressions such as 2d6+3 for a modifier, 4d6kh3 to keep the three highest dice for ability scores, 2d20kl1 to keep the lowest, or mixed pools like 1d8+2d6+2. The notation bar and the dice tray stay in sync, so you can start with either one.',
      },
      {
        question: 'Do I need an account, and is it free?',
        answer:
          'No account or sign-up is needed, and the roller is free and ad-free. Open the page, build your pool, and roll: everything runs in your browser, and your history is kept only on your own device.',
      },
    ],
  },
  {
    path: '/d20-roller',
    navLabel: 'd20 Roller',
    title: 'Online d20 Roller with Advantage & Disadvantage',
    metaDescription:
      'Roll a fair 20-sided die online with modifiers, Advantage, and Disadvantage. Highlights natural 20s and natural 1s automatically for D&D and d20 RPGs.',
    h1: 'Online d20 Dice Roller',
    intro:
      'Preloaded with a 20-sided die, Advantage and Disadvantage toggles, automatic Natural 20 and Natural 1 callouts, and modifier steppers.',
    initialNotation: '1d20',
    initialMode: 'normal',
    howToSteps: [
      'Start with 1d20 ready in the tray and use the modifier stepper to add your attack bonus, skill rank, or saving throw.',
      'Select Advantage to roll two d20s and keep the higher result, or Disadvantage to keep the lower result with the dropped die struck through.',
      'Watch the result tray for automatic NAT 20 critical success and NAT 1 critical fumble badges, or press Space to re-roll quickly.',
    ],
    probabilityTable: {
      heading: 'd20 Odds: Normal vs. Advantage & Disadvantage',
      caption: 'Exact probabilities across all 20 outcomes (Normal) and 400 ordered pairs (Advantage / Disadvantage).',
      columns: ['Mode', 'Average', 'Roll 11+ (50% DC)', 'Natural 20', 'Natural 1'],
      rows: [
        ['Normal (1d20)', '10.50', '50.00%', '5.00%', '5.00%'],
        ['Advantage (2d20kh1)', '13.83', '75.00%', '9.75%', '0.25%'],
        ['Disadvantage (2d20kl1)', '7.18', '25.00%', '0.25%', '9.75%'],
      ],
    },
    whenToUseHeading: 'When to Roll a d20',
    whenToUse: [
      {
        title: 'Attack Rolls & Initiative',
        description:
          'Combine 1d20 with your weapon or spell attack bonus to check against Armor Class, or roll unmodified 1d20 plus Dexterity for turn order.',
      },
      {
        title: 'Ability Checks & Saving Throws',
        description:
          'Test Perception, Stealth, Persuasion, or Constitution concentration saves against a Difficulty Class set by your Game Master.',
      },
      {
        title: 'Advantage & Disadvantage',
        description:
          'Handle flanking, invisibility, prone targets, or poisoned conditions cleanly with side-by-side kept and dropped d20 faces.',
      },
    ],
    faq: [
      {
        question: 'How much does Advantage improve a d20 roll on average?',
        answer:
          'Rolling two d20s and keeping the higher value raises the average from 10.50 to 13.83—an average boost of +3.33, peaking around +5 near the middle of the range.',
      },
      {
        question: 'What are the odds of rolling a Natural 20 with Advantage?',
        answer:
          'With Advantage, your chance of rolling at least one 20 rises from 5.00% to 9.75%, while the chance of rolling a Natural 1 drops from 5.00% to 0.25%.',
      },
      {
        question: 'Can I roll multiple d20s without Advantage rules?',
        answer:
          'Yes. Switch the toggle to Normal and tap the + button on the d20 tile, or type 3d20 directly in the notation input to sum multiple d20s.',
      },
    ],
  },
  {
    path: '/d6-roller',
    navLabel: 'd6 Roller',
    title: 'Online d6 Roller — Roll Single or Multiple Six-Sided Dice',
    metaDescription:
      'Roll one or more 6-sided dice online with instant totals, modifiers, and 4d6 drop lowest support. Ideal for RPG damage, ability scores, and board games.',
    h1: 'Online d6 Dice Roller',
    intro:
      'Roll a single six-sided die or stack handfuls of d6s for spell damage, sneak attacks, character creation, and classic tabletop board games.',
    initialNotation: '1d6',
    initialMode: 'normal',
    howToSteps: [
      'Press Roll immediately for a fast 1d6 result, or click the d6 die repeatedly to build pools like 3d6, 6d6, or 8d6.',
      'Use the Ability score (4d6kh3) or Fireball (8d6) preset chips for instant D&D multi-d6 configurations.',
      'Add flat modifiers with the +/- stepper or combine d6s with other dice in the notation field, such as 1d8+2d6+3.',
    ],
    probabilityTable: {
      heading: 'Multi-d6 Pools & Drop-Lowest Math',
      caption: 'Exact ranges, expected averages, total combinations, and maximum-roll probabilities for common d6 pools.',
      columns: ['Pool', 'Range', 'Average', 'Combinations', 'All-6s Odds'],
      rows: [
        ['1d6', '1–6', '3.50', '6', '16.67%'],
        ['2d6', '2–12', '7.00', '36', '2.78%'],
        ['3d6', '3–18', '10.50', '216', '0.46%'],
        ['4d6kh3 (drop lowest)', '3–18', '12.24', '1,296', '1.62%'],
        ['8d6 (Fireball)', '8–48', '28.00', '1,679,616', '0.00006%'],
      ],
    },
    whenToUseHeading: 'Where Six-Sided Dice Shine',
    whenToUse: [
      {
        title: 'D&D Character Creation (4d6kh3)',
        description:
          'Roll four d6s and keep the highest three six times to generate classic heroic ability scores averaging 12.24 per stat.',
      },
      {
        title: 'High-Volume Spell & Rogue Damage',
        description:
          'Quickly sum 8d6 Fireball blasts, Lightning Bolt damage, or multi-die Sneak Attack pools without counting dozens of pips by hand.',
      },
      {
        title: 'Shadowrun, Year Zero & Board Games',
        description:
          'Roll large d6 dice pools while viewing every individual die result clearly so you can count 5s and 6s at a glance.',
      },
    ],
    faq: [
      {
        question: 'How do I roll 4d6 drop lowest here?',
        answer:
          'Click the Ability score (4d6kh3) preset chip or type 4d6kh3 into the notation bar. All four d6 faces appear, with the lowest die clearly struck through.',
      },
      {
        question: 'Why does 4d6kh3 average 12.24 instead of 10.50?',
        answer:
          'Dropping the lowest of four dice eliminates many low rolls, shifting the expected value from 10.50 (for 3d6) up to 12.24.',
      },
      {
        question: 'How many d6 dice can I roll at once?',
        answer:
          'You can roll up to 100 dice in a single term (and up to 200 dice total across mixed pools) with every individual result displayed.',
      },
    ],
  },
  {
    path: '/d100-roller',
    navLabel: 'd100 Roller',
    title: 'Online d100 Percentile Dice Roller (1–100)',
    metaDescription:
      'Roll a fair 100-sided percentile die online from 1 to 100. Built for Call of Cthulhu, Warhammer RPG, D&D Wild Magic tables, and random percentage checks.',
    h1: 'Online d100 Percentile Roller',
    intro:
      'Generate crisp, uniform 1–100 percentile results for skill-under systems, loot tables, and random percentage checks without reading physical tens dice.',
    initialNotation: 'd100',
    initialMode: 'normal',
    howToSteps: [
      'Click Roll or press Space to generate a uniform number from 1 to 100 using cryptographic randomness.',
      'Need to roll multiple percentile checks at once? Tap + on the d100 tile or enter 2d100 in the notation bar.',
      'Combine d100 with modifiers if your table uses percentage shifts, such as d100+10 or d100-15.',
    ],
    probabilityTable: {
      heading: 'd100 Percentile Threshold Odds',
      caption: 'Every outcome from 1 to 100 has an exact 1.00% chance, making percentage target numbers direct.',
      columns: ['Target Condition', 'Winning Outcomes', 'Exact Probability', 'Typical Table Use'],
      rows: [
        ['Roll 01 or 100', '1 outcome', '1.00%', 'Critical success / fumble'],
        ['Roll ≤ 10', '1–10', '10.00%', 'Extreme (1/5th) 50% skill check'],
        ['Roll ≤ 25', '1–25', '25.00%', 'Hard (1/2) 50% skill check'],
        ['Roll ≤ 50', '1–50', '50.00%', 'Standard 50% skill check or 50/50'],
        ['Roll ≤ 75', '1–75', '75.00%', 'Trained percentile skill check'],
      ],
    },
    whenToUseHeading: 'Common Uses for d100 Dice',
    whenToUse: [
      {
        title: 'Call of Cthulhu & Basic Roleplaying',
        description:
          'Roll d100 against your character’s skill percentage—equal or under succeeds, with halves and fifths marking Hard and Extreme successes.',
      },
      {
        title: 'Warhammer Fantasy & Mothership',
        description:
          'Resolve percentile combat, sanity checks, and panic tables cleanly with instant session history tracking.',
      },
      {
        title: 'D&D Wild Magic, Cleric Divine Intervention & Loot',
        description:
          'Look up D&D 5e Wild Magic Surges, magic item tables, or weather charts where every single percent matters.',
      },
    ],
    faq: [
      {
        question: 'Does d100 roll 0 to 99 or 1 to 100?',
        answer:
          'This d100 roller outputs integers from 1 to 100 inclusive, matching standard tabletop rules where "00" on physical percentile dice counts as 100.',
      },
      {
        question: 'Is d100 mathematically uniform?',
        answer:
          'Yes. Rejection sampling discards out-of-range 32-bit integers before taking modulo 100, ensuring every number from 1 to 100 has exactly a 1 in 100 chance.',
      },
      {
        question: 'How do I type a percentile roll in dice notation?',
        answer:
          'Type d100 or 1d100 in the notation bar. You can also write expressions like d100+20 or 3d100.',
      },
    ],
  },
  {
    path: '/2d6-roller',
    navLabel: '2d6 Roller',
    title: 'Online 2d6 Dice Roller — Two Six-Sided Dice',
    metaDescription:
      'Roll 2d6 online with individual die faces, bell-curve odds, and modifiers. Great for Powered by the Apocalypse, Traveller, Catan, and greatsword damage.',
    h1: 'Online 2d6 Dice Roller',
    intro:
      'Start with two six-sided dice ready to roll—displaying each die individually alongside the combined 2–12 sum and any stat modifier.',
    initialNotation: '2d6',
    initialMode: 'normal',
    howToSteps: [
      'Click Roll or press Space to cast two fair six-sided dice and inspect both individual values and their sum.',
      'Use the modifier stepper (-20 to +20) for PbtA stat bonuses like 2d6+2 or Traveller skill checks.',
      'Check the roll history panel to track streaks, session averages, and copy exact results to Discord or VTT chat.',
    ],
    probabilityTable: {
      heading: 'Exact 2d6 Probability Distribution',
      caption: 'All 36 equally likely outcomes of rolling two six-sided dice, centered on an average of 7.00.',
      columns: ['2d6 Total', 'Ways to Roll', 'Exact Probability', 'Cumulative ≥ Total'],
      rows: [
        ['2', '1 in 36', '2.78%', '100.00%'],
        ['3', '2 in 36', '5.56%', '97.22%'],
        ['4', '3 in 36', '8.33%', '91.67%'],
        ['5', '4 in 36', '11.11%', '83.33%'],
        ['6', '5 in 36', '13.89%', '72.22%'],
        ['7', '6 in 36', '16.67%', '58.33%'],
        ['8', '5 in 36', '13.89%', '41.67%'],
        ['9', '4 in 36', '11.11%', '27.78%'],
        ['10', '3 in 36', '8.33%', '16.67%'],
        ['11', '2 in 36', '5.56%', '8.33%'],
        ['12', '1 in 36', '2.78%', '2.78%'],
      ],
    },
    whenToUseHeading: 'Systems Built Around 2d6',
    whenToUse: [
      {
        title: 'Powered by the Apocalypse (Dungeon World, Masks)',
        description:
          'Roll 2d6 + Stat where 6 or less is a miss, 7–9 is a mixed success, and 10+ is a full triumph (58.33% for 7+ unmodified).',
      },
      {
        title: 'Traveller & Cepheus Engine',
        description:
          'Test skills against a standard 8+ target number using two d6s plus characteristic and skill modifiers.',
      },
      {
        title: 'D&D Greatsword Damage & Catan',
        description:
          'Roll 2d6+Strength for heavy two-handed weapons or use it as a reliable, neutral resource roller for board games.',
      },
    ],
    faq: [
      {
        question: 'What are the odds of rolling 7 or higher on 2d6?',
        answer:
          'Unmodified, 21 out of 36 outcomes total 7 or more—an exact 58.33% probability. With a +1 modifier, rolling 7+ rises to 72.22%.',
      },
      {
        question: 'Why does 2d6 feel more predictable than 1d12?',
        answer:
          'While 1d12 is flat (8.33% per number), 2d6 forms a triangular bell curve where 7 occurs six times more often than 2 or 12.',
      },
      {
        question: 'Can I see whether I rolled doubles?',
        answer:
          'Yes. Both individual d6 faces are shown clearly above or beside the total, making doubles and boxcars immediately visible.',
      },
    ],
  },
  {
    path: '/dnd-dice-roller',
    navLabel: 'D&D Roller',
    title: 'D&D Dice Roller — Complete 5e Polyhedral Set',
    metaDescription:
      'Complete D&D 5e online dice roller with d4–d100, Advantage/Disadvantage, 4d6 drop lowest stats, attack modifiers, and Fireball presets in one clean tray.',
    h1: 'D&D 5e Dice Roller',
    intro:
      'Everything a 5th Edition player or Dungeon Master needs at the table: full seven-die polyhedral tray, Advantage/Disadvantage, Nat 20 highlights, and one-tap presets.',
    initialNotation: '1d20+5',
    initialMode: 'normal',
    howToSteps: [
      'Start with a classic 1d20+5 attack check, or click any preset chip for Ability scores (4d6kh3), Advantage, or Fireball (8d6).',
      'Mix weapon and bonus dice directly in the tray or notation bar—like 1d8+1d6+4 for a longsword with Hunter’s Mark.',
      'Copy formatted roll summaries from your local history straight into Discord, Roll20, or campaign notes.',
    ],
    probabilityTable: {
      heading: 'Common D&D 5e Roll Benchmarks',
      caption: 'Expected averages and score ranges for the most frequent rolls in a 5e Dungeons & Dragons session.',
      columns: ['Roll Type', 'Notation', 'Range', 'Average'],
      rows: [
        ['Ability Score', '4d6kh3', '3–18', '12.24'],
        ['Level 1–4 Attack', '1d20+5', '6–25', '15.50'],
        ['Advantage Attack', '2d20kh1+5', '6–25', '18.83'],
        ['Greatsword Hit', '2d6+3', '5–15', '10.00'],
        ['Level 5 Sneak Attack', '1d8+3d6+4', '8–30', '19.00'],
        ['Fireball (3rd Level)', '8d6', '8–48', '28.00'],
      ],
    },
    whenToUseHeading: 'Built for Players & Dungeon Masters',
    whenToUse: [
      {
        title: 'Character Creation & Session Zero',
        description:
          'Generate six stats rapidly using the 4d6kh3 preset while reviewing each dropped lowest die right in the tray.',
      },
      {
        title: 'Fast Combat Turns',
        description:
          'Roll d20 attacks with Advantage or Disadvantage, spot Natural 20 critical hits instantly, and stack extra crit dice cleanly.',
      },
      {
        title: 'DM Monster & Encounter Rolls',
        description:
          'Save common monster multi-attacks or spell pools as shareable URLs so you can switch monsters between turns effortlessly.',
      },
    ],
    faq: [
      {
        question: 'Does this roller support 5e Advantage and Disadvantage?',
        answer:
          'Yes. Whenever 1d20 is selected, toggle Advantage or Disadvantage to roll two d20s automatically and cross out the dropped die.',
      },
      {
        question: 'How do I roll mixed damage like 1d10+2d6+4?',
        answer:
          'Either click one d10 and two d6s in the tray with +4 modifier, or type 1d10+2d6+4 into the notation field and hit Enter.',
      },
      {
        question: 'Are Natural 20s and Natural 1s highlighted?',
        answer:
          'Yes. Any d20 landing on 20 receives a NAT 20 badge and emerald highlight, while a 1 receives a NAT 1 badge in burgundy.',
      },
    ],
  },
  {
    path: '/dice-notation',
    navLabel: 'Dice Notation',
    title: 'Dice Notation Roller & Syntax Guide (4d6kh3, kl1)',
    metaDescription:
      'Roll custom dice expressions like 4d6kh3, 2d20kl1, 1d8+2d6+2, and d100 online. Includes full syntax reference, validation, and live probability averages.',
    h1: 'Dice Notation Roller & Guide',
    intro:
      'Type any standard tabletop RPG dice formula—from simple modifiers to keep-highest, keep-lowest, and mixed polyhedral pools—with instant validation.',
    initialNotation: '4d6kh3',
    initialMode: 'normal',
    howToSteps: [
      'Enter an expression such as 4d6kh3, 2d20kl1, d100, or 1d8+2d6+2 in the notation bar.',
      'Press Enter or click Roll to evaluate the formula; invalid syntax shows a clear inline explanation immediately.',
      'Compatible expressions stay synced with the visual dice tray and modifier stepper, and update the shareable ?roll= link.',
    ],
    probabilityTable: {
      heading: 'Supported Dice Notation Syntax',
      caption: 'Core operators supported by the parser along with exact expected averages.',
      columns: ['Expression', 'Meaning', 'Average', 'Kept Dice'],
      rows: [
        ['d100', 'Shorthand for 1d100', '50.50', '1 of 1'],
        ['2d6+3', 'Two d6 plus flat +3 modifier', '10.00', '2 of 2'],
        ['4d6kh3', 'Four d6, keep highest 3', '12.24', '3 of 4'],
        ['2d20kl1', 'Two d20, keep lowest 1 (Disadvantage)', '7.18', '1 of 2'],
        ['1d8+2d6+2', 'Mixed pool plus +2 modifier', '13.50', '3 of 3'],
        ['1d20-2', 'Single d20 minus 2', '8.50', '1 of 1'],
      ],
    },
    whenToUseHeading: 'Mastering RPG Dice Expressions',
    whenToUse: [
      {
        title: 'Keep Highest (kh) & Keep Lowest (kl)',
        description:
          'Append khN or klN directly after a die term—like 4d6kh3 for stat rolling or 2d20kl1 for Disadvantage—to inspect kept and dropped dice.',
      },
      {
        title: 'Mixed Damage & Bonus Dice',
        description:
          'Chain multiple die sizes with + or - operators (for example, 1d12+2d6+5 or 2d8-1d4+3) to resolve complex spells in one roll.',
      },
      {
        title: 'Shareable Bookmarks & Macro Links',
        description:
          'Copy the URL query link (?roll=...) for any valid expression so your favorite formulas open pre-parsed in one click.',
      },
    ],
    faq: [
      {
        question: 'What does kh and kl mean in dice notation?',
        answer:
          'kh stands for "keep highest" and kl stands for "keep lowest". For example, 4d6kh3 rolls four 6-sided dice and sums only the highest three.',
      },
      {
        question: 'Can I omit the 1 before a single die like d20 or d100?',
        answer:
          'Yes. Writing d20, d100, or d6+2 automatically defaults the count to 1 die.',
      },
      {
        question: 'What happens if I type an invalid dice formula?',
        answer:
          'The input displays a specific inline error message—such as keeping more dice than rolled or using fewer than 2 sides—without disrupting your last roll.',
      },
    ],
  },
];

export const ROUTE_MAP: Record<string, RouteConfig> = Object.fromEntries(ROUTES.map((r) => [r.path, r]));

export const HEADER_NAV_ROUTES: RouteConfig[] = ROUTES.filter((r) =>
  ['/d20-roller', '/2d6-roller', '/d100-roller', '/dnd-dice-roller', '/dice-notation'].includes(r.path)
);

export const NOT_FOUND_META = {
  title: 'Page Not Found — Tabletop Dice',
  metaDescription:
    'The dice roller page you requested could not be found. Return to Tabletop Dice to roll d4 through d100, custom notation, and Advantage rolls.',
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
}
