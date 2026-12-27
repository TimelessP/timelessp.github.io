// Takes what the meadow draws from the projects themselves, expected next to this one:  npm run facts
//   Liminal's letters (strokes on a skeleton) and its cities, and how many words each chapter of the Ecliptix novels has.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), near = (...p) => fs.readFileSync(path.join(root, '..', ...p), 'utf8');

const letters = {}; let now = null; for (const raw of near('watchyliminal', 'assets/fonts/liminal.glyphs').split('\n')) { const line = raw.trimEnd(), head = line.match(/^\[(.+?)\] w=([\d.]+)(?: when=(\w+))?/); if (/^#/.test(line) || !line.trim()) continue;
  if (head) { const ch = head[1] === 'space' ? ' ' : head[1]; if (ch.length > 1) throw new Error(`what is ${line}?`); now = letters[ch + (head[3] ? `/${head[3]}` : '')] = [+head[2], []]; continue; }
  const w = line.trim().split(/\s+/), nums = (s) => s.replace('!', '').split(',').map(Number); if (w[0] === 'dot') now[1].push(['.', ...nums(w[1])]); else if (w[0] === 'ring') { const [a, b] = nums(w[1]), [c, d] = nums(w[2]); now[1].push(['o', a, b, 0, c, b, 0, c, d, 0, a, d, 0]); } else { const shut = w.at(-1) === 'close'; now[1].push([shut ? 'o' : '-', ...(shut ? w.slice(0, -1) : w).flatMap((p) => [...nums(p), p.endsWith('!') ? 1 : 0])]); } }
const cities = {}; for (const m of near('watchyliminal', 'src/generated/zones.cpp').matchAll(/\{"([^"]+)", "([^"]+)", "[^"]*", (-?[\d.]+)f, (-?[\d.]+)f\}/g)) cities[m[2]] = [m[1], +(+m[3]).toFixed(2), +(+m[4]).toFixed(2)];
const chapters = [['ecliptix-book-one', 'Ecliptix_Book_One_Full_v2.md'], ['ecliptix-book-two', 'FULL_MANUSCRIPT.md'], ['ecliptix-book-three', 'FULL_MANUSCRIPT.md']].map((p) => near(...p).split(/^## Chapter .*$/m).slice(1).map((t) => t.replace(/^# .*$/gm, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length));
if (Object.keys(cities).length < 60 || !letters['8'] || chapters.some((c) => c.length !== 8)) throw new Error('This does not look like what the meadow expects. Has something moved?');
fs.writeFileSync(path.join(root, 'assets/js/facts.js'), `// Taken by scripts/take-facts.mjs. Don't edit it here: change it in its own project, and take it again.\n// Liminal's letters: [width, strokes]. A stroke is '-' open, 'o' closed or '.' a dot, then x, y and 1 for a sharp corner. "S/small" is for small sizes.\nexport const LETTERS = ${JSON.stringify(letters)};\n// Liminal's cities by time zone: name, latitude, longitude\nexport const CITIES = ${JSON.stringify(cities)};\n// words in each chapter of the Ecliptix novels\nexport const CHAPTERS = ${JSON.stringify(chapters)};\n`);
console.log(`${Object.keys(letters).length} letters, ${Object.keys(cities).length} cities, chapters of ${chapters.map((c) => c.join(' ')).join(' | ')} words`);
