import * as THREE from 'three';

const CELL = 11, BIG = 12000; // metres, triangles
/** Long meshes are drawn whole even when all but a corner is behind you. This splits the big ones into blocks that can be skipped on their own.
 *  The original stays, undrawn, because the map, the ink and the sealed doors still refer to it. */
export function chop(root) {
  const big = []; root.traverse((o) => { if (o.isMesh && !o.isSkinnedMesh && !o.morphTargetInfluences?.length && !Array.isArray(o.material) && o.geometry.index?.count / 3 > BIG) big.push(o); });
  for (const o of big) {
    const g = o.geometry, P = g.attributes.position, I = g.index, cells = new Map(), v = new THREE.Vector3();
    for (let i = 0; i < I.count; i += 3) {
      const a = I.getX(i), b = I.getX(i + 1), c = I.getX(i + 2), f = (get) => Math.floor((get.call(P, a) + get.call(P, b) + get.call(P, c)) / 3 / CELL), k = `${f(P.getX)},${f(P.getZ)}`;
      let l = cells.get(k); if (!l) cells.set(k, l = []); l.push(a, b, c);
    }
    if (cells.size < 2) continue;
    for (const l of cells.values()) {
      const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(P.count > 65535 ? new THREE.Uint32BufferAttribute(l, 1) : new THREE.Uint16BufferAttribute(l, 1));
      const box = new THREE.Box3(); for (const i of l) box.expandByPoint(v.fromBufferAttribute(P, i)); q.boundingBox = box; q.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
      const m = new THREE.Mesh(q, o.material); m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.renderOrder = o.renderOrder; m.name = o.name + '_part'; o.add(m);
    }
    o.layers.disableAll();
  }
  return big.length;
}

/** Draw everything once while the menu is still up, so nothing has to be sent to the graphics chip the first time you walk up to it. */
export function warm(scene, draw) {
  const was = []; scene.traverse((o) => { if (/^(WalkDeck_|Hole_)/.test(o.name)) return; was.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
  draw(); for (const [o, v, f] of was) { o.visible = v; o.frustumCulled = f; }
}
