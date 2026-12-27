// What the pages share: small tools, what is remembered, and light or dark.
export const $ = (id) => document.getElementById(id), root = document.documentElement, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const SVG = (tag, at, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in at) e.setAttribute(k, at[k]); if (text !== undefined) e.textContent = text; return e; };
export const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
export const still = matchMedia('(prefers-reduced-motion: reduce)');

/** Every app at this address shares one storage, so all keys start with home/. `here` is for this tab only. */
const store = (box) => ({ get: (k) => { try { return box().getItem(`home/${k}`); } catch { return null; } }, set: (k, v) => { try { v === null ? box().removeItem(`home/${k}`) : box().setItem(`home/${k}`, v); } catch { /* it forgets, and works all the same */ } } });
export const STORE = store(() => localStorage), HERE = store(() => sessionStorage);

/** light, dark, or as the device. `ink` has the colours of the page, for whoever draws on a canvas */
export const THEME = { at: ['auto', 'light', 'dark'], says: { auto: 'as your device', light: 'light', dark: 'dark' }, ink: {}, now: root.dataset.theme || 'auto', then: [],
  icon: { auto: '<path d="M4 5h16v11H4zM9 20h6"/>', light: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>', dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>' },
  dark: () => root.dataset.theme === 'dark' || (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches),
  show() { const b = $('theme'), t = `Colours: ${this.says[this.now]}`; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${this.icon[this.now]}</svg>`; b.setAttribute('aria-label', t); b.title = t; if (this.now === 'auto') delete root.dataset.theme; else root.dataset.theme = this.now; const s = getComputedStyle(root);
    for (const k of ['air', 'air-low', 'ink', 'soft', 'delft', 'tulip', 'marigold', 'meadow', 'meadow-far', 'hull', 'hull-low', 'water', 'earth', 'on-earth', 'on-earth-soft', 'earth-line', 'card']) this.ink[k] = s.getPropertyValue(`--${k}`).trim(); document.querySelector('meta[name=theme-color]').content = this.ink.air; for (const f of this.then) f(); },
  boot(...then) { this.then = then; this.show(); $('theme').addEventListener('click', () => { this.now = this.at[(this.at.indexOf(this.now) + 1) % 3]; STORE.set('theme', this.now === 'auto' ? null : this.now); this.show(); }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => this.show()); } };

/** makes a canvas as sharp as the screen, and says how big it is */
export const fit = (cv) => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return { W: r.width, H: r.height, d }; };
/** what a play button shows and says */
export const playing = (b, on, what) => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l11 7-11 7z'}"/></svg>`; b.setAttribute('aria-label', on ? `Pause ${what}` : `Start ${what}`); };
