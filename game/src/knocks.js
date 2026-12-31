import * as THREE from 'three';

const { clamp, lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
const FIRST = 95, FULL = 480, MOST = 13; // seconds; and she never gets past thirteen

/** Somebody is counting. One knock, then two, then three, each lot sooner, faster and nearer than the last. It stops when she is on her way. */
export class Knocks {
  constructor() { this.next = FIRST; this.n = 0; this.bout = null; this.last = -99; this.p = new THREE.Vector3(); this.log = []; }
  /** Knocks going on, or only just over: no footsteps then. */
  loud(S) { return !!this.bout || S.time < this.last + 3; }
  /** steps: somebody can be heard walking, so the knocks wait their turn. */
  update(S, sound, ending, busy, steps) {
    if (ending.running || busy) { this.bout = null; this.next = Math.max(this.next, S.time + rnd(12, 20)); return; }
    // in the daylight she keeps her distance, and her patience
    const k = Math.min(S.safe ? 0.35 : 1, clamp((S.time - FIRST) / (FULL - FIRST), 0, 1)), b = this.bout;
    if (!b) {
      if (S.time < this.next || steps) return; this.n = Math.min(MOST, this.n + 1); const a = S.yaw + Math.PI + rnd(-1.5, 1.5), d = lerp(15, 5, k) * rnd(0.85, 1.15);
      this.bout = { left: this.n, at: S.time, gap: lerp(1.15, 0.27, k), k }; this.p.set(S.pos.x - Math.sin(a) * d, S.pos.y + 1.2, S.pos.z - Math.cos(a) * d); this.log.push([this.n, +S.time.toFixed(1), +d.toFixed(1)]); return;
    }
    if (S.time < b.at) return; b.left--; this.last = S.time; sound?.knock(this.p, lerp(0.75, 1.25, b.k) * (b.left ? rnd(0.82, 1) : 1.2), b.k);
    if (b.left) { b.at = S.time + b.gap * rnd(0.90, 1.12); return; }
    this.bout = null; this.next = S.time + lerp(56, 10, k) * rnd(0.8, 1.2);
  }
}
