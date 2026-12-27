// Is the big watch right? Compared with Liminal's own screenshots, and with what almanacs say.  npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { wall, week, sun } from '../assets/js/liminal.js';
import { CITIES, CHAPTERS, LETTERS } from '../assets/js/facts.js';
const at = (zone, t) => { const w = wall(Date.parse(t), zone); return [w, sun(...CITIES[zone].slice(1), w)]; }, near = (m, h, min) => assert.ok(Math.abs(m - h * 60 - min) <= 2, `${Math.floor(m / 60)}:${Math.round(m % 60)} instead of ${h}:${min}`);
test('London on 4 December 2026, as in the screenshots of Liminal', () => { const [w, s] = at('Europe/London', '2026-12-04T22:47:00Z'); assert.deepEqual([w.h, w.min, w.wd, week(w.y, w.m, w.d)], [22, 47, 5, 49]); near(s[0], 7, 47); near(s[1], 15, 53); });
test('Tokyo at midsummer, and summer time in New York', () => { const [w, s] = at('Asia/Tokyo', '2026-06-21T03:00:00Z'); assert.equal(w.ahead, 540); near(s[0], 4, 26); near(s[1], 19, 0); assert.equal(wall(Date.parse('2026-07-01T12:00:00Z'), 'America/New_York').ahead, -240); assert.equal(wall(Date.parse('2026-12-01T12:00:00Z'), 'America/New_York').ahead, -300); });
test('no sunrise in a polar night', () => { assert.equal(sun(78.2, 15.6, wall(Date.parse('2026-12-21T12:00:00Z'), 'Europe/Oslo')), null); });
test('weeks at the edges of a year', () => { assert.equal(week(2026, 1, 1), 1); assert.equal(week(2027, 1, 1), 53); assert.equal(week(2024, 12, 30), 1); });
test('what the page says about the books is so', () => { assert.ok(CHAPTERS.length === 3 && CHAPTERS.every((c) => c.length === 8)); assert.equal(Math.max(...CHAPTERS.flat()), 4180); });
test('every sign on the watch has a letter', () => { for (const c of new Set([...'SUNMONTUEWEDTHUFRISATJANUARYFEBRUARYMARCHAPRILJULYAUGUSTSEPTEMBEROCTOBERNOVEMBERDECEMBER0123456789:-+ STEPSWEATHERSUNRISESUNSETWEEKHOME', ...Object.values(CITIES).map((c) => c[0]).join('')])) assert.ok(LETTERS[c], c); });
