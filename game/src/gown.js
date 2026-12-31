import * as THREE from 'three';

/** The skirt of her gown. It is sewn on round her ribs and otherwise hangs free, so what shape it has comes from her hips, thighs and knees pushing against it from inside. */
const M = 24, LEN = 1.10, HEM = 1.72, H = 1 / 120, LOOSE = 7, { clamp } = THREE.MathUtils, v = new THREE.Vector3(), v2 = new THREE.Vector3(), inv = new THREE.Matrix4();
// what is inside it: [bone, from, to, radius there, radius there], each end measured from that bone
const FRAME = [
  ['Chest', [0, -0.02, 0], [0, 0.10, 0], 0.112, 0.118], ['Pelvis', [0, 0.02, 0.0], [0, 0.26, 0.0], 0.090, 0.086], ['Pelvis', [-0.085, 0.0, 0.004], [0.085, 0.0, 0.004], 0.080, 0.080], ['Pelvis', [-0.070, -0.075, -0.004], [0.070, -0.075, -0.004], 0.088, 0.088],
  ...['L', 'R'].flatMap((s) => [['Thigh' + s, [0, 0, 0], 'Shin' + s, 0.062, 0.040], ['Shin' + s, [0, 0, 0.012], 'Foot' + s, 0.043, 0.030], ['Shin' + s, [0, 0.012, 0.016], [0, -0.014, 0.018], 0.058, 0.058], ['Foot' + s, [0, -0.02, 0], [0.008, -0.05, 0.12], 0.034, 0.030]]),
], SIDED = 32;
export class Gown {
  constructor(fig, bones, cloth) {
    this.fig = fig; this.bones = bones; const ring = cloth.userData.ring, N = this.N = ring.length / 3, n = this.n = N * M; this.ring = ring; this.at = new THREE.Vector3().fromArray(bones.Chest.userData.home);
    this.x = new Float32Array(n * 3); this.o = new Float32Array(n * 3); this.cap = new Float32Array(FRAME.length * 8); this.t = null; this.over = 0; this.was = new THREE.Vector3(); this.out = new Float32Array(N * 2); this.go = new THREE.Vector3();
    // torn at the bottom: every column has a length of its own, and here and there a split runs up from the hem
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; this.len = new Float32Array(n); this.down = new Float32Array(n); this.wide = new Float32Array(M); this.cut = new Uint8Array(n);
    let wear = 0; for (let i = 0; i < N; i++) { wear = wear * 0.55 + (rnd() - 0.5) * 0.75; const c = clamp(0.78 + wear + 0.22 * Math.sin(i / N * Math.PI * 4 + 1), 0.25, 1.2); for (let j = 1; j < M; j++) { const k = j * N + i; this.len[k] = LEN / (M - 1) * (j >= M - LOOSE ? c : 1); this.down[k] = this.down[k - N] + this.len[k]; } }
    for (let q = 0; q < 8; q++) { const i = Math.floor((q + rnd() * 0.8) / 8 * N) % N, from = 15 + Math.floor(rnd() * 7); for (let j = from; j < M; j++) this.cut[j * N + i] = 1; }
    let girth = 0; for (let i = 0; i < N; i++) { const a = i * 3, b = ((i + 1) % N) * 3; girth += Math.hypot(ring[a] - ring[b], ring[a + 2] - ring[b + 2]); } for (let j = 0; j < M; j++) this.wide[j] = (girth + (HEM - girth) * Math.pow(j / (M - 1), 0.8)) / N;
    const g = new THREE.BufferGeometry(), I = []; for (let j = 0; j < M - 1; j++) for (let i = 0; i < N; i++) { if (this.cut[(j + 1) * N + i]) continue; const a = j * N + i, b = j * N + (i + 1) % N; I.push(a, a + N, b, b, a + N, b + N); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(I);
    const m = this.mesh = new THREE.Mesh(g, cloth.material); m.name = 'Gown'; m.userData.kind = 'Shroud'; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; fig.add(m);
  }
  /** Where her bones are now, in the room. */
  frame() {
    this.fig.updateWorldMatrix(true, true); const C = this.cap; let k = 0;
    for (const [bone, a, b, ra, rb] of FRAME) { const m = this.bones[bone].matrixWorld; v.fromArray(a).applyMatrix4(m).toArray(C, k); if (typeof b === 'string') v2.setFromMatrixPosition(this.bones[b].matrixWorld); else v2.fromArray(b).applyMatrix4(m); v2.sub(v).toArray(C, k + 3); C[k + 6] = ra + 0.010; C[k + 7] = rb - ra; k += 8; }
    this.ground = this.fig.getWorldPosition(v).y + 0.012;
  }
  sew() { const m = this.bones.Chest.matrixWorld, { x, ring, at, N } = this; for (let i = 0; i < N; i++) { v.fromArray(ring, i * 3).sub(at).applyMatrix4(m).toArray(x, i * 3); }
    let cx = 0, cz = 0; for (let i = 0; i < N; i++) { cx += x[i * 3] / N; cz += x[i * 3 + 2] / N; } for (let i = 0; i < N; i++) { const dx = x[i * 3] - cx, dz = x[i * 3 + 2] - cz, l = Math.hypot(dx, dz) || 1; this.out[i * 2] = dx / l; this.out[i * 2 + 1] = dz / l; } }
  /** Let it fall from where she stands, before anyone sees it. She starts upright: Body then bends her into her pose with the cloth already on. */
  drape() {
    const { x, o, N, down } = this; this.sew(); this.fig.getWorldPosition(this.was); let cx = 0, cz = 0; for (let i = 0; i < N; i++) { cx += x[i * 3] / N; cz += x[i * 3 + 2] / N; }
    for (let i = 0; i < N; i++) { const a = i * 3, dx = x[a] - cx, dz = x[a + 2] - cz, l = Math.hypot(dx, dz) || 1; for (let j = 1; j < M; j++) { const k = (j * N + i) * 3, u = j / (M - 1), y = x[a + 1] - down[j * N + i], out = l + 0.10 * u + 0.022 * u * Math.sin(i / N * Math.PI * 18 + 2 * Math.sin(i * 0.5)) + Math.max(0, this.ground - y); x[k] = cx + dx / l * out; x[k + 1] = Math.max(this.ground, y); x[k + 2] = cz + dz / l * out; } }
    o.set(x); this.go.set(0, 0, 0); this.over = 0; this.settle(20);
  }
  settle(n) { for (let q = 0; q < n; q++) this.step(0.92); }
  step(keep) {
    const { out, x, o, N, n, len, wide, cut, down, cap: C, ground } = this, g = -9.8 * H * H, gx = this.go.x, gz = this.go.z; // the air round her moves with her, mostly
    for (let k = N; k < n; k++) { const a = k * 3; x[a] += gx; o[a] += gx; x[a + 2] += gz; o[a + 2] += gz; for (let q = 0; q < 3; q++) { const p = x[a + q], d = clamp((p - o[a + q]) * keep, -0.045, 0.045); o[a + q] = p; x[a + q] = p + d + (q === 1 ? g : 0); } }
    for (let it = 0; it < 4; it++) {
      for (let j = 1; j < M; j++) for (let i = 0; i < N; i++) {
        const k = j * N + i, a = k * 3; // along the thread, down
        this.pull(a, a - N * 3, len[k], j === 1 ? 1 : 0.5, 1);
        if (!cut[k]) this.pull(a, (j * N + (i + 1) % N) * 3, wide[j], 0.5, 0.10); // and across: it will not stretch, but it is free to gather
        if (j > 1) this.pull(a, a - N * 6, len[k] + len[k - N], j === 2 ? 1 : 0.5, 0.06, true); // it does not fold flat
      }
    }
    for (let k = N; k < n; k++) {
      const a = k * 3, t = (k % N) * 3, nx = out[(k % N) * 2], nz = out[(k % N) * 2 + 1]; let px = x[a], py = x[a + 1], pz = x[a + 2];
      { const dx = px - x[t], dy = py - x[t + 1], dz = pz - x[t + 2], l = Math.hypot(dx, dy, dz), most = down[k] * 1.015; if (l > most) { const f = most / l; px = x[t] + dx * f; py = x[t + 1] + dy * f; pz = x[t + 2] + dz * f; } } // cloth has only so much length
      for (let c = 0; c < C.length; c += 8) {
        // the front of it is always in front of her legs, and the back behind, however quickly they move
        if (c >= SIDED) {
          const ex = C[c + 3], ey = C[c + 4], ez = C[c + 5], en = ex * nx + ez * nz, es = ez * nx - ex * nz, ee = es * es + ey * ey; if (ee > 0.35 * (ee + en * en)) {
            const wx = px - C[c], wy = py - C[c + 1], wz = pz - C[c + 2], ws = wz * nx - wx * nz, u = clamp((ws * es + wy * ey) / ee, 0, 1), a1 = ws - es * u, a2 = wy - ey * u, r = C[c + 6] + C[c + 7] * u, h2 = r * r - a1 * a1 - a2 * a2;
            if (h2 > 0) { const need = en * u + Math.sqrt(h2) - (wx * nx + wz * nz); if (need > 0) { const f = Math.min(need, 0.06); px += nx * f; pz += nz * f; o[a] += nx * f * 0.85; o[a + 2] += nz * f * 0.85; } continue; }
          }
        }
        const ex = C[c + 3], ey = C[c + 4], ez = C[c + 5], u = clamp(((px - C[c]) * ex + (py - C[c + 1]) * ey + (pz - C[c + 2]) * ez) / (ex * ex + ey * ey + ez * ez), 0, 1), dx = px - C[c] - ex * u, dy = py - C[c + 1] - ey * u, dz = pz - C[c + 2] - ez * u, r = C[c + 6] + C[c + 7] * u, l2 = dx * dx + dy * dy + dz * dz;
        if (l2 < r * r) { const l = Math.sqrt(l2) || 1e-4, f = (r - l) / l; px += dx * f; py += dy * f; pz += dz * f; o[a] += dx * f * 0.85; o[a + 1] += dy * f * 0.85; o[a + 2] += dz * f * 0.85; for (let q = 0; q < 3; q++) o[a + q] += ((q ? q === 1 ? py : pz : px) - o[a + q]) * 0.15; }
      }
      if (py < ground) { py = ground; o[a] += (px - o[a]) * 0.5; o[a + 2] += (pz - o[a + 2]) * 0.5; }
      x[a] = px; x[a + 1] = py; x[a + 2] = pz;
    }
  }
  /** Bring two points to their distance. mine: the first one's share. push: how much it minds being shorter. */
  pull(a, b, rest, mine, push, only = false) {
    const x = this.x, dx = x[a] - x[b], dy = x[a + 1] - x[b + 1], dz = x[a + 2] - x[b + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5; if (only && l > rest * 0.8) return; const f = (rest - l) / l * (l < rest ? push : 1), p = f * mine, q = f * (1 - mine);
    x[a] += dx * p; x[a + 1] += dy * p; x[a + 2] += dz * p; if (q) { x[b] -= dx * q; x[b + 1] -= dy * q; x[b + 2] -= dz * q; }
  }
  /** Has she been put somewhere else since last time? */
  moved() { return this.t === null || this.fig.getWorldPosition(v2).distanceToSquared(this.was) > 0.8; }
  /** t: her own clock. If she has been put somewhere else, it starts afresh. */
  update(t) {
    this.frame(); const at = this.fig.getWorldPosition(v2), gone = this.moved(); let dt = t - this.t; if (dt < 0) dt = 1 / 60;
    if (gone) { this.drape(); this.over = 0; } else {
      this.over += Math.min(dt, 0.05); const steps = Math.floor(this.over / H), { x, N } = this, from = (this.from ??= new Float32Array(N * 3)), to = (this.to ??= new Float32Array(N * 3)); this.over -= steps * H; if (steps) this.go.copy(at).sub(this.was).setY(0).multiplyScalar(0.8 / steps);
      from.set(x.subarray(0, N * 3)); this.sew(); to.set(x.subarray(0, N * 3)); for (let q = 1; q <= steps; q++) { for (let i = 0; i < N * 3; i++) x[i] = from[i] + (to[i] - from[i]) * q / steps; this.step(0.975); }
    }
    if (gone || this.over < H) this.fig.getWorldPosition(this.was); this.t = t; this.show();
  }
  show() {
    const g = this.mesh.geometry, P = g.attributes.position.array, { x, n } = this, e = inv.copy(this.fig.matrixWorld).invert().elements;
    for (let a = 0; a < n * 3; a += 3) { const X = x[a], Y = x[a + 1], Z = x[a + 2]; P[a] = e[0] * X + e[4] * Y + e[8] * Z + e[12]; P[a + 1] = e[1] * X + e[5] * Y + e[9] * Z + e[13]; P[a + 2] = e[2] * X + e[6] * Y + e[10] * Z + e[14]; }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals();
  }
}
