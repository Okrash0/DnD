'use strict';

// ─── Pure logic (no DOM, fully testable) ────────────────────────────────────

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

// ─── Constants ───────────────────────────────────────────────────────────────

const RAINBOW_GRADIENT = 'linear-gradient(to right, orange, yellow, green, cyan, blue, violet)';
const DICE_TYPES = [4, 6, 8, 10, 12, 20];

const audio = new Audio('Mushroomparty2k18.mp3');

// ─── DOM helpers ─────────────────────────────────────────────────────────────

function getAmount() {
  return parseInt(document.getElementById('amount').value, 10);
}

function rollDice(sides) {
  const amount = getAmount();
  const rolls = generateRolls(sides, amount);
  const resultEl = document.getElementById(`dice${sides}`);

  if (sides === 20) {
    const buttEl = document.getElementById('butt20');
    const lastRoll = rolls[amount - 1];

    if (lastRoll === 20) {
      buttEl.style.background = RAINBOW_GRADIENT;
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } else {
      buttEl.style.background = 'transparent';
    }

    resultEl.style.color = lastRoll === 1 ? 'red' : '';
  }

  resultEl.textContent = formatResult(rolls);
}

function d20() { rollDice(20); }
function d12() { rollDice(12); }
function d10() { rollDice(10); }
function d8()  { rollDice(8); }
function d6()  { rollDice(6); }
function d4()  { rollDice(4); }

function clearAll() {
  DICE_TYPES.forEach(sides => {
    const el = document.getElementById(`dice${sides}`);
    if (el) {
      el.textContent = '0';
      el.style.color = '';
    }
  });
  const butt20 = document.getElementById('butt20');
  if (butt20) butt20.style.background = 'transparent';
  audio.pause();
  audio.currentTime = 0;
}

function closeTheme() {
  const changeEl = document.getElementById('change');
  if (changeEl) changeEl.style.display = 'none';
}

// ─── Keyboard shortcuts ───────────────────────────────────────────────────────
// Enter/q/w/e/r/t  → roll d20/d12/d10/d8/d6/d4
// 1–9 / 0          → set dice quantity (0 = 10)
// Space            → clear all results
// Shift+]  (})     → switch background to pink
// Shift+'  (")     → open easter egg

const KEY_ACTIONS = {
  Enter : d20,
  q     : d12,
  w     : d10,
  e     : d8,
  r     : d6,
  t     : d4,
  '}'   : () => { document.body.style.background = '#FF69B4'; },
  '"'   : () => { window.open('https://okrash0.github.io/Trex/index.html'); },
};

function handleKeydown(event) {
  const { key } = event;

  if (key === ' ') {
    event.preventDefault();
    clearAll();
    return;
  }

  if (key >= '1' && key <= '9') {
    document.getElementById('amount').value = key;
    return;
  }

  if (key === '0') {
    document.getElementById('amount').value = '10';
    return;
  }

  const action = KEY_ACTIONS[key];
  if (action) action();
}

addEventListener('keydown', handleKeydown);
