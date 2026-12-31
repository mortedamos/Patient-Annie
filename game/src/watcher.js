import * as THREE from 'three';
import { another, Body, cutOut } from './body.js';

const { clamp, smoothstep, lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
const FROM = 645, TO = 675, LAST = 765; // about eleven minutes in; not once help is nearly here
const POST = new THREE.Vector3(-0.42, 0, -2.3), STOOP = 0.20, GLOW = 0.05, BREATH = 2.2, FAR = -10; // where she stops, a little past where the daylight gives out, and how far back you could first make her out

/** Wait in the daylight with no torch and, late on, she comes to the edge of it and looks at you. A light sends her running. idle -> watch -> flee or leave -> done. */
export class Watcher {
  constructor(mine) {
    this.fig = another(mine.caged); this.moves = new Body(this.fig); this.head = this.fig.getObjectByName('HeadGroup'); this.fig.visible = false; this.state = 'idle'; this.t = 0; this.dark = 0; this.soon = false; this.when = rnd(FROM, TO); this.log = []; this.jaws = []; this.glow = { value: 0 }; this.src = { value: mine.root.getObjectByName('SunHit').getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.9, 0)) };
    const own = new Map(); this.cloth = [];
    this.fig.traverse((o) => {
      if (o.morphTargetInfluences) { this.jaws.push([o.morphTargetInfluences, o.morphTargetDictionary]); }
      if (!o.isMesh) return; const m = o.material; if (!own.has(m)) own.set(m, this.wear(m, mine)); o.material = own.get(m);
    });
    this.rest = this.head.quaternion.clone(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.p = new THREE.Vector3();
  }
  get on() { return this.state === 'watch' || this.state === 'flee' || this.state === 'leave'; }
  /** Her own copies of the materials, which also catch the daylight from the foot of the shaft: the face most, then her hands, and the gown only just. */
  wear(m, mine) {
    const c = m.clone(), face = /^Face(?!Hair)|Teeth/.test(m.name) || m.vertexColors; c.name = m.name; if (m === mine.eyeShine) { c.emissiveIntensity = 0; return c; } if (c.emissive) c.emissiveIntensity = 0;
    if (!face && c.color) { c.userData.base = c.color.clone(); this.cloth.push(c); }
    const part = face ? 1.25 : !c.color ? 0.1 : c.color.r > 0.02 ? 0.24 : c.color.r > 0.0015 ? 0.11 : 0.05, U = { glow: this.glow, src: this.src };
    c.onBeforeCompile = (s) => { s.uniforms.uGlow = U.glow; s.uniforms.uSrc = U.src; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGlow; uniform vec3 uSrc;').replace('#include <opaque_fragment>', `outgoingLight += ${face ? 'diffuseColor.rgb' : 'vec3(.5)'} * vec3(.88, .94, 1.) * uGlow * ${part.toFixed(2)} * max(dot(normal, normalize((viewMatrix * vec4(uSrc, 1.)).xyz + vViewPosition)), 0.);\n#include <opaque_fragment>`); };
    c.customProgramCacheKey = () => 'watch' + part; return c;
  }
  go(s, S) { this.state = s; this.t = 0; this.log.push([s, +S.rec.toFixed(1)]); }
  mouth(shut) { for (const [a, D] of this.jaws) a[D.Shut] = shut; }
  /** The clearest line down the tunnel, so that she runs along it and not through the timbers. */
  lane(map, z) { let b = -0.3, best = -1; for (let x = -1.4; x < 1.2; x += 0.1) { const d = Math.min(0.6, map.sample(map.dist, x, z)) - 0.05 * Math.abs(x + 0.3); if (d > best) { best = d; b = x; } } return b; }

  update(dt, S, map, camera, sound, ending, rescue) {
    this.t += dt; const t = this.t, f = this.fig;
    if (this.state === 'done') { this.soon = false; return; } if (ending.running) { f.visible = false; this.state = 'done'; return; }
    this.soon = this.state === 'idle' && S.rec > this.when - 12; // nobody walks about at the edge of the light just before she comes up the tunnel
    if (this.state === 'idle') {
      this.dark = S.safe && !S.on ? this.dark + dt : 0; if (S.rec > LAST) { this.state = 'done'; return; }
      if (S.rec < this.when || this.dark < 4 || rescue.state !== 'idle') return;
      this.go('watch', S); this.z = FAR; this.there = null; this.walked = 0; this.n = 0; this.x = this.lane(map, FAR); f.position.set(this.x, map.sample(map.floor, this.x, FAR), FAR); f.rotation.set(0.05, 0, 0); f.visible = true; this.breath = 4; this.inn = false; this.pace = 0; this.glow.value = 0; return; // from the next frame, when her own clock has started
    }
    if (this.state === 'watch') {
      const P = this.p, was = this.walked;
      // up the tunnel towards you, a few steps and then a stop, and slower the closer she gets. The face shows first, and the rest of her is only just there under it
      if (this.there === null) {
        const left = POST.z - this.z, go = smoothstep(Math.sin(t * 1.15 + 0.5 * Math.sin(t * 0.47)), -0.45, 0.15), v = Math.min(0.95, 0.22 + left * 0.35) * go; this.z = Math.min(POST.z, this.z + v * dt); this.walked += v * dt;
        const n = Math.floor(this.walked / 0.55); if (n !== this.n) { this.n = n; sound?.bare(P.copy(f.position), 0.5); } if (left < 0.02) { this.there = t; }
        const w = smoothstep(this.z, POST.z - 2.4, POST.z), x = lerp(this.lane(map, this.z), POST.x, w); this.x += clamp(x - this.x, -0.5 * dt, 0.5 * dt);
      } else this.x += clamp(POST.x - this.x, -0.1 * dt, 0.1 * dt);
      this.pace += (Math.min(1, (this.walked - was) / dt / 0.6) - this.pace) * Math.min(1, dt * 5); this.moves.pose(t * 0.7, { stoop: STOOP, stir: 0.5, run: 0.42 * this.pace, step: this.walked / 0.55 * Math.PI }); // her legs and arms go only as fast as she does
      const gait = this.walked / 0.55 * Math.PI, sway = this.there === null ? 1 : Math.exp(-(t - this.there) * 1.5); f.position.set(this.x + 0.035 * sway * Math.sin(gait), map.sample(map.floor, this.x, this.z) + 0.022 * sway * Math.abs(Math.cos(gait)), this.z);
      this.glow.value = GLOW * smoothstep(t, 0, 2.5) * lerp(0.42, 1, smoothstep(this.z, FAR, POST.z)) * (0.72 + 0.28 * Math.sin(t * 0.23 - 0.6)); f.rotation.y = Math.atan2(camera.position.x - f.position.x, camera.position.z - f.position.z) + 0.03 * Math.sin(t * 0.31);
      // the head goes over to one side, stays, drifts back, and once in a while corrects itself with a small jerk
      const jerk = Math.exp(-60 * ((t % 11.3) - 7) ** 2); this.q.setFromEuler(this.e.set(0.05 * Math.sin(t * 0.43 + 1) + 0.03 * jerk, 0.07 * Math.sin(t * 0.27), 0.17 * Math.sin(t * 0.36) + 0.05 * Math.sin(t * 0.83 + 2) + 0.07 * jerk)); this.head.quaternion.copy(this.rest).multiply(this.q);
      const chew = 0.5 + 0.5 * Math.sin(t * 0.95 + 1.4 * Math.sin(t * 0.37)); this.mouth(0.97 - 0.62 * chew * chew * (0.78 + 0.22 * Math.sin(t * 0.21 + 1)));
      // in, and out for longer: the only thing to hear, and only just
      if (t > this.breath) { this.inn = !this.inn; const d = this.inn ? rnd(1.1, 1.4) : rnd(1.7, 2.2); this.breath = t + d + (this.inn ? rnd(0.15, 0.4) : rnd(0.7, 1.5)); sound?.rasp(P.copy(f.position).setY(1.5), (this.inn ? 0.6 : 1) * BREATH * rnd(0.85, 1.1), d); }
      if (S.on && S.level > 0.25) { this.go('flee', S); cutOut(S); this.n = 0; this.v = 0; for (const c of this.cloth) { const b = c.userData.base; if (b.r > 0.02) c.color.copy(b).multiplyScalar(2.2); else c.color.setRGB(0.95, 0.88, 0.78).multiplyScalar(b.r > 0.001 ? 0.07 : 0.03); } sound?.rasp(P.copy(f.position).setY(1.5), 1.3); S.glitch = Math.max(S.glitch, 0.25); }
      else if (!S.safe || rescue.state !== 'idle') { this.go('leave', S); this.from = this.glow.value; }
      return;
    }
    if (this.state === 'leave') { const k = smoothstep(t, 0, S.safe ? 4 : 0.8); this.glow.value = this.from * (1 - k); f.position.z -= dt * 0.9 * smoothstep(t, 0, 0.8); if (k === 1) { f.visible = false; this.state = 'done'; } return; }
    // caught in it: a flinch, then round and away down the tunnel
    this.glow.value *= Math.exp(-dt * 5); this.mouth(lerp(0.25, 0.9, clamp(t - 0.5, 0, 1))); if (t < 0.16) return;
    this.v = Math.min(8.6, this.v + dt * 26); const z = f.position.z - this.v * dt, x = f.position.x + clamp(this.lane(map, z - 0.8) - f.position.x, -2.6 * dt, 2.6 * dt), way = Math.atan2(x - f.position.x, z - f.position.z), turn = smoothstep(t, 0.16, 0.34);
    f.position.set(x, map.sample(map.floor, x, z) + 0.03 * Math.abs(Math.sin(t * 15)), z); this.moves.pose(t, { stoop: STOOP * (1 - 0.6 * turn), run: turn, crouch: 0.12 * turn, step: t * Math.PI / 0.14 }); f.rotation.set(0.04 * turn, lerp(0, way < 0 ? way : way - Math.PI * 2, turn), 0.05 * Math.sin(t * 15));
    const n = Math.floor((t - 0.16) / 0.14); if (n !== this.n) { this.n = n; sound?.bare(f.position, 1.5); }
    if (z < -15) { f.visible = false; this.state = 'done'; this.log.push(['gone', +S.rec.toFixed(1)]); }
  }
}
