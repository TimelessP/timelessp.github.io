// The feeds: right in form, and the same in both kinds
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as feed from '../scripts/feed.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), list = await feed.entries(root), nasty = [{ ...list[0], id: 'nasty', title: 'Tom & Jerry <script> "x"', text: ['1 < 2 & 3'] }];
test('both feeds carry the same entries', () => { const a = feed.atom(list), j = JSON.parse(feed.json(list)), ids = [...a.matchAll(/<entry>[\s\S]*?<id>([^<]+)/g)].map((m) => m[1]); assert.deepEqual(ids, j.items.map((i) => i.id)); assert.equal(new Set(ids).size, list.length); assert.equal(a.match(/<updated>([^<]+)/)[1], list.map((e) => e.updated ?? e.date).sort().at(-1)); });
test('awkward characters do no harm', () => { const a = feed.atom(nasty); assert.ok(a.includes('<title>Tom &amp; Jerry &lt;script&gt; &quot;x&quot;</title>')); assert.ok(!/<script>/.test(a)); assert.ok(!/<script>/.test(feed.list(nasty) + feed.lately(nasty))); assert.ok(a.includes('1 &amp;lt; 2 &amp;amp; 3'), 'html inside xml is escaped twice'); });
test('pictures in the feeds have a full address', () => { for (const i of JSON.parse(feed.json(list)).items) { assert.match(i.image, /^https:\/\//); assert.ok(!/src="(?!https:)/.test(i.content_html)); } });
