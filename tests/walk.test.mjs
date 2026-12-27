// Does the drawing's Klomper still do what the page says it does?  npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { SIDE, swings } from '../assets/js/klomper-side.js';
const S = SIDE.S, go = (set, secs = 24) => { S.SUB = 12; Object.assign(S.set, { pace: 8, helium: 100, rope: 4.3 }, set); SIDE.start(); let g = 0; const d = SIDE.dist, n = secs * 60; for (let i = 0; i < n; i++) { SIDE.step(); g += S.feet.reduce((a, f) => a + f.load, 0) / 9.81; } return { speed: (SIDE.dist - d) / secs, ground: g / n }; };
test('as it comes it walks forwards, and the ground carries what the air does not', () => { const r = go({}), k = SIDE.picture().kg; assert.ok(r.speed > .25 && r.speed < .65, `${r.speed}`); const rest = k.skin + k.deck + k.pilot + k.ropes + k.feet - k.lift; assert.ok(Math.abs(rest - r.ground) < 6, `${rest} kg left over, ${r.ground} kg on the ground`); });
test('hurried, it walks backwards, and the wizard keeps it from spinning', () => { assert.ok(swings(12, 4.3) < 1.28); const r = go({ pace: 12 }); assert.ok(r.speed < -.12, `${r.speed}`); const q = go({ pace: 14 }, 50); assert.ok(q.speed < -.3, `${q.speed}`); assert.ok(Math.abs(SIDE.head) < 1.2, `turned ${SIDE.head * 57.3} degrees`); });
test('a shorter rope stands the same hurry', () => { assert.ok(swings(12, 2.5) > 1.39); const r = go({ pace: 12, rope: 2.5 }); assert.ok(r.speed > .3, `${r.speed}`); });
