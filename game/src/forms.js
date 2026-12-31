import * as THREE from 'three';

const V = new THREE.Vector3(), HOLD = 0.4; // seconds out of sight before anything has moved
/** The figures under the mud. Spend a moment with them, step out, look away: when you look back they are not quite as you left them. Twice, no more. */
export class Forms {
  constructor(mine, map) {
    this.room = mine.modules.find((m) => m.name === 'Mod_larder'); this.sets = [mine.packed, ...mine.restless]; this.map = map; this.k = 0; this.with = 0; this.unseen = 0; this.log = []; this.set(0); this.pts = [];
    for (const x of [-2.1, -1.4, -0.7, 0, 0.7, 1.4, 1.9]) for (const y of [0, 0.9, 1.9]) for (const z of [-1.9, 1.7]) this.pts.push(this.room.localToWorld(new THREE.Vector3(x, y, z)));
    // the one that leaves the wall is as solid where it goes as where it was
    const at = this.room.localToWorld(new THREE.Vector3(0.62, 0.7, -1.48)), post = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 1.3, 20, 6)); post.position.copy(at); post.updateMatrixWorld(true); this.patch = map.plug([post], (x, z) => Math.hypot(x - at.x, z - at.z) < 0.42);
  }
  set(k) { this.k = k; this.sets.forEach((o, i) => { o.visible = i === k; }); }
  seen(camera) { const P = camera.projectionMatrix.elements; return this.pts.some((p) => { V.copy(p).applyMatrix4(camera.matrixWorldInverse); return V.z < 0.1 && Math.abs(V.x * P[0]) < 1.1 * -V.z + 0.3; }); }
  update(dt, S, camera, ending) {
    if (ending.running || this.k === this.sets.length - 1) return; const p = this.room.worldToLocal(V.copy(S.pos)), u = Math.abs(p.x);
    if (u < 2.9 && Math.abs(p.z) < 2.4) { if (S.level > 0.3) this.with += dt; this.unseen = 0; return; }
    if (this.with < 1.5 || u < 3.4) return; camera.updateMatrixWorld();
    this.unseen = this.seen(camera) ? 0 : this.unseen + dt; if (this.unseen < HOLD) return;
    this.set(this.k + 1); this.with = this.unseen = 0; this.log.push([this.k, +S.time.toFixed(1)]);
    if (this.k === 2) { const q = this.patch, D = this.map.dist; for (let z = 0; z < q.h; z++) for (let x = 0; x < q.w; x++) { const k = (q.j + z) * this.map.W + q.i + x; D[k] = Math.min(D[k], q.shut[z * q.w + x]); } }
  }
}
