import * as THREE from 'three';
import { Watcher } from './watcher.js';
import { loadMine, WalkMap, sun } from './world.js';
import { makeWater } from './water.js';
import { Camcorder } from './post.js';
import { Sound, loadClips } from './audio.js';
import { Chains } from './chains.js';
import { Ending } from './ending.js';
import { Haunts } from './haunts.js';
import { Ambience } from './ambience.js';
import { Dread } from './dread.js';
import { Hunt } from './hunt.js';
import { Falls, inWing } from './workings.js';
import { Glints, Lurker, longViews } from './sight.js';
import { chop, warm } from './chop.js';
import { makeMotes, makeSift, makeBreath } from './air.js';
import { Rescue } from './rescue.js';
import { ENDINGS, found, reached, record } from './endings.js';
import { Touch, isTouch, settle } from './touch.js';
import { Phone } from './phone.js';
import { Title } from './title.js';
import { Seals } from './seal.js';
import { Forms } from './forms.js';
import { Gifts } from './gifts.js';
import { Knocks } from './knocks.js';
import { BUILD } from './build.js';
import { Pace, STEPS } from './pace.js';

document.getElementById('build').textContent = `Build ${BUILD.n}  ${BUILD.when}`;

const $ = (id) => document.getElementById(id);
const canvas = $('view'), menu = $('menu'), hud = $('hud'), rec = $('rec'), label = $('reclabel'), quality = $('quality');
const Q = { low: { h: 480, msaa: 0, shadow: 1024, refl: 384, out: 1280 }, medium: { h: 720, msaa: 2, shadow: 2048, refl: 640, out: 1920 }, high: { h: 1080, msaa: 4, shadow: 2048, refl: 960, out: 2560 } }; // out: how wide the finished picture may be
const saved = (() => { try { return localStorage.getItem('quality'); } catch { return null; } })(); // some browsers block storage
quality.value = Q[saved] ? saved : isTouch ? 'low' : 'medium';
let touch = null; const pace = new Pace(() => resize(), isTouch); if (isTouch) document.documentElement.classList.add('touch');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the camcorder pass does both
const scene = new THREE.Scene(); scene.background = new THREE.Color(0);
const camera = new THREE.PerspectiveCamera(66, 16 / 9, 0.06, 40); camera.rotation.order = 'YXZ';

// --- flashlight: a hot centre, a soft ring and weak spill, like a cheap reflector torch
function cookie(led) { // or, for a phone, one bare white diode: wide and even, with no hot spot
  const c = document.createElement('canvas'), n = c.width = c.height = 512, x = c.getContext('2d'), im = x.createImageData(n, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = i / n * 2 - 1.02, v = j / n * 2 - 0.99, r = Math.hypot(u, v), a = Math.atan2(v, u);
    let b = Math.exp(-r * r * 13) + 0.30 * Math.exp(-((r - 0.40) ** 2) * 90) + 0.24 * Math.exp(-r * r * 1.9);
    if (led) b = 0.56 * Math.exp(-r * r * 1.5) + 0.16 * Math.exp(-r * r * 9);
    b *= 1 + (led ? 0 : 1) * (0.05 * Math.sin(a * 7 + 1) * r + 0.04 * Math.sin(a * 13) * r); b *= Math.min(1, Math.max(0, (0.98 - r) * 5));
    const k = 255 * Math.pow(Math.min(1, b), 1 / 2.2), o = (j * n + i) * 4; im.data[o] = k; im.data[o + 1] = led ? k : k * 0.985; im.data[o + 2] = led ? k : k * (0.95 + 0.05 * Math.min(1, r)); im.data[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}
// How dark the mine feels. Raise LAMP or EXPOSURE.max for a brighter game, lower them for a darker one.
const LAMP = 26, EXPOSURE = { base: 0.12, perMetre: 0.19, min: 0.19, max: 0.80, lampOff: 1.15 };
const lamp = new THREE.SpotLight(0xffe0b4, LAMP, 0, 0.72, 0.4, 2);
const beams = [cookie(false), cookie(true)], PALE = 1.35; // PALE: how strong the phone's light is, next to yours
lamp.map = beams[0]; lamp.castShadow = true; lamp.shadow.camera.near = 0.08; lamp.shadow.camera.far = 24; lamp.shadow.bias = -0.0006; lamp.shadow.normalBias = 0.012; lamp.shadow.radius = 1.6;
const bounce = new THREE.PointLight(0xd8b88e, 0, 5, 1.6); // light coming back off whatever the torch is hitting
scene.add(lamp, lamp.target, bounce, new THREE.AmbientLight(0x8794a8, 0.006));
let pitRoom;
const cam = new Camcorder(renderer, scene, camera, lamp);

let sift = null, rescue, phone, watcher;
let mine, map, pools = [], chains, ending, haunts, falls, forms, gifts, glints, lurker, seals, sound, dripMeshes = [];
const hunt = new Hunt(), dread = new Dread(), knocks = new Knocks(), ambience = new Ambience(), motes = makeMotes(sun), breath = makeBreath(); scene.add(motes, breath);
const S = { playing: false, time: 0, rec: 0, yaw: 0, pitch: 0, vel: new THREE.Vector2(), pos: new THREE.Vector3(), eye: 1.62, stride: 0, on: true, level: 1, dip: null, nextDip: 7, breath: 0, exposure: 0.6, kick: 0, batt: 1, crouch: false, water: -99, glitch: 0, seen: false, eyesGone: false, chainA: 0, chainV: 0, wake: 0, lyaw: 0, lpitch: 0 };
const keys = new Set();
const N = (t, s) => Math.sin(t * 1.0 + s) * 0.5 + Math.sin(t * 2.17 + s * 3.1) * 0.3 + Math.sin(t * 4.31 + s * 7.7) * 0.2;
const clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp;

function resize() {
  const q = Q[quality.value], p = STEPS[pace.step], a = innerWidth / Math.max(1, innerHeight), h = Math.min(q.h, Math.max(240, innerHeight * devicePixelRatio)) * p.size, wide = (isTouch ? Math.min(1600, q.out) : q.out) * p.size, w = Math.round(h * a);
  renderer.setSize(Math.min(innerWidth * devicePixelRatio, wide) | 0, Math.min(innerWidth * devicePixelRatio, wide) / a | 0, false);
  camera.aspect = a; camera.updateProjectionMatrix(); cam.resize(w, Math.round(h), Math.min(q.msaa, p.msaa)); cam.mist.uniforms.steps.value = p.mist;
  const sh = Math.min(q.shadow, p.shadow); if (lamp.shadow.mapSize.x !== sh) { lamp.shadow.mapSize.set(sh, sh); lamp.shadow.map?.dispose(); lamp.shadow.map = null; }
  for (const w of pools) w.getRenderTarget().setSize(Math.round(q.refl * p.refl), Math.round(q.refl * p.refl / a));
}
addEventListener('resize', resize);
quality.onchange = () => { try { localStorage.setItem('quality', quality.value); } catch { /* blocked */ } pace.reset(); resize(); if (!S.playing && mine) draw(); };

/** A weak-battery dip. Levels ease between values and never strobe faster than about 2.5 times a second. */
function startDip(deep) {
  const steps = [[0, S.level]]; let t = 0; const n = deep ? 1 : 1 + (Math.random() * 3 | 0);
  if (deep) steps.push([0.12, 0.15], [0.42, 0.4], [0.62, 0], [2.0, 0], [2.25, 0.5], [2.7, 0.25], [3.2, 1]);
  else for (let i = 0; i < n; i++) { t += 0.16 + Math.random() * 0.1; steps.push([t, 0.12 + Math.random() * 0.45]); t += 0.26 + Math.random() * 0.35; steps.push([t, i === n - 1 ? 1 : 0.65 + Math.random() * 0.3]); }
  S.dip = { t: 0, steps, deep }; S.glitch = Math.max(S.glitch, deep ? 0.9 : 0.25);
}
function lampLevel(dt) {
  const told = ending.level(); if (told !== null) return told;
  const weak = S.pale ? 1 : Math.min(1, S.batt / 0.2); let v = S.pale ? 1 : (1 + 0.05 * N(S.time * 3.1, 2)) * (0.5 + 0.5 * weak);
  if (S.pale && phone.left < 7) v *= clamp(0.62 + 0.55 * N(S.time * 2.2, 5), 0.15, 1); // the last seconds of its battery
  if (S.dip) {
    const d = S.dip; d.t += dt; const last = d.steps[d.steps.length - 1];
    if (d.t >= last[0]) { S.dip = null; S.nextDip = S.time + (8 + Math.random() * 16) * (0.3 + 0.7 * weak); }
    else { let i = 1; while (d.steps[i][0] < d.t) i++; const [t0, a] = d.steps[i - 1], [t1, b] = d.steps[i]; v *= THREE.MathUtils.smoothstep(d.t, t0, t1) * (b - a) + a; }
  } else if (S.time > S.nextDip && S.on && !S.pale) startDip(false);
  return S.on ? v : 0;
}

// The torch lasts eight and a half minutes. Switched off it does not drain. It fades through the last fifth, and when it dies you are caught.
const BATTERY = 510;
function battery(dt) {
  if (ending.state === 'drained' && (S.safe || S.pale)) { ending.spare(S); S.on = !!S.pale; }
  if (ending.running) return;
  if (S.pale) return; // the phone is doing the work
  if (S.on) S.batt = Math.max(0, S.batt - dt / BATTERY); if (S.batt === 0) { if (S.safe) { S.on = false; S.dip = null; } else ending.drain(S); }
}

// Put your eye to the gap in the rusted door and the torch goes where you look, and the camera opens up for what is beyond.
const GAP = { x: 10.29, z: -43.80 };
function peeking() {
  const dx = GAP.x - S.pos.x, dz = GAP.z - S.pos.z, d = Math.hypot(dx, dz); if (d > 2.2 || d < 0.1) return 0;
  return THREE.MathUtils.smoothstep(-(Math.sin(S.yaw) * dx + Math.cos(S.yaw) * dz) / d, 0.955, 0.988) * (1 - THREE.MathUtils.smoothstep(d, 1.4, 2.2));
}
const poolAt = (x, z) => pools.find((w) => w.contains(x, z));
const fwd = new THREE.Vector3(), tmp = new THREE.Vector3(), side = new THREE.Vector3();
function update(dt) {
  S.time += dt; S.rec += dt;
  // walking
  battery(dt);
  ending.update(dt, S, map, camera, fwd, sound);
  if (ending.held) { keys.clear(); touch?.clear(); }
  const push = touch ? Math.min(1, Math.hypot(touch.x, touch.y)) : 0; // a thumb can also walk slowly
  const f = push ? -touch.y : (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0), r = push ? touch.x : (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const floor = map.sample(map.floor, S.pos.x, S.pos.z), water = poolAt(S.pos.x, S.pos.z), depth = water ? Math.max(0, water.level - floor) : 0, wading = depth > 0.03, run = keys.has('ShiftLeft') || keys.has('ShiftRight') || !!touch?.run;
  S.water = wading ? water.level : -99;
  const prone = S.eye < 0.95, ax = S.pos.x + S.vel.x * 0.35, az = S.pos.z + S.vel.y * 0.35;
  const room = clamp(Math.min(map.ceil[map.idx(ax, az)], map.ceil[map.idx(S.pos.x, S.pos.z)]) - S.pos.y - (prone ? 0.2 : 0.16), 0.40, 1.62), want = S.crouch ? Math.min(room, 1.0) : room;
  const kneel = 1 - 0.88 * THREE.MathUtils.smoothstep(S.eye - room, 0.12, 0.45); // slow right down until you are low enough to fit
  const low = clamp((S.eye - 1.0) / 0.5, 0.45, 1), sp = (prone ? (run ? 0.85 : 0.55) : (run ? 2.5 : 1.35) * low) * (wading ? 1 - Math.min(0.58, depth * 1.6) : 1) * kneel * (push || 1), l = Math.hypot(f, r) || 1, sy = Math.sin(S.yaw), cy = Math.cos(S.yaw);
  S.vel.x = damp(S.vel.x, (-sy * f + cy * r) / l * sp, 9, dt); S.vel.y = damp(S.vel.y, (-cy * f - sy * r) / l * sp, 9, dt);
  const ox = S.pos.x, oz = S.pos.z; map.move(S.pos, S.vel.x * dt, S.vel.y * dt, prone ? 0.13 : 0.2);
  if (!inWing(S.pos)) chains.blockPlayer(S.pos, S.vel, map);
  if (map.fall[map.idx(S.pos.x, S.pos.z)]) ending.plunge(S, map, pools[2]);
  const moved = Math.hypot(S.pos.x - ox, S.pos.z - oz), v = moved / Math.max(dt, 1e-4);
  S.pos.y = damp(S.pos.y, map.sample(map.floor, S.pos.x, S.pos.z), 12, dt);
  S.eye = damp(S.eye, want, S.time < 4 ? 0.9 : want < 0.95 || prone ? 3.2 : 7, dt);
  const before = Math.floor(S.stride); S.stride += moved / (prone ? 0.36 : run ? 0.92 : 0.70);
  if (Math.floor(S.stride) !== before) { haunts.step(S); const foot = (Math.floor(S.stride) & 1 ? 1 : -1) * 0.11; const fx = S.pos.x + cy * foot, fz = S.pos.z - sy * foot, wet = wading && !map.clear(fx, fz, water.level); S.surface = prone ? 'crawl' : !wet ? map.under(fx, fz, pools) : depth > 0.3 ? 'deep' : 'water'; sound?.step(S.surface, run); if (wet) water.ring(S.pos.x, S.pos.z, 0.34, S.time); }
  ambience.update(dt, S, { prone, run, v, depth }, sound, ending);
  S.wake += moved; if (wading && S.wake > 0.28) { S.wake = 0; water.ring(S.pos.x, S.pos.z, 0.15, S.time); }

  // the hand holding the camera
  const go = prone ? clamp(v / 0.4, 0, 1.4) : clamp(v / 1.4, 0, 1.6), drag = prone ? 2.6 : 1 + depth * 1.2, ph = S.stride * Math.PI, t = S.time;
  side.set(cy, 0, -sy);
  camera.position.set(S.pos.x, S.pos.y + S.eye + Math.abs(Math.sin(ph)) * (prone ? 0.022 : 0.042) * go + N(t * 0.9, 1) * 0.006, S.pos.z).addScaledVector(side, Math.sin(ph) * 0.022 * go);
  camera.rotation.set(clamp(S.pitch + S.kick + N(t * 0.8, 4) * 0.010 + Math.sin(ph * 2) * 0.007 * go, -1.5, 1.5), S.yaw + N(t * 0.7, 9) * 0.012 + Math.sin(ph) * 0.007 * go, N(t * 0.6, 13) * 0.011 + Math.sin(ph) * 0.010 * go * drag);
  ending.pose(camera); { const n = ending.state === 'face' ? 0.02 : 0.06; if (camera.near !== n) { camera.near = n; camera.updateProjectionMatrix(); } } // nothing of her may be cut away, however close
  camera.updateMatrixWorld();

  // the hand holding the torch trails slightly behind
  S.lyaw = damp(S.lyaw, S.yaw, 9, dt); S.lpitch = damp(S.lpitch, S.pitch, 9, dt);
  const ly = S.lyaw + N(t * 1.1, 21) * 0.02 + Math.sin(ph + 0.6) * 0.022 * go, lp = clamp(S.lpitch + S.kick * 1.3 - 0.03 + N(t * 1.0, 25) * 0.016 + Math.sin(ph * 2 + 0.5) * 0.014 * go, -1.5, 1.5);
  // keep the torch out of walls when squeezing past things
  const reach = clamp(map.sample(map.dist, S.pos.x + side.x * 0.17, S.pos.z + side.z * 0.17) * 1.2, 0.02, 0.17) * (1 - (S.peek = damp(S.peek ?? 0, peeking(), 5, dt)));
  lamp.position.copy(camera.position).addScaledVector(side, reach); lamp.position.y -= 0.17 * (1 - 0.8 * S.peek) * clamp(S.eye - 0.2, 0.3, 1);
  fwd.set(-Math.sin(ly) * Math.cos(lp), Math.sin(lp), -Math.cos(ly) * Math.cos(lp)); ending.torch(lamp, fwd); lamp.target.position.copy(lamp.position).add(fwd); lamp.target.updateMatrixWorld();
  S.level = lampLevel(dt); lamp.map = beams[S.pale ? 1 : 0]; lamp.intensity = LAMP * S.level * (S.pale ? PALE : 1); if (S.pale) lamp.color.setRGB(0.88, 0.95, 1); else lamp.color.setRGB(1, 0.85 - 0.22 * (1 - clamp(S.level, 0, 1)), 0.66 - 0.36 * (1 - clamp(S.level, 0, 1)));
  bounce.color.setHex(S.pale ? 0xc3cddb : 0xd8b88e);
  const hit = map.ray(lamp.position, fwd); bounce.position.copy(lamp.position).addScaledVector(fwd, Math.max(0.15, hit - 0.45)); bounce.intensity = LAMP / 34 * S.level * clamp(1.5 / (hit * hit + 1.2), 0, 0.75);
  if (S.peek > 0.01) { // through the gap the beam spills into the dark on the far side
    const dx = GAP.x - lamp.position.x, dz = GAP.z - lamp.position.z, l = Math.hypot(dx, dz) || 1;
    bounce.position.set(GAP.x + dx / l * 5.4, lamp.position.y + 0.3, GAP.z + dz / l * 5.4); bounce.intensity = LAMP / 34 * S.level * 30 * S.peek; bounce.distance = 5.6;
    lamp.intensity *= 1 - 0.55 * S.peek; // and the camera stops down for the timber in front of it
  } else bounce.distance = 5;
  rescue.shine(bounce, S, camera, dt);
  S.exposure = damp(S.exposure, (S.safe && S.level < 0.1 ? EXPOSURE.max : clamp(EXPOSURE.base + THREE.MathUtils.lerp(hit, 5, S.peek) * EXPOSURE.perMetre, EXPOSURE.min, EXPOSURE.max)) * (S.level < 0.1 ? EXPOSURE.lampOff : 1), 2.2, dt); // auto-exposure hunts a little late
  S.glitch = Math.max(0, S.glitch - dt * 0.6);

  // drips
  for (const d of dripMeshes) {
    if (d.fall < 0) { d.wait -= dt; d.m.visible = false; if (d.wait < 0) { d.fall = 0; } } else {
      d.fall += dt; const y = d.p.y - 4.9 * d.fall * d.fall; d.m.visible = true; d.m.position.set(d.p.x, y, d.p.z);
      if (y < d.ground) { if (Math.hypot(d.p.x - S.pos.x, d.p.z - S.pos.z) < 13) sound?.drip(tmp.set(d.p.x, d.ground, d.p.z), d.wet); if (d.wet) d.pool.ring(d.p.x, d.p.z, 0.26, S.time); d.fall = -1; d.wait = d.every * (0.9 + Math.random() * 0.2); }
    }
  }
  // the chain: brushes against you, or moves by itself
  const cp = mine.chain.position, near = Math.hypot(S.pos.x - cp.x, S.pos.z - cp.z);
  if (near < 0.38 && moved > 0.002) { if (Math.abs(S.chainV) < 0.25) sound?.chain(cp); S.chainV += (S.vel.x || 0.1) * dt * 5; }
  S.chainV += (-6.4 * S.chainA - 0.22 * S.chainV) * dt; S.chainA += S.chainV * dt; S.chainA = clamp(S.chainA, -0.5, 0.5);
  mine.links.forEach((k, i) => { const d = i * 0.07; k.position.x = S.chainA * d * (0.55 + 0.35 * d); });

  // something at the far end
  const eyeP = mine.eyes.position, ed = Math.hypot(S.pos.x - eyeP.x, S.pos.z - eyeP.z);
  if (!S.eyesGone) {
    const lit = clamp(tmp.copy(eyeP).sub(lamp.position).normalize().dot(fwd) * 6 - 5, 0, 1) * S.level;
    // one glint, a quarter of a second, and only once you are pointing the torch that way
    if (!S.seen && S.on && !S.dip && ((ed < 9.5 && lit > 0.35) || ed < 4)) { S.seen = true; S.glint = S.time; }
    mine.eyeMat.emissiveIntensity = S.seen ? lit * 3.2 : 0;
    if (S.seen && S.time - S.glint > 0.24) { S.eyesGone = true; mine.eyes.visible = false; startDip(true); ambience.fear = S.time + 16; S.after = S.time + 1.4; /* while the light is still out */ S.groan = S.time + 0.8; }
  } else if (S.groan && S.time > S.groan) { S.groan = 0; sound?.groan(eyeP.clone()); }
  else if (S.after && S.time > S.after) { S.after = 0; S.chainV += 0.75; sound?.chain(cp, 1.6); }

  if (haunts.log.length !== S.scares) { S.scares = haunts.log.length; if (S.scares) ambience.fear = S.time + 16; }
  watcher.update(dt, S, map, camera, sound, ending, rescue); S.watched = watcher.on; rescue.watched = watcher.on || watcher.soon; rescue.update(dt, S, sound, ending, camera); hunt.update(dt, S, sound, ending, phone.open && !phone.dead); S.hunted = hunt.on || !!hunt.r;
  dread.update(S, sound, ending); phone.update(dt, S, camera, sound, ending); phone.model.visible = !phone.has && inWing(S.pos);
  haunts.update(dt, S, map, camera, fwd, sound, pools[1], ending);

  falls.update(dt, S, fwd, sound, ending); if (falls.woke) { falls.woke = false; hunt.rush(S); ambience.fear = S.time + 23; } if (S.unsure && S.time > S.unsure) { S.unsure = 0; ambience.fear = S.time + 14; }
  { const seen = haunts.fig.visible || S.hunted || watcher.on || phone.open; knocks.update(S, sound, ending, S.hunted || watcher.on || rescue.near, haunts.walking(S) || S.time < (S.walkers ?? 0) || lurker.on || !!hunt.flee); S.knocks = knocks.loud(S); gifts.update(S, camera, fwd, sound, ending, seen); if (gifts.i !== (S.given ?? 0)) { S.given = gifts.i; ambience.fear = S.time + 12; } if (rescue.watched) { glints.next = Math.max(glints.next, S.time + 45); glints.o.visible = false; } glints.update(dt, S, map, camera, sound, ending, seen || lurker.on); lurker.update(dt, S, map, camera, fwd, sound, ending, seen || glints.o.visible && !lurker.on); if (lurker.log.length !== (S.lurks ?? 0)) { S.lurks = lurker.log.length; ambience.fear = S.time + 16; } }
  if (mine.shoe) { const s = mine.shoe, t = S.time; s.userData.y ??= s.position.y; s.position.y = s.userData.y + 0.007 * Math.sin(t * 1.1); s.rotation.x = 0.10 + 0.035 * Math.sin(t * 0.9 + 1); s.rotation.z = 0.05 * Math.sin(t * 0.7); }

  seals.update(dt, S, camera, ending); forms.update(dt, S, camera, ending);

  // the chamber
  const wg = inWing(S.pos); if (!wg) chains.update(dt, S, camera, fwd, sound, pools[1]);
  const z = S.pos.z, px = S.pos.x, deep = z < -7 && z > -51 && (!wg || px > 4.5); for (const o of mine.near) o.visible = z > -36 && !wg; for (const o of mine.wings) o.visible = wg || (z < (o.name === "Wing" ? -28 : -36) && z > (o.name === "Wing" ? -62 : -51)); for (const o of mine.modules) o.visible = (wg || z < -38 && z > -47) && Math.hypot(px - o.position.x, z - o.position.z) < 15; pools[2].visible = pitRoom.visible && Math.hypot(px - pitRoom.position.x, z - pitRoom.position.z) < 9; for (const o of mine.far) o.visible = deep; for (const o of mine.works) o.visible = z < -27 && (!wg || px > 2.5); chains.group.visible = pools[1].visible = z < -21 && z > -51 && (!wg || px > 6.5); mine.kibble.visible = chains.group.visible; pools[0].visible = z > -24.5 && !wg;
  for (const { U } of pools) { U.time.value = S.time; U.lp.value.copy(lamp.position); U.ld.value.copy(fwd); U.li.value = lamp.intensity; U.lc.value.copy(lamp.color); }
  { const U = motes.U; U.time.value = S.time; U.eye.value.copy(camera.position); U.lp.value.copy(lamp.position); U.ld.value.copy(fwd); U.li.value = lamp.intensity; U.lc.value.copy(lamp.color); U.px.value = cam.rt.height * 0.77; }
  { const U = breath.U; breath.step(dt, camera, fwd, ending.running ? 0 : ambience.out(S.time)); U.lp.value.copy(lamp.position); U.ld.value.copy(fwd); U.li.value = lamp.intensity; U.lc.value.copy(lamp.color); U.day.value = rescue?.near ? 1 : 0; }
  if (sift) { const U = sift.U; if (rescue.near) rescue.since ??= S.rec; const age = rescue.near ? S.rec - rescue.since : S.rec; sift.visible = age < 240 && camera.position.distanceToSquared(sift.at) < 90; U.age.value = age; U.lp.value.copy(lamp.position); U.ld.value.copy(fwd); U.li.value = lamp.intensity; U.lc.value.copy(lamp.color); U.px.value = cam.rt.height * 0.77; }
  if (sound) { camera.getWorldDirection(tmp); sound.listener(camera.position, tmp); }
}
function draw() { cam.mist.uniforms.density.value = 0.040 * (1 - 0.8 * (S.peek ?? 0)); cam.mist.uniforms.dust.value = 0.22 + 0.95 * Math.exp(-S.rec / 24) + 0.8 * falls.puff ** 2 + (ending.fell && ending.t > ending.hits ? 2.6 : 0); cam.render(S.time, S.exposure, S.glitch); }

// add ?fps to the address to see how fast it is running, and on which graphics chip
const meter = new URLSearchParams(location.search).has('fps') && (() => {
  const o = document.createElement('pre'), gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'), chip = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).replace(/^ANGLE \([^,]*, |\(0x.*$| Direct3D.*$/g, ''); o.id = 'fps'; document.body.append(o); let d = [];
  return (dt) => { d.push(dt); if (d.length < 60) return; d.sort((p, q) => p - q); o.textContent = `${Math.round(60 / d.reduce((p, q) => p + q, 0))} fps, slowest ${Math.round(d[59] * 1000)} ms\n${quality.value}${pace.step ? `, lightened ${pace.step} of ${STEPS.length - 1}` : ''}${pace.cap ? `, steady ${Math.round(1 / pace.every / pace.tick)}` : ''}, screen ${Math.round(1 / pace.tick)} Hz\n${cam.rt.width}x${cam.rt.height} shown at ${canvas.width}x${canvas.height}\n${chip}`; d = []; };
})();
const pad = (n) => String(Math.floor(n)).padStart(2, '0');
const tall = matchMedia('(orientation: portrait)');
let last = 0, shown = '';
function frame(now) {
  requestAnimationFrame(frame);
  if (!S.playing) { pace.rest((now - last) / 1000); last = now; return; }
  if (!pace.due((now - last) / 1000)) return; // holding an even rate
  if (ending.over) return finish();
  if (touch && tall.matches && !['upright', 'holding'].some((c) => document.documentElement.classList.contains(c))) { last = now; keys.clear(); touch.clear(); return; } // waiting for them to turn it back
  const dt = (now - last) / 1000; update(Math.min(0.05, dt)); last = now; if (!(phone.open && phone.inhand)) draw(); if (touch) touch.state(S); if (!phone.open && !ending.running) pace.frame(dt); if (meter) meter(dt);
  const s = S.rec, tc = `${pad(s / 3600)}:${pad(s / 60 % 60)}:${pad(s % 60)}:${pad(s % 1 * 30)}`; if (tc !== shown) $('tc').textContent = shown = tc;
  const b = Math.min(100, Math.ceil((ending.running && !ending.dead ? Math.max(S.batt, 0.04) : S.batt) * 50) * 2); if (b !== S.shownBatt) { S.shownBatt = b; $('batt').firstElementChild.style.width = b + '%'; $('batt').classList.toggle('low', b <= 14); }
}

// --- controls
let locked = false, drag = false;
function finish() { // the tape runs out
  S.playing = false; S.ended = true; keys.clear(); touch?.show(false); hud.hidden = true; phone.close(true); for (const k of ['prompt', 'note']) $(k).hidden = true; if (document.pointerLockElement) document.exitPointerLock();
  const e = record(reached(ending, phone)); $('found').textContent = e.text; $('end').classList.toggle('solved', !!e.long);
  $('which').textContent = `Ending ${e.n} of ${e.of}: ${e.name}`; $('tally').textContent = (e.fresh ? 'New ending. ' : 'You have seen this one before. ') + (e.count === e.of ? `You have found all ${e.of}.` : `You have found ${e.count} of ${e.of}.`);
  $('slots').replaceChildren(...ENDINGS.map((x, i) => { const o = document.createElement('li'), got = found().has(x.id); o.textContent = got ? `${i + 1}  ${x.name}` : `${i + 1}  Not found`; o.className = x.id === e.id ? 'now' : got ? 'got' : ''; if (x.id === e.id) o.setAttribute('aria-current', 'true'); return o; }));
  $('length').textContent = shown.slice(0, 8); $('end').hidden = false; $('again').focus(); setTimeout(() => sound?.C.suspend(), 1500);
}
$('again').onclick = () => location.reload();
if (found().size) { $('sofar').textContent = `Endings found: ${found().size} of ${ENDINGS.length}`; $('sofar').hidden = false; }
const credits = $('credits'), roll = (on) => { credits.hidden = !on; menu.hidden = on; if (on) { credits.scrollTop = 0; $('cback').focus({ preventScroll: true }); } else $('copen').focus(); };
$('copen').onclick = () => roll(true); $('cback').onclick = () => roll(false);
credits.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); roll(false); } });
const title = new Title($('music'), rec);
function play() { title.end(); S.playing = true; menu.hidden = true; menu.classList.remove('title'); hud.hidden = false; sound.C.resume().then(() => { if (!S.begun) { S.begun = true; sound.aftermath(sun.hit.value); } }); if (touch) { touch.show(true); settle(); } else canvas.requestPointerLock?.()?.catch?.(() => {}); rec.blur(); }
function pause() { if (!S.playing) return; phone.close(true); S.playing = false; keys.clear(); touch?.show(false); menu.hidden = false; for (const o of menu.querySelectorAll('.found')) o.hidden = !phone.has || phone.dead; label.textContent = 'Resume'; sound?.C.suspend(); if (document.pointerLockElement) document.exitPointerLock(); rec.focus(); }
rec.onclick = play;
document.addEventListener('pointerlockchange', () => { const now = document.pointerLockElement === canvas; if (locked && !now && !phone.open) pause(); locked = now; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
addEventListener('blur', () => keys.clear());
canvas.addEventListener('pointerdown', () => { if (phone?.open) return phone.close(); drag = true; if (S.playing && !locked && !isTouch) canvas.requestPointerLock?.()?.catch?.(() => {}); }); addEventListener('pointerup', () => { drag = false; });
addEventListener('mousemove', (e) => { if (isTouch || !S.playing || ending.held || !(locked || drag)) return; S.yaw -= clamp(e.movementX, -200, 200) * 0.0021; S.pitch = clamp(S.pitch - clamp(e.movementY, -200, 200) * 0.0021, -1.35, 1.35); });
addEventListener('keydown', (e) => {
  if (!S.playing) return;
  if (phone.press(e)) return e.preventDefault();
  if (e.code === 'Escape') return pause();
  if (e.code === 'KeyE' && !e.repeat) phone.take(); else if (e.code === 'KeyP' && !e.repeat) phone.show();
  if (/^(Key[WASDFC]|Arrow|Shift|Control)/.test(e.code)) { keys.add(e.code); e.preventDefault(); }
  // a tap, not a hold: Ctrl+W closes the browser tab, and no page is allowed to stop that
  if (/^(Control|KeyC$)/.test(e.code) && !e.repeat) toggleCrouch();
  if (e.code === 'KeyF' && !e.repeat) toggleLight();
});
function toggleLight() { if (!S.playing || ending.running) return; if (S.pale) return phone.tell(isTouch ? 'The phone’s light is on. Tap Phone to turn it off' : 'The phone’s light is on. Press P, then F, to turn it off', 5); if (S.batt > 0) S.on = !S.on; sound?.click(); }
function toggleCrouch() { if (S.playing && !ending.held) S.crouch = !S.crouch; }
if (isTouch) {
  touch = new Touch({ look: (x, y) => { if (!S.playing || ending.held) return; S.yaw -= x; S.pitch = clamp(S.pitch - y, -1.35, 1.35); }, light: toggleLight, crouch: toggleCrouch, pause });
  const root = document.documentElement.classList; document.getElementById('upright').onclick = () => root.add('upright'); // for apps that never turn
  matchMedia('(orientation: portrait)').addEventListener('change', (e) => { if (e.matches && !root.contains('upright') && !root.contains('holding')) pause(); }); let full = false; document.addEventListener('fullscreenchange', () => { if (full && !document.fullscreenElement) pause(); full = !!document.fullscreenElement; });
}
addEventListener('beforeunload', (e) => { if (S.playing) e.preventDefault(); }); // so ask first
addEventListener('keyup', (e) => keys.delete(e.code));

// --- load
(async () => {
  const voices = loadClips(); voices.catch(() => {}); // reported where it is awaited
  mine = await loadMine(renderer, (p) => { label.textContent = `Loading ${Math.round(p * 100)}%`; }); pitRoom = mine.modules.find((m) => m.name === 'Mod_pit');
  label.textContent = 'Preparing'; await new Promise((r) => setTimeout(r, 30)); await voices; sound = new Sound(); sound.loadHowls().catch(() => {}); // built now, so pressing Record does not stall; browsers keep it silent until then
  map = new WalkMap(mine.solids, mine.start, mine.zones); seals = new Seals(mine, map); forms = new Forms(mine, map); falls = new Falls(mine.root); const views = longViews(map); glints = new Glints(views); lurker = new Lurker(mine, views); scene.add(lurker.fig); scene.add(glints.o);
  mine.links = mine.chain.children.slice().sort((a, b) => b.position.y - a.position.y);
  mine.eyeMat = mine.eyes.children[0].material; scene.add(mine.root);
  pools = mine.pools.map((b) => makeWater(b, Q[quality.value].refl)); scene.add(...pools); gifts = new Gifts(mine.gifts, map, pools); scene.add(...mine.gifts);
  chains = new Chains(mine); scene.add(chains.group);
  ending = new Ending(mine); scene.add(mine.stalker); rescue = new Rescue(mine); scene.add(rescue.rope, rescue.eyes, rescue.theo.fig); rescue.load(sound, import.meta.env.BASE_URL).catch(() => {}); haunts = new Haunts(mine); watcher = new Watcher(mine); scene.add(haunts.fig, watcher.fig);
  phone = new Phone(mine, map, { code: mine.code, base: import.meta.env.BASE_URL, onClose: () => { if (S.playing && !isTouch) canvas.requestPointerLock?.()?.catch?.(() => {}); } }); scene.add(phone.model, phone.light);
  const g = new THREE.SphereGeometry(0.006, 6, 6).scale(0.6, 3, 0.6), m = new THREE.MeshStandardMaterial({ color: 0x9fb0b4, roughness: 0.1 });
  dripMeshes = mine.drips.map((p) => { const f = map.sample(map.floor, p.x, p.z), pool = poolAt(p.x, p.z), wet = !!pool && f < pool.level, mesh = new THREE.Mesh(g, m); scene.add(mesh); return { p, m: mesh, wet, pool, ground: wet ? pool.level : f, fall: -1, every: 1.8 + Math.random() * 5, wait: Math.random() * 3 }; });
  S.pos.set(mine.start.x, map.sample(map.floor, mine.start.x, mine.start.z), mine.start.z); sift = makeSift(S.pos, sun.hit.value); sift.at = S.pos.clone(); scene.add(sift);
  chop(scene); resize(); ending.show(true); haunts.show(watcher.fig.visible = lurker.fig.visible = true); rescue.rope.visible = rescue.eyes.visible = rescue.theo.fig.visible = true; await renderer.compileAsync(scene, camera); for (const k of ['map', 'roughnessMap', 'normalMap']) renderer.initTexture(mine.wall.material[k]); renderer.initTexture(beams[1]); for (const t of mine.tags) renderer.initTexture(t.userData.map); update(0.016); warm(scene, draw); ending.show(false); haunts.show(watcher.fig.visible = lurker.fig.visible = false); rescue.rope.visible = rescue.eyes.visible = false; S.rec = 0; draw(); draw();
  $('date').textContent = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase();
  S.eye = 0.40; ambience.low = true; ambience.ready = true; S.yaw = S.lyaw = 0.10; S.pitch = S.lpitch = 0.16; S.time = 0; S.nextDip = 9;
  label.textContent = 'Record'; rec.disabled = false; requestAnimationFrame(frame);
  if (import.meta.env.DEV) window.__mine = { forms, gifts, knocks, seals, watcher, title, breath, phone, touch, rescue, falls, glints, lurker, longViews, pace, inWing, hunt, dread, ambience, Sound, motes, S, map, mine, pools, chains, ending, haunts, update, draw, renderer, scene, camera, lamp, cam, keys, startDip }, import('./devwalk.js').then((d) => { window.__mine.walk = d.walker(window.__mine); });
})().catch((e) => { console.error(e); label.textContent = 'Could not load the mine'; });
