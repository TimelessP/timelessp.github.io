// Builds dist/: the page, its pictures and scripts, and the letters from node_modules. package.json holds the one and only version number.
//   node scripts/build.mjs          build
//   node scripts/build.mjs --clean  remove dist/
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as feed from './feed.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dist = path.join(root, 'dist'); await fs.rm(dist, { recursive: true, force: true }); if (process.argv.includes('--clean')) { console.log('Removed dist/'); process.exit(0); }
const { version } = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8')); await fs.mkdir(dist, { recursive: true }); for (const f of ['404.html', 'robots.txt', 'LICENSE']) await fs.copyFile(path.join(root, f), path.join(dist, f)); await fs.cp(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });
// the feeds, the page about them, and the front page with its latest news
const news = await feed.entries(root), front = await fs.readFile(path.join(root, 'index.html'), 'utf8'), about = await fs.readFile(path.join(root, 'feed/index.html'), 'utf8'), put = (s, mark, by) => { if (s.split(mark).length !== 2) throw new Error(`${mark} should be there exactly once`); return s.replace(mark, () => by); };
await fs.mkdir(path.join(dist, 'feed'), { recursive: true }); for (const [f, s] of [['index.html', put(front, '<!--LATELY-->', feed.lately(news))], ['feed/index.html', put(put(about, '<!--ENTRIES-->', feed.list(news)), 'WOVEN', front.match(/<path id="woven" d="([^"]+)"/)[1])], ['feed.xml', feed.atom(news)], ['feed.json', feed.json(news)], ['sitemap.xml', feed.sitemap(front, news)]]) await fs.writeFile(path.join(dist, f), s);
const FONTS = [['bricolage-grotesque', 'bricolage-grotesque-latin-standard-normal.woff2'], ['atkinson-hyperlegible-next', 'atkinson-hyperlegible-next-latin-wght-normal.woff2']]; await fs.mkdir(path.join(dist, 'assets/fonts'), { recursive: true });
for (const [pkg, file] of FONTS) { const from = path.join(root, 'node_modules/@fontsource-variable', pkg); for (const [a, b] of [[`files/${file}`, file], ['LICENSE', `${pkg}-LICENSE.txt`]]) await fs.copyFile(path.join(from, a), path.join(dist, 'assets/fonts', b)).catch(() => { throw new Error(`${path.join(from, a)} is missing: run npm install first`); }); }
// the promises of this page: it loads nothing from anybody else, it has every file it asks for, and it never installs a service worker, which would answer for every app under this address
let files = 0; for (const page of ['index.html', 'feed/index.html', '404.html']) { const s = await fs.readFile(path.join(dist, page), 'utf8'), asks = [...s.matchAll(/(?:\bsrc=|\bimport\(|\burl\(|new Worker\(|<link\b(?![^>]*\brel="(?:me|canonical)")[^>]*\bhref=)\s*["']([^"']+)/g)].map((m) => m[1]); for (const u of asks) { if (/^(https?:)?\/\//.test(u)) throw new Error(`${page} loads from elsewhere: ${u}`); await fs.access(path.join(dist, path.dirname(page), u)).catch(() => { throw new Error(`${page} asks for ${u}, which isn't there`); }); files++; } if (s.includes('serviceWorker')) throw new Error(`${page} has a service worker. Not at this address: see AGENTS.md`); }
console.log(`Built the front page v${version}, ${files} files asked for and found, ${news.length} entries in the feed`);
