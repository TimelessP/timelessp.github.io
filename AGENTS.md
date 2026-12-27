# Working on the front page of Timeless Prototype

The front page is `index.html`, and `walk/index.html` tells how the Klomper walks. Each has an index of its sections in the first comment. `README.md` has the commands. This file has what you
can't guess from the code.

## Never do these

- **No service worker.** This page sits at the root of `timelessp.github.io`. A worker here would also answer for `/idlegames/`,
  `/klomper/`, `/soccer/` and every other app at this address. The build refuses one.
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

## The meadow

- The owner asked for one thing at a time, for less weight on the Klomper, and for structural thinking and imagination. So all five
  places get the same room, each asks a "What if", and one switch, the same for all, shows how it is put together.
- What the structure shows has to be true: the tower has the measures of `TOWER` in `wizards-home.html`, the chapters are counted,
  the watch follows the layout of its firmware. If you can't check it, leave it out.
- It doesn't turn by itself. Every visit starts with the next place, and a reload stays where it was. Swiping, dragging, the
  arrow keys and the buttons all do the same, and whatever can be tapped in the drawing also has a button.
- Texts and controls of all five lie on top of each other in one grid cell (`.turns`), so nothing on the page moves.
- A new place: an object like those in `places.js`, a line in `MEADOW.LIST`, an id in the small script in the head, and in §2 a
  button, a tale, a "what if" with its structure, and its controls, all with the class `p-<id>`, which also goes into the first
  rule of §1. Then redraw the preview pictures.

## How it hangs together

- `klomper-side.js` runs the physics on an endless flat meadow and flattens each moment to a side view. It has no DOM, so
  `npm test` can run it. `klomper-worker.js` answers one request at a time, and the page only asks while the drawing or the
  text about it can be seen, and on the front page only while the Klomper is the place you are at. So it rests when nobody looks, and nothing piles up on a slow device.
- With reduced motion the machine stands still until somebody presses play.
- The mark (§4) is one mesh whose height, thickness and view are numbers in the shader. A step only sets where they should
  go. The flat mark at the end is the owner's own drawing and has to land exactly on the 3D strands. If it doesn't, the
  geometry is wrong, not the drawing.
- GitHub lets browsers keep each file for ten minutes. A new page with an old stylesheet once put the title right across the logo. So
  the build puts `site.css` into the pages, and adds a fingerprint of all scripts to the address of each. Keep it that way.
- `404.html` is also shown for apps under this address that have none of their own. So its links start at the root, and it needs no other file.
- **This feed is the current one.** Timeless Prototype's WordPress blog is no longer updated (since December 2026). It is
  linked in the footer as an archive, and news never sends people there.
- **News:** add an entry on top of `feed/entries.json`, with the true time in UTC. Its `id` is for ever. To correct one, add
  `"updated"` with the time of the correction. The build checks dates, ids and pictures. Only write about what is already live.
- `robots.txt` counts for every app under this address, so never forbid anything there without asking.
- The colours and letters of `feed/index.html` are a short copy of those in `assets/css/site.css`. Change both.
- Adding a game: a 2:1 picture in `assets/img/games/` (they come from the thumbnails of Idle Games), and a link in §2.
- The sky has a least height, never a fixed one, and its words start below the bar. With a fixed height they once slid under
  the logo in every laptop window lower than 850 pixels.

## Before you say it's done

`npm run build`, `npm test`, `npm run links`. Then look at the page in a browser at 320, 390, 884 and 1440 pixels wide and lying
down at 844 x 390, and in low windows such as 1366 x 640, in light and dark, go to all five places, with and without their structure, and move every control.
