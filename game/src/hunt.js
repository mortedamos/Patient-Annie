import * as THREE from 'three';
import { cutOut } from './body.js';

const { lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
const CLOSING = 9; // seconds from the first footstep to the last
const GAZE = 67; // how long you can look at the found phone, 1:07, before it has you

/** Sit in the dark too long and it comes. You hear every step; the torch sends it away, if you are quick enough. Lose yourself in the found phone and it comes too, light or no light, until you look up. */
export class Hunt {
  constructor() { this.dark = 0; this.gaze = 0; this.wait = rnd(10, 14); this.on = false; this.t = 0; this.step = 0; this.p = new THREE.Vector3(); this.log = []; }
  /** Where it is, d metres off along the line it chose when it set out. */
  at(S, d) { return this.p.set(S.pos.x + Math.sin(this.from) * d, S.pos.y + 0.2, S.pos.z + Math.cos(this.from) * d); }
  foot(S, sound, d, g) { if (S.water > -50 && d < 5) sound?.wade(this.at(S, d), g * lerp(1.3, 2.4, d / 5)); else sound?.bare(this.at(S, d), g * lerp(1.1, 3.2, Math.min(1, d / 13))); } // louder than life far off, so that you hear it coming

  /** Setting out, t seconds into the walk. */
  set(S, t, why) { this.on = true; this.t = this.step = t; this.rasps = 0; this.flee = null; this.d = 13; this.from = S.yaw + rnd(-0.7, 0.7); this.log.push([why, +S.time.toFixed(1)]); }

  /** You knocked something over and it carried. No light stops this one; only daylight does. */
  rush(S) { if (this.r || S.safe) return; this.on = false; this.flee = null; const a = rnd(4, 7), b = a + rnd(5.5, 7), c = b + rnd(3, 4.5); this.r = { t: 0, n: 0, step: c, a, b, c }; this.from = S.yaw + rnd(-0.6, 0.6); this.log.push(['heard you', +S.time.toFixed(1)]); }
  rushing(dt, S, sound, ending) {
    const r = this.r; r.t += dt; if (S.safe) { this.r = null; this.log.push(['daylight', +S.time.toFixed(1)]); return; }
    if (r.n === 0 && r.t > r.a) { r.n = 1; sound?.howl(this.at(S, 12).setY(S.pos.y + 1.2), 1); }
    if (r.n === 1 && r.t > r.b) { r.n = 2; sound?.howl(this.at(S, 8).setY(S.pos.y + 1.2), 0.9, true); }
    const k = Math.min(1, Math.max(0, (r.t - r.c) / 3.7)); this.d = lerp(17, 0.9, k);
    if (r.t > r.step) { r.step = r.t + lerp(0.27, 0.16, k) * rnd(0.92, 1.08); this.foot(S, sound, this.d, lerp(0.9, 1.4, k)); if (k > 0.6) S.glitch = Math.max(S.glitch, 0.35 * k); }
    if (k === 1) { this.r = null; this.log.push(['ran you down', +S.time.toFixed(1)]); ending.taken(S, false, true); }
  }

  /** looking: is the found phone up in front of you? */
  update(dt, S, sound, ending, looking) {
    if (ending.running) { this.on = false; this.r = null; return; } if (this.r) return this.rushing(dt, S, sound, ending);
    // looking away wins the time back, but only at twice the rate you spent it
    this.gaze = looking && !S.safe ? this.gaze + dt : Math.max(0, this.gaze - dt * 2); const lost = looking && !S.safe && this.gaze > GAZE - CLOSING, lit = S.on || S.safe;
    if (lit && !lost) {
      if (this.on) { // caught in the light it turns and runs, and is not gone for long
        this.on = false; this.flee = { t: 0, n: 0, d: this.d }; this.wait = rnd(7, 11); this.dark = 0; cutOut(S); this.log.push(['fled at ' + this.d.toFixed(1) + ' m', +S.time.toFixed(1)]);
      }
      this.dark = Math.max(0, this.dark - dt * 2);
      const f = this.flee; if (f) { f.t += dt; if (f.t > 0.10 + f.n * 0.14) { f.n++; this.foot(S, sound, f.d + f.n * 1.1, 0.9 - f.n * 0.1); if (f.n > 6) this.flee = null; } }
      return;
    }
    if (lit) this.dark = Math.max(0, this.dark - dt * 2); else { this.dark += dt; this.flee = null; }
    if (!this.on) { if (lost) this.set(S, this.gaze - (GAZE - CLOSING), 'coming, phone'); else if (this.dark > this.wait) this.set(S, 0, 'coming'); return; }
    this.t += dt; const k = Math.min(1, this.t / CLOSING); this.d = lerp(13, 1.1, Math.pow(k, 1.25));
    if (this.t > this.step) { this.step = this.t + lerp(0.82, 0.21, k * k) * rnd(0.92, 1.08); this.foot(S, sound, this.d, lerp(0.75, 1.15, k)); }
    if (this.rasps < 2 && k > [0.42, 0.80][this.rasps]) { this.rasps++; sound?.rasp(this.at(S, this.d).setY(S.pos.y + 1.4), 1 + 0.4 * this.rasps, 1.5); }
    if (k === 1) { this.log.push(['caught', +S.time.toFixed(1)]); ending.taken(S, lost); }
  }
}
