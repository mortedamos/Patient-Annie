import * as THREE from 'three';
import { decode } from './audio.js';
import { makeRope } from './rope.js';
import { Theo, GRIP } from './theo.js';

const { clamp, smoothstep, lerp } = THREE.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
const TIME = 780, STAY = 90; // thirteen minutes after the fall someone looks in; they wait a minute and a half
const LIGHT = 1.55; // metres round the spot where the daylight lands
const HANG = 0.95, LOWER = 8, UP = 13.5;

/** The only way out. He will not come into the daylight; be standing in it when they call. idle -> call -> rope -> climb, or idle -> call -> gone. */
export class Rescue {
  constructor(mine) {
    this.state = 'idle'; this.theo = new Theo(mine.root.userData.theo, mine.root.getObjectByName('Sky')); this.t = 0; this.next = 0; this.pace = rnd(6, 12); this.log = [];
    const at = (n) => mine.root.getObjectByName(n).getWorldPosition(new THREE.Vector3()); this.hit = at('SunHit'); this.top = GRIP.clone(); this.q = new THREE.Vector3(); /* through the gap where the board has gone */ this.foot = new THREE.Vector3(-0.10, HANG, 3.52);
    const hemp = new THREE.MeshStandardMaterial({ color: 0x8a7852, vertexColors: true, roughness: 0.95, emissive: 0x2a2822, emissiveIntensity: 0.5 }), pts = []; const L = this.top.clone().sub(this.foot); hemp.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <project_vertex>', '#include <project_vertex>\nvHigh = (modelMatrix * vec4(transformed, 1.)).y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif (vHigh > ${(GRIP.y + 0.12).toFixed(3)}) discard;`); }; // what he has not paid out yet is behind him
    for (let i = 0; i <= 36; i++) { const k = i / 36; pts.push(new THREE.Vector3(L.x * k + 0.016 * Math.sin(i * 0.9), L.y * k, L.z * k + 0.016 * Math.cos(i * 1.3))); }
    this.rope = new THREE.Group(); this.rope.add(new THREE.Mesh(makeRope(pts), hemp)); this.rope.visible = false;
    this.eyes = mine.eyes.clone(); this.eyeMat = mine.eyeMat.clone(); this.eyes.traverse((o) => { if (o.isMesh) o.material = this.eyeMat; }); this.eyeMat.emissiveIntensity = 3.2; this.eyes.visible = false; this.white = document.getElementById('white');
  }
  async load(sound, base) { this.hello = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => decode(sound.C, `hello_${i}`))); }
  safe(S) { return Math.hypot(S.pos.x - this.hit.x, S.pos.z - this.hit.z) < LIGHT; }
  get near() { return this.state !== 'idle' && this.state !== 'gone'; }
  go(s) { this.state = s; this.t = 0; this.log.push(s); }
  /** From the top of the shaft; far off in the mine it reaches you as an echo, from roughly that way. */
  say(buffer, S, sound, g = 1, wait = 0) {
    if (!buffer || !sound) return; const d = Math.hypot(this.top.x - S.pos.x, this.top.z - S.pos.z), p = this.top.clone().setY(S.pos.y + 9); let cut = 0;
    if (d > 9) { p.sub(S.pos).setY(1.5).setLength(9).add(S.pos); cut = clamp(2600 - d * 34, 420, 2400); g *= clamp(1.25 - d / 90, 0.35, 1); }
    const s = sound.C.createBufferSource(), v = sound.C.createGain(); s.buffer = buffer; s.playbackRate.value = rnd(0.97, 1.03); v.gain.value = 5.5 * g; s.connect(v).connect(sound.at(p, 1.3, cut)); s.start(sound.C.currentTime + wait);
  }
  /** He has one word. The calls run from calmest to loudest, and `pool` says which suit the moment. Never the same one twice running. */
  shout(S, sound, pool, n = 1, gap = 2.4, g = 1) { if (!this.hello) return; let w = 0; for (; n--; w += gap * rnd(0.9, 1.15)) { let i; do i = pool[Math.random() * pool.length | 0]; while (i === this.last && pool.length > 1); this.last = i; (this.heard ??= []).push(i); this.say(this.hello[i], S, sound, g, w); } }
  update(dt, S, sound, ending, camera) {
    this.t += dt; const t = this.t, inside = this.safe(S); S.safe = inside && !ending.held; this.clock = S.time; this.theo.update(dt, this.state, t, camera.position, this.state === 'climb' ? this.height()[1] : 0);
    if (ending.saved) return this.climb(S, sound, ending);
    if (ending.running) return;
    // he will not cross into it, but he does not go away either
    if (this.watched) { this.pace = Math.max(this.pace, 15); this.eyes.visible = false; }
    else if (inside && !S.on) {
      this.pace -= dt; if (this.pace < 0 && !S.knocks) { S.walkers = S.time + 7;
        this.pace = rnd(8, 19); const side = rnd(-0.5, 0.5), z0 = rnd(-1.6, -0.4), way = Math.random() < 0.5 ? 1 : -1; for (let i = 0; i < 3 + Math.random() * 4; i++) sound?.bare(new THREE.Vector3(side, 0.1, z0 + way * i * 0.35), 1.1, i * rnd(0.42, 0.6)); if (Math.random() < 0.4) sound?.rasp(new THREE.Vector3(side, 1.5, z0), 1.1);
        if (Math.random() < 0.45) { this.eyes.position.set(side, 1.62, z0 - 0.4); this.eyes.rotation.set(0, 0, 0); this.eyes.visible = true; this.blink = S.time + 0.28; }
      }
    }
    if (this.eyes.visible && S.time > this.blink) this.eyes.visible = false;
    if (this.state === 'idle') { if (S.rec >= TIME) { this.go('call'); this.next = 0; } return; }
    if (this.state === 'call') {
      if (t > this.next) { this.next = t + rnd(9, 13); this.shout(S, sound, [1, 2, 3], Math.random() < 0.3 ? 2 : 1); if (inside) sound?.trickle(new THREE.Vector3(0, 2.5, 3.7), 0.7, 0.8); }
      this.held = inside ? (this.held ?? 0) + dt : 0; if (this.held > 1.6 && t > 3.6) { this.go('rope'); this.shout(S, sound, [3, 4, 5], 3, 1.6, 1.15); }
      else if (t > STAY) { this.go('gone'); this.shout(S, sound, [0], 1, 1, 0.55); }
      return;
    }
    if (this.state === 'gone') return;
    const k = clamp((t - 3.4) / LOWER, 0, 1), jerk = 0.05 * Math.sin(t * 5.3) * (k < 1 ? 1 : 0); this.rope.visible = t > 3.4; const sw = 0.020 * (1.3 - k) + 0.004; this.rope.rotation.set(sw * Math.sin(t * 1.7), 0, sw * Math.cos(t * 1.3));
    this.rope.position.copy(this.top).sub(this.q.copy(this.top).sub(this.foot).multiplyScalar(k).applyEuler(this.rope.rotation)); this.rope.position.y += jerk; // hand over hand, always out of the same gap
    if (k > 0 && k < 1 && t > this.next) { this.next = t + rnd(0.5, 1.1); sound?.burst(sound.at(this.foot, 0.9), { f: 900, to: 500, q: 0.7, g: 0.13, a: 0.08, d: 0.3 }); if (Math.random() < 0.5) sound?.trickle(new THREE.Vector3(0, 2, 3.7), 0.6); }
    if (k === 1 && !this.asked) { this.asked = true; this.next = 0; this.shout(S, sound, [3, 4], 2, 1.9); }
    if (k === 1 && inside && t > 3.4 + LOWER + 2.2) {
      this.go('climb'); ending.saved = this; ending.go('climb'); this.from = camera.position.clone(); this.yaw = S.yaw; this.pitch = S.pitch; this.lit = S.on ? 0.85 : 0; S.dip = null; S.nextDip = Infinity; this.beats = new Set();
      let y = 0; this.pulls = Array.from({ length: 8 }, (_, i) => { const at = 2.3 + i * 1.32 + rnd(-0.12, 0.12), h = rnd(0.85, 1.15) * (i === 3 ? 0.35 : 1); y += h; return [at, rnd(0.75, 1.0), h]; }); this.rise = y;
    }
  }
  once(k, when, fn) { if (when && !this.beats.has(k)) { this.beats.add(k); fn(); } }
  climb(S, sound, ending) {
    const t = this.t; S.safe = true; S.yaw = this.yaw; S.pitch = this.pitch;
    this.once('grip', t > 0.9, () => { sound?.strain(true); sound?.burst(sound.at(null, 0.3), { f: 700, q: 0.8, g: 0.3, a: 0.03, d: 0.22 }); });
    this.pulls.forEach(([at, d], i) => this.once('pull' + i, t > at, () => { sound?.burst(sound.at(null, 0.5), { f: 520, to: 260, q: 0.8, g: 0.30, a: 0.12, d }); sound?.trickle(new THREE.Vector3(0, 0.6, 3.5), 0.5, 0.2); if (i % 2) sound?.hit(sound.at(null, 0.3), 'effort', 0.34, 1); }));
    this.once('steps', t > 5.6, () => { for (let i = 0; i < 6; i++) sound?.bare(new THREE.Vector3(0, 0.1, -3 + i * 0.75), 1.6, i * 0.17); });
    this.once('eyes', t > 6.75, () => { this.eyes.position.set(0.02, 1.25, 2.52); this.eyes.rotation.set(-1.25, 0, 0); this.eyes.scale.setScalar(2.2); this.eyeMat.emissiveIntensity = 7; this.eyes.visible = true; sound?.rasp(new THREE.Vector3(0, 1, 1.7), 1.6); S.glitch = 0.6; }); // as far as the edge of it, and no further
    this.once('shut', t > 7.15, () => { this.eyes.visible = false; }); this.once('scream', t > 7.7, () => { sound?.scream(new THREE.Vector3(0, 0.5, -3)); });
    this.white.style.opacity = smoothstep(t, UP - 4.6, UP - 0.7); this.once('out', t > UP - 1.2, () => sound?.fade(2.2)); if (t > UP + 1) ending.go('over');
  }
  /** Without the torch there is still a little daylight at the foot of the shaft; and when they come, someone up there has a light. */
  shine(light, S, camera, dt) {
    const near = this.state === 'rope' || this.state === 'climb', want = near ? 1 : 0; this.beam = (this.beam ?? 0) + (want - (this.beam ?? 0)) * Math.min(1, dt * 1.6); const dim = S.safe && S.level < 0.1 ? 1 : 0; this.day = (this.day ?? 0) + (dim - (this.day ?? 0)) * Math.min(1, dt * 0.8);
    if (this.beam < 0.01 && this.day < 0.01) { light.distance = 5; return; }
    const up = this.state === 'climb' ? camera.position.y + 2.6 : 4.6, w = 0.75 + 0.25 * Math.sin(this.clock * 1.9) * Math.sin(this.clock * 3.1); light.distance = 9; light.color.setRGB(0.80, 0.90, 1); light.position.set(0.02 + 0.22 * Math.sin(this.clock * 1.3) * this.beam, lerp(2.1, up, this.beam), 3.72); light.intensity = 0.16 * this.day + 7.5 * this.beam * w;
  }
  height() { let y = 0, sway = 0; for (const [at, d, h] of this.pulls) { const u = clamp((this.t - at) / d, 0, 1); y += h * (1 - (1 - u) ** 2); if (u > 0 && u < 1) sway = Math.sin(Math.PI * u); } return [y, sway]; }
  /** Both hands on the rope, camera swinging from the wrist: up at the light, once down at what is under you, then up. */
  pose(camera) {
    const t = this.t, [y, tug] = this.height(), g = smoothstep(t, 0, 1.9), k = y / 13, x = lerp(this.foot.x, this.top.x, k), z = lerp(this.foot.z, this.top.z, k) - 0.40, down = smoothstep(t, 6.05, 6.55) * (1 - smoothstep(t, 7.5, 8.1)), sw = Math.sin(t * 1.5);
    camera.position.set(lerp(this.from.x, x + 0.05 * sw, g), lerp(this.from.y, this.foot.y + 0.62 + y, g), lerp(this.from.z, z + 0.03 * Math.cos(t * 1.2), g));
    const turn = Math.atan2(Math.sin(Math.PI - this.yaw), Math.cos(Math.PI - this.yaw)), face = this.yaw + turn * smoothstep(t, 0.2, 1.7);
    camera.rotation.set(lerp(lerp(this.pitch, 1.12, g), -1.33, down) + 0.05 * tug + 0.02 * Math.sin(t * 2.3), face + 0.10 * sw + Math.PI * down * 0.98, 0.10 * Math.sin(t * 1.1) + 0.06 * tug);
  }
}
