import * as THREE from 'three';
import { sun } from './world.js';

const { smoothstep, lerp, clamp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a), V = (x, y, z) => new THREE.Vector3(x, y, z);
const GROUND = 13.14, HOLE = V(0.30, GROUND, 4.62), FROM = V(3.4, GROUND, 5.35), UP = V(0, 1, 0), SKY = new THREE.Color(5.2, 6.0, 6.6), WALK = 1.25;
export const GRIP = V(0.30, 13.34, 4.25); // where his hands work the rope, just above the hole
const N = (t, s) => Math.sin(t + s) * 0.5 + Math.sin(t * 2.17 + s * 3.1) * 0.3 + Math.sin(t * 4.31 + s * 7.7) * 0.2;
const a = V(), b = V(), c = V(), d = V(), q = new THREE.Quaternion(), p = new THREE.Quaternion();

/** Theo: a man in a coat who walks up, gets down on his knees at the hole, looks for you, and pulls you out. All of it against the sky. */
export class Theo {
  constructor(fig, sky) {
    this.fig = fig; this.B = {}; this.rest = {}; this.on = false; this.T = 0; this.k = 0; this.work = 0; this.reach = 0; this.look = V(0.3, 2, 3.4); this.gaze = this.look.clone(); this.next = 0; this.side = 0; this.tug = 0;
    // the sky goes back where a sky belongs, with room for him in front of it
    sky.geometry = new THREE.PlaneGeometry(60, 60).rotateX(Math.PI / 2); sky.position.set(0.3, 19, 4.2); sky.rotation.set(0, 0, 0); sky.scale.setScalar(1); sky.frustumCulled = false;
    // and is only ever seen through the hole: rock is never quite watertight, and a sky this size finds every crack in the mine
    sky.material.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSky;').replace('#include <project_vertex>', '#include <project_vertex>\nvSky = (modelMatrix * vec4(transformed, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSky;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        { vec3 d = vSky - cameraPosition; vec3 h = cameraPosition + d * ((${GROUND.toFixed(2)} - cameraPosition.y) / max(d.y, 1e-3)); if (cameraPosition.y < ${GROUND.toFixed(2)} && distance(h.xz, vec2(${HOLE.x.toFixed(2)}, ${HOLE.z.toFixed(2)})) > 2.2) discard; }`);
    };
    const m = this.m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }); m.onBeforeCompile = (s) => {
      s.uniforms.tSky = { value: SKY }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 tSky;').replace('#include <opaque_fragment>', `{
        vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); float nv = abs(dot(normalize(normal), normalize(vViewPosition))), over = .5 + .5 * dot(normalize(normal), up);
        outgoingLight += diffuseColor.rgb * tSky * (.04 + .45 * over * over * over); // open sky on his back and shoulders, a little thrown up from below
        outgoingLight = mix(outgoingLight + tSky * .003, tSky, pow(1. - nv, 5.) * .12 * over); } // and a little of it on the nap of the cloth
        #include <opaque_fragment>`); };
    fig.traverse((o) => { if (o.isMesh) { o.material = m; o.frustumCulled = false; o.castShadow = o.receiveShadow = false; } if (o.isBone) this.B[o.name] = o; });
    fig.position.set(0, 0, 0); fig.updateMatrixWorld(true); for (const n in this.B) { const o = this.B[n]; this.rest[n] = [o.position.clone(), o.quaternion.clone()]; }
    this.face = V(0, 0, 1).applyQuaternion(this.B.Head.getWorldQuaternion(q).invert()); const span = (x, y) => this.B[x].getWorldPosition(a).distanceTo(this.B[y].getWorldPosition(b)); this.len = [span('UpL', 'ForeL'), span('ForeL', 'HandL')];
    this.palm = {}; for (const s of ['L', 'R']) this.palm[s] = this.B['Hand' + s].getWorldPosition(V()).sub(this.B['Fore' + s].getWorldPosition(a)).normalize().applyQuaternion(this.B['Hand' + s].getWorldQuaternion(q).invert());
    this.pos = FROM.clone(); fig.visible = false;
  }
  /** Turns a joint about an axis given in the room. */
  spin(o, Q) { o.parent.getWorldQuaternion(p); o.getWorldQuaternion(q); o.quaternion.copy(p.invert()).multiply(Q).multiply(q); o.updateMatrixWorld(true); }
  bend(n, axis, angle) { this.spin(this.B[n], new THREE.Quaternion().setFromAxisAngle(axis, angle)); }
  /** Points a limb so that what hangs from it lies along dir. */
  point(n, child, dir) { const o = this.B[n]; o.getWorldPosition(a); this.B[child].getWorldPosition(b).sub(a).normalize(); this.spin(o, new THREE.Quaternion().setFromUnitVectors(b, c.copy(dir).normalize())); }
  hand(s, at, pole, fingers) {
    const S = this.B['Up' + s].getWorldPosition(V()), [u, f] = this.len, to = V().copy(at).sub(S), r = Math.min(to.length(), (u + f) * 0.985); to.normalize(); const x = (u * u - f * f + r * r) / (2 * r), h = Math.sqrt(Math.max(0, u * u - x * x)), out = V().copy(pole).addScaledVector(to, -pole.dot(to)).normalize(), E = S.clone().addScaledVector(to, x).addScaledVector(out, h), H = S.clone().addScaledVector(to, r);
    this.point('Up' + s, 'Fore' + s, d.copy(E).sub(S)); this.point('Fore' + s, 'Hand' + s, d.copy(H).sub(E)); const o = this.B['Hand' + s]; o.getWorldQuaternion(q); this.spin(o, new THREE.Quaternion().setFromUnitVectors(a.copy(this.palm[s]).applyQuaternion(q), c.copy(fingers).normalize()));
  }
  /** state and t are the rescue's own; you is where you are looking up from; tug is how hard he is hauling, 0 to 1. */
  update(dt, state, t, you, tug = 0) {
    const here = state === 'call' || state === 'rope' || state === 'climb'; if (here && !this.on) { this.on = true; this.pos.copy(FROM); this.k = this.work = this.reach = 0; this.stride = 0; this.head = -Math.PI / 2; this.next = 0; }
    this.fig.visible = this.on; if (!this.on) return; const T = this.T += dt, w = state === 'rope' || state === 'climb', B = this.B;
    // on foot
    const goal = here ? HOLE : FROM, up = this.k < 0.25, gap = Math.hypot(goal.x - this.pos.x, goal.z - this.pos.z), v = up && gap > 0.02 ? Math.min(WALK, gap * 3 + 0.1) : 0; if (v) { this.pos.x += (goal.x - this.pos.x) / gap * Math.min(gap, v * dt); this.pos.z += (goal.z - this.pos.z) / gap * Math.min(gap, v * dt); }
    this.stride += v * dt * 4.4; const pace = clamp(v / WALK, 0, 1), face = here ? (gap > 0.7 ? -Math.PI / 2 : -Math.PI) : Math.PI / 2; this.head += Math.atan2(Math.sin(face - this.head), Math.cos(face - this.head)) * Math.min(1, dt * 4);
    this.k = clamp(this.k + (here && gap < 0.12 ? dt / 1.1 : -dt / 0.9), 0, 1); const k = smoothstep(this.k, 0, 1); this.work += ((w && k > 0.8 ? 1 : 0) - this.work) * Math.min(1, dt * 3); this.tug += (tug - this.tug) * Math.min(1, dt * 9);
    if (T > this.next) { this.next = T + rnd(1.1, 3); this.side = rnd(-1, 1); this.want = !w && Math.random() < 0.45 ? 1 : 0; this.stray = Math.random() < 0.3 ? V(rnd(-1.4, 1.4), rnd(3, 9), rnd(-1, 1)) : V(rnd(-0.3, 0.3), 0, rnd(-0.3, 0.3)); }
    this.reach += ((this.want ?? 0) * k - this.reach) * Math.min(1, dt * 2.2); this.lean = (this.lean ?? 0) + (this.side - (this.lean ?? 0)) * Math.min(1, dt * 1.6);
    // from the hips up: he breathes, shifts his weight, leans out to see, and rocks back on each pull
    for (const n in this.rest) { B[n].position.copy(this.rest[n][0]); B[n].quaternion.copy(this.rest[n][1]); }
    const F = V(Math.sin(this.head), 0, Math.cos(this.head)), R = V().crossVectors(UP, F), air = Math.sin(T * 1.9), haul = this.tug, low = 0.42 * k, bob = 0.022 * Math.abs(Math.sin(this.stride)) * pace; this.fig.position.copy(this.pos); this.fig.position.y += bob - low; this.fig.position.addScaledVector(F, -0.10 * haul).addScaledVector(R, 0.05 * this.lean * k); this.fig.rotation.set(0, this.head, 0); this.fig.updateMatrixWorld(true);
    const out = k * (1.12 + 0.10 * this.reach - 0.10 * this.work + 0.05 * N(T * 0.7, 2)) - 0.30 * haul + 0.05 * pace;
    this.bend('Pelvis', R, out * 0.50); this.bend('Pelvis', F, 0.06 * this.lean * k); this.bend('Spine', R, out * 0.28 + 0.012 * air); this.bend('Chest', R, out * 0.30 + 0.02 * air); this.bend('Chest', UP, 0.16 * this.lean * k * (1 - this.work) + 0.10 * Math.sin(this.stride) * pace + 0.09 * Math.sin(T * 3.1) * this.work * (1 - haul)); this.bend('Chest', F, 0.07 * this.lean * k);
    for (const [s, x] of [['L', 1], ['R', -1]]) { const sw = Math.sin(this.stride + (x > 0 ? 0 : Math.PI)); // legs: a walk, then down onto his knees
      this.point('Thigh' + s, 'Shin' + s, d.set(0, -1, 0).addScaledVector(F, 0.42 * sw * pace + 0.55 * k).addScaledVector(R, x * (0.04 + 0.20 * k))); this.point('Shin' + s, 'Foot' + s, d.set(0, -1 + 0.94 * k, 0).addScaledVector(F, -Math.max(0, -Math.cos(this.stride + (x > 0 ? 0 : Math.PI))) * 0.7 * pace - 1.0 * k).addScaledVector(R, x * 0.03)); }
    // he looks for you
    this.gaze.lerp(this.look.copy(you).add(this.stray ?? a.set(0, 0, 0)), Math.min(1, dt * 4)); const H = B.Head; H.getWorldPosition(a); const see = V().copy(this.gaze).sub(a).normalize(), ahead = V().copy(F).addScaledVector(UP, -0.25).normalize(); see.lerp(ahead, 1 - 0.80 * k).addScaledVector(F, 0.45 * k).normalize(); const Q = (s, n) => { H.getWorldQuaternion(q); const f = V().copy(this.face).applyQuaternion(q); this.spin(B[n], new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(f, see), s)); }; Q(0.35, 'Neck'); Q(0.9, 'Head'); this.bend('Head', see, 0.12 * this.lean + 0.05 * N(T * 0.9, 5));
    // hands: swinging as he walks; then on the boards either side of the hole, one stretched down to you; then hand over hand on the rope
    const ph = T * 3.1; for (const [s, x] of [['L', 1], ['R', -1]]) {
      const S = B['Up' + s].getWorldPosition(V()), walk = V().copy(S).addScaledVector(UP, -0.50).addScaledVector(F, 0.10 - 0.20 * Math.sin(this.stride + (x > 0 ? 0 : Math.PI)) * pace).addScaledVector(R, 0.06 * x), edge = V(HOLE.x - 0.46 * x, GROUND + 0.06, 4.30 + (x > 0 ? 0.03 : -0.05)); const at = walk.lerp(edge, smoothstep(k, 0.35, 1));
      if (x < 0) at.lerp(V(0.36, 13.02, 3.95).addScaledVector(R, 0.05 * N(T * 1.3, 4)), this.reach); const go = Math.sin(ph + (x > 0 ? 0 : Math.PI)); const line = V().copy(GRIP).addScaledVector(R, 0.035 * x); line.y += state === 'climb' ? (x > 0 ? 0.10 : -0.04) + 0.16 * haul : 0.11 * go; line.addScaledVector(F, -0.22 * haul + (state === 'climb' ? 0 : 0.05 * Math.cos(ph + (x > 0 ? 0 : Math.PI)))); at.lerp(line, this.work);
      this.hand(s, at, d.copy(R).multiplyScalar(x).addScaledVector(UP, 0.25 * k).addScaledVector(F, -0.5).clone(), V(0, -1, 0).addScaledVector(F, 0.6 * k * (1 - this.work * 0.6)).addScaledVector(R, -0.5 * x * this.work)); }
    // and the daylight that falls down the hole goes with him
    sun.flare.value = 0.17 / Math.max(1, this.pos.distanceTo(you)); const shade = 0.5 * k; sun.shade.value += (shade - sun.shade.value) * Math.min(1, dt * 7); if (!here && gap < 0.1) { this.on = this.fig.visible = false; sun.shade.value = sun.flare.value = 0; }
  }
}
