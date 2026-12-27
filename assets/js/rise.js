// How high the two strands of the woven infinity run  -  §2 of "The Woven Infinity", a paper by Timeless Prototype. Lengths in units of a loop's
//   radius r, heights in units of h. No page needed, so `npm test` can check it. The mark in 3D and the two waves in step four both come from here
const PI = Math.PI, R = Math.SQRT2, A = 1.5 * PI, L = 4 + 2 * A, xi = 3 * R / 4, yi = Math.sqrt(14) / 4, d = 3 * PI / 4 - Math.atan2(yi, xi - R);
/** L: once along the infinity, A: one loop of it, at: where it crosses something, f0: the angle at which the circle meets a loop, on: where the circle does */
export const RISE = { L, A, at: [1, 2 + d, 2 + A - d, 3 + A, 4 + A + d, L - d], f0: Math.atan2(yi, xi), get on() { return [this.f0, PI - this.f0, PI + this.f0, 2 * PI - this.f0]; },
  /** counts the crossings along the infinity, evenly from each to the next: [the count, how fast it grows] */
  phase(s) { const k = this.at; for (let j = 0; j < 5; j++) if (s >= k[j] && s < k[j + 1]) return [j + (s - k[j]) / (k[j + 1] - k[j]), 1 / (k[j + 1] - k[j])]; const g = k[0] + L - k[5]; if (s < k[0]) s += L; return [5 + (s - k[5]) / g, 1 / g]; },
  /** [height, slope] */
  infinity(s) { const [u, du] = this.phase(s); return [Math.cos(PI * u), -Math.sin(PI * u) * PI * du]; },
  circle(a) { const q = Math.sin(2 * this.f0); return [Math.sin(2 * a) / q, 2 * Math.cos(2 * a) / q / R]; },
};
