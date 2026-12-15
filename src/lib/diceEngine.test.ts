import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseDiceNotation,
  executeRoll,
  poolToNotation,
  expressionToTrayState,
  createEmptyPool,
  computeSessionStats,
  rollFairDie,
} from './diceEngine';

test('parseDiceNotation parses standard, keep, shorthand, and mixed expressions', () => {
  const simple = parseDiceNotation('2d6+3');
  assert.equal(simple.ok, true);
  if (simple.ok) {
    assert.equal(simple.value.normalized, '2d6+3');
    assert.equal(simple.value.totalModifier, 3);
  }

  const shorthand = parseDiceNotation('d100');
  assert.equal(shorthand.ok, true);
  if (shorthand.ok) {
    assert.equal(shorthand.value.normalized, '1d100');
    assert.equal(shorthand.value.totalModifier, 0);
  }

  const keepHigh = parseDiceNotation(' 4D6KH3 ');
  assert.equal(keepHigh.ok, true);
  if (keepHigh.ok) {
    assert.equal(keepHigh.value.normalized, '4d6kh3');
    assert.equal(keepHigh.value.hasKeepRule, true);
  }

  const mixed = parseDiceNotation('1d8+2d6+2');
  assert.equal(mixed.ok, true);
  if (mixed.ok) {
    assert.equal(mixed.value.normalized, '1d8+2d6+2');
    assert.equal(mixed.value.totalModifier, 2);
  }

  const negativeMod = parseDiceNotation('1d20-2');
  assert.equal(negativeMod.ok, true);
  if (negativeMod.ok) {
    assert.equal(negativeMod.value.normalized, '1d20-2');
    assert.equal(negativeMod.value.totalModifier, -2);
  }
});

test('parseDiceNotation rejects invalid notation with descriptive errors', () => {
  assert.equal(parseDiceNotation('').ok, false);
  assert.equal(parseDiceNotation('abc').ok, false);
  assert.equal(parseDiceNotation('0d6').ok, false);
  assert.equal(parseDiceNotation('2d1').ok, false);
  assert.equal(parseDiceNotation('4d6kh5').ok, false);
  assert.equal(parseDiceNotation('2d6+').ok, false);
  assert.equal(parseDiceNotation('+5').ok, false);
  assert.equal(parseDiceNotation('101d6').ok, false);
});

test('executeRoll handles keep highest, keep lowest, and Advantage/Disadvantage accurately', () => {
  // Deterministic roller sequence for 4d6kh3: [2, 6, 4, 5] -> keeps 6, 4, 5 = 15
  const parsed4d6 = parseDiceNotation('4d6kh3');
  assert.equal(parsed4d6.ok, true);
  if (parsed4d6.ok) {
    const seq = [2, 6, 4, 5];
    let idx = 0;
    const result = executeRoll(parsed4d6.value, 'normal', () => seq[idx++]);
    assert.equal(result.subtotal, 15);
    assert.equal(result.total, 15);
    assert.equal(result.dice.filter((d) => d.kept).length, 3);
    assert.equal(result.dice.filter((d) => !d.kept)[0].value, 2);
  }

  // Single d20 Advantage: rolls [4, 20] -> keeps 20, nat20 true, dropped 4
  const parsedD20 = parseDiceNotation('1d20+5');
  assert.equal(parsedD20.ok, true);
  if (parsedD20.ok) {
    const seq = [4, 20];
    let idx = 0;
    const adv = executeRoll(parsedD20.value, 'advantage', () => seq[idx++]);
    assert.equal(adv.dice.length, 2);
    assert.equal(adv.subtotal, 20);
    assert.equal(adv.total, 25);
    assert.equal(adv.dice[0].kept, false);
    assert.equal(adv.dice[1].kept, true);
    assert.equal(adv.dice[1].isNat20, true);
  }

  // Single d20 Disadvantage: rolls [18, 1] -> keeps 1, nat1 true
  if (parsedD20.ok) {
    const seq = [18, 1];
    let idx = 0;
    const dis = executeRoll(parsedD20.value, 'disadvantage', () => seq[idx++]);
    assert.equal(dis.subtotal, 1);
    assert.equal(dis.total, 6);
    assert.equal(dis.dice[0].kept, false);
    assert.equal(dis.dice[1].kept, true);
    assert.equal(dis.dice[1].isNat1, true);
  }
});

test('poolToNotation and expressionToTrayState round-trip cleanly', () => {
  const pool = createEmptyPool();
  pool[6] = 2;
  pool[8] = 1;
  const notation = poolToNotation(pool, 3);
  assert.equal(notation, '2d6+1d8+3');

  const parsed = parseDiceNotation(notation);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    const tray = expressionToTrayState(parsed.value);
    assert.equal(tray.pool[6], 2);
    assert.equal(tray.pool[8], 1);
    assert.equal(tray.modifier, 3);
    assert.equal(tray.mode, 'normal');
    assert.equal(tray.exactPoolMatch, true);
  }

  // 2d20kl1 maps to single d20 disadvantage
  const parsedDis = parseDiceNotation('2d20kl1+4');
  assert.equal(parsedDis.ok, true);
  if (parsedDis.ok) {
    const tray = expressionToTrayState(parsedDis.value);
    assert.equal(tray.pool[20], 1);
    assert.equal(tray.modifier, 4);
    assert.equal(tray.mode, 'disadvantage');
  }
});

test('rollFairDie uses rejection sampling without modulo bias', () => {
  // For sides=6, limit = 2^32 - (2^32 % 6) = 4294967296 - 4 = 4294967292.
  // First sample 4294967295 (>= limit) must be rejected; second sample 5 -> (5 % 6) + 1 = 6.
  const samples = [4294967295, 5];
  let i = 0;
  const result = rollFairDie(6, (arr) => {
    arr[0] = samples[i++];
    return arr;
  });
  assert.equal(i, 2);
  assert.equal(result, 6);
});

test('computeSessionStats computes accurate count, average, highest, and lowest', () => {
  const empty = computeSessionStats([]);
  assert.deepEqual(empty, { count: 0, average: 0, highest: null, lowest: null });

  const stats = computeSessionStats([
    { id: '1', notation: '1d20', mode: 'normal', dice: [], subtotal: 10, modifier: 0, total: 10, timestamp: 1 },
    { id: '2', notation: '1d20', mode: 'normal', dice: [], subtotal: 20, modifier: 0, total: 20, timestamp: 2 },
    { id: '3', notation: '1d20', mode: 'normal', dice: [], subtotal: 5, modifier: 0, total: 5, timestamp: 3 },
  ]);
  assert.equal(stats.count, 3);
  assert.equal(stats.average, 11.7);
  assert.equal(stats.highest, 20);
  assert.equal(stats.lowest, 5);
});
