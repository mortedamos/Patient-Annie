import { FEET } from './audio.js'; // the steps behind you stay in proportion to yours
import { inWing } from './workings.js';
import * as THREE from 'three';
import { another, Body } from './body.js';

const { clamp, smoothstep, lerp } = THREE.MathUtils;
// Where something walks behind you (along the tunnel), and on what
const TRAILS = [{ from: -3.5, to: -10.5, kind: 'bare' }, { from: -32.5, to: -38, kind: 'deep' }, { from: -40.5, to: -47.5, kind: 'bare' }];
const SLOT = new THREE.Vector3(6.15, -0.62, -31.15), DRUM = new THREE.Vector3(9.05, 1.1, -52.6);
const RUN = [new THREE.Vector3(12.0, 0, -53.75), new THREE.Vector3(8.4, 0, -54.35)]; // behind the winding drum, right to left

/** What the stalker does before the shaft. Everything here happens once, and stops for good when the ending begins. */
const CAUGHT = 0.2; // how often, when you stop, theirs are heard to go on
export class Haunts {
  constructor(mine) {
    this.fig = another(mine.caged); this.body = new Body(this.fig); this.eye = mine.eyeShine.clone(); this.looks = new Map(); // its own materials, so nothing here can alter the figure in the ending
    this.fig.traverse((o) => { if (!o.isMesh) return; const m = o.material; if (!this.looks.has(m)) this.looks.set(m, m === mine.eyeShine ? this.eye : Object.assign(m.clone(), { userData: { base: m.color.clone() } })); o.material = this.looks.get(m); });
    this.fig.visible = false; this.queue = []; this.path = []; this.trails = TRAILS.map((t) => ({ ...t, steps: 0, echoes: 0, done: false }));
    this.slot = { state: 'wait', seen: 0 }; this.drum = { state: 'wait', t: 0 }; this.v = new THREE.Vector3(); this.log = []; this.tail = { on: false, n: 0, next: 40 }; this.run = 0;
  }
  /** A little paler than in the cage: further off, and against black, it would vanish. */
  tone(cloth, skin) { for (const m of this.looks.values()) if (m !== this.eye) { const b = m.userData.base; if (b.r > 0.02) m.color.copy(b).multiplyScalar(skin); else m.color.setRGB(0.95, 0.88, 0.78).multiplyScalar(b.r > 0.001 ? cloth : cloth * 0.35); } }
  show(on) { this.fig.visible = on; }
  note(k, S) { this.log.push([k, +S.time.toFixed(1), +S.pos.x.toFixed(1), +S.pos.z.toFixed(1)]); }
  /** One slow fade of the lamp, during which the figure goes. */
  dim(S, low, hold) { S.dip = { t: 0, steps: [[0, S.level], [0.28, low], [0.28 + hold, low], [0.75 + hold, 1]], deep: true }; S.glitch = Math.max(S.glitch, 0.3); }
  face(S) { this.fig.rotation.y = Math.atan2(S.pos.x - this.fig.position.x, S.pos.z - this.fig.position.z); }
  aim(p, camera, fwd) { return this.v.copy(p).sub(camera.position).normalize().dot(fwd); }

  /** One footstep to come, unless she is knocking: she cannot be doing both. */
  put(S, q) { if (!S.knocks && !S.watched) this.queue.push(q); }
  /** Can footsteps be heard, or are some about to be? */
  walking(S) { return this.tail.on || this.queue.length > 0 || S.time < (this.heard ?? -99) + 3; }
  /** Called on each of your steps. */
  step(S) {
    const p = S.pos.clone(); this.path.push(p); if (this.path.length > 40) this.path.shift(); this.run++; if (this.follow(S) || inWing(S.pos)) return;
    const t = this.trails.find((q) => !q.done && S.pos.z < q.from && S.pos.z > q.to); if (!t) return;
    if (++t.steps < 5) return;
    this.echo(S, t, 0.34);
  }
  /** Anywhere, now and then: for a dozen steps or so, there is one of theirs for each of yours. */
  follow(S) {
    const t = this.tail; if (this.trails.some((q) => !q.done && S.pos.z < q.from + 1 && S.pos.z > q.to && !inWing(S.pos)) || S.surface === 'crawl' || S.hunted || S.safe || S.knocks) { t.on = false; return false; }
    if (!t.on) { if (S.time < t.next || this.run < 4) return false; t.on = true; t.n = 0; t.len = 8 + Math.random() * 8 | 0; this.note('followed', S); }
    if (++t.n > t.len + 10) { t.on = false; t.next = S.time + this.lull(S); return false; }
    this.put(S, { at: S.time + 0.30 + Math.random() * 0.07, kind: S.water > -50 ? 'wet' : 'bare', g: Math.min(0.8, 0.28 + t.n * 0.05), p: this.behind(S) }); return true;
  }
  lull(S) { return lerp(60, 26, clamp(S.time / 480, 0, 1)) * (0.8 + 0.4 * Math.random()); }
  /** You have stopped. They have not, quite. */
  extra(S, n) { const p = this.behind(S); for (let i = 0; i < n; i++) this.put(S, { at: S.time + 0.38 + i * 0.58 + Math.random() * 0.1, kind: S.water > -50 ? 'wet' : 'bare', g: 0.8 - i * 0.12, p: p.clone().lerp(S.pos, i * 0.16) }); }
  echo(S, t, delay) { t.echoes++; t.last = S.time; this.put(S, { at: S.time + delay, kind: t.kind, g: Math.min(0.75, 0.30 + t.echoes * 0.06), p: this.behind(S) }); }
  /** About four metres back along the way you came. */
  behind(S) { let d = 0, q = S.pos, i = this.path.length - 1; for (; i >= 0 && d < 4; i--) { d += this.path[i].distanceTo(q); q = this.path[i]; } return q.clone().setY(q.y + 0.1); }

  update(dt, S, map, camera, fwd, sound, pool, ending) {
    if (ending.running) { if (!this.over) { this.over = true; this.show(false); this.queue.length = 0; } return; }
    // footsteps: yours stop, and usually theirs do too. Only now and then are they caught out
    const v = Math.hypot(S.vel.x, S.vel.y), T = this.tail; if (S.watched) { this.queue.length = 0; T.on = false; T.next = Math.max(T.next, S.time + 12); }
    if (v < 0.12) {
      if (T.on && T.n > 2 && !S.hunted && !S.knocks) { if (Math.random() < CAUGHT) { const n = 1 + (Math.random() * 3 | 0); this.extra(S, n); this.note('extra ' + n, S); } else this.queue.length = 0; T.on = false; T.next = S.time + this.lull(S); }
      else if (this.run > 5 && !T.on && !S.hunted && !S.knocks && !S.safe && S.time > 30 && Math.random() < 0.02) { this.extra(S, 1); this.note('one more', S); }
      this.run = 0;
    } else if (T.on && this.path.length > 6 && this.aim(this.behind(S).setY(S.pos.y + 1), camera, fwd) > 0.5) { T.on = false; T.next = S.time + this.lull(S); } // you are looking; there is nobody there
    const away = inWing(S.pos); if (!away) for (const t of this.trails) if (!t.done && t.echoes >= 3) {
      const out = S.pos.z < t.to || S.pos.z > t.from + 1;
      if (v < 0.12 || out) { t.done = true; this.note('steps ' + t.kind + (out ? ' passed' : ' caught'), S); if (v < 0.12 && Math.random() >= CAUGHT) { this.queue.length = 0; continue; } const p = this.behind(S); this.put(S, { at: S.time + 0.42, kind: t.kind, g: 0.75, p }); this.put(S, { at: S.time + 1.02, kind: t.kind, g: 0.6, p }); }
    }
    for (let i = this.queue.length - 1; i >= 0; i--) if (S.time >= this.queue[i].at) {
      const q = this.queue.splice(i, 1)[0]; this.heard = S.time; if (q.kind === 'wet') sound?.wade(q.p, q.g * FEET); else if (q.kind === 'deep') { sound?.wade(q.p, q.g * FEET); pool.ring(q.p.x, q.p.z, 0.3, S.time); } else sound?.bare(q.p, q.g * FEET);
    }
    if (away) return; this.inSlot(dt, S, camera, fwd, sound, pool); this.byDrum(dt, S, map, camera, fwd, sound);
  }

  /** The light blinks. When it comes back something is standing in the gap; it blinks again and nothing is. */
  inSlot(dt, S, camera, fwd, sound, pool) {
    const h = this.slot, f = this.fig; if (h.state === 'done') return;
    if (h.state === 'wait') {
      if (S.pos.z > -26.5 || S.pos.z < -31) return;
      if (S.pos.z < -29.0) return this.leave(S, sound, pool, 'unseen');
      this.v.copy(SLOT); this.v.y += 1.3; h.seen = this.aim(this.v.clone(), camera, fwd) > 0.95 && S.level > 0.6 && !S.dip ? h.seen + dt : 0;
      if (h.seen > 0.12) { h.state = 'blink'; h.t = 0; S.dip = { t: 0, steps: [[0, S.level], [0.09, 0.02], [0.24, 0.02], [0.27, 1], [0.33, 1], [0.37, 0.02], [0.85, 0.02], [1.35, 1]], deep: true }; S.glitch = Math.max(S.glitch, 0.35); f.position.copy(SLOT); this.tone(0.20, 6); }
      return;
    }
    h.t += dt; this.face(S); this.body.pose(h.t * 2.4, { stir: 1.8, jolt: smoothstep(h.t, 0.19, 0.42) }); this.show(h.t > 0.12 && h.t < 0.38); this.eye.emissiveIntensity = 2.4 * S.level;
    if (h.t > 0.38) this.leave(S, sound, pool, 'seen');
  }
  leave(S, sound, pool, how) { this.slot.state = 'done'; this.show(false); this.note('slot ' + how, S); for (let i = 0; i < 3; i++) this.queue.push({ at: S.time + 0.15 + i * 0.75, kind: 'deep', g: 0.8 - i * 0.18, p: new THREE.Vector3(SLOT.x + 0.35 * i, -0.35, SLOT.z - 0.8 * i) }); }

  byDrum(dt, S, map, camera, fwd, sound) {
    const h = this.drum, f = this.fig; if (h.state === 'done') return;
    if (h.state === 'wait') {
      if (S.pos.z > -48.6 || S.pos.z < -52.2) return;
      const looking = this.aim(DRUM, camera, fwd) > 0.90 && S.level > 0.5;
      if (looking) h.look = (h.look || 0) + dt;
      if (h.look > 0.35) { h.state = 'run'; h.t = 0; this.tone(0.09, 3.2); this.show(true); sound?.creak(DRUM, 1.1); this.note('drum', S); }
      else if (S.pos.z < -51.9) { h.state = 'done'; this.note('drum heard only', S); for (let i = 0; i < 4; i++) this.queue.push({ at: S.time + i * 0.24, kind: 'bare', g: 0.8, p: RUN[0].clone().lerp(RUN[1], i / 3) }); }
      return;
    }
    h.t += dt; const T = 0.85, k = clamp(h.t / T, 0, 1), e = k * k * (3 - 2 * k), n = Math.floor(h.t / 0.19);
    f.position.lerpVectors(RUN[0], RUN[1], e); f.position.y = map.sample(map.floor, f.position.x, f.position.z) - 0.06 + 0.035 * Math.abs(Math.sin(h.t * 16.5));
    f.rotation.y = lerp(-Math.PI / 2, -0.5, smoothstep(k, 0.75, 1)); this.eye.emissiveIntensity = 0;
    this.body.pose(h.t, { run: 1, crouch: 0.15, step: h.t * Math.PI / 0.19 });
    if (n !== h.n && k < 1) { h.n = n; sound?.bare(f.position, 0.9); }
    if (!h.dim && h.t > T - 0.32) { h.dim = true; this.dim(S, 0.05, 0.30); }
    if (h.t > T + 0.10) { h.state = 'done'; this.show(false); }
  }
}
