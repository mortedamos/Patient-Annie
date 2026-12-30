import * as THREE from 'three';

/** A plain hemp rope: three strands laid round each other, and a cut end that has begun to come apart. `path` runs from the loose end upwards. */
export function makeRope(path, R = 0.0165) {
  const curve = new THREE.CatmullRomCurve3(path), len = curve.getLength(), lay = 0.105, seg = Math.ceil(len / lay * 8), r = R * 0.56, off = R * 0.52, side = 5;
  const P = [], C = [], I = [], c = new THREE.Vector3(), t = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), q = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0);
  const tube = (n, at, rad, shade) => { // a tube through at(i), i = 0..n
    const base = P.length / 3, pts = Array.from({ length: n + 1 }, (_, i) => at(i).clone());
    pts.forEach((p, i) => {
      t.copy(pts[Math.min(n, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize(); u.crossVectors(t, X).normalize(); v.crossVectors(t, u);
      for (let k = 0; k < side; k++) { const a = k / side * Math.PI * 2; q.copy(p).addScaledVector(u, Math.cos(a) * rad(i)).addScaledVector(v, Math.sin(a) * rad(i)); P.push(q.x, q.y, q.z); const s = shade(i, k); C.push(s, s * 0.96, s * 0.88); }
      if (i) for (let k = 0; k < side; k++) { const a = base + (i - 1) * side + k, b = base + (i - 1) * side + (k + 1) % side; I.push(a, b, a + side, b, b + side, a + side); }
    });
  };
  const fibre = (i, k, s) => 0.72 + 0.28 * Math.abs(Math.sin(i * 12.9898 + k * 78.233 + s * 37.7)); // no two hairs the same
  for (let s = 0; s < 3; s++) tube(seg, (i) => {
    curve.getPointAt(i / seg, c); const a = i / seg * len / lay * Math.PI * 2 + s * 2.0944, o = off * (1 + 1.6 * Math.max(0, 1 - i / seg * len / 0.07)); return c.set(c.x + Math.cos(a) * o, c.y, c.z + Math.sin(a) * o);
  }, () => r, (i, k) => fibre(i, k, s));
  const end = path[0]; for (let h = 0; h < 26; h++) { // loose yarns at the end, and a few hairs higher up
    const a = h * 2.4, low = h < 17, y = low ? 0.015 : 0.10 + (h - 17) * 0.23, l = low ? 0.05 + 0.05 * Math.abs(Math.sin(h * 7.1)) : 0.028, w = low ? 0.022 : 0.026; curve.getPointAt(Math.min(1, y / len), c); const o = c.clone();
    tube(4, (i) => { const k = i / 4; return c.set(o.x + Math.cos(a) * (R * 0.7 + w * k * k), o.y - l * k * (low ? 1 : 0.5), o.z + Math.sin(a) * (R * 0.7 + w * k * k)); }, (i) => (low ? 0.0026 : 0.0011) * (1 - 0.6 * i / 4), (i, k) => fibre(i, k, h) * 1.1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); g.userData.end = end; return g;
}
