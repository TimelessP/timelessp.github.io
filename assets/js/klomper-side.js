// The Klomper seen from the side: runs the physics, and flattens each moment to what the drawing needs. No DOM, so the tests can run it.
import { SIM as S, LAND, RIG, NOISE } from './klomper-physics.js';
const TAU = Math.PI * 2, G = 9.81, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), R4 = (v) => Math.round(v * 1e4) / 1e4;
// the flat meadow of the Klomper, without the hill, the pond and the bushes, and without an end
LAND.raw = (x, z) => NOISE.at(x * .11, z * .11) * .1 + NOISE.at(x * .31 + 9, z * .31) * .035; LAND.build(); LAND.bushes = []; LAND.rocks = []; LAND.grid();

export const swings = (pace, rope) => 60 / pace / (TAU * Math.sqrt((rope + .05 + RIG.FOOT.hy * 1.05) / G));          // how often a foot could swing there and back while its wheel turns once
export const SIDE = {
  dist: 0, head: 0, ground: 0, trail: [], S,
  start() { S.start('flat'); S.left = S.right = 0; this.dist = 0; this.head = 0; this.trail = []; this.x = S.deck.x; this.z = S.deck.z; for (let i = 0; i < 90; i++) this.step(); S.left = S.right = 1; for (let i = 0; i < 360; i++) this.step(); const d = this.dist; this.dist = 0; for (const q of this.trail) q[1] -= d; },   // it is already walking when the page opens
  // The wizard keeps it straight, with the two levers and nothing else: the side that should swing forward keeps its pace, the other eases off.
  // In a hurry it works the other way round, and it takes a light hand: ease a side off too far, and that side walks forwards again.
  // Without this it turns round on the spot after a minute or so of hurry
  steer() { if (!S.left && !S.right) return; const e = -Math.atan2(Math.sin(S.head), Math.cos(S.head)), hurry = swings(S.set.pace, S.now.rope) < 1.34, u = clamp(e * 1.6, -1, 1) * (hurry ? -1 : 1), most = hurry ? .12 : .5; S.left = u < 0 ? 1 + u * most : 1; S.right = u > 0 ? 1 - u * most : 1; },
  step() { this.steer(); S.step(1 / 60); const D = S.deck, d = S.head - this.head; this.head += Math.atan2(Math.sin(d), Math.cos(d)) * .01; this.dist += (D.x - this.x) * Math.cos(this.head) + (D.z - this.z) * Math.sin(this.head); this.x = D.x; this.z = D.z;
    let l = 0; for (const f of S.feet) l += f.load; this.ground += (l / G - this.ground) * .004; const t = this.trail; if (!t.length || S.t - t[t.length - 1][0] > .2) t.push([S.t, this.dist]); while (t.length > 2 && S.t - t[1][0] > 60 / S.set.pace) t.shift(); },
  speed() { const [t, d] = this.trail[0]; return S.t - t > 30 / S.set.pace ? (this.dist - d) / (S.t - t) : null; },                  // over the last turn of the wheels, or at least half of one
  /** places are metres along the walk from the middle of the deck, and metres above the meadow; near = the side towards the viewer */
  picture() { const c = Math.cos(this.head), s = Math.sin(this.head), D = S.deck, H = S.hull, o = {}, along = (x, z) => R4((x - D.x) * c + (z - D.z) * s), tilt = (B) => R4(Math.atan2(B.R[3], B.R[0] * c + B.R[6] * s)), at = (B, l) => { const R = B.R, x = R[0] * l[0] + R[1] * l[1] + R[2] * l[2], y = R[3] * l[0] + R[4] * l[1] + R[5] * l[2], z = R[6] * l[0] + R[7] * l[1] + R[8] * l[2]; return [along(B.x + x, B.z + z), R4(B.y + y)]; };
    const feet = S.feet.map((f) => { const b = f.body, R = b.R, rope = [at(D, [f.hub[0] + Math.cos(f.th) * .5, f.hub[1] + Math.sin(f.th) * .5, f.hub[2]])], drops = []; for (let i = 0; i < f.X.length; i += 3) rope.push([along(f.X[i], f.X[i + 2]), R4(f.X[i + 1])]); rope.push(at(b, [0, RIG.FOOT.hy + .05, 0])); for (let i = 0; i < f.wx.length; i += 3) drops.push(along(f.wx[i], f.wx[i + 2]), R4(f.wx[i + 1])); const F = RIG.FOOT, h = [F.hx, F.hy, F.hz];
      return { near: f.side > 0, hub: at(D, f.hub), rope, at: at(b, [0, 0, 0]), axes: [0, 1, 2].map((k) => [R4((R[k] * c + R[k + 6] * s) * h[k]), R4(R[k + 3] * h[k])]), drops, drop: f.d * .56, load: R4(f.load / G), pull: R4(f.pull / G) }; });
    const land = []; for (let i = -40; i <= 40; i++) land.push(R4(LAND.at(D.x + i * c - 1.34 * s, D.z + i * s + 1.34 * c)));
    return { t: S.t, dist: this.dist, deck: [0, R4(D.y), tilt(D)], hull: [along(H.x, H.z), R4(H.y), tilt(H)], pilot: at(D, [S.pilot.lx, RIG.DECK.hy, 0]), stays: S.stays.filter((_, i) => i > 9).map((q) => [at(H, q.a), at(D, q.b)]), feet, land, speed: this.speed(), swings: swings(S.set.pace, S.now.rope), kg: { lift: S.lift / G, skin: RIG.HULL.skin, deck: D.m, pilot: RIG.PILOT.m, ropes: RIG.ROPE.kg * S.now.rope * 8, feet: S.feetW / G, ground: this.ground } }; },
};
