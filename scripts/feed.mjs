// Turns feed/entries.json into an Atom feed, a JSON feed, the page at /feed/, the "Lately" list on the front page and the site map. Used by build.mjs.
import { promises as fs } from 'node:fs';
import path from 'node:path';
export const SITE = 'https://timelessp.github.io/'; const NAME = 'Timeless Prototype', ABOUT = 'New games, tools, novels, and machines that ought not to work.';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), id = (e) => `tag:timelessp.github.io,2026:${e.id}`, html = (e) => `<p><img src="${SITE}${e.image}" alt="${esc(e.alt)}"></p>${e.text.map((t) => `<p>${esc(t)}</p>`).join('')}<p><a href="${esc(e.url)}">${esc(e.title)}</a></p>`;

/** the entries, checked: a mistake in here would reach every reader, and readers don't forget */
export async function entries(root, now = Date.now()) { const list = JSON.parse(await fs.readFile(path.join(root, 'feed/entries.json'), 'utf8')), seen = new Set(); list.forEach((e, i) => { const bad = (m) => { throw new Error(`feed/entries.json, "${e.id ?? i}": ${m}`); }; for (const k of ['id', 'date', 'title', 'url', 'image', 'alt']) if (typeof e[k] !== 'string' || !e[k].trim()) bad(`${k} is missing`); if (!Array.isArray(e.text) || !e.text.length) bad('text is missing');
    if (!/^[a-z0-9-]+$/.test(e.id)) bad('an id has small letters, digits and hyphens'); if (seen.has(e.id)) bad('this id is there twice'); seen.add(e.id); for (const d of [e.date, e.updated ?? e.date]) { if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(d) || Number.isNaN(Date.parse(d))) bad(`${d} is not a date like 2026-12-27T08:00:00Z`); if (Date.parse(d) > now + 36e5) bad(`${d} is in the future`); } if (!/^https:\/\//.test(e.url)) bad('url has to start with https://'); if (i && Date.parse(list[i - 1].date) < Date.parse(e.date)) bad('the newest entry goes first'); });
  for (const e of list) await fs.access(path.join(root, e.image)).catch(() => { throw new Error(`feed/entries.json, "${e.id}": there is no ${e.image}`); }); return list; }

const latest = (l) => l.map((e) => e.updated ?? e.date).sort().at(-1);
export const atom = (l) => `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en-GB">
  <title>${NAME}</title>
  <subtitle>${ABOUT}</subtitle>
  <id>${SITE}</id>
  <link rel="self" type="application/atom+xml" href="${SITE}feed.xml"/>
  <link rel="alternate" type="text/html" href="${SITE}"/>
  <updated>${latest(l)}</updated>
  <author><name>${NAME}</name><uri>${SITE}</uri></author>
  <icon>${SITE}assets/img/icon-180.png</icon>
${l.map((e) => `  <entry>
    <title>${esc(e.title)}</title>
    <id>${id(e)}</id>
    <link rel="alternate" type="text/html" href="${esc(e.url)}"/>
    <published>${e.date}</published>
    <updated>${e.updated ?? e.date}</updated>
    <summary>${esc(e.text[0])}</summary>
    <content type="html">${esc(html(e))}</content>
  </entry>`).join('\n')}
</feed>
`;
export const json = (l) => `${JSON.stringify({ version: 'https://jsonfeed.org/version/1.1', title: NAME, description: ABOUT, home_page_url: SITE, feed_url: `${SITE}feed.json`, language: 'en-GB', icon: `${SITE}assets/img/icon-180.png`, authors: [{ name: NAME, url: SITE }], items: l.map((e) => ({ id: id(e), url: e.url, title: e.title, summary: e.text[0], content_html: html(e), image: SITE + e.image, date_published: e.date, date_modified: e.updated ?? e.date })) }, null, 2)}\n`;
const local = (u) => u.startsWith(SITE) ? u.slice(SITE.length - 1) : u;
export const lately = (l, n = 4) => l.slice(0, n).map((e) => `<li><time datetime="${e.date}">${day(e.date)}</time><a href="${esc(local(e.url) === '/' ? '#home' : local(e.url))}">${esc(e.title)}</a></li>`).join('\n        ');
export const list = (l) => l.map((e) => `<article id="${e.id}"><img src="../${e.image}" alt="${esc(e.alt)}" loading="lazy"><div><time datetime="${e.date}">${day(e.date)}</time><h2><a href="${esc(local(e.url))}">${esc(e.title)}</a></h2>${e.text.map((t) => `<p>${esc(t)}</p>`).join('')}</div></article>`).join('\n');
export const sitemap = (page, l) => { const own = [...page.matchAll(/<a\b[^>]*\bhref="(\/[^"#]*)"/g)].map((m) => m[1]), all = [...new Set(['/', '/feed/', ...own])]; return `<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((u) => `  <url><loc>${new URL(u, SITE).href}</loc>${u === '/' || u === '/feed/' ? `<lastmod>${latest(l)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`; };
