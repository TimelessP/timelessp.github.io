# timelessp.github.io

The front page of Timeless Prototype, at <https://timelessp.github.io/>.

![A meadow under the words Timeless Prototype, cut by a golden line. Left of it stand a wizard's tower, a balloon that walks and three novels. Right of it, on blue paper, a wristwatch and the woven infinity show how they are made](assets/img/social-preview.png)

- **One meadow, and one line through it.** The tower of A Wizard's Home, the Klomper, the Ecliptix novels, a Watchy with Liminal on it, and
  the woven infinity stand in it. Left of the line they are as they were imagined. Right of it, on blue paper, they are as they are made.
- **The Klomper really walks.** The page runs the physics of [the Klomper](https://github.com/TimelessP/klomper) in a worker and
  draws what comes out, with its loads and its limits.
- **The woven infinity, built in six steps,** from two loops to the finished mark, in 3D you can turn.
- Idle Games, the three Ecliptix novels, Liminal for the Watchy, and more from the workbench.

## News and feeds

News lives in `feed/entries.json`, newest first. The build turns it into `/feed.xml` (Atom), `/feed.json`, the page at
`/feed/`, the "Lately" list on the front page and `sitemap.xml`. Never change the `id` of an entry that has been published: readers
would see it as new.

## Build

Node 22 or newer.

```sh
npm install
npm run build     # writes dist/, and refuses anything loaded from another site
npm run serve     # builds, and serves it on http://localhost:4176
npm test          # does the Klomper still walk the way the page says, and is the watch right?
npm run links     # asks every link on the page whether it is still there
```

A push to `main` builds the page and puts it on GitHub Pages. The version is in `package.json` and nowhere else.

The links to the apps, such as `/klomper/`, only work on the live site.

## Licence

MIT, see [LICENSE](LICENSE). The letters are [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and
[Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next), both under the SIL Open Font License.
