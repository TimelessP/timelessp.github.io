# Working on the front page of Timeless Prototype

The front page is `index.html`, with an index of its sections in the first comment. `README.md` has the commands. This file has what you
can't guess from the code.

## Never do these

- **No service worker.** This page sits at the root of `timelessp.github.io`. A worker here would also answer for `/idlegames/`,
  `/klomper/`, `/soccer/` and every other app at this address. The build refuses one.
- **Never widen the scope in `manifest.webmanifest`.** It is `/index.html`, and that is on purpose: with `/` this page, installed as an app, would
  also cover Idle Games and all its neighbours. The manifest is there for the name: without it, browsers called the app "Idle Games" when it was
  installed from that place. The build checks it.
- **Don't touch storage that isn't ours.** All those apps share one localStorage, IndexedDB and Cache Storage. This page
  uses keys that start with `home/`, and nothing else.
- **Nothing from another site:** no CDN, no fonts, no counting of visitors. The page says so to its readers.
- **Don't edit `assets/js/klomper-physics.js`.** `npm run physics` takes it from the Klomper repo, expected next to this one.
  Change it there, take it again, and run `npm test`.
- **Don't edit `assets/js/facts.js`** either. `npm run facts` takes the letters and cities from Liminal, and the lengths of the chapters
  from the Ecliptix repos.

## Agreements

- The version in `package.json` is the owner's to change. Commit or push only if the person you work for has said you may:
  a push to `main` goes live.
- The page is about a real person. Write only what they have made public themselves or asked for, call them Timeless Prototype,
  and use "they". Leave out names of other private people.
- Numbers about the Klomper were measured, and come from `docs/PHYSICS.md` in its repo. Numbers about the mark come from
  the owner's paper on it. Don't round them into something nicer.
- Plain words, British spelling, no emoji on the page.

## The meadow and the line

- The owner asked for one thing at a time, for less weight on the Klomper, and for structural thinking and imagination. So all five places
  get the same room, each asks a "What if", and one line, the same for all, cuts everything in two: left of it a thing as it was
  imagined, right of it as it is made. That line is the idea of the page. Don't add a second one, and don't hide it.
- What stands on the blue paper has to be true: the tower has the measures of `TOWER` in `wizards-home.html`, the chapters are counted,
  the watch follows the layout of its firmware. If you can't check it, leave it out.
- The address says where you are: `#games`, `#klomper`, `#books`, `#liminal`, `#mark`, and anything else is the whole meadow. Back and Forward
  work, and lead back to where you were reading. `/walk/` was a page of its own once, and now leads to `#klomper`. Keep it.
- `STAGE` in `stage.js` draws the world twice, once for each side of the line. Two numbers say where we look, `near` and `at`, and one, `cut`, where the
  line is. It only draws while something moves and somebody can see it.
- Seen from far away the Klomper stands still. It could only walk there by skating over the grass, and that would be a lie.
- Whatever can be tapped in the drawing also has a button or a link. The line can be pulled anywhere on the drawing, by its knob, and with the arrow keys.
- A new place: an object like those in `places.js`, its spot in `WIDE`, `TALL`, `WHO`, `HIGH` and `IT` in `stage.js`, and in `index.html` a
  title, a sign, its controls and its section, all with the class `p-<id>`, a line in `NAME` and `SEES`, its id in the small script in the head
  and in the rule in `site.css` that shows a place. Then make new preview pictures.

## How it hangs together

- `klomper-side.js` runs the physics on an endless flat meadow and flattens each moment to a side view. It has no DOM, so
  `npm test` can run it. `klomper-worker.js` answers one request at a time, and the page only asks while the drawing or the
  text about it can be seen, and only while the Klomper is the place you are at. So it rests when nobody looks, and nothing piles up on a slow device.
- With reduced motion everything stands still until somebody presses play. One button in the bar stops and starts all that moves.
- The heights of the mark's strands come from `rise.js`, the two formulas of the owner's paper. The strands and the two waves in step four are both drawn
  from it, and `npm test` checks it at every crossing.
- The mark in six steps (`weave.js`) is one mesh whose height, thickness and view are numbers in the shader. A step only sets where they should
  go. The flat mark at the end is the owner's own drawing and has to land exactly on the 3D strands. If it doesn't, the
  geometry is wrong, not the drawing.
- GitHub lets browsers keep each file for ten minutes. A new page with an old stylesheet once put the title right across the logo. So
  the build puts `site.css` into the page, and adds a fingerprint of all scripts to the address of each. Keep it that way.
- `404.html` is also shown for apps under this address that have none of their own. So its links start at the root, and it needs no other file.
- **This feed is the current one.** Timeless Prototype's WordPress blog is no longer updated (since December 2026). It is
  linked in the footer as an archive, and news never sends people there.
- **News:** add an entry on top of `feed/entries.json`, with the true time in UTC. Its `id` is for ever. To correct one, add
  `"updated"` with the time of the correction. The build checks dates, ids and pictures. Only write about what is already live.
- `robots.txt` counts for every app under this address, so never forbid anything there without asking.
- The colours and letters of `feed/index.html` are a short copy of those in `assets/css/site.css`. Change both.
- Adding a game: a 2:1 picture in `assets/img/games/` (they come from the thumbnails of Idle Games), and a link in §2.
- The bar has its own ground, above the sky, so no title can reach the logo. The names in the sky come next, and `STAGE.fit` measures where they end
  before it decides how large things are drawn. Don't put fixed numbers there: the title once slid under the logo in every low laptop window.

## Before you say it's done

`npm run build`, `npm test`, `npm run links`. Then look at the page in a browser at 320, 390, 884 (almost square) and 1440 pixels wide and lying
down at 844 x 390, and in low windows such as 1366 x 640, in light and dark, go to all five places and home again, pull the line from end to end, and move every control.
