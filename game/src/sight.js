import * as THREE from 'three';
import { another, Body, cutOut } from './body.js';

const { clamp, smoothstep: ss, lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a), V = new THREE.Vector3(), W = new THREE.Vector3(), O = new THREE.Vector3();
const LONG = 10.5, DEEP = 2.5; // how far you must be able to see, and how much dark must be left behind whatever is there
const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** The long views in the mine: places to stand, and the directions in which you can see a long way from there. Worked out from the map, after the rooms are shuffled. */
export function longViews(map) {
  const out = [], n = 48, len = new Float32Array(n);
  for (let z = -79; z < -7; z += 0.8) for (let x = -56; x < 16; x += 0.8) {
    const k = map.idx(x, z); if (map.dist[k] < 0.35 || map.dist[k] > 90 || map.fall[k] || map.ceil[k] - map.floor[k] < 1.75 || (x > 7 && z < -54)) continue;
    O.set(x, map.floor[k] + 1.5, z); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; len[i] = map.ray(O, V.set(-Math.sin(a), 0, -Math.cos(a)), 26); }
    for (let i = 0; i < n; i++) if (len[i] >= LONG && len[i] >= len[(i + 1) % n] && len[i] > len[(i + n - 1) % n]) { const a = i / n * Math.PI * 2; if (z - Math.cos(a) * len[i] < -4) out.push({ x, z, a, len: len[i] }); }
  }
  return out;
}
/** The long view from here that lies nearest to the way you are facing, checked again from the lens itself. */
function view(views, map, camera, yaw, off) {
  const p = camera.position; let best = null, m = off;
  for (const v of views) { if (Math.abs(v.x - p.x) > 0.9 || Math.abs(v.z - p.z) > 0.9) continue; const d = Math.abs(turn(v.a - yaw)); if (d < m) { m = d; best = v; } }
  if (!best) return null; let len = 0, a = best.a; for (let i = -4; i <= 4; i++) { const b = best.a + i * 0.03, l = map.ray(p, V.set(-Math.sin(b), -0.02, -Math.cos(b)), 26); if (l > len) { len = l; a = b; } }
  return len >= LONG ? { a, len } : null;
}

/** Eyes in the dark: rare, only at the far end of a long view, and never against rock. They flick, blink, or stare and then turn away. */
export class Glints {
  constructor(views) {
    this.views = views; this.o = new THREE.Group(); this.o.visible = false; this.log = []; this.next = rnd(75, 160); this.set = 0;
    const g = new THREE.SphereGeometry(0.0088, 10, 8); this.e = [-1, 1].map((s) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0 })); m.userData.s = s; this.o.add(m); return m; });
  }
  clear(map, from, d) { let far = 99; for (const s of [0, -0.3, 0.3]) far = Math.min(far, map.ray(from, W.set(V.x * d - V.z * s, V.y * d, V.z * d + V.x * s).normalize(), d + DEEP + 0.1)); return far; }
  place(S, map, camera) {
    const v = view(this.views, map, camera, S.yaw, 0.45); if (!v) return 0;
    for (let n = 0; n < 40; n++) {
      const a = v.a + rnd(-0.08, 0.08), d = rnd(Math.max(7.5, Math.min(10, v.len * 0.55)), Math.min(12.5, v.len - DEEP)), x = camera.position.x - Math.sin(a) * d, z = camera.position.z - Math.cos(a) * d, k = map.idx(x, z), y = map.floor[k] + rnd(0.5, 1.8);
      if (map.dist[k] < 0.35 || map.fall[k] || y > map.ceil[k] - 0.12) continue;
      V.set(x, y, z).sub(camera.position).normalize(); if (this.clear(map, camera.position, d) < d + DEEP) continue;
      this.o.position.set(x, y, z); this.yaw = Math.atan2(camera.position.x - x, camera.position.z - z); this.tilt = rnd(-0.22, 0.22); this.o.scale.setScalar(Math.max(1.1, d / 6.5)); return d;
    }
    return 0;
  }
  start(kind) { this.kind = kind; this.t = 0; this.way = Math.random() < 0.5 ? -1 : 1; this.hold = kind === 'flick' ? rnd(0.18, 0.28) : kind === 'blink' ? rnd(0.45, 0.8) : rnd(0.9, 1.7); this.life = kind === 'flick' ? this.hold : kind === 'blink' ? this.hold + 0.15 + rnd(0.3, 0.6) : this.hold + 0.5; this.o.visible = true; }
  update(dt, S, map, camera, sound, ending, busy) {
    if (this.o.visible) {
      const t = this.t += dt, near = this.o.position.distanceTo(camera.position) < 5; if (t > this.life || ending.running || near) { this.o.visible = false; if (Math.random() < 0.4) sound?.hit(sound.at(this.o.position, 1.2), 'pat', 0.7); return; }
      let lid = 1, th = 0; const u = t - this.hold;
      if (this.kind === 'blink') lid = Math.max(1 - ss(u, 0, 0.05) + ss(u, 0.10, 0.15), 0) * (1 - ss(t, this.life - 0.06, this.life)); // shut, open, shut for good
      if (this.kind === 'turn') th = this.way * 1.7 * ss(u, 0, 0.5) + 0.05 * Math.sin(t * 1.7);
      this.o.rotation.set(0, this.yaw, 0); this.o.rotateZ(this.tilt); this.o.rotateY(th); // on a head: the further eye goes out of sight first
      for (const m of this.e) { const s = m.userData.s, face = Math.cos(th + s * 0.38 * Math.min(1, Math.abs(th) * 3)); m.position.set(s * 0.032, 0, 0.075); m.scale.set(1, Math.max(0.04, lid), 1); m.material.color.setHex(0xd9ecff).multiplyScalar(0.55 * S.level * (lid < 0.08 ? 0 : 1) * ss(face, 0.45, 0.9)); }
      return;
    }
    if (ending.running || S.time < this.next || busy || S.dip || S.level < 0.6 || !S.eyesGone && S.pos.z > -21) return;
    const d = this.place(S, map, camera); if (!d) { this.next = S.time + 0.25; return; }
    const r = Math.random(); this.start(r < 0.3 ? 'flick' : r < 0.62 ? 'blink' : 'turn'); this.next = S.time + rnd(130, 280); this.log.push([+S.time.toFixed(1), +d.toFixed(1), this.kind]);
  }
}

const CHANCE = 0.12, MOST = 2, APART = 90; // of each time you spin round in one of those places; per game; seconds
/** Turn round quickly where the view is long and, once in a while, she is there: down on her hands at the very edge of the light. Then she runs from it. */
export class Lurker {
  constructor(mine, views) {
    this.views = views; this.fig = another(mine.caged); this.fig.visible = false; this.body = new Body(this.fig); this.state = 'wait'; this.past = []; this.count = 0; this.next = 60; this.log = []; this.spun = false; this.v = 0;
    const own = new Map(); this.fig.traverse((o) => { if (!o.isMesh) return; const m = o.material; if (!own.has(m)) { const c = m.clone(); if (m === mine.eyeShine) this.eye = c; else if (c.color && !c.map && !c.vertexColors) { if (c.color.r > 0.02) c.color.multiplyScalar(3.2); else c.color.setRGB(0.95, 0.88, 0.78).multiplyScalar(c.color.r > 0.001 ? 0.14 : 0.05); } if (m !== mine.eyeShine && c.emissive) c.emissiveIntensity = 0; own.set(m, c); } o.material = own.get(m); });
  }
  get on() { return this.state !== 'wait'; }
  spin(S) { // more than about 110 degrees within a second
    const y = this.past; y.push([S.time, S.yaw]); while (S.time - y[0][0] > 1.0) y.shift(); const far = Math.abs(S.yaw - y[0][1]) > 1.9, fresh = far && !this.spun; this.spun = far; return fresh;
  }
  place(S, map, camera) {
    const v = view(this.views, map, camera, S.yaw, 0.45); if (!v) return false;
    for (let n = 0; n < 30; n++) {
      const d = rnd(6.6, Math.min(8.6, v.len - 3.5)), a = v.a + rnd(-0.10, 0.10), x = camera.position.x - Math.sin(a) * d, z = camera.position.z - Math.cos(a) * d, k = map.idx(x, z);
      if (map.dist[k] < 0.42 || map.fall[k] || map.ceil[k] - map.floor[k] < 1.5) continue; V.set(x, map.floor[k] + 0.7, z).sub(camera.position); const l = V.length(); if (map.ray(camera.position, V.divideScalar(l), l) < l - 0.15) continue;
      this.fig.position.set(x, map.floor[k], z); this.fig.rotation.set(0, Math.atan2(camera.position.x - x, camera.position.z - z) + rnd(-0.35, 0.35), 0); this.a = v.a; return true;
    }
    return false;
  }
  begin(S) { this.state = 'crouch'; this.due = 0; this.t = this.seen = this.v = this.step = 0; this.hold = rnd(0.30, 0.60); this.count++; this.next = S.time + APART; this.fig.visible = true; this.log.push([+S.time.toFixed(1), +this.fig.position.x.toFixed(1), +this.fig.position.z.toFixed(1)]); }
  end() { this.state = 'wait'; this.fig.visible = false; }
  update(dt, S, map, camera, fwd, sound, ending, busy) {
    const spun = this.spin(S), f = this.fig;
    if (this.state === 'wait') { if (spun) this.due = Math.random() < CHANCE ? S.time + 0.8 : 0; // you may still be turning
      if (!this.due || S.time > this.due || ending.running || busy || S.time < this.next || this.count >= MOST || S.dip || S.level < 0.6 || !S.on || S.safe) return; if (this.place(S, map, camera)) this.begin(S); else return; }
    if (ending.running || busy) return this.end(); this.t += dt;
    const p = V.copy(f.position).setY(f.position.y + 0.8), dist = p.distanceTo(camera.position), lit = p.sub(camera.position).normalize().dot(fwd);
    if (this.state === 'crouch') {
      this.eye.emissiveIntensity = 0.7 * clamp(lit * 9 - 8, 0, 1) * S.level; this.body.pose(this.t, { crouch: 1, stir: 1 }); if (lit > 0.90 && S.level > 0.3) this.seen += dt;
      if (this.seen > this.hold || (this.seen > 0 && dist < 4.5)) { this.state = 'run'; cutOut(S); this.t = 0; this.n = -1; this.from = f.rotation.y; sound?.rasp(p.copy(f.position).setY(1), 0.7); S.glitch = Math.max(S.glitch, 0.2); } else if (this.t > 2.6 && !this.seen) this.end();
      return;
    }
    // away from you, by whichever way is most open
    const t = this.t; this.v = Math.min(8.8, this.v + dt * 28); let best = -9, way = this.a; for (let i = -7; i <= 7; i++) { const a = this.a + i * 0.16, x = f.position.x - Math.sin(a) * 0.9, z = f.position.z - Math.cos(a) * 0.9, s = Math.min(0.7, map.sample(map.dist, x, z)) - 0.03 * Math.abs(i) - (map.fall[map.idx(x, z)] ? 5 : 0); if (s > best) { best = s; way = a; } }
    this.a += turn(way - this.a) * Math.min(1, dt * 10); const x = f.position.x - Math.sin(this.a) * this.v * dt, z = f.position.z - Math.cos(this.a) * this.v * dt; if (map.sample(map.dist, x, z) > 0.12) f.position.set(x, map.sample(map.floor, x, z), z);
    f.rotation.y = this.from + turn(this.a + Math.PI - this.from) * ss(t, 0, 0.18); this.eye.emissiveIntensity = 0; this.step += this.v * dt * 2.7; this.body.pose(t, { crouch: 1 - 0.62 * ss(t, 0, 0.5), run: ss(t, 0.02, 0.2), step: this.step }); const n = Math.floor(this.step / Math.PI); if (n !== this.n) { this.n = n; sound?.bare(f.position, 1.1); }
    if (t > 2.6 || dist > 17 || (t > 0.5 && map.ray(camera.position, p.copy(f.position).setY(f.position.y + 0.9).sub(camera.position).normalize(), dist) < dist - 0.6)) this.end();
  }
}
