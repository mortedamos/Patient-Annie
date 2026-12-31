import * as THREE from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), { clamp, smoothstep: ss, lerp } = THREE.MathUtils;
// where her joints are, taken from the script that sculpted her (blender/scripts/stalker.py). L is her right as you face her
const ARM = {
  L: { sh: V(-0.185, 1.6, 0.0065), el: V(-0.3457, 1.2307, -0.1442), wr: V(-0.27, 0.86, 0.06), f: [V(-0.2703, 0.7908, 0.0382), V(-0.2723, 0.7933, 0.058), V(-0.2743, 0.7958, 0.0777), V(-0.2762, 0.7983, 0.0975)] },
  R: { sh: V(0.185, 1.6, 0.0065), el: V(0.4359, 1.2769, 0.1391), wr: V(0.5134, 1.4437, 0.5277), f: [V(0.5759, 1.4801, 0.5328), V(0.5778, 1.4602, 0.5338), V(0.5797, 1.4403, 0.5348), V(0.5816, 1.4204, 0.5358)] },
};
const HIP = 1.0, a = V(), b = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), E = new THREE.Euler();
const cap = (p, s, e, r) => { b.copy(e).sub(s); const t = clamp(a.copy(p).sub(s).dot(b) / b.lengthSq(), 0, 1); return a.addScaledVector(b, -t).length() - r; };

/** Gives the sculpted figure a skeleton, once. Everything that shows her afterwards is a copy of this. */
export function rig(fig, head) {
  const bones = [], bone = (name, parent, at, from) => { const o = new THREE.Bone(); o.name = name; o.position.copy(at); if (from) o.position.sub(from); parent.add(o); o.userData.i = bones.length; bones.push(o); return o; };
  const root = bone('Root', fig, V(0, 0, 0)), hip = V(0, HIP, 0), ch = V(0, 1.32, 0.01), nk = V(0, 1.70, 0.04);
  const pelvis = bone('Pelvis', root, hip), chest = bone('Chest', pelvis, ch, hip), skull = bone('Skull', chest, nk, ch), legs = { L: bone('LegL', root, V(-0.09, 0.95, 0)), R: bone('LegR', root, V(0.09, 0.95, 0)) }, arm = {};
  for (const s of ['L', 'R']) { const A = ARM[s], up = bone('Up' + s, chest, A.sh, ch), fore = bone('Fore' + s, up, A.el, A.sh), hand = bone('Hand' + s, fore, A.wr, A.el); arm[s] = { up, fore, hand, f: A.f.map((p, i) => bone(`Finger${s}${i}`, hand, p, A.wr)) }; }
  const id = (o) => o.userData.i, sleeve = {}; for (const s of ['L', 'R']) { const A = ARM[s], h = A.el.clone().lerp(A.wr, 0.45); sleeve[s] = [h, h.clone().add(V(0, -0.2, 0))]; }
  const limb = (p, w, k, s) => { // the arm's share, k, divided along it
    const A = ARM[s], B = arm[s], u = cap(p, A.sh, A.el, 0.05), f = Math.min(cap(p, A.el, A.wr, 0.042), cap(p, ...sleeve[s], 0.02)), fo = clamp(0.5 + (u - f) / 0.07, 0, 1);
    const dir = b.copy(A.wr).sub(A.el).normalize(), ha = ss(a.copy(p).sub(A.wr).dot(dir), -0.02, 0.02) * (p.distanceTo(A.wr) < 0.34 ? 1 : 0) * fo; w.push([id(B.up), k * (1 - fo)], [id(B.fore), k * (fo - ha)]);
    if (ha > 0) { let n = 0, best = 9; const row = V().copy(A.f[3]).sub(A.f[0]), out = V().copy(A.f[1]).lerp(A.f[2], 0.5).sub(A.wr).normalize(); const t = a.copy(p).sub(A.f[0]).dot(row) / row.lengthSq() * 3; for (let i = 0; i < 4; i++) if (Math.abs(t - i) < best) { best = Math.abs(t - i); n = i; } const fi = ss(a.copy(p).sub(A.f[n]).dot(out), -0.004, 0.022) * ha; w.push([id(B.f[n]), k * fi], [id(B.hand), k * (ha - fi)]); }
  };
  // the gown follows each leg only half way
  const trunk = (p, w, k) => { const up = ss(p.y, 1.05, 1.38), low = 1 - ss(p.y, 0.10, 0.98), side = ss(p.x, -0.10, 0.10); w.push([id(chest), k * up], [id(pelvis), k * (1 - up) * (1 - low)], [id(root), k * low * 0.5], [id(legs.L), k * low * 0.5 * (1 - side)], [id(legs.R), k * low * 0.5 * side]); };
  const p = V(), meshes = []; fig.traverse((o) => { if (!o.isMesh) return; for (let h = o; h; h = h.parent) if (h === head) return; meshes.push(o); });
  const kind = (o) => /^Hair/.test(o.userData.kind) ? 'hair' : o.userData.kind; const made = [];
  for (const o of meshes) {
    const g = o.geometry, P = g.attributes.position, I = new Uint8Array(P.count * 4), W = new Float32Array(P.count * 4), what = kind(o);
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i); const w = []; if (what === 'Skin' && p.y < 0.40 && p.z > -0.03) { p.z = -0.03 + (p.z + 0.03) * 0.52; P.setZ(i, p.z); } // her feet were sculpted half as long again as they should be
      if (what === 'StalkerEye') w.push([id(skull), 1]);
      else if (what === 'hair') { const k = ss(p.y, 1.42, 1.70); w.push([id(skull), k], [id(chest), 1 - k]); }
      else {
        const s = p.x < 0 ? 'L' : 'R', A = ARM[s];
        if (what === 'Skin') {
          if (p.y < 0.40) w.push([id(legs[s]), 1]); else if (Math.abs(p.x) < 0.13 && p.y > 1.4) { const k = ss(p.y, 1.52, 1.68); w.push([id(skull), k], [id(chest), 1 - k]); } else limb(p, w, 1, s);
        } else {
          const body = Math.min(cap(p, V(-0.12, 1.57, 0.02), V(0.12, 1.57, 0.02), 0.07), cap(p, V(0, 1.5, 0.01), V(0, 1.1, 0), 0.14), cap(p, V(0, 1.1, 0), V(0, 0, 0), 0.15 + 0.08 * (1 - clamp(p.y, 0, 1)))), reach = Math.min(cap(p, A.sh, A.el, 0.05), cap(p, A.el, A.wr, 0.045), cap(p, ...sleeve[s], 0.022)), k = ss(body - reach, -0.035, 0.045);
          if (k > 0) limb(p, w, k, s); if (k < 1) trunk(p, w, 1 - k);
        }
      }
      w.sort((x, y) => y[1] - x[1]); let sum = 0; for (let j = 0; j < 4 && j < w.length; j++) sum += w[j][1]; for (let j = 0; j < 4 && j < w.length; j++) { I[i * 4 + j] = w[j][0]; W[i * 4 + j] = w[j][1] / sum; }
    }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4));
    const m = new THREE.SkinnedMesh(g, o.material); m.name = o.name; m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.frustumCulled = false; made.push([o, m]);
  }
  fig.updateWorldMatrix(true, true); const sk = new THREE.Skeleton(bones);
  for (const [o, m] of made) { const at = o.parent; at.add(m); m.updateWorldMatrix(true, false); m.bind(sk, m.matrixWorld); o.removeFromParent(); }
  head.name = 'HeadGroup'; skull.attach(head);
}
/** Another of her, with a skeleton of its own. */
export const another = (fig) => clone(fig);

const D = {}; for (const s of ['L', 'R']) { const A = ARM[s]; D[s] = { up: A.el.clone().sub(A.sh).normalize(), fore: A.wr.clone().sub(A.el).normalize(), hand: A.f[1].clone().lerp(A.f[2], 0.5).sub(A.wr).normalize() }; }
// which way each arm points, upper then lower then hand. x is outwards
const HANG = [[0.38, -0.90, -0.20], [0.12, -0.95, 0.28], [0.03, -0.97, 0.20]], FOUR = [[0.42, -0.62, 0.66], [-0.05, -0.93, 0.36], [0.10, -0.55, 0.83]], N = (t, s) => Math.sin(t + s) * 0.5 + Math.sin(t * 2.17 + s * 3.1) * 0.3 + Math.sin(t * 4.31 + s * 7.7) * 0.2;

/** Moves one of her: she breathes, sways, and her fingers will not keep still. */
/** As she bolts, the light cuts out: you see her turn, then nothing, and when it comes back she is far off or gone. */
export function cutOut(S) { const d = 0.45 + Math.random() * 0.25; S.dip = { t: 0, steps: [[0, S.level], [0.20, S.level], [0.25, 0.01], [0.25 + d, 0.01], [0.30 + d, 0.7], [0.36 + d, 0.12], [0.46 + d, 1]], deep: true }; S.glitch = Math.max(S.glitch, 0.35); }

export class Body {
  constructor(fig) { this.B = {}; fig.traverse((o) => { if (o.isBone) { this.B[o.name] = o; o.userData.at = o.position.clone(); } }); this.w = V(); this.d = V(); this.e = V(); this.s = Math.random() * 50; }
  aim(o, rest, want, before) { this.d.copy(want); if (before) this.d.applyQuaternion(q1.copy(before).invert()); o.quaternion.setFromUnitVectors(rest, this.d.normalize()); }
  /** grip: one hand stays on the bars. crouch, run: 0 to 1. stir: how restless. jolt: 0 to 1, caught in the middle of a movement. step: phase of the stride. */
  pose(t, { grip = false, crouch = 0, run = 0, stir = 1, step = 0, jolt = 0 } = {}) {
    const B = this.B, T = t + this.s, air = Math.sin(t * 5.2 + 0.5 * Math.sin(t * 1.3)), c = crouch, r = run, sw = Math.sin(step), G = 1 - r;
    B.Pelvis.position.copy(B.Pelvis.userData.at); B.Pelvis.position.y -= 0.55 * c + 0.05 * r - 0.03 * r * Math.abs(sw); B.Pelvis.position.z += -0.10 * c; B.Pelvis.position.x += 0.012 * N(T * 0.7, 3) * G;
    B.Pelvis.rotation.set(0.42 * c + 0.20 * r, 0.10 * sw * r + 0.03 * N(T * 0.6, 9) * stir, 0.02 * N(T * 0.8, 5) * stir);
    B.Chest.rotation.set(0.62 * c + 0.22 * r - 0.035 * air * stir, -0.16 * sw * r + 0.05 * N(T * 1.1, 2) * stir + 0.34 * jolt, 0.035 * N(T * 0.9, 7) * stir + 0.13 * jolt); const s = 1 + 0.022 * air * (0.5 + 0.5 * stir); B.Chest.scale.set(s, 1 + 0.006 * air, 1 + 0.045 * air * (0.5 + 0.5 * stir));
    const tic = Math.max(0, Math.sin(T * 2.3) * Math.sin(T * 0.71 + 1) - 0.45) * Math.sin(T * 31); // now and then a tremor, at the neck
    B.Skull.rotation.set(-0.95 * c - 0.30 * r + 0.03 * air + 0.10 * tic * stir, 0.10 * N(T * 0.8, 11) * stir, (0.13 * N(T * 0.9, 13) + 0.12 * tic) * stir - 0.42 * jolt);
    for (const k of ['L', 'R']) {
      const x = k === 'L' ? -1 : 1, A = { up: B['Up' + k], fore: B['Fore' + k], hand: B['Hand' + k] }, held = grip && k === 'R', swing = -x * sw * r, o = x * 4;
      A.up.position.copy(A.up.userData.at); A.up.position.y += 0.012 * air * stir;
      if (held) { A.up.quaternion.setFromEuler(E.set(0.02 * air, 0, 0.015 * air)); A.fore.quaternion.setFromEuler(E.set(0, 0.02 * N(T, o), 0)); A.hand.quaternion.identity(); } else {
        const way = (i, amp) => this.w.set(lerp(HANG[i][0], FOUR[i][0], c) * x, lerp(HANG[i][1], FOUR[i][1], c), lerp(HANG[i][2], FOUR[i][2], c) + swing * (i ? 0.8 : 1.0) + (i ? 0.75 : 0) * r).add(this.e.set(0.12 * x, k === 'R' ? 0.95 : 0.25, k === 'R' ? 1.0 : 0.3).multiplyScalar(jolt * (i ? 1 : 0.45))).add(this.d.set(amp * N(T * 1.9, o + i), amp * 0.4 * N(T * 1.4, o + 9 + i), amp * N(T * 1.7, o + 20 + i)).multiplyScalar(stir * (1 - 0.7 * c)));
        // directions are in the room, not in her chest, so take the chest back out
        q2.copy(B.Pelvis.quaternion).multiply(B.Chest.quaternion); this.aim(A.up, D[k].up, way(0, 0.10), q2); q2.multiply(A.up.quaternion); this.aim(A.fore, D[k].fore, way(1, 0.22), q2); q2.multiply(A.fore.quaternion); this.aim(A.hand, D[k].hand, way(2, 0.30), q2);
      }
      for (let i = 0; i < 4; i++) { const f = B[`Finger${k}${i}`], e = T * (1 + 0.07 * i) + i * 2.4 + o, jerk = Math.max(0, Math.sin(e * 1.7) - 0.35) * Math.sin(e * 23); // each one twitches when it likes
        const ax = held ? 0.10 * jerk : 0.20 * N(e * 2.3, i) + 0.42 * jerk; f.quaternion.setFromAxisAngle(this.w.set(1, 0, 0), ax * stir * (1 - 0.6 * c)); }
      const leg = B['Leg' + k]; leg.rotation.set(-x * sw * 0.46 * r, 0, 0);
    }
  }
}
