import * as THREE from 'three';
import { another, Body, cutOut } from './body.js';

const { clamp, smoothstep, lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
const FROM = 645, TO = 675, LAST = 765; // about eleven minutes in; not once help is nearly here
const POST = new THREE.Vector3(-0.55, 0, -0.65), STOOP = 0.20, GLOW = 0.05; // where she stands, just where the daylight gives out

/** Wait in the daylight with no torch and, late on, she comes to the edge of it and looks at you. A light sends her running. idle -> watch -> flee or leave -> done. */
export class Watcher {
  constructor(mine) {
    this.fig = another(mine.caged); this.moves = new Body(this.fig); this.head = this.fig.getObjectByName('HeadGroup'); this.fig.visible = false; this.state = 'idle'; this.t = 0; this.dark = 0; this.when = rnd(FROM, TO); this.log = []; this.jaws = []; this.glow = { value: 0 }; this.src = { value: mine.root.getObjectByName('SunHit').getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.9, 0)) };
    const own = new Map(); this.cloth = [];
    this.fig.traverse((o) => {
      if (o.morphTargetInfluences) { this.jaws.push([o.morphTargetInfluences, o.morphTargetDictionary]); }
      if (!o.isMesh) return; const m = o.material; if (!own.has(m)) own.set(m, this.wear(m, mine)); o.material = own.get(m);
    });
    this.body = []; this.fig.traverse((o) => { if (!o.isMesh) return; let h = o; while (h && h !== this.head) h = h.parent; if (!h) this.body.push(o); }); // everything but the head
    this.rest = this.head.quaternion.clone(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.p = new THREE.Vector3();
  }
  get on() { return this.state === 'watch' || this.state === 'flee' || this.state === 'leave'; }
  /** Her own copies of the materials, which also catch the daylight from the foot of the shaft: the face most, the rest hardly at all. */
  wear(m, mine) {
    const c = m.clone(), face = /^Face(?!Hair)|Teeth/.test(m.name) || m.vertexColors; c.name = m.name; if (m === mine.eyeShine) { c.emissiveIntensity = 0; return c; } if (c.emissive) c.emissiveIntensity = 0;
    if (!face && c.color) { c.userData.base = c.color.clone(); this.cloth.push(c); }
    const part = face ? 1 : /Hair/.test(m.name) ? 0.3 : 0, U = { glow: this.glow, src: this.src };
    c.onBeforeCompile = (s) => { s.uniforms.uGlow = U.glow; s.uniforms.uSrc = U.src; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGlow; uniform vec3 uSrc;').replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * vec3(.80, .92, 1.) * uGlow * ${part.toFixed(2)} * max(dot(normal, normalize((viewMatrix * vec4(uSrc, 1.)).xyz + vViewPosition)), 0.);\n#include <opaque_fragment>`); };
    c.customProgramCacheKey = () => 'watch' + part; return c;
  }
  go(s, S) { this.state = s; this.t = 0; this.log.push([s, +S.rec.toFixed(1)]); }
  mouth(shut) { for (const [a, D] of this.jaws) a[D.Shut] = shut; }
  /** The clearest line down the tunnel, so that she runs along it and not through the timbers. */
  lane(map, z) { let b = -0.3, best = -1; for (let x = -1.4; x < 1.2; x += 0.1) { const d = Math.min(0.6, map.sample(map.dist, x, z)) - 0.05 * Math.abs(x + 0.3); if (d > best) { best = d; b = x; } } return b; }

  update(dt, S, map, camera, sound, ending, rescue) {
    this.t += dt; const t = this.t, f = this.fig;
    if (this.state === 'done') return; if (ending.running) { f.visible = false; this.state = 'done'; return; }
    if (this.state === 'idle') {
      this.dark = S.safe && !S.on ? this.dark + dt : 0; if (S.rec > LAST) { this.state = 'done'; return; }
      if (S.rec < this.when || this.dark < 4 || rescue.state !== 'idle') return;
      this.go('watch', S); f.position.set(POST.x, map.sample(map.floor, POST.x, POST.z) - STOOP, POST.z - 0.5); f.rotation.set(0.05, 0, 0); f.visible = true; this.breath = 9; for (const o of this.body) o.visible = false; for (const c of this.cloth) c.color.copy(c.userData.base).multiplyScalar(0.12); // only the face; no hands, and no outline against the rock
    }
    if (this.state === 'watch') {
      this.moves.pose(t * 0.55, { stir: 0.25 }); const come = smoothstep(t, 0, 9), P = this.p; // so slowly that you cannot say when she got there
      f.position.z = lerp(POST.z - 0.5, POST.z, come); this.glow.value = GLOW * come * (0.72 + 0.28 * Math.sin(t * 0.23 - 0.6)); f.rotation.y = Math.atan2(camera.position.x - f.position.x, camera.position.z - f.position.z) + 0.03 * Math.sin(t * 0.31);
      // the head goes over to one side, stays, drifts back, and once in a while corrects itself with a small jerk
      const jerk = Math.exp(-60 * ((t % 11.3) - 7) ** 2); this.q.setFromEuler(this.e.set(0.05 * Math.sin(t * 0.43 + 1) + 0.03 * jerk, 0.07 * Math.sin(t * 0.27), 0.17 * Math.sin(t * 0.36) + 0.05 * Math.sin(t * 0.83 + 2) + 0.07 * jerk)); this.head.quaternion.copy(this.rest).multiply(this.q);
      const chew = 0.5 + 0.5 * Math.sin(t * 0.95 + 1.4 * Math.sin(t * 0.37)); this.mouth(0.97 - 0.62 * chew * chew * (0.78 + 0.22 * Math.sin(t * 0.21 + 1)));
      if (t > this.breath) { this.breath = t + rnd(13, 24); sound?.rasp(P.copy(f.position).setY(1.5), 0.35); }
      if (S.on && S.level > 0.25) { this.go('flee', S); cutOut(S); for (const o of this.body) o.visible = true; this.n = 0; this.v = 0; for (const c of this.cloth) { const b = c.userData.base; if (b.r > 0.02) c.color.copy(b).multiplyScalar(2.2); else c.color.setRGB(0.95, 0.88, 0.78).multiplyScalar(b.r > 0.001 ? 0.07 : 0.03); } sound?.rasp(P.copy(f.position).setY(1.5), 1.3); S.glitch = Math.max(S.glitch, 0.25); }
      else if (!S.safe || rescue.state !== 'idle') { this.go('leave', S); this.from = this.glow.value; }
      return;
    }
    if (this.state === 'leave') { const k = smoothstep(t, 0, S.safe ? 4 : 0.8); this.glow.value = this.from * (1 - k); f.position.z -= dt * 0.25; if (k === 1) { f.visible = false; this.state = 'done'; } return; }
    // caught in it: a flinch, then round and away down the tunnel
    this.glow.value *= Math.exp(-dt * 5); this.mouth(lerp(0.25, 0.9, clamp(t - 0.5, 0, 1))); if (t < 0.16) return;
    this.v = Math.min(8.6, this.v + dt * 26); const z = f.position.z - this.v * dt, x = f.position.x + clamp(this.lane(map, z - 0.8) - f.position.x, -2.6 * dt, 2.6 * dt), way = Math.atan2(x - f.position.x, z - f.position.z), turn = smoothstep(t, 0.16, 0.34);
    f.position.set(x, map.sample(map.floor, x, z) - 0.10 + 0.05 * Math.abs(Math.sin(t * 15)), z); this.moves.pose(t, { run: turn, crouch: 0.12 * turn, step: t * Math.PI / 0.14 }); f.rotation.set(0.04 * turn, lerp(0, way < 0 ? way : way - Math.PI * 2, turn), 0.05 * Math.sin(t * 15));
    const n = Math.floor((t - 0.16) / 0.14); if (n !== this.n) { this.n = n; sound?.bare(f.position, 1.5); }
    if (z < -15) { f.visible = false; this.state = 'done'; this.log.push(['gone', +S.rec.toFixed(1)]); }
  }
}
