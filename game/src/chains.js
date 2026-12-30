import * as THREE from 'three';

const PITCH = 0.07, UP = new THREE.Vector3(0, 1, 0);
/** Hanging chains: each is a damped pendulum with a little extra bend, drawn as instanced links. */
export class Chains {
  constructor(mine) {
    this.group = new THREE.Group();
    const links = mine.chain.children, geo = links[0].geometry, mat = links[0].material; // reuse the corridor chain's link
    this.base = [links[0].quaternion.clone(), links[1].quaternion.clone()];
    this.list = mine.hung.map((e, i) => {
      const n = e.userData.links, s = e.userData.size, top = e.getWorldPosition(new THREE.Vector3()), mesh = new THREE.InstancedMesh(geo, mat, n), len = n * PITCH * s;
      mesh.castShadow = mesh.receiveShadow = true; mesh.position.copy(top); mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -len / 2, 0), len * 0.75 + 0.3); this.group.add(mesh);
      const c = { name: e.name, mesh, n, s, top, len, bottom: top.y - len, x: 0, z: 0, vx: 0, vz: 0, w2: 9.8 / (len * 0.72), twist: (i * 2.399) % 6.28, quiet: 0, live: true };
      if (e.name === 'DChain_Swing') { c.haunted = true; c.dir = new THREE.Vector2(-0.94, 0.34); c.x = c.dir.x * 0.24; c.z = c.dir.y * 0.24; }
      if (e.name === 'DChain_Kibble') { c.kibble = mine.kibble; c.kq = mine.kibble.quaternion.clone(); c.kp = mine.kibble.position.clone().sub(top); c.kh = c.kp.length(); }
      return c;
    });
    this.seenFor = 0; this.tilt = new THREE.Quaternion(); this.q = new THREE.Quaternion(); this.tw = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.p = new THREE.Vector3(); this.sc = new THREE.Vector3(); this.m = new THREE.Matrix4();
    for (const c of this.list) this.pose(c);
  }
  pose(c) {
    const a = Math.min(0.9, Math.hypot(c.x, c.z)), step = PITCH * c.s, k = a > 1e-5 ? 1 / a : 0; let px = 0, py = 0;
    this.sc.setScalar(c.s);
    for (let i = 0; i < c.n; i++) {
      const t = a * (0.75 + 0.45 * i / c.n), sx = Math.sin(t), cy = Math.cos(t);
      this.v.set(-c.x * k * sx, cy, -c.z * k * sx); this.tilt.setFromUnitVectors(UP, this.v);
      this.tw.setFromAxisAngle(UP, c.twist + Math.sin(i * 1.7 + c.twist) * 0.12);
      this.q.copy(this.tilt).multiply(this.tw).multiply(this.base[i & 1]);
      this.p.set(c.x * k * px, py, c.z * k * px); c.mesh.setMatrixAt(i, this.m.compose(this.p, this.q, this.sc));
      px += sx * step; py -= cy * step;
    }
    c.mesh.instanceMatrix.needsUpdate = true; c.ex = c.x * k * px; c.ez = c.z * k * px;
    if (c.kibble) {
      const t = a * 1.1; this.v.set(-c.x * k * Math.sin(t), Math.cos(t), -c.z * k * Math.sin(t)); this.tilt.setFromUnitVectors(UP, this.v);
      c.kibble.quaternion.copy(this.tilt).multiply(c.kq); this.p.copy(c.kp).applyQuaternion(this.tilt); c.kibble.position.copy(c.top).add(this.p);
    }
  }
  /** The ore bucket is solid: it stops you and takes the shove. */
  blockPlayer(pos, vel, map) {
    const c = this.list.find((k) => k.kibble), b = c.kibble.position, dx = pos.x - b.x, dz = pos.z - b.z, d = Math.hypot(dx, dz), R = 0.62;
    if (d >= R || d < 1e-4) return;
    const nx = dx / d, nz = dz / d; map.move(pos, nx * (R - d), nz * (R - d), 0.2);
    const push = Math.max(0, -(vel.x * nx + vel.y * nz)); c.vx -= nx * push * 0.045; c.vz -= nz * push * 0.045; c.hit = push > 0.2;
  }
  update(dt, S, camera, fwd, sound, pool) {
    if (S.pos.z > -23.5) return;
    const chest = S.pos.y + S.eye * 0.75;
    for (const c of this.list) {
      const reach = c.top.y - chest, f = Math.min(1, reach / c.len), hx = c.top.x + c.ex * f, hz = c.top.z + c.ez * f, dx = hx - S.pos.x, dz = hz - S.pos.z, d = Math.hypot(dx, dz), R = 0.30;
      let touch = false;
      if (!c.kibble && c.bottom < S.pos.y + S.eye && d < R) { // your body pushes the chain aside
        const u = d > 1e-3 ? 1 / d : 0, nx = u ? dx * u : 1, nz = u ? dz * u : 0, k = (R - d) / Math.max(0.6, reach);
        c.vx += nx * k * 60 * dt; c.vz += nz * k * 60 * dt; c.vx *= Math.exp(-3 * dt); c.vz *= Math.exp(-3 * dt); touch = true;
        if (c.haunted) c.haunted = false;
      }
      if (touch && !c.touch && sound) sound.chain(this.v.set(hx, chest, hz), 1.2); c.touch = touch;
      if (c.hit) { if (S.time > c.quiet) { c.quiet = S.time + 1.6; sound?.creak(c.kibble.position, 1.6); } c.hit = false; }
      if (c.haunted) { // someone set this one going just before you came in; it settles only once you have watched it
        const wasX = c.vx; c.vx -= c.w2 * c.x * dt; c.vz -= c.w2 * c.z * dt; c.x += c.vx * dt; c.z += c.vz * dt;
        const amp = Math.sqrt(c.x * c.x + c.z * c.z + (c.vx * c.vx + c.vz * c.vz) / c.w2), k = 1 + (0.24 - amp) * dt; c.x *= k; c.z *= k; c.vx *= k; c.vz *= k;
        if (wasX * c.vx < 0) sound?.creak(this.v.set(c.top.x, c.top.y - 0.3, c.top.z), 0.9);
        this.v.set(c.top.x + c.ex, chest, c.top.z + c.ez).sub(camera.position); const far = this.v.length();
        if (S.level > 0.3 && far < 8.5 && this.v.normalize().dot(fwd) > 0.95) this.seenFor += dt; if (this.seenFor > 5) c.haunted = false;
        c.live = true;
      } else {
        const e = Math.abs(c.x) + Math.abs(c.z) + Math.abs(c.vx) + Math.abs(c.vz); if (e < 0.0015 && !touch) { if (c.live) { c.live = false; this.pose(c); } continue; }
        c.live = true; const drag = c.bottom < pool.level ? 1.5 : c.kibble ? 0.10 : 0.30;
        c.vx += (-c.w2 * c.x - drag * c.vx) * dt; c.vz += (-c.w2 * c.z - drag * c.vz) * dt; c.x += c.vx * dt; c.z += c.vz * dt;
        const a = Math.hypot(c.x, c.z), M = c.kibble ? 0.22 : 0.5; if (a > M) { c.x *= M / a; c.z *= M / a; c.vx *= 0.5; c.vz *= 0.5; }
      }
      this.pose(c);
      if (c.bottom < pool.level && Math.hypot(c.vx, c.vz) > 0.06 && S.time > (c.ripple || 0)) { c.ripple = S.time + 0.7; pool.ring(c.top.x + c.ex, c.top.z + c.ez, 0.12, S.time); }
    }
  }
}
