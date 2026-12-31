import * as THREE from 'three';

const rnd = (a, b) => a + Math.random() * (b - a), V = new THREE.Vector3();
const STEP = 5, FIRST = 70; // map cells between places considered; seconds before the first
const SIZE = { Gift_row: 1.7, Gift_face: 1.45, Gift_doll: 1.25, Gift_pair: 1.25 };
const ORDER = ['Gift_row', 'Gift_face', 'Gift_doll', 'Gift_pair'];

/** She likes you. Small things, carefully arranged, set down where you have already been; then, later, where you are about to go. */
export class Gifts {
  constructor(groups, map, pools) { this.all = ORDER.map((n) => groups.find((g) => g.name === n)); for (const g of this.all) g.visible = false; this.map = map; this.pools = pools; this.i = 0; this.next = FIRST; this.tries = 0; this.now = null; this.path = []; this.log = []; }
  /** Everywhere within `max` metres' walk, nearest first, as [cell, metres, cell it was reached from]. */
  reach(S, max) {
    const m = this.map, W = m.W, out = [], seen = new Set(), k0 = m.idx(S.pos.x, S.pos.z), q = [[k0, 0, k0]]; seen.add(k0);
    for (let i = 0; i < q.length; i++) { const [k, d] = q[i]; out.push(q[i]); if (d > max) continue; for (const s of [STEP, -STEP, STEP * W, -STEP * W]) { const n = k + s; if (seen.has(n) || !(m.dist[n] > 0.2)) continue; seen.add(n); q.push([n, d + STEP * m.C, k]); } }
    return out;
  }
  xz(k) { const m = this.map; return [m.x0 + (k % m.W + 0.5) * m.C, m.z0 + (Math.floor(k / m.W) + 0.5) * m.C]; }
  /** Level ground against the wall, out of the water and out of the daylight. */
  good(k) {
    const m = this.map, d = m.dist[k]; if (d < 0.40 || d > 0.66 || m.fall[k] || m.ceil[k] - m.floor[k] < 1.5) return false; const [x, z] = this.xz(k); if (z > -5 || z < -55 && x > 7 || this.pools.some((w) => w.contains(x, z) && w.level > m.floor[k] - 0.02)) return false;
    let lo = 9, hi = -9; for (let a = 0; a < 16; a++) { const r = a < 8 ? 0.34 : 0.17, y = m.raw[m.idx(x + r * Math.cos(a * 0.785), z + r * Math.sin(a * 0.785))]; lo = Math.min(lo, y); hi = Math.max(hi, y); } return hi - lo < 0.045;
  }
  /** Whether the camera could make out something on the ground there. */
  view(x, z, camera, fwd, wide) { V.set(x, this.map.floor[this.map.idx(x, z)] + 0.15, z).sub(camera.position); const l = V.length(); V.divideScalar(l); return V.dot(fwd) > wide && this.map.ray(camera.position, V, l) > l - 0.35; }
  place(S, camera, fwd, sound) {
    const behind = this.i < 2 && !this.tries, been = (x, z) => this.path.some((p) => Math.hypot(p.x - x, p.z - z) < 1.3), all = this.reach(S, behind ? 9 : 17), from = new Map(all.map((q) => [q[0], q[2]])), ok = [];
    for (const [k, d] of all) { if (d < (behind ? 4.5 : 8.5) || !this.good(k)) continue; const [x, z] = this.xz(k); if (been(x, z) !== behind || this.view(x, z, camera, fwd, behind ? 0.35 : -2)) continue; ok.push([k, x, z]); }
    if (!ok.length) return false; const [k, x, z] = ok[Math.random() * ok.length | 0]; let b = k; for (let n = 0; n < 9; n++) b = from.get(b) ?? b; const [bx, bz] = this.xz(b), g = this.all[this.i], m = this.map;
    g.position.set(x, 0, z); g.rotation.y = Math.atan2(bx - x, bz - z) + rnd(-0.25, 0.25); g.updateMatrixWorld(true); g.scale.setScalar(SIZE[g.name]); g.updateMatrixWorld(true); const s = SIZE[g.name], floor = (p) => { let y = -9; for (const [i, j] of [[0, 0], [0.03, 0], [-0.03, 0], [0, 0.03], [0, -0.03]]) y = Math.max(y, m.raw[m.idx(p.x + i, p.z + j)]); return y; };
    if (g.children.length > 6) for (const o of g.children) { o.position.y = (floor(o.getWorldPosition(V)) + 0.004) / s; } else g.position.y = Math.min(floor(g.position), floor(V.set(x + 0.06, 0, z)), floor(V.set(x - 0.06, 0, z))) - 0.004;
    g.visible = true; this.now = { g, x, z, t: S.time, behind }; this.log.push(['left ' + g.name.slice(5) + (behind ? ' behind' : ' ahead'), +S.time.toFixed(1), +x.toFixed(1), +z.toFixed(1)]);
    if (behind) for (let i = 0; i < 3; i++) sound?.hit(sound.at(V.set(x, 0.1, z), 0.9), 'pat', 3.2 - i * 0.6, 1.3, 0.5 + i * rnd(0.22, 0.4)); // the click of something being set down, once you have your back to it
    return true;
  }
  update(S, camera, fwd, sound, ending, busy) {
    if (ending.running) return; const l = this.path.at(-1); if (!l || Math.hypot(l.x - S.pos.x, l.z - S.pos.z) > 0.6) this.path.push({ x: S.pos.x, z: S.pos.z });
    const n = this.now; if (n && !n.found) {
      const d = Math.hypot(n.x - S.pos.x, n.z - S.pos.z);
      if (d < 4.2 && S.level > 0.35 && this.view(n.x, n.z, camera, fwd, 0.90)) { n.found = true; this.i++; this.tries = 0; this.next = S.time + rnd(45, 75); this.log.push(['found', +S.time.toFixed(1)]); return; }
      if ((d > 13 && n.behind || d > 24 || S.time - n.t > 90) && d > 6 && !this.view(n.x, n.z, camera, fwd, 0.3)) { n.g.visible = false; this.now = null; this.tries++; this.next = S.time + rnd(3, 8); }
      return;
    }
    if (busy || this.i >= this.all.length || S.time < this.next || S.safe || S.pos.z > -7) return; this.next = S.time + 1.5; this.place(S, camera, fwd, sound);
  }
}
