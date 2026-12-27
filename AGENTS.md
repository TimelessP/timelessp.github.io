# Working on the front page of Timeless Prototype

One page, `index.html`, with an index of its sections in the first comment. `README.md` has the commands. This file has what you
can't guess from the code.

## Never do these

- **No service worker.** This page sits at the root of `timelessp.github.io`. A worker here would also answer for `/idlegames/`,
  `/klomper/`, `/soccer/` and every other app at this address. The build refuses one.
- **Don't touch storage that isn't ours.** All those apps share one localStorage, IndexedDB and Cache Storage. This page
  uses keys that start with `home/`, and nothing else.
- **Nothing from another site:** no CDN, no fonts, no counting of visitors. The page says so to its readers.
- **Don't edit `assets/js/klomper-physics.js`.** `npm run physics` takes it from the Klomper repo, expected next to this one.
  Change it there, take it again, and run `npm test`.

## Agreements

- The version in `package.json` is the owner's to change. Commit or push only if the person you work for has said you may:
  a push to `main` goes live.
- The page is about a real person. Write only what they have made public themselves or asked for, call them Timeless Prototype,
  and use "they". Leave out names of other private people.
- Numbers about the Klomper were measured, and come from `docs/PHYSICS.md` in its repo. Numbers about the mark come from
  the owner's paper on it. Don't round them into something nicer.
- Plain words, British spelling, no emoji on the page.

## How it hangs together

- `klomper-side.js` runs the physics on an endless flat meadow and flattens each moment to a side view. It has no DOM, so
  `npm test` can run it. `klomper-worker.js` answers one request at a time, and the page only asks while the drawing or the
  text about it can be seen. So it rests when nobody looks, and nothing piles up on a slow device.
- With reduced motion the machine stands still until somebody presses play.
- The mark (§8) is one mesh whose height, thickness and view are numbers in the shader. A step only sets where they should
  go. The flat mark at the end is the owner's own drawing and has to land exactly on the 3D strands. If it doesn't, the
  geometry is wrong, not the drawing.
- `404.html` is also shown for apps under this address that have none of their own. So its links start at the root, and it needs no other file.
- **This feed is the current one.** Timeless Prototype's WordPress blog is no longer updated (since December 2026). It is
  linked in the footer as an archive, and news never sends people there.
- **News:** add an entry on top of `feed/entries.json`, with the true time in UTC. Its `id` is for ever. To correct one, add
  `"updated"` with the time of the correction. The build checks dates, ids and pictures. Only write about what is already live.
- `robots.txt` counts for every app under this address, so never forbid anything there without asking.
- The colours and letters of `feed/index.html` are a short copy of those in `index.html` §1. Change both.
- Adding a game: a 2:1 picture in `assets/img/games/` (they come from the thumbnails of Idle Games), and a link in §2.

## Before you say it's done

`npm run build`, `npm test`, `npm run links`. Then look at the page in a browser at 320, 390, 884 and 1440 pixels wide and lying
down at 844 x 390, in light and dark, and move every control.
