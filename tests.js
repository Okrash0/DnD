'use strict';

// ─── Inline copies of pure logic (no DOM dependency) ─────────────────────────

function generateRolls(sides, count) {
  const rolls = [];
  for (let i = 0; i < count; i++) {
    rolls.push(Math.floor(Math.random() * sides) + 1);
  }
  return rolls;
}

function sumRolls(rolls) {
  return rolls.reduce((total, val) => total + val, 0);
}

function formatResult(rolls) {
  if (rolls.length === 1) return String(rolls[0]);
  return `${rolls.join(',')}=${sumRolls(rolls)}`;
}

// ─── Minimal test framework ───────────────────────────────────────────────────

let passed = 0;
let failed = 0;

function assert(condition, message) {
  const li = document.createElement('li');
  if (condition) {
    passed++;
    li.textContent = `✓ ${message}`;
    li.className = 'pass';
  } else {
    failed++;
    li.textContent = `✗ ${message}`;
    li.className = 'fail';
  }
  document.getElementById('results').appendChild(li);
}

// ─── Tests ────────────────────────────────────────────────────────────────────

function runTests() {
  // generateRolls — count
  const SIDES = [4, 6, 8, 10, 12, 20];
  const COUNTS = [1, 3, 5, 10, 20];

  for (const sides of SIDES) {
    for (const count of COUNTS) {
      const rolls = generateRolls(sides, count);
      assert(rolls.length === count,
        `generateRolls(d${sides}, ${count}) returns exactly ${count} value(s)`);
    }
  }

  // generateRolls — range
  for (const sides of SIDES) {
    // Run 100 rolls to catch out-of-range values
    const rolls = generateRolls(sides, 100);
    const inRange = rolls.every(r => r >= 1 && r <= sides);
    assert(inRange, `generateRolls(d${sides}, 100) all values in [1, ${sides}]`);
  }

  // generateRolls — returns integers
  for (const sides of SIDES) {
    const rolls = generateRolls(sides, 10);
    assert(rolls.every(r => Number.isInteger(r)),
      `generateRolls(d${sides}) returns integers only`);
  }

  // sumRolls — basic arithmetic
  assert(sumRolls([1, 2, 3])       === 6,  'sumRolls([1,2,3]) === 6');
  assert(sumRolls([20])            === 20, 'sumRolls([20]) === 20');
  assert(sumRolls([1, 1, 1, 1])   === 4,  'sumRolls([1,1,1,1]) === 4');
  assert(sumRolls([6, 6, 6])      === 18, 'sumRolls([6,6,6]) === 18');
  assert(sumRolls([0])            === 0,  'sumRolls([0]) === 0');

  // sumRolls — matches manual reduce
  for (const sides of SIDES) {
    const rolls = generateRolls(sides, 10);
    const manual = rolls.reduce((a, b) => a + b, 0);
    assert(sumRolls(rolls) === manual,
      `sumRolls matches manual reduce for d${sides}`);
  }

  // formatResult — single roll: just the number
  assert(formatResult([1])   === '1',  'formatResult([1]) === "1"');
  assert(formatResult([20])  === '20', 'formatResult([20]) === "20"');
  assert(formatResult([7])   === '7',  'formatResult([7]) === "7"');

  // formatResult — multiple rolls: list=sum
  assert(formatResult([1, 2, 3])   === '1,2,3=6',    'formatResult([1,2,3]) === "1,2,3=6"');
  assert(formatResult([6, 6])      === '6,6=12',     'formatResult([6,6]) === "6,6=12"');
  assert(formatResult([10, 5, 3])  === '10,5,3=18',  'formatResult([10,5,3]) === "10,5,3=18"');

  // formatResult — sum matches sumRolls
  for (const sides of SIDES) {
    const rolls = generateRolls(sides, 5);
    const result = formatResult(rolls);
    const expectedSum = sumRolls(rolls);
    const parts = result.split('=');
    const parsedSum = parseInt(parts[parts.length - 1], 10);
    assert(parsedSum === expectedSum,
      `formatResult sum is correct for d${sides} × 5`);
  }

  // ─── Summary ─────────────────────────────────────────────────────────────
  const summary = document.getElementById('summary');
  summary.textContent = `${passed} passed, ${failed} failed`;
  summary.className = failed === 0 ? 'all-pass' : 'has-fail';
}

document.addEventListener('DOMContentLoaded', runTests);
