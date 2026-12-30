import * as THREE from 'three';

const V = new THREE.Vector3(), HOLD = 0.35; // seconds it has to have been out of sight

/**
 * Two of the rooms close behind you. Go in from the entrance side, look away, and the way you came is rock that was never cut: no sound, nothing moves.
 * Only the first of the two ever closes, and it stays closed. The other never does, so the daylight can always be reached the long way round.
 */
export class Seals {
  constructor(mine, map) {
    this.log = []; this.ways = mine.ways.map((w) => {
      const box = new THREE.Box3(), inv = w.room.matrixWorld.clone().invert(); for (const o of [w.rock, w.end, w.door]) o.traverse((m) => { if (!m.isMesh) return; m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld))); });
      box.max.y = Math.min(box.max.y, 2.4); box.min.y = Math.max(box.min.y, 0); const pts = []; for (const x of [0, 0.33, 0.67, 1]) for (const y of [0, 0.5, 1]) for (const z of [0, 0.25, 0.5, 0.75, 1]) pts.push(w.room.localToWorld(new THREE.Vector3(x, y, z).multiply(box.getSize(new THREE.Vector3())).add(box.min)));
      const patch = map.plug([w.rock, w.end], (x, z) => { const p = w.room.worldToLocal(V.set(x, 0, z)); return p.x > -4.8 && p.x < -3.85 && Math.abs(p.z) < 1.6; });
      return { ...w, pts, patch, map, shut: false, near: false, armed: false, unseen: 0 };
    });
    for (const w of this.ways) this.set(w, false);
  }
  set(w, shut) { w.shut = shut; w.rock.visible = w.end.visible = shut; w.door.visible = !shut; w.map.fit(w.patch, shut); }
  /** Could any of it be on the screen, or about to be? */
  seen(w, camera) { const P = camera.projectionMatrix.elements; return w.pts.some((p) => { V.copy(p).applyMatrix4(camera.matrixWorldInverse); return V.z < 0.1 && Math.abs(V.x * P[0]) < 1.2 * -V.z + 0.35; }); }
  update(dt, S, camera, ending) {
    if (ending.running || this.ways.some((w) => w.shut)) return; camera.updateMatrixWorld();
    for (const w of this.ways) {
      const p = w.room.worldToLocal(V.copy(S.pos)), u = p.x, v = Math.abs(p.z);
      if (u > -6.5 && u < -4.3 && v < 1.8) { w.near = true; w.armed = false; } else if (w.near && u > -2.1 && u < 4.2 && v < 3) { w.near = false; w.armed = !w.shut; } else if (u < -7 || u > 6 || v > 5) w.near = false;
      if (!w.armed) continue;
      w.unseen = this.seen(w, camera) || map0(w, S) < 0.3 ? 0 : w.unseen + dt; if (w.unseen < HOLD) continue;
      this.set(w, true); w.armed = false; w.unseen = 0; this.log.push(['shut', w.name, +S.time.toFixed(1)]); return;
    }
  }
}
/** How much room you would have where you stand once it is closed. */
function map0(w, S) { const { x0, z0, C } = w.map, q = w.patch, i = Math.floor((S.pos.x - x0) / C) - q.i, j = Math.floor((S.pos.z - z0) / C) - q.j; return i < 0 || j < 0 || i >= q.w || j >= q.h ? 9 : q.shut[j * q.w + i]; }
