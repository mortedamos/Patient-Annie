import * as THREE from 'three';
import { Body } from './body.js';

const { clamp, smoothstep, lerp } = THREE.MathUtils;
const HEAD = new THREE.Vector3(0.02, 1.70, 0.24); // where the face is in the close figure
const GATE = new THREE.Vector3(11.6, 1.45, -59.3); // roughly where its face will be
const curve = (t, k) => { let i = 1; while (i < k.length - 1 && k[i][0] < t) i++; const [t0, a] = k[i - 1], [t1, b] = k[i]; return a + (b - a) * smoothstep(t, t0, t1); };

const rnd = (a, b) => a + Math.random() * (b - a);
/** The body is hauled off in uneven heaves: a grunt of effort, a rest, a snag, a long pull. Each is [start, length, share of the distance, strength]. */
const heaves = () => {
  const kinds = [[0.75, 1], [0.28, 0.35], [1.25, 1.7], [0.45, 0.6], [0.95, 1.2]].sort(() => Math.random() - 0.5), out = []; let t = 5.4;
  kinds.forEach(([d, s], i) => { d *= rnd(0.8, 1.2); out.push([t, d, s, Math.min(1.15, 0.55 + s * 0.4)]); t += d + (Math.random() < 0.35 ? rnd(0.06, 0.18) : rnd(0.4, 1.0)); });
  const sum = out.reduce((a, h) => a + h[2], 0); for (const h of out) h[2] /= sum; return out;
};

/** The shaft cage: idle -> near -> glimpse -> dark -> drop -> wait -> face -> fall -> over. A dead battery goes idle -> drained -> face, and sitting in the dark goes idle -> taken -> face. */
export class Ending {
  constructor(mine) {
    this.mine = mine; this.state = 'idle'; this.t = 0; this.done = new Set(); this.v = new THREE.Vector3(); this.d = new THREE.Vector3(); this.at = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler();
    this.show(false);
  }
  get running() { return this.state !== 'idle'; }
  get held() { return ['face', 'fall', 'plunge', 'climb', 'over'].includes(this.state); }
  get over() { return this.state === 'over'; }
  /** The cage and its gate as one piece, `down` metres lower and leaning. */
  cage(down, lean, roll) {
    this.parts ??= ['Cage', 'CageGate'].map((n) => { const o = this.mine.root.getObjectByName(n); return [o, o.position.clone(), o.quaternion.clone()]; }); const P = this.parts[0][1]; this.q.setFromEuler(this.e.set(lean, 0, roll));
    for (const [o, p, q] of this.parts) { o.position.copy(p).sub(P).applyQuaternion(this.q).add(P); o.position.y -= down; o.quaternion.copy(this.q).multiply(q); }
  }
  show(on) { this.mine.caged.visible = this.mine.close.visible = on; }
  go(s) { this.state = s; this.t = 0; }
  once(k, when, fn) { if (when && !this.done.has(k)) { this.done.add(k); fn(); } }
  level() {
    const t = this.t;
    switch (this.state) {
      case 'near': return 0.92;
      case 'glimpse': return curve(t, [[0, 0.92], [0.09, 0.06], [0.17, 0.06], [0.22, 1.5], [0.50, 1.5], [0.56, 0]]); // one dip, and he is there; then nothing
      case 'dark': return 0;
      case 'drop': return curve(t, [[0, 0], [0.16, 0.7], [0.3, 0.35], [0.5, 1.6], [3.2, 1.6], [4.2, 0.92]]);
      case 'wait': return 0.92 + 0.05 * Math.sin(t * 4.3) * Math.sin(t * 1.9);
      case 'drained': return curve(t, [[0, this.from ?? 0.5], [0.4, 0.12], [0.9, 0.4], [1.7, 0], [9, 0]]);
      case 'taken': return 0;
      case 'climb': return this.saved.lit;
      case 'face': return curve(t, this.dead ? [[0, 0], [0.10, 0.34], [0.30, 0.26], [0.48, 0.15], [1.0, 0.13]] : [[0, 0.92], [0.12, 0.38], [0.30, 0.28], [0.48, 0.16], [1.0, 0.14]]);
      case 'fall': return curve(t, [[0, 0.28], [0.5, 0.3], [0.9, 0.95], [2.1, 0.9], [2.4, 0], [2.75, 0], [2.84, 0.5], [3.06, 0.13], [4.6, 0.12], [4.8, 0], [4.95, 0], [5.2, 0.6], [this.end - 1.6, 0.5], [this.end - 0.7, 0], [this.end, 0]]) * (this.dead ? 0.55 : 1);
      case 'plunge': return curve(t, [[0, 0.95], [0.75, 0.95], [0.95, 0.35], [2.2, 0.55], [3.3, 0.16], [3.9, 0.3], [4.8, 0], [9, 0]]);
      case 'over': return 0;
      default: return null;
    }
  }
  update(dt, S, map, camera, fwd, sound) {
    const { caged, close, sheet, eyeShine } = this.mine, z = S.pos.x > 7 ? S.pos.z : 0; this.t += dt; const t = this.t;
    if (this.state === 'idle') {
      this.once('settle', z < -52.5, () => sound?.creak(GATE, 1.4)); // the cage shifts while you are still among the machines
      if (z < -56.3) { this.go('near'); S.dip = null; S.nextDip = Infinity; S.on = true; }
      return;
    }
    // eyes return the torch only when it points at them
    const torchOn = (p) => clamp(this.v.copy(p).sub(camera.position).normalize().dot(fwd) * 9 - 8, 0, 1);
    if (this.state === 'near') { // wait until the torch is on the cage, but not for ever
      if (torchOn(GATE) > 0.55 && t > 0.25 || t > 7 || z > -54.5) { this.go('glimpse'); S.glitch = 0.4; }
    } else if (this.state === 'glimpse') { // about a third of a second of him
      this.once('swap', t > 0.11, () => { if (sheet) sheet.visible = false; caged.visible = true; });
      eyeShine.emissiveIntensity = 1.6 * torchOn(GATE) * this.level();
      if (caged.visible) (this.body ??= new Body(caged)).pose(t * 2.2, { grip: true, stir: 1.7, jolt: smoothstep(t, 0.18, 0.56) }); // never still, even for a split second
      if (t > 0.56) { this.go('dark'); caged.visible = false; eyeShine.emissiveIntensity = 0; S.glitch = 0.6; }
    } else if (this.state === 'dark') {
      this.once('rasp', t > 0.7, () => sound?.rasp(GATE, 0.9)); this.once('strain', t > 1.5, () => sound?.creak(GATE, 2.4)); this.once('strain2', t > 2.2, () => sound?.chain(GATE, 1.3));
      if (t > 2.6) this.go('drop');
    } else if (this.state === 'drop') { // the light is back just in time: the cage gives a little, hangs there, and goes
      this.once('give', t > 0.35, () => { sound?.creak(GATE, 3); S.glitch = 0.3; }); this.once('groan', t > 0.7, () => sound?.groan(GATE, 1.2));
      if (this.cut === undefined && t > 1.45 && (torchOn(GATE) > 0.4 || t > 2.8)) { this.cut = t; sound?.chain(GATE, 2.4); sound?.crash(GATE, 'pipe', 0.7); S.glitch = 0.6; }
      const s = this.cut === undefined ? 0 : t - this.cut, give = smoothstep(t, 0.35, 0.55) + 0.5 * smoothstep(t, 0.95, 1.05); this.cage(0.07 * give + 4.9 * s * s, 0.045 * give + 0.006 * Math.sin(t * 23) * (s ? 0 : give) + 0.42 * s * s, 0.03 * give + 0.16 * s);
      if (s > 0.25) this.once('scrape', true, () => sound?.crash(this.v.copy(GATE).setY(-1.5), 'machine', 0.8));
      if (s > 0.9) this.once('water', true, () => { sound?.crash(this.v.copy(GATE).setY(-3.5), 'machine', 1.3); sound?.burst(sound.at(this.v.copy(GATE).setY(-3), 1.4), { f: 700, to: 180, q: 0.5, g: 1.1, a: 0.02, d: 1.3 }); S.glitch = 0.5; });
      if (s > 1.5) { for (const [o] of this.parts) o.visible = false; }
      if (s > 2.4) { this.go('wait'); this.due = 7 + Math.random() * 6; }
    } else if (this.state === 'wait') { // the cage is gone, and nothing else happens for 7 to 13 seconds
      if (t > this.due) this.lunge(S, map, sound);
    } else if (this.state === 'drained') { // blind, and it can take its time
      const behind = (d) => this.v.set(S.pos.x + Math.sin(S.yaw) * d, S.pos.y + 1, S.pos.z + Math.cos(S.yaw) * d);
      this.once('dead rasp', t > 2.6, () => sound?.rasp(behind(2.2), 1.2, 2));
      for (let i = 0; i < 5; i++) this.once('rush' + i, t > this.due - 1.25 + i * 0.24, () => sound?.bare(behind(4.5 - i * 0.8), 0.7 + i * 0.1));
      if (t > this.due) this.lunge(S, map, sound);
    } else if (this.state === 'taken') { if (t > 0.35) this.lunge(S, map, sound);
    } else if (this.state === 'face') {
      // a scream from the side or behind; the camera whips round to it, overshoots, and he is already there
      const w = clamp((t - 0.07) / 0.21, 0, 1), over = t > 0.28 ? 0.13 * Math.exp(-(t - 0.28) * 11) * Math.sin((t - 0.28) * 21) : 0; this.whip = w; S.yaw = this.was + this.turn * (w * w * (3 - 2 * w) + over);
      this.place(close, (this.d0 = lerp(0.74, 0.37, clamp((t - 0.16) / 0.26, 0, 1) ** 1.6) - 0.048 * (this.near = smoothstep(t, 0.55, 0.95)) + (t > 0.42 ? 0.006 * Math.sin(t * 61) : 0))); close.position.y = this.lens = S.pos.y + S.eye + 0.012 + 0.030 * this.near - HEAD.y; // level with the lens and against it: by the time the camera finds him he is all there is to see, and still coming
      this.feel(1, 0, this.look(t), t); this.jaw(0.9 * (1 - smoothstep(t, 0.10, 0.36)) + 0.62 * smoothstep(t, 1.02, 1.16)); this.once('teeth', t > 1.10, () => sound?.snap()); // and it has begun to close on you when the picture goes
      // the mouth is still opening as the light finds it
      S.pitch += (0.06 - S.pitch) * Math.min(1, dt * 14); eyeShine.emissiveIntensity = 0.75; S.glitch = Math.max(S.glitch, 0.75); if (t > 0.42) S.exposure = Math.min(S.exposure, 0.24);
      if (t > 1.18) { S.yaw = this.yaw; this.go('fall'); sound?.thud(); close.visible = false; }
    } else if (this.state === 'plunge') {
      this.once('gasp', true, () => { sound?.hush(); sound?.hit(sound.at(null, 0.3), 'effort', 0.8, 1.05); });
      this.once('under', t > this.hits - 0.12, () => { sound?.splash(); S.glitch = 1; this.pool.ring(this.at.x + this.push.x * 0.5, this.at.z + this.push.y * 0.5, 0.8, S.time); });
      for (let i = 0; i < 3; i++) this.once('bub' + i, t > this.hits + 0.7 + i * 0.95, () => sound?.bubbles(1 - i * 0.25));
      this.once('out', t > 4.4, () => sound?.fade(1.6)); if (t > 6.3) this.go('over');
    } else if (this.state === 'fall') {
      // an empty tunnel, a blink of dark, then its face down on the ground beside the lens; gone in about a second
      close.visible = t > 2.84 && t < 4.8; eyeShine.emissiveIntensity = close.visible ? 0.6 * this.level() : 0; if (close.visible) { // it snaps at you, over and over, and lunges with every bite
        let shut = 0.12, twist = 0; this.bites.forEach(([at, d, w], i) => { const u = (t - at) / d; if (u > 0 && u < 1) { shut = Math.max(shut, u < 0.4 ? smoothstep(u, 0, 0.4) : 1 - 0.9 * smoothstep(u, 0.45, 1)); twist = w * Math.sin(Math.PI * u); } this.once('bite' + i, u > 0.36, () => sound?.snap()); });
        // his eyes go everywhere but you, then cannot leave you; between bites the rest of the face lets go
        this.ease = (this.ease ?? 0) + ((shut < 0.3 ? 1 : 0.15) * smoothstep(t, 3.0, 3.5) - (this.ease ?? 0)) * Math.min(1, dt * 9); this.feel(0.86 + 0.14 * Math.sin(t * 31) * Math.sin(t * 17.3), this.ease, this.look(t), t);
        this.jaw(shut); this.stoop(close, camera, lerp(0.40, 0.19, clamp((t - 2.84) / 0.24, 0, 1) ** 1.5) - 0.02 * smoothstep(t, 3.1, 4.6) - 0.025 * shut, twist); }
      this.once('blink', t > 2.75, () => { S.glitch = 0.8; });
      this.once('land', t > 0.42, () => { sound?.thud(1.2); S.glitch = 1; });
      this.once('near', t > 1.4, () => sound?.rasp(null, 0.8, 1.9));
      this.heaves.forEach(([at, d, , g], i) => this.once('heave' + i, t > at, () => { sound?.heave(d, g); if (i === 0 || Math.random() < 0.4) S.glitch = 0.6; }));
      this.once('out', t > this.end - 1.4, () => sound?.fade(1.4));
      if (t > this.end) this.go('over');
    }
  }
  /** One step too far off the rails. */
  plunge(S, map, pool) {
    if (this.running) return; this.fell = true; this.go('plunge'); S.dip = null; S.nextDip = Infinity; this.pool = pool; this.at.copy(S.pos); this.yaw = S.yaw; this.floor = pool.level - 2.0; this.eye = S.eye; this.up = S.pos.y; this.push = new THREE.Vector2(S.vel.x, S.vel.y).multiplyScalar(0.5); this.hits = Math.sqrt((S.pos.y + S.eye - pool.level) / 4.9);
  }
  /** The battery is empty. */
  drain(S) { if (this.running) return; this.dead = true; this.from = S.level; this.go('drained'); this.due = 5 + Math.random() * 3; S.dip = null; S.nextDip = Infinity; S.on = true; S.glitch = 0.5; }
  /** Back in the daylight before he got there. The torch stays dead. */
  spare(S) { this.dead = false; for (const k of [...this.done]) if (/^(rush|dead rasp)/.test(k)) this.done.delete(k); this.go('idle'); S.on = false; }
  /** Too long in the dark, or with your eyes on somebody else's phone. */
  taken(S, reading, loud) { if (this.running) return; this.reading = !!reading; this.loud = !!loud; this.dead = this.unlit = true; this.go('taken'); S.dip = null; S.nextDip = Infinity; S.on = true; }
  lunge(S, map, sound) {
    this.bites = []; for (let b = 3.05; b < 4.7;) { const d = rnd(0.17, 0.30); this.bites.push([b, d, rnd(-0.16, 0.16)]); b += d + (Math.random() < 0.45 ? rnd(0.10, 0.26) : 0); } this.darts = Array.from({ length: 5 }, (_, i) => [(i % 2 ? 1 : -1) * rnd(0.16, 0.36), rnd(-0.18, 0.20)]); this.near = 0; this.tip = Math.random() < 0.5 ? 0.85 : -0.85;
    this.go('face'); this.heaves = heaves(); const last = this.heaves.at(-1); this.end = last[0] + last[1] + 0.9; this.was = S.yaw; this.whip = 0; this.floor = map.sample(map.floor, S.pos.x, S.pos.z); this.at.copy(S.pos); this.eye = S.eye; this.drop = Math.min(0, S.eye - 1.62); this.rest = Math.max(this.floor + 0.21, (S.water ?? -99) + 0.12);
    S.glitch = 1; S.exposure = 0.42; this.mine.close.visible = true;
    // he comes from wherever there is room for him, for preference just behind your shoulder
    let best = -9; for (const s of [-1, 1]) for (const a of [1.3, 1.7, 2.1, 2.5, 2.9]) { this.yaw = this.was + a * s; const q = this.room(map, 1, 1.4) - 0.12 * Math.abs(a - 1.9) + Math.random() * 0.05; if (q > best) { best = q; this.turn = a * s; } }
    this.yaw = this.was + this.turn; sound?.sting(); sound?.scream(this.v.set(S.pos.x - Math.sin(this.yaw) * 0.95, S.pos.y + S.eye, S.pos.z - Math.cos(this.yaw) * 0.95));
    const ahead = this.room(map, 1, 1.5), behind = this.room(map, -1, 1.6); this.stand = clamp(ahead, 0.75, 1.5); this.back = Math.min(1.5 - this.stand, Math.max(0, behind - 0.75)); this.pull = clamp(behind - this.back - 0.15, 0.1, 0.75);
  }
  /** How far you could walk from where you stood, along the view (1) or away from it (-1). */
  room(map, way, max) { let d = 0.1; while (d < max && map.sample(map.dist, this.at.x - Math.sin(this.yaw) * d * way, this.at.z - Math.cos(this.yaw) * d * way) > 0.14) d += 0.05; return d; }
  /** Stand the figure d metres away on the side it came from, its face level with yours. */
  place(o, d) { const a = this.yaw; o.position.set(this.at.x - Math.sin(a) * d, this.floor + 0.02 + this.drop, this.at.z - Math.cos(a) * d); o.rotation.y = a; }
  /** Terror in the eyes and brow, relief in the cheeks and mouth. `away` turns the eyes aside; otherwise they are fixed on you, trembling. */
  feel(dread, relief, away, t) {
    const [m, D] = this.mine.mood; m[D.Dread] = dread; m[D.Relief] = relief; const q = (n) => Math.sin(t * 57 + n) * Math.sin(t * 38.7 + n * 2.3), x = away ? away[0] : 0.030 * q(1), y = away ? away[1] : 0.022 * q(4); this.gx = (this.gx ?? 0) + (x - (this.gx ?? 0)) * 0.6; this.gy = (this.gy ?? 0) + (y - (this.gy ?? 0)) * 0.6;
    for (const [o, base] of this.mine.balls) o.quaternion.copy(this.q.setFromEuler(this.e.set(-this.gy, this.gx, 0))).multiply(base);
  }
  /** Where the eyes are pointed: all over you, in jumps, resting on the lens itself for a moment in between. */
  look(t) { const n = Math.floor(t / 0.15); return n % 4 === 3 ? null : this.darts[n % 5]; }
  /** Slide the whole figure so that one eye sits r metres down the middle of the picture; w is how firmly. */
  frame(camera, i, r, w) { const o = this.mine.close; this.mine.balls[i][0].getWorldPosition(this.v); this.d.set(0, 0, -r).applyQuaternion(camera.quaternion).add(camera.position).sub(this.v); o.position.addScaledVector(this.d, w); o.updateMatrixWorld(true); }
  /** Its face r metres in front of the fallen camera, leaning in crooked, whatever the camera is doing. */
  jaw(k) { for (const j of this.mine.jaws) j[0] = k; }
  stoop(o, camera, r, twist = 0) {
    this.d.set(0, 0, -1).applyQuaternion(camera.quaternion).multiplyScalar(r).add(camera.position); this.d.y = Math.max(this.d.y, this.floor + 0.16);
    o.rotation.set(0.12 + twist * 0.5, this.yaw + twist, 0.62 + twist * 0.8, 'YXZ'); o.position.copy(this.d).sub(this.v.copy(HEAD).applyEuler(o.rotation));
  }
  /** How far it has been hauled, 0 to 1, and how hard it is being pulled now. */
  hauled(t) { let k = 0, now = 0; for (const [at, d, s] of this.heaves) { const u = clamp((t - at) / d, 0, 1); k += s * (1 - (1 - u) ** 2.2); if (u > 0 && u < 1) now = Math.sin(Math.PI * Math.sqrt(u)); } return [k, now]; }
  /** The camera is dropped, lies on its side, then is pulled backwards. */
  pose(camera) {
    this.cam = camera; if (this.saved) return this.saved.pose(camera);
    if (this.state === 'face') camera.rotation.z += Math.sign(this.turn) * 0.20 * Math.sin(Math.PI * this.whip); // the wrist rolls with the turn
    if (this.state === 'face') { // one eye fills the middle of the picture; the head tips over to bring the teeth in beside it
      const t = this.t, w = smoothstep(t, 0.30, 0.55); this.mine.close.rotation.set(0, this.yaw, this.tip * w, 'YXZ'); this.frame(camera, this.tip > 0 ? 0 : 1, lerp(0.132, 0.107, this.near ?? 0) + 0.003 * Math.sin(t * 61), w);
    }
    if (this.fell) { // down, under, and slowly further down, looking back up at where the light was
      const t = this.t, h = this.hits, y0 = this.up + this.eye, w = clamp((t - h) / 3.6, 0, 1), k = Math.min(t, h) / h, s = Math.max(0, t - h);
      camera.position.set(this.at.x + this.push.x * Math.min(t, 0.9), t < h ? y0 - 4.9 * t * t : this.pool.level - 0.25 - 1.55 * (1 - (1 - w) ** 1.7) + 0.05 * Math.sin(s * 1.7), this.at.z + this.push.y * Math.min(t, 0.9));
      camera.rotation.set(lerp(camera.rotation.x, -0.75, smoothstep(k, 0, 1)) + 1.75 * smoothstep(s, 0.2, 2.8) + 0.05 * Math.sin(s * 2.1), this.yaw + 0.5 * smoothstep(s, 0, 4), 0.5 * k * k - 0.35 * smoothstep(s, 0.3, 3.5) + 0.07 * Math.sin(s * 1.3)); return;
    }
    if (this.state !== 'fall' && this.state !== 'over') return;
    const [k2, tug] = this.hauled(this.t), wob = (n) => Math.sin(this.t * 7.3 + n) * Math.sin(this.t * 11.9 + n * 2.7) * tug; // it only shakes while it moves
    const t = this.t, k = clamp(t / 0.45, 0, 1), f = k * k, back = this.back + this.pull * k2, hop = t > 0.45 ? 0.05 * Math.exp(-(t - 0.45) * 6) * Math.abs(Math.sin((t - 0.45) * 14)) : 0;
    camera.position.set(this.at.x + Math.sin(this.yaw) * back * f, lerp(this.floor + this.eye, this.rest, f) + hop + 0.022 * tug + 0.012 * wob(1), this.at.z + Math.cos(this.yaw) * back * f);
    camera.rotation.set(lerp(camera.rotation.x, 0.13, f), this.yaw + 0.05 * f + 0.10 * wob(3) + 0.22 * k2, 1.12 * f + 0.4 * f * (1 - k) - 0.10 * k2 + 0.07 * wob(5));
    if (this.mine.close.visible) this.frame(camera, 1, lerp(0.30, 0.130, clamp((t - 2.84) / 0.24, 0, 1) ** 1.5) - 0.012 * this.mine.jaws[0][0], 0.94);
  }
  torch(lamp, fwd) {
    if (this.saved) { fwd.set(0, 0, -1).applyQuaternion(this.cam.quaternion); return; }
    if (this.state === 'face' && this.t > 0.42) { lamp.position.set(0.06, 0.06, 0.04).applyQuaternion(this.cam.quaternion).add(this.cam.position); fwd.copy(this.mine.close.localToWorld(this.d.copy(HEAD))).sub(lamp.position).normalize(); return; }
    if (this.state === 'face') { const k = (this.d0 ?? 1.15) - 0.23, a = this.was + this.turn * this.whip; fwd.set(this.at.x - Math.sin(a) * k, (this.lens ?? 0) + HEAD.y - 0.025, this.at.z - Math.cos(a) * k).sub(lamp.position).normalize(); return; }
    if (this.fell || this.state !== 'fall' && this.state !== 'over') return;
    const f = clamp(this.t / 0.45, 0, 1); lamp.position.y = Math.max(lamp.position.y, this.floor + 0.24); // it rolls to a stop pointing along the ground
    if (this.t > 2.75 && this.t < 4.9) { // it has rolled round to light him, from just above the lens
      lamp.position.set(0.03, 0.05, 0.05).applyQuaternion(this.cam.quaternion).add(this.cam.position); fwd.copy(this.mine.close.localToWorld(this.d.copy(HEAD))).sub(lamp.position).normalize(); return;
    }
    this.d.set(this.at.x - Math.sin(this.yaw) * this.stand, this.floor + 0.12, this.at.z - Math.cos(this.yaw) * this.stand).sub(lamp.position).normalize(); fwd.lerp(this.d, f).normalize();
  }
}
