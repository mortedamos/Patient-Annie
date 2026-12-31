import * as THREE from 'three';
import { sun } from './world.js';

const { clamp, damp, lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
const CHAINS = new THREE.Vector3(8, 1.6, -35.5);

// coughing up the dust you fell in with: when, which recording, and when in it the body jerks and how hard
const COUGHS = [[2.7, 0, [[0.04, 1], [0.40, 0.7]]], [4.3, 1, [[0.03, 1], [0.60, 0.7]]], [6.9, 2, [[0.04, 0.7], [0.72, 0.5]]], [12.5, 3, [[0.03, 0.35]]], [20.5, 4, [[0.03, 0.25]]]];

/** Your own breath, noises from further in, and what happens when you put the light out. */
export class Ambience {
  constructor() { this.effort = 0.95; this.next = 0.6; this.fear = 22; this.mood = ''; this.ready = false; this.coughs = 0; this.jerks = []; this.puffs = []; this.kickV = 0; this.still = 0; this.held = 0; this.holdAt = 24; this.low = true; this.fallAt = 6; /* you come round on the floor, winded */ this.chainAt = 11; this.dripAt = 1; this.dark = 0; this.turn = 0; this.p = new THREE.Vector3(); this.log = []; }
  /** A point d metres away: side 0 is straight ahead, PI is behind you. */
  around(S, d, side) { const a = S.yaw + side; return this.p.set(S.pos.x - Math.sin(a) * d, S.pos.y + 1.1, S.pos.z - Math.cos(a) * d).clone(); }

  update(dt, S, { prone, run, v, depth }, sound, ending) {
    if (ending.running || !sound || !this.ready) { S.kick = 0; return; }
    this.cough(dt, S, sound); const hush = S.watched; // she is at the edge of the light: nothing else makes a sound, and you hardly dare to
    if (hush) { this.chainAt = Math.max(this.chainAt, S.time + 9); this.fallAt = Math.max(this.fallAt, S.time + 5); this.dark = Math.max(this.dark, S.time + 7); }
    // breathing follows what your body is doing, and takes a while to settle afterwards
    const moving = clamp(v / 1.3, 0, 1), want = Math.max(0.10 + 0.14 * moving, run ? 0.85 * moving : 0, prone ? 0.62 + 0.25 * moving : 0, S.eye < 1.3 ? 0.28 + 0.17 * moving : 0, depth > 0.25 ? 0.25 + 0.3 * moving : 0) + (S.on ? 0 : 0.12);
    this.effort = damp(this.effort, Math.min(1, want), want > this.effort ? 0.9 : 0.16, dt);
    const down = S.eye < (this.low ? 1.42 : 1.22);
    if (down !== this.low) { this.low = down; sound.strain(down); this.puffs = [[S.time + 0.08, S.time + 0.5, 0.9]]; this.next = S.time + 0.62; this.fear = Math.max(this.fear, S.time + 5); this.effort = Math.max(this.effort, 0.55); this.log.push([down ? 'crouch' : 'stand', +S.time.toFixed(1)]); }
    // now and then you stop breathing to listen, mostly when you are standing still
    this.still = v < 0.12 ? this.still + dt : 0;
    if (this.held && run && moving > 0.5) this.next = Math.min(this.next, S.time + 0.2);
    if (S.time > this.next && !this.held && S.time > this.holdAt && this.effort < 0.7 && Math.random() < (this.still > 1.2 ? 0.34 : 0.09)) {
      this.held = this.still > 1.2 ? rnd(3.5, 8) : rnd(2, 3.5); this.next = S.time + this.held; this.log.push(['hold ' + this.held.toFixed(1), +S.time.toFixed(1)]);
    } else if (S.time > this.next) {
      // frightened after the fall, in the dark, down low, or just after seeing something; winded when hurrying or wading; otherwise calm
      const mood = !S.on || prone || S.time < this.fear ? 'scared' : this.effort > 0.40 ? 'hard' : 'calm', e = this.effort; if (mood !== this.mood) { this.mood = mood; this.log.push([mood, +S.time.toFixed(1)]); }
      const let_go = this.held ? 1.45 : 1; if (this.held) { this.held = 0; this.holdAt = S.time + rnd(9, 22); }
      const d = sound.breath(mood, (hush ? 0.45 : 1) * let_go * (mood === 'calm' ? 0.13 + 0.25 * e : 0.16 + 0.26 * e)); this.puffs = [[S.time + sound.outAt, S.time + d * 0.94, clamp((mood === 'calm' ? 0.42 : mood === 'hard' ? 0.85 : 0.68) * (let_go > 1 ? 1.4 : 1), 0, 1.1)]]; this.next = S.time + d + (mood === 'calm' ? rnd(0.5, 1.1) : mood === 'hard' ? 0.02 : rnd(0, 0.12));
    }

    // loose stone still finding its way down the shaft, less and less of it
    if (S.time > this.fallAt && S.pos.z > -7) { this.fallAt = S.time + rnd(4, 9) + S.time * 0.12; sound.trickle(sun.hit.value, rnd(0.4, 1)); }
    // water falling somewhere out of sight
    if (S.time > this.dripAt) { this.dripAt = S.time + rnd(3, 9); sound.drip(this.around(S, rnd(5, 11), rnd(0, 6.28)), Math.random() < 0.7, 1.7); }
    // chains shifting where nobody should be
    if (S.time > this.chainAt) {
      this.chainAt = S.time + rnd(16, 34); const d = this.p.copy(CHAINS).sub(S.pos).setY(0), far = d.length();
      if (far > 4) { const at = d.multiplyScalar(Math.min(far, 9) / far).add(S.pos).setY(S.pos.y + 1.6).clone(); sound.farChain(at); this.log.push(['chain', +S.time.toFixed(1)]); }
    }
    // the light goes out, and a few seconds later something answers
    if (S.on) this.dark = 0;
    else if (!this.dark) this.dark = S.time + rnd(2.4, 3.8);
    else if (S.time > this.dark && !S.hunted) { this.dark = S.time + rnd(8, 13); this.answer(S, sound, this.turn++); }
  }
  /** How hard air is leaving you at this moment: strongest as it starts, then tailing off. */
  out(t) { for (const [a, b, g] of this.puffs) if (t >= a && t < b) return g * (1 - 0.65 * (t - a) / (b - a)); return 0; }
  /** Each cough takes the breath's place and jolts the camera, which springs back. */
  cough(dt, S, sound) {
    const c = COUGHS[this.coughs];
    if (c && S.time > c[0]) { this.coughs++; const d = sound.cough(c[1]); this.puffs = c[2].map(([at, g]) => [S.time + at, S.time + at + 0.24, 0.5 + 0.6 * g]); this.next = Math.max(this.next, S.time + d + 0.15); for (const [at, g] of c[2]) this.jerks.push([S.time + at, g]); this.log.push(['cough ' + c[1], +S.time.toFixed(1)]); }
    while (this.jerks.length && S.time >= this.jerks[0][0]) this.kickV -= 1.1 * this.jerks.shift()[1];
    this.kickV += (-170 * S.kick - 15 * this.kickV) * dt; S.kick += this.kickV * dt;
  }
  answer(S, sound, n) {
    let k = n < 4 ? n : Math.floor(Math.random() * 4); if (k === 2) { if (S.knocks) k = 0; else S.walkers = S.time + 6; } const s = Math.random() < 0.5 ? 1 : -1; this.log.push(['dark ' + k, +S.time.toFixed(1)]); sound.swell();
    if (k === 0) sound.groan(this.around(S, 6, 0.5 * s), 2.2);
    if (k === 1) sound.scrape(this.around(S, 2.6, 2.1 * s));
    if (k === 2) { sound.farChain(this.around(S, 5, 2.7 * s)); for (let i = 0; i < 3; i++) sound.bare(this.around(S, 4.2 - i * 0.9, 2.9 * s), 0.8, 1.3 + i * 0.62); }
    if (k === 3) sound.rasp(this.around(S, 0.9, 2.7 * s), 1.7, 2.3);
  }
}
