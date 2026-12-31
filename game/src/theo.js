import * as THREE from 'three';
import { sun } from './world.js';

const { smoothstep } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a), V = (x, y) => new THREE.Vector2(x, y);
// He stands at the broken ends of the boards and leans out over the hole, which runs from (0, 3.1) to (0.6, 4.35). Shoulders, then head; x and z in the mine
const OFF = [V(2.4, 4.9), V(2.15, 4.75)], IN = [[V(0.30, 4.06), V(0.30, 3.81)], [V(0.21, 4.10), V(0.14, 3.86)], [V(0.40, 4.08), V(0.46, 3.84)], [V(0.31, 3.95), V(0.32, 3.70)], [V(0.36, 4.42), V(0.35, 4.17)]];
const FIRST = [[0.15, [V(1.10, 4.62), V(0.84, 4.48)]], [1.5, IN[4]], [2.6, IN[0]], [5.2, IN[1]], [7.4, IN[3]]], PAY = [V(0.30, 4.08), V(0.30, 3.87)];

/** Theo, from thirteen metres below: only what he blots out of the sky, and of the daylight that reaches you. */
export class Theo {
  constructor(sky) {
    this.U = { tP: { value: V(9, 9) }, tH: { value: V(9, 9) }, tL: { value: V(9, 9) }, tR: { value: V(9, 9) } }; this.p = OFF[0].clone(); this.h = OFF[1].clone(); this.at = OFF; this.v = V(0, 0); this.i = 0; this.next = 0; this.on = false; this.reach = 0; this.d = V(0, 0); this.s = V(0, 0); this.a = V(0, 0);
    const m = sky.material; m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vSky;').replace('#include <project_vertex>', '#include <project_vertex>\nvSky = (modelMatrix * vec4(transformed, 1.)).xz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vSky; uniform vec2 tP, tH, tL, tR;
        float cap(vec2 p, vec2 a, vec2 b, float r, float q) { vec2 u = b - a; float t = clamp(dot(p - a, u) / max(dot(u, u), 1e-5), 0., 1.); return length(p - a - u * t) - mix(r, q, t); }
        float mix2(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
        float arm(vec2 p, vec2 sh, vec2 ha, vec2 out1) { vec2 el = mix(sh, ha, .48) + out1 * max(.10, .27 - .5 * length(ha - sh)); vec2 w = normalize(ha - el + 1e-4), c = vec2(-w.y, w.x); // an elbow, and a hand with its fingers and thumb
          float d = min(cap(p, sh, el, .052, .040), cap(p, el, ha, .040, .026)); d = mix2(d, cap(p, ha, ha + w * .045, .034, .034), .02); for (int i = -1; i < 2; i++) d = min(d, cap(p, ha + w * .05 + c * .021 * float(i), ha + w * .125 + c * .030 * float(i), .011, .008)); return min(d, cap(p, ha, ha + w * .05 - c * .062, .013, .010)); }`).replace('#include <opaque_fragment>', `{ vec2 f = normalize(tH - tP + 1e-4), s = vec2(-f.y, f.x), q = vSky - tH, e = vec2(dot(q, s), dot(q, f)), b = vSky - tP; b = vec2(dot(b, s), dot(b, f));
          float d = min(cap(b, vec2(0.), vec2(-.165, -.035), .075, .062), cap(b, vec2(0.), vec2(.165, -.035), .075, .062)); d = mix2(d, cap(b, vec2(0., -.10), vec2(0., -.60), .165, .14), .05); // shoulders that slope, and a back
          d = mix2(d, cap(vSky, tP, tH - f * .04, .056, .046), .05); // neck
          float skull = (length(vec2(e.x / .079, (e.y - .02) / .094)) - 1.) * .079 + smoothstep(0., .06, e.y) * (.0035 * sin(e.x * 95. + 1.) + .0025 * sin(e.x * 210.)), jaw = cap(e, vec2(0., -.01), vec2(0., -.075), .066, .040); float hd = mix2(skull, jaw, .025); hd = min(hd, min(length((e - vec2(.080, -.012)) * vec2(1.5, 1.)), length((e + vec2(.080, .012)) * vec2(1.5, 1.))) - .021); d = mix2(d, hd, .012); // crown away from him, chin towards him, ears
          d = min(d, min(arm(vSky, tP - s * .185 - f * .03, tL, -s), arm(vSky, tP + s * .185 - f * .03, tR, s)));
          outgoingLight *= mix(.004, 1., smoothstep(-.006, .008, d)); }\n#include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'theo'; m.needsUpdate = true;
  }
  /** state and t are the rescue's own. */
  update(dt, state, t) {
    const here = state === 'call' || state === 'rope' || state === 'climb'; if (here && !this.on) { this.on = true; this.i = 0; this.at = OFF; this.p.copy(OFF[0]); this.h.copy(OFF[1]); this.v.set(0, 0); }
    if (!this.on) return; const work = state === 'rope' || state === 'climb';
    if (!here) this.at = OFF; else if (work) this.at = PAY;
    else if (this.i < FIRST.length) { if (t > FIRST[this.i][0]) { this.at = FIRST[this.i++][1]; this.next = t + rnd(2.2, 3.2); } }
    else if (t > this.next) { let s; do s = IN[Math.random() * IN.length | 0]; while (s === this.at); this.at = s; this.next = t + rnd(1.8, 3.6); }
    // he walks there, and his head follows, never quite still
    const T = this.T = (this.T ?? 0) + dt, go = this.d.copy(this.at[0]).sub(this.p), far = go.length(), want = Math.min(1.25, far * 2.6); if (far > 1e-4) go.multiplyScalar(want / far); this.v.lerp(go, Math.min(1, dt * 5)); this.p.addScaledVector(this.v, dt);
    const busy = Math.min(1, this.v.length()); this.a.copy(this.at[1]).sub(this.at[0]).add(this.p); this.a.x += 0.030 * Math.sin(T * 0.9) + 0.012 * Math.sin(T * 2.3); this.a.y += 0.025 * Math.sin(T * 0.63 + 1) + 0.010 * Math.sin(T * 1.9); this.h.lerp(this.a, Math.min(1, dt * (2.6 + 2 * busy)));
    const f = this.d.copy(this.h).sub(this.p).normalize(), s = this.s.set(-f.y, f.x), step = Math.sin(T * 7) * 0.12 * busy, U = this.U; U.tP.value.copy(this.p).addScaledVector(s, 0.02 * Math.sin(T * 7) * busy); U.tH.value.copy(this.h);
    // hands: swinging as he walks, on the boards when he leans out, one held out to you, and then one over the other on the rope
    const up = this.at === IN[3] || this.at === IN[1] ? 1 : 0; this.reach += (up - this.reach) * Math.min(1, dt * 3); const pay = T * 3.2, wave = 0.05 * Math.sin(T * 6.5) * this.reach;
    if (work) { this.work = Math.min(1, (this.work ?? 0) + dt * 1.4); } else this.work = 0; const w = this.work;
    const lx = THREE.MathUtils.lerp(-0.29, -0.012, w), ly = THREE.MathUtils.lerp(-0.12 + step, 0.44 + 0.05 * Math.sin(pay), w), rx = THREE.MathUtils.lerp(0.29 - 0.10 * this.reach + wave, 0.012, w), ry = THREE.MathUtils.lerp(-0.10 - step + 0.50 * this.reach, 0.44 - 0.05 * Math.sin(pay), w);
    U.tL.value.copy(this.p).addScaledVector(f, ly).addScaledVector(s, lx); U.tR.value.copy(this.p).addScaledVector(f, ry).addScaledVector(s, rx);
    // and the light that falls down the hole goes with him
    const near = Math.min(this.h.distanceTo(this.a.set(0.32, 4.08)) + 0.02, this.p.distanceTo(this.a) - 0.12), shade = 0.62 * (1 - smoothstep(near, 0.08, 0.62)); sun.shade.value += (shade - sun.shade.value) * Math.min(1, dt * 7);
    if (!here && far < 0.1) { this.on = false; sun.shade.value = 0; for (const q in U) U[q].value.set(9, 9); }
  }
}
