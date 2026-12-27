// Runs the physics beside the page, so scrolling stays smooth. The page asks for a moment of time, and gets one picture back.
import { SIDE } from './klomper-side.js';
const S = SIDE.S; let cost = 2, bank = 0, late = 0; S.SUB = 12;
onmessage = ({ data }) => { if (data.set) { for (const k of ['pace', 'helium', 'rope']) if (Number.isFinite(data.set[k])) S.set[k] = data.set[k]; }
  if (data.start) { SIDE.start(); bank = 0; }
  if (data.dt) { bank += Math.min(data.dt, .1); const t0 = performance.now(); let n = 0; while (bank >= 1 / 60 && performance.now() - t0 < 40) { SIDE.step(); bank -= 1 / 60; n++; } const lost = bank >= 1 / 60; if (lost) bank = 0; late += ((lost ? 1 : 0) - late) * .03;
    if (n) { cost += ((performance.now() - t0) / n - cost) * .05; if (cost > 11 && S.SUB > 8) { S.SUB = 8; cost *= .67; } } }      // fewer small steps first, as in the Klomper itself, and then a slower clock: nothing is skipped
  if (data.dt || data.start || data.look) postMessage({ ...SIDE.picture(), slow: late > .5 }); };
