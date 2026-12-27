// Runs the Klomper in its worker, and connects its sliders. It only runs while somebody can see it, thirty pictures a second at most.
//   A slider is a label with data-dial="pace | helium | rope", an <input> and an <output>. There can be several for the same thing: they move together.
import { $, playing, still } from './site.js';
export const MINUS = (v, n) => v.toFixed(n).replace('-', '\u2212').replace(/^\u2212(0\.0+)$/, '$1');
export const RUN = { set: { pace: 8, helium: 100, rope: 4.3 }, F: null, on: !still.matches, waiting: true, dead: false, last: 0, told: 0, changed: 0, wanted: () => true, then: () => {},
  unit: { pace: (v) => `${v} turns a minute`, helium: (v) => `${v}%`, rope: (v) => `${v.toFixed(1)} m` },
  /** wanted: can anybody see it now?  then: what to do with a new picture */
  boot(wanted, then) { this.wanted = wanted; this.then = then; this.dials = [...document.querySelectorAll('[data-dial]')].map((l) => ({ k: l.dataset.dial, s: l.querySelector('input'), o: l.querySelector('output') }));
    for (const { k, s } of this.dials) { s.addEventListener('input', () => { this.set[k] = +s.value; this.changed = performance.now(); this.show(); this.w?.postMessage({ set: this.set }); }); } this.show();
    $('play').addEventListener('click', () => { this.on = !this.on; this.button(); this.say(); this.wake(); }); this.button(); document.addEventListener('visibilitychange', () => this.wake()); },
  show() { for (const { k, s, o } of this.dials) { const t = this.unit[k](this.set[k]); if (+s.value !== this.set[k]) s.value = this.set[k]; o.textContent = t; s.setAttribute('aria-valuetext', t); } },
  /** fetches the physics and puts the machine on the grass. Once is enough, and nobody pays for it before they come near */
  start() { if (this.w || this.dead) return; try { this.w = new Worker(new URL('./klomper-worker.js', import.meta.url), { type: 'module' }); this.w.onmessage = ({ data }) => { this.F = data; this.waiting = false; this.then(data); this.say(); }; this.w.onerror = () => this.fail(); this.w.postMessage({ set: this.set, start: true }); this.changed = performance.now(); } catch { this.fail(); } },
  fail() { this.dead = true; this.on = false; $('now').textContent = 'This browser can\u2019t run the physics here. The 3D version may still work.'; $('play').disabled = true; },
  button() { playing($('play'), this.on, 'the walk'); },
  say() { const F = this.F, t = performance.now(); if (!F || this.dead || (this.on && t - this.told < 400)) return; this.told = t; const v = F.speed; $('now').textContent = !this.on ? 'Standing still in time' : F.slow ? 'Your device needs longer for this, so the clock runs slower' : v === null || t - this.changed < 3500 ? 'Finding its feet' : v > .05 ? `Forwards, ${MINUS(v, 2)} m/s` : v < -.05 ? `Backwards, ${MINUS(-v, 2)} m/s` : 'Getting nowhere'; },
  awake() { return this.on && !this.dead && !document.hidden && this.wanted(); },
  wake() { if (!this.awake() || this.raf) return; this.start(); this.last = performance.now(); this.raf = requestAnimationFrame((t) => this.tick(t)); },
  tick(t) { this.raf = 0; if (!this.awake()) return; if (!this.waiting && t - this.last >= 31) { this.w.postMessage({ dt: (t - this.last) / 1000 }); this.waiting = true; this.last = t; } this.raf = requestAnimationFrame((q) => this.tick(q)); },
};
