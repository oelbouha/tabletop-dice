export const STANDARD_DICE = [4, 6, 8, 10, 12, 20, 100] as const;
export type StandardDieSides = (typeof STANDARD_DICE)[number];

export type RollMode = 'normal' | 'advantage' | 'disadvantage';

export type DicePool = Record<StandardDieSides, number>;

export interface DiceTerm {
  type: 'dice';
  count: number;
  sides: number;
  keepHighest?: number;
  keepLowest?: number;
  sign: 1 | -1;
}

export interface ModifierTerm {
  type: 'modifier';
  value: number;
}

export type ExpressionTerm = DiceTerm | ModifierTerm;

export interface ParsedExpression {
  normalized: string;
  terms: ExpressionTerm[];
  totalModifier: number;
  hasKeepRule: boolean;
}

export interface DieOutcome {
  id: string;
  sides: number;
  value: number;
  kept: boolean;
  sign: 1 | -1;
  isNat20: boolean;
  isNat1: boolean;
}

export interface RollResult {
  id: string;
  notation: string;
  mode: RollMode;
  dice: DieOutcome[];
  subtotal: number;
  modifier: number;
  total: number;
  timestamp: number;
}

export interface SessionStats {
  count: number;
  average: number;
  highest: number | null;
  lowest: number | null;
}

export interface PresetRoll {
  id: string;
  label: string;
  notation: string;
  mode: RollMode;
}

export const PRESET_ROLLS: PresetRoll[] = [
  { id: 'ability', label: 'Ability score (4d6kh3)', notation: '4d6kh3', mode: 'normal' },
  { id: 'attack', label: 'Attack (1d20+5)', notation: '1d20+5', mode: 'normal' },
  { id: 'advantage', label: 'Advantage', notation: '1d20', mode: 'advantage' },
  { id: 'disadvantage', label: 'Disadvantage', notation: '1d20', mode: 'disadvantage' },
  { id: 'fireball', label: 'Fireball (8d6)', notation: '8d6', mode: 'normal' },
  { id: 'percentile', label: 'Percentile (d100)', notation: 'd100', mode: 'normal' },
  { id: '2d6', label: '2d6', notation: '2d6', mode: 'normal' },
];

export const MAX_DICE_PER_TERM = 100;
export const MAX_TOTAL_DICE = 200;
export const MAX_DIE_SIDES = 1000;
export const MIN_MODIFIER = -20;
export const MAX_MODIFIER = 20;

export function createEmptyPool(): DicePool {
  return {
    4: 0,
    6: 0,
    8: 0,
    10: 0,
    12: 0,
    20: 0,
    100: 0,
  };
}

/**
 * Cryptographically fair integer in [1, sides] using rejection sampling
 * to eliminate modulo bias.
 */
export function rollFairDie(
  sides: number,
  getRandomValues?: (arr: Uint32Array<ArrayBuffer>) => Uint32Array<ArrayBuffer>
): number {
  if (!Number.isInteger(sides) || sides < 2 || sides > MAX_DIE_SIDES) {
    throw new Error(`Die sides must be an integer between 2 and ${MAX_DIE_SIDES}.`);
  }

  const rng =
    getRandomValues ??
    ((arr: Uint32Array<ArrayBuffer>) => {
      if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
        return globalThis.crypto.getRandomValues(arr);
      }
      throw new Error('Secure crypto.getRandomValues is unavailable.');
    });

  const maxUint32PlusOne = 0x100000000;
  const limit = maxUint32PlusOne - (maxUint32PlusOne % sides);
  const buffer = new Uint32Array(new ArrayBuffer(4));

  while (true) {
    rng(buffer);
    const sample = buffer[0];
    if (sample < limit) {
      return (sample % sides) + 1;
    }
  }
}

export function isStandardDie(sides: number): sides is StandardDieSides {
  return (STANDARD_DICE as readonly number[]).includes(sides);
}

/**
 * Parse dice notation such as:
 * "2d6+3", "1d20+5", "4d6kh3", "2d20kl1", "d100", "1d8+2d6+2", "1d20-2"
 */
export function parseDiceNotation(rawInput: string): { ok: true; value: ParsedExpression } | { ok: false; error: string } {
  const cleaned = rawInput.replace(/\s+/g, '').toLowerCase();
  if (!cleaned) {
    return { ok: false, error: 'Enter dice notation (for example, 2d6+3 or 1d20).' };
  }

  // Validate character set early
  if (!/^[0-9dkhl+\-]+$/.test(cleaned)) {
    return { ok: false, error: 'Invalid characters in notation. Use digits, d, kh/kl, +, and -.' };
  }

  // Split into signed tokens while keeping leading sign
  const tokens: string[] = [];
  let current = '';
  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    if ((ch === '+' || ch === '-') && i > 0) {
      tokens.push(current);
      current = ch;
    } else {
      current += ch;
    }
  }
  if (current) {
    tokens.push(current);
  }

  const terms: ExpressionTerm[] = [];
  let totalDiceCount = 0;
  let totalModifier = 0;
  let hasKeepRule = false;
  let hasDiceTerm = false;

  for (const token of tokens) {
    if (token === '+' || token === '-') {
      return { ok: false, error: `Incomplete expression near "${token}".` };
    }

    const sign: 1 | -1 = token.startsWith('-') ? -1 : 1;
    const body = token.startsWith('+') || token.startsWith('-') ? token.slice(1) : token;

    if (!body) {
      return { ok: false, error: 'Incomplete term in dice expression.' };
    }

    if (body.includes('d')) {
      const match = /^(\d*)d(\d+)(?:(kh|kl)(\d+))?$/.exec(body);
      if (!match) {
        return { ok: false, error: `Invalid dice term "${body}". Try formats like 2d6, d100, or 4d6kh3.` };
      }

      const count = match[1] === '' ? 1 : Number.parseInt(match[1], 10);
      const sides = Number.parseInt(match[2], 10);
      const keepType = match[3] as 'kh' | 'kl' | undefined;
      const keepCount = match[4] ? Number.parseInt(match[4], 10) : undefined;

      if (count < 1 || count > MAX_DICE_PER_TERM) {
        return { ok: false, error: `Dice count must be between 1 and ${MAX_DICE_PER_TERM} (got ${count}).` };
      }
      if (sides < 2 || sides > MAX_DIE_SIDES) {
        return { ok: false, error: `Die sides must be between 2 and ${MAX_DIE_SIDES} (got d${sides}).` };
      }

      totalDiceCount += count;
      if (totalDiceCount > MAX_TOTAL_DICE) {
        return { ok: false, error: `Maximum ${MAX_TOTAL_DICE} dice per roll.` };
      }

      const diceTerm: DiceTerm = {
        type: 'dice',
        count,
        sides,
        sign,
      };

      if (keepType && keepCount !== undefined) {
        if (keepCount < 1 || keepCount > count) {
          return {
            ok: false,
            error: `Cannot keep ${keepCount} dice when rolling ${count}d${sides}.`,
          };
        }
        hasKeepRule = true;
        if (keepType === 'kh') {
          diceTerm.keepHighest = keepCount;
        } else {
          diceTerm.keepLowest = keepCount;
        }
      }

      hasDiceTerm = true;
      terms.push(diceTerm);
    } else {
      if (!/^\d+$/.test(body)) {
        return { ok: false, error: `Invalid modifier "${body}".` };
      }
      const mod = sign * Number.parseInt(body, 10);
      totalModifier += mod;
      terms.push({ type: 'modifier', value: mod });
    }
  }

  if (!hasDiceTerm) {
    return { ok: false, error: 'Include at least one die (for example, 1d20 or 2d6).' };
  }

  if (totalModifier < -1000 || totalModifier > 1000) {
    return { ok: false, error: 'Modifier must be between -1000 and +1000.' };
  }

  return {
    ok: true,
    value: {
      normalized: formatParsedExpression(terms),
      terms,
      totalModifier,
      hasKeepRule,
    },
  };
}

export function formatParsedExpression(terms: ExpressionTerm[]): string {
  const parts: string[] = [];
  for (const term of terms) {
    if (term.type === 'dice') {
      const prefix = term.sign === -1 ? '-' : parts.length > 0 ? '+' : '';
      const keepSuffix =
        term.keepHighest !== undefined
          ? `kh${term.keepHighest}`
          : term.keepLowest !== undefined
            ? `kl${term.keepLowest}`
            : '';
      parts.push(`${prefix}${term.count}d${term.sides}${keepSuffix}`);
    } else if (term.value !== 0) {
      parts.push(term.value > 0 ? (parts.length > 0 ? `+${term.value}` : `${term.value}`) : `${term.value}`);
    }
  }
  return parts.join('') || '0';
}

export function poolToNotation(pool: DicePool, modifier: number): string {
  const parts: string[] = [];
  for (const sides of STANDARD_DICE) {
    const count = pool[sides];
    if (count > 0) {
      parts.push(`${count}d${sides}`);
    }
  }

  if (parts.length === 0) {
    return '';
  }

  let result = parts.join('+');
  if (modifier > 0) {
    result += `+${modifier}`;
  } else if (modifier < 0) {
    result += `${modifier}`;
  }
  return result;
}

/**
 * Attempts to map a parsed expression back onto the standard dice tray + modifier + mode.
 * Returns null if the expression uses non-standard dice sides, subtracted dice terms, or custom keep rules
 * (except 2d20kh1 / 2d20kl1 which map cleanly to single-d20 Advantage / Disadvantage!).
 */
export function expressionToTrayState(
  parsed: ParsedExpression
): { pool: DicePool; modifier: number; mode: RollMode; exactPoolMatch: boolean } {
  const pool = createEmptyPool();
  const diceTerms = parsed.terms.filter((t): t is DiceTerm => t.type === 'dice');

  // Check if this is purely 2d20kh1 or 2d20kl1 (+ optional modifier)
  if (
    diceTerms.length === 1 &&
    diceTerms[0].sign === 1 &&
    diceTerms[0].count === 2 &&
    diceTerms[0].sides === 20 &&
    (diceTerms[0].keepHighest === 1 || diceTerms[0].keepLowest === 1)
  ) {
    pool[20] = 1;
    return {
      pool,
      modifier: clampModifier(parsed.totalModifier),
      mode: diceTerms[0].keepHighest === 1 ? 'advantage' : 'disadvantage',
      exactPoolMatch: true,
    };
  }

  let exactPoolMatch = true;
  for (const term of diceTerms) {
    if (term.sign === 1 && !term.keepHighest && !term.keepLowest && isStandardDie(term.sides)) {
      pool[term.sides] = Math.min(MAX_DICE_PER_TERM, pool[term.sides] + term.count);
    } else {
      exactPoolMatch = false;
      if (isStandardDie(term.sides) && term.sign === 1) {
        pool[term.sides] = Math.min(MAX_DICE_PER_TERM, pool[term.sides] + term.count);
      }
    }
  }

  if (parsed.totalModifier < MIN_MODIFIER || parsed.totalModifier > MAX_MODIFIER) {
    exactPoolMatch = false;
  }

  return {
    pool,
    modifier: clampModifier(parsed.totalModifier),
    mode: 'normal',
    exactPoolMatch,
  };
}

export function clampModifier(value: number): number {
  return Math.max(MIN_MODIFIER, Math.min(MAX_MODIFIER, value));
}

export function canUseAdvantageMode(pool: DicePool): boolean {
  const totalDice = STANDARD_DICE.reduce((sum, s) => sum + pool[s], 0);
  return totalDice === 1 && pool[20] === 1;
}

/**
 * Executes a roll from a parsed expression and optional single-d20 Advantage/Disadvantage mode.
 */
export function executeRoll(
  parsed: ParsedExpression,
  mode: RollMode = 'normal',
  dieRoller: (sides: number) => number = rollFairDie
): RollResult {
  const diceOutcomes: DieOutcome[] = [];
  let subtotal = 0;

  // Check if single d20 with advantage or disadvantage
  const diceTerms = parsed.terms.filter((t): t is DiceTerm => t.type === 'dice');
  const isSingleD20 =
    diceTerms.length === 1 &&
    diceTerms[0].count === 1 &&
    diceTerms[0].sides === 20 &&
    diceTerms[0].sign === 1 &&
    !diceTerms[0].keepHighest &&
    !diceTerms[0].keepLowest;

  const effectiveMode: RollMode = isSingleD20 ? mode : 'normal';

  if (isSingleD20 && (effectiveMode === 'advantage' || effectiveMode === 'disadvantage')) {
    const r1 = dieRoller(20);
    const r2 = dieRoller(20);
    const keepFirst = effectiveMode === 'advantage' ? r1 >= r2 : r1 <= r2;

    diceOutcomes.push({
      id: `d20-0`,
      sides: 20,
      value: r1,
      kept: keepFirst,
      sign: 1,
      isNat20: r1 === 20,
      isNat1: r1 === 1,
    });
    diceOutcomes.push({
      id: `d20-1`,
      sides: 20,
      value: r2,
      kept: !keepFirst,
      sign: 1,
      isNat20: r2 === 20,
      isNat1: r2 === 1,
    });

    subtotal = keepFirst ? r1 : r2;
  } else {
    let idx = 0;
    for (const term of parsed.terms) {
      if (term.type !== 'dice') continue;

      const rawRolls: { index: number; value: number }[] = [];
      for (let i = 0; i < term.count; i += 1) {
        rawRolls.push({ index: i, value: dieRoller(term.sides) });
      }

      const keptSet = new Set<number>();
      if (term.keepHighest !== undefined) {
        const sorted = [...rawRolls].sort((a, b) => b.value - a.value);
        for (let k = 0; k < term.keepHighest; k += 1) {
          keptSet.add(sorted[k].index);
        }
      } else if (term.keepLowest !== undefined) {
        const sorted = [...rawRolls].sort((a, b) => a.value - b.value);
        for (let k = 0; k < term.keepLowest; k += 1) {
          keptSet.add(sorted[k].index);
        }
      } else {
        for (const r of rawRolls) {
          keptSet.add(r.index);
        }
      }

      for (const r of rawRolls) {
        const kept = keptSet.has(r.index);
        if (kept) {
          subtotal += term.sign * r.value;
        }
        diceOutcomes.push({
          id: `d${term.sides}-${idx}`,
          sides: term.sides,
          value: r.value,
          kept,
          sign: term.sign,
          isNat20: term.sides === 20 && r.value === 20,
          isNat1: term.sides === 20 && r.value === 1,
        });
        idx += 1;
      }
    }
  }

  const modifier = parsed.totalModifier;
  const total = subtotal + modifier;
  const displayNotation =
    effectiveMode === 'advantage'
      ? `${parsed.normalized} (Adv)`
      : effectiveMode === 'disadvantage'
        ? `${parsed.normalized} (Dis)`
        : parsed.normalized;

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    notation: displayNotation,
    mode: effectiveMode,
    dice: diceOutcomes,
    subtotal,
    modifier,
    total,
    timestamp: Date.now(),
  };
}

export function computeSessionStats(history: RollResult[]): SessionStats {
  if (history.length === 0) {
    return {
      count: 0,
      average: 0,
      highest: null,
      lowest: null,
    };
  }

  let sum = 0;
  let highest = -Infinity;
  let lowest = Infinity;

  for (const item of history) {
    sum += item.total;
    if (item.total > highest) highest = item.total;
    if (item.total < lowest) lowest = item.total;
  }

  return {
    count: history.length,
    average: Number((sum / history.length).toFixed(1)),
    highest,
    lowest,
  };
}

export function formatRollCopyText(roll: RollResult): string {
  const faces = roll.dice
    .map((d) => {
      const val = d.sign === -1 ? `-${d.value}` : `${d.value}`;
      return d.kept ? val : `~${val}~`;
    })
    .join(', ');
  const modPart = roll.modifier > 0 ? ` + ${roll.modifier}` : roll.modifier < 0 ? ` - ${Math.abs(roll.modifier)}` : '';
  return `${roll.notation}: [${faces}]${modPart} = ${roll.total}`;
}
