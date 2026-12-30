import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { lastSeen, newCode, stain, SPOT } from './phone.js';

/** The eight chambers are built to one pattern, so any of them fits any gap. A new order every time you play. */
export function shuffle(root) {
  const mods = root.children.filter((o) => o.name.startsWith('Mod_')).sort((a, b) => a.name.localeCompare(b.name)), order = mods.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const asked = import.meta.env.DEV && new URLSearchParams(location.search).get('order'); if (asked?.length === mods.length) asked.split('').forEach((d, i) => { order[i] = +d; }); // in name order: bones cabin carts gap larder pit red stope; ?order=05746312 puts them as modelled, for testing
  mods.forEach((m, i) => { const s = root.getObjectByName('Slot_' + order[i]); m.position.copy(s.position); m.quaternion.copy(s.quaternion); m.userData.slot = order[i]; });
  root.updateMatrixWorld(true); return mods;
}

/** In the old workings, rather than the numbered-by-depth main route. */
export const inWing = (p) => (p.z < -39.6 && p.x < 6.6) || (p.z < -33 && p.x < -1) || (p.x < 9.2 && p.z > -45.6 && p.z < -41.5);

/** Every way out of a room, as [x, z, what the rock there is like]. The same colours as DOOR in wing.py. */
const DOOR = { bones: [0.92, 0.84, 0.69], red: [0.74, 0.29, 0.16], stope: [0.62, 0.71, 0.80], pit: [0.56, 0.69, 0.60], gap: [0.76, 0.64, 0.52], cabin: [0.80, 0.75, 0.63], larder: [0.60, 0.51, 0.42], carts: [0.82, 0.60, 0.46] }, FADE = 7.5;
const doors = (mods) => mods.flatMap((m) => [-4, 4].map((u) => { const p = m.localToWorld(new THREE.Vector3(u, 0, 0)); return { x: p.x, z: p.z, c: DOOR[m.name.slice(4)].map((v) => v / 0.80) }; }));
/** Each room's rock goes on past its door and dies away unevenly, so one tunnel turns from the last room into the next, whichever they are this time. */
export function carry(mods, meshes) {
  const D = doors(mods), v = new THREE.Vector3();
  for (const o of meshes) {
    const P = o.geometry.attributes.position, C = o.geometry.attributes.color; if (!C) throw new Error('no colour on ' + o.name);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); let sum = 0, r = 0, g = 0, b = 0;
      for (const d of D) {
        const l = Math.hypot(v.x - d.x, v.z - d.z); if (l > FADE + 1) continue;
        const rag = Math.min(1, l / 1.5) * (Math.sin(v.x * 2.1 + v.y * 3.7) * Math.sin(v.z * 2.6 - v.y * 1.9) * 1.1 + Math.sin(v.x * 5.3 + v.z * 4.1 + v.y * 6.1) * 0.35), w = 1 - THREE.MathUtils.smoothstep(l + rag, 0.3, FADE - 0.5);
        sum += w; r += d.c[0] * w; g += d.c[1] * w; b += d.c[2] * w;
      }
      if (sum < 0.002) continue; const k = Math.max(1, sum), rest = 1 - sum / k;
      C.setXYZ(i, Math.min(1, C.getX(i) * (r / k + rest)), Math.min(1, C.getY(i) * (g / k + rest)), Math.min(1, C.getZ(i) * (b / k + rest)));
    }
    C.needsUpdate = true;
  }
}
/** In one of the tunnels between the rooms, clear of the rooms themselves. */
export const inTunnel = (p, mods) => inWing(p) && mods.every((m) => Math.hypot(p.x - m.position.x, p.z - m.position.z) > 5);

/** How much of each corner is rock, mud or dark rock, so that one can give way to the next inside a triangle instead of along its edge. */
export function weigh(meshes) {
  // the file is packed one material at a time, which leaves shared corners up to a few millimetres apart: anything within NEAR is the same corner
  const slot = { Rock: 0, Mud: 1, Rockdark: 2 }, CELL = 0.03, NEAR = 0.009, at = new Map(), own = [], sum = [], key = (i, j, k) => (i + 8192) * 2 ** 28 + (j + 8192) * 2 ** 14 + k + 8192;
  const ids = meshes.map((o, m) => {
    const p = o.geometry.attributes.position, id = new Uint32Array(p.count);
    for (let q = 0; q < p.count; q++) {
      const x = p.getX(q), y = p.getY(q), z = p.getZ(q); let n = -1, best = NEAR * NEAR;
      for (let i = Math.floor((x - NEAR) / CELL); i <= Math.floor((x + NEAR) / CELL); i++) for (let j = Math.floor((y - NEAR) / CELL); j <= Math.floor((y + NEAR) / CELL); j++) for (let k = Math.floor((z - NEAR) / CELL); k <= Math.floor((z + NEAR) / CELL); k++) {
        const c = at.get(key(i, j, k)); if (c) for (const e of c) { const d = (own[e * 3] - x) ** 2 + (own[e * 3 + 1] - y) ** 2 + (own[e * 3 + 2] - z) ** 2; if (d < best) { best = d; n = e; } }
      }
      if (n < 0) { n = sum.length / 3; sum.push(0, 0, 0); own.push(x, y, z); const c = key(Math.floor(x / CELL), Math.floor(y / CELL), Math.floor(z / CELL)), l = at.get(c); if (l) l.push(n); else at.set(c, [n]); }
      id[q] = n;
    }
    return id;
  });
  meshes.forEach((o, m) => { const ix = o.geometry.index, s = slot[o.material.name], n = ix ? ix.count : ids[m].length; for (let i = 0; i < n; i++) sum[ids[m][ix ? ix.getX(i) : i] * 3 + s]++; });
  meshes.forEach((o, m) => { const id = ids[m], a = new Float32Array(id.length * 3); for (let i = 0; i < id.length; i++) { const b = id[i] * 3, q = sum[b] + sum[b + 1] + sum[b + 2] || 1; for (let c = 0; c < 3; c++) a[i * 3 + c] = sum[b + c] / q; } o.geometry.setAttribute('ground', new THREE.BufferAttribute(a, 3)); });
}

/** The skin of every tunnel: rock and dark rock laid on from three sides, so there are no seams or stretching, and mud from above that creeps unevenly up into them. */
export function ground(M) {
  const c = M.Rock.clone(); c.name = 'Ground'; c.customProgramCacheKey = () => 'ground';
  c.onBeforeCompile = (s) => {
    for (const [n, m] of [['mud', M.Mud], ['drk', M.Rockdark]]) { s.uniforms[n + 'Map'] = { value: m.map }; s.uniforms[n + 'Nor'] = { value: m.normalMap }; s.uniforms[n + 'Arm'] = { value: m.roughnessMap }; }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 ground; varying vec3 vTP, vTN, vG;').replace('#include <project_vertex>', '#include <project_vertex>\nvG = ground; vTP = (modelMatrix * vec4(transformed, 1.)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vTP, vTN, vG; uniform sampler2D mudMap, mudNor, mudArm, drkMap, drkNor, drkArm;
      vec3 gW, gP, gX, gY, gBump; float gRough;
      vec4 tri(sampler2D t) { vec4 c = vec4(0.); if (gW.x > .01) c += textureGrad(t, gP.zy, gX.zy, gY.zy) * gW.x; if (gW.y > .01) c += textureGrad(t, gP.xz + .37, gX.xz, gY.xz) * gW.y; if (gW.z > .01) c += textureGrad(t, gP.xy + .61, gX.xy, gY.xy) * gW.z; return c; }
      vec3 triN(sampler2D t) { vec3 q = vec3(0.), a; if (gW.x > .01) { a = textureGrad(t, gP.zy, gX.zy, gY.zy).xyz * 2. - 1.; q += vec3(0., -a.y, a.x) * gW.x; } if (gW.y > .01) { a = textureGrad(t, gP.xz + .37, gX.xz, gY.xz).xyz * 2. - 1.; q += vec3(a.x, 0., -a.y) * gW.y; } if (gW.z > .01) { a = textureGrad(t, gP.xy + .61, gX.xy, gY.xy).xyz * 2. - 1.; q += vec3(a.x, -a.y, 0.) * gW.z; } return q; }
      float hsh(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <map_fragment>', `
        gW = pow(abs(normalize(vTN)), vec3(5.)); gW /= gW.x + gW.y + gW.z; gP = vTP / 2.4; gX = dFdx(gP); gY = dFdy(gP); gBump = vec3(0.); gRough = 0.;
        vec3 g = vG / max(vG.x + vG.y + vG.z, 1e-4), col = vec3(0.); float mx = 4. * g.y * (1. - g.y), dk = g.z / max(g.x + g.z, 1e-3), dx4 = 4. * dk * (1. - dk);
        float nz = (mx + dx4 > .001) ? vn(vTP * 7.) * .5 + vn(vTP * 19.) * .32 + vn(vTP * 53.) * .18 - .5 : 0.;
        dk = smoothstep(.22, .78, dk + nz * 1.1 * dx4);
        float md = 0., rk = 1.; vec4 rockC = vec4(0.);
        if (g.y < .999) { if (dk < .99) rockC += tri(map) * (1. - dk); if (dk > .01) rockC += tri(drkMap) * dk; }
        vec2 mp = vTP.xz / 1.5, ma = gX.xz * 1.6, mb = gY.xz * 1.6;
        md = smoothstep(.36, .64, g.y + (nz * 1.5 + (.22 - rockC.g) * .7) * mx); rk = 1. - md; // it lies in the hollows of the rock first
        col = rockC.rgb * rk; float up = smoothstep(.40, .65, abs(normalize(vTN).y)); if (md > .004) col += (up > .99 ? textureGrad(mudMap, mp, ma, mb).rgb : mix(mix(textureLod(mudMap, vec2(.5), 11.).rgb, tri(mudMap).rgb, .5), textureGrad(mudMap, mp, ma, mb).rgb, up)) * md;
        col *= 1. - .38 * smoothstep(.0, .5, md) * smoothstep(1., .5, md); // a damp line where they meet
        if (rk > .004) { if (dk < .99) { gRough += tri(roughnessMap).g * (1. - dk) * rk; gBump += triN(normalMap) * (1. - dk) * rk; } if (dk > .01) { gRough += tri(drkArm).g * dk * rk; gBump += triN(drkNor) * dk * rk; } }
        if (md > .004) { gRough += textureGrad(mudArm, mp, ma, mb).g * md; vec3 q = textureGrad(mudNor, mp, ma, mb).xyz * 2. - 1.; q = vec3(q.x, 0., -q.y); gBump += (up > .99 ? q : mix(triN(mudNor) * .28, q, up)) * md; }
        diffuseColor.rgb *= col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * gRough;')
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(normalize(normalize(vTN) * faceDirection + gBump * .95), 0.)).xyz);');
  };
  return c;
}

const rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
const PLAIN = ['no way out', "it's here", 'nothing left', 'eyes in the dark', 'turn it off', 'it counts us', 'do not answer'], ODD = ['little sister', 'Alex', 'We found', 'Never never', 'under the under', 'eleven went', 'the other Tuesday', 'mother is a door', 'soft', 'where are my hands'];
/** The plastered wall at the fork: whoever was here before you, in different hands, in no order. */
const load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('missing ' + u)); i.src = u; });
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
/** The wall. Every phrase was sprayed in Blender (blender/scripts/graffiti.py); what gets written, where, over what, in which colour is decided here each time. 1 px = 1 mm. */
export async function graffiti(aniso, base) {
  const dir = base + 'assets/graffiti/', all = await (await fetch(dir + 'graffiti.json')).json(), [col, nor, grip] = await Promise.all(['plaster_col', 'plaster_nor', 'plaster_catch'].map((n) => load(`${dir}${n}.webp`)));
  const W = col.width, H = col.height, [paint, wallInk] = sheet(W, H), some = (a, n) => [...a].sort(() => Math.random() - 0.5).slice(0, n), of = (s) => pick(all.filter((g) => g.t === s.toLowerCase()));
  const d = lastSeen(), y = String(d.getFullYear()), date = pick([`${d.getMonth() + 1}.${d.getDate()}.${y.slice(2)}`, `${d.getMonth() + 1}/${d.getDate()}/${y}`]);
  const lines = [some(PLAIN, 1)[0], date, ...some(ODD, 4)]; lines.push(...some(PLAIN.filter((q) => !lines.includes(q)), 2));
  const HINT = '13 minutes', code = (import.meta.env.DEV && new URLSearchParams(location.search).get('code')) || newCode(); let p = wallInk;
  const rest = ['no way out', "it's here", 'turn it off', 'do not answer', 'it counts us', ...ODD].filter((q) => !lines.includes(q)), tags = places().map((at, i) => ({ at, t: at.code ? code : rest.length && (i < 4 || Math.random() < 0.6) ? rest.splice(Math.random() * rest.length | 0, 1)[0] : pick(['#tally', '#cross', '#arrow']) }));
  const need = new Map(), want = (g) => { if (!need.has(g.f)) need.set(g.f, load(`${dir}${g.f}.webp`)); return g; }, old = want(of(pick(ODD))), hint = want(of(HINT)), words = lines.map((s) => s === date ? [...s].map((c) => want(of(c))) : [want(of(s))]), marks = ['#mist', '#mist', '#cross', '#cross', '#tally', ...(Math.random() < 0.4 ? ['#arrow'] : [])].map((s) => want(of(s)));
  for (const q of tags) q.g = q.at.code ? [...code].map((c) => want(of(c))) : want(of(q.t));
  const got = new Map(await Promise.all([...need].map(async ([k, v]) => [k, await v])));
  const DARK = [[13, 11, 11], [13, 11, 11], [22, 19, 20]], RED = [[96, 14, 9], [74, 10, 8]], PALE = [[196, 190, 174]], cans = () => pick(pick([DARK, DARK, DARK, RED, RED, PALE]));
  /** One pass of the can: the mask tinted, laid down at a tilt; then the runs, which only ever go straight down. */
  const lay = (g, x, y, s, tilt, ink, a = 1) => {
    const im = got.get(g.f), [c, k] = sheet(im.width, im.height); k.drawImage(im, 0, 0); const px = k.getImageData(0, 0, c.width, c.height), q = px.data; for (let i = 0; i < q.length; i += 4) { q[i + 3] = q[i]; q[i] = ink[0]; q[i + 1] = ink[1]; q[i + 2] = ink[2]; } k.putImageData(px, 0, 0);
    p.save(); p.globalAlpha = a; p.translate(x, y); p.rotate(tilt); p.scale(s, s); p.drawImage(c, -c.width / 2, -c.height / 2); p.restore(); if (a < 0.6) return;
    p.save(); p.globalAlpha = 0.93 * a; p.fillStyle = `rgb(${ink})`; for (const [rx, ry, l, w] of g.runs) {
      const u = (rx - c.width / 2) * s, v = (ry - c.height / 2) * s, x0 = x + u * Math.cos(tilt) - v * Math.sin(tilt), y0 = y + u * Math.sin(tilt) + v * Math.cos(tilt), L = l * rnd(0.6, 1.3), z = rnd(0, 6), at = (h) => x0 + 0.9 * Math.sin(h * 0.03 + z) + 0.5 * Math.sin(h * 0.11 + z), wide = (h) => w * (0.85 - 0.35 * h / L);
      p.beginPath(); for (let h = 0; h <= L; h += 4) p.lineTo(at(h) - wide(h), y0 + h); for (let h = L; h >= 0; h -= 4) p.lineTo(at(h) + wide(h), y0 + h); p.fill(); p.beginPath(); p.ellipse(at(L), y0 + L, w * 0.8, w * 1.5, 0, 0, 7); p.fill();
    } p.restore();
  };
  const fade = (k) => { p.save(); p.globalCompositeOperation = 'destination-out'; p.globalAlpha = k; p.fillRect(0, 0, W, H); p.restore(); }; // years, between one hand and the next
  { const a = rnd(-0.15, 0.15), s = rnd(0.30, 0.42), x = rnd(W * 0.25, W * 0.75), y = rnd(H * 0.12, H * 0.3); for (let k = 0; k < 8; k++) lay(old, x + rnd(-50, 50) + k * rnd(-14, 18), y + k * rnd(85, 120), s * rnd(0.85, 1.2), a + rnd(-0.1, 0.1), [30, 26, 27], rnd(0.35, 0.59)); }
  lay(marks[0], rnd(0, W), rnd(H * 0.2, H * 0.8), rnd(1, 1.6), rnd(-1, 1), cans(), 0.59); fade(0.35);
  const spots = some([[0.2, 0.14], [0.72, 0.12], [0.16, 0.42], [0.86, 0.38], [0.22, 0.88], [0.74, 0.86], [0.5, 0.68]], 7);
  words.slice(1).reverse().forEach((w, r) => {
    const steep = Math.random() < 0.25, tilt = steep ? pick([-1, 1]) * rnd(0.55, 1.35) : rnd(-0.3, 0.3), ink = cans(), [sx, sy] = spots[r], a = rnd(0.78, 1);
    let s = pick([rnd(0.42, 0.55), rnd(0.55, 0.85), rnd(0.55, 0.85), rnd(0.9, 1.25)]); if (w.length === 1) s = Math.min(s, (steep ? 1150 : 1250) / got.get(w[0].f).width);
    const half = (w.length === 1 ? got.get(w[0].f).width : w.length * 150) * s * 0.5 * Math.cos(tilt) - rnd(20, 170), x = Math.max(half, Math.min(W - half, (sx + rnd(-0.1, 0.1)) * W)), y = (sy + rnd(-0.07, 0.07)) * H; if (w.length === 1) lay(w[0], x, y, s, tilt, ink, a);
    else { const adv = w.map((g) => (got.get(g.f).width - 2 * g.m + 48) * s), full = adv.reduce((m, v) => m + v, 0); let at = -full / 2; w.forEach((g, i) => { at += adv[i] / 2; const im = got.get(g.f), dy = g.t === '.' ? 85 * s : rnd(-14, 14) * s; lay(g, x + at * Math.cos(tilt) - dy * Math.sin(tilt), y + at * Math.sin(tilt) + dy * Math.cos(tilt), s, tilt + rnd(-0.12, 0.12), ink, a); at += adv[i] / 2; }); }
    if (w.length === 1 && Math.random() < 0.22) lay(marks[2 + r % 2], x, y, s * rnd(0.9, 1.2), tilt + rnd(-0.15, 0.15), cans(), 1); if (r === 3) fade(0.18);
  });
  lay(marks[4], rnd(0.2, 0.8) * W, H * rnd(0.9, 0.95), rnd(0.35, 0.5), rnd(-0.08, 0.08), DARK[0], 0.9); if (marks[5]) lay(marks[5], rnd(0.3, 0.7) * W, rnd(0.3, 0.7) * H, rnd(0.7, 1.1), pick([0, Math.PI]) + rnd(-0.5, 0.5), RED[0], 0.9);
  // the newest, biggest and angriest: gone over twice, and it does not quite fit
  { const g = words[0][0], ink = pick([DARK[0], RED[0], RED[0]]), s = Math.min(1.75, W * rnd(0.92, 1.06) / (got.get(g.f).width - g.m)), t = rnd(-0.14, 0.14), x = W * rnd(0.47, 0.53), y = H * rnd(0.4, 0.55); lay(marks[1], x + rnd(-300, 300), y, rnd(1.2, 1.8), t, ink, 0.5); lay(g, x + rnd(-9, 9), y + rnd(-9, 9), s, t + rnd(-0.012, 0.012), ink, 0.5); lay(g, x, y, s, t, ink, 1); }
  // and one that somebody wanted read: straight, over the top of everything
  lay(hint, W * pick([rnd(0.27, 0.33), rnd(0.67, 0.73)]), H * pick([rnd(0.13, 0.19), rnd(0.80, 0.86)]), rnd(0.78, 1), rnd(-0.12, 0.12), pick([DARK[0], RED[0]]), 1);
  { const [c, k] = sheet(W, H); k.drawImage(grip, 0, 0); const px = k.getImageData(0, 0, W, H), q = px.data; for (let i = 0; i < q.length; i += 4) q[i + 3] = q[i]; k.putImageData(px, 0, 0); p.globalCompositeOperation = 'destination-in'; p.drawImage(c, 0, 0); p.globalCompositeOperation = 'source-over'; } // cracks and fallen plaster hold none of it
  const [wall, w] = sheet(W, H); w.drawImage(col, 0, 0); w.drawImage(paint, 0, 0);
  const [shine, h] = sheet(W >> 1, H >> 1); h.drawImage(paint, 0, 0, W >> 1, H >> 1); h.globalCompositeOperation = 'source-in'; h.fillStyle = 'rgb(0,140,0)'; h.fillRect(0, 0, W, H); h.globalCompositeOperation = 'destination-over'; h.fillStyle = 'rgb(0,236,0)'; h.fillRect(0, 0, W, H);
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
  const m = new THREE.MeshStandardMaterial({ map: tex(wall, true), roughnessMap: tex(shine), normalMap: tex(nor), roughness: 1, metalness: 0 }); m.normalScale.set(0.9, 0.9); m.userData.lines = [...lines, HINT];
  // the same cans, elsewhere: a patch of paint for each, in the shape of the rock it was sprayed on
  const patch = ({ g, at, t }) => { const im = at.code ? null : got.get(g.f), ink = pick(at.code ? [PALE[0]] : [DARK[0], DARK[0], RED[0], PALE[0]]), s = at.code ? rnd(0.95, 1.1) : Math.min(rnd(0.85, 1.1), 1040 / im.width), w = 1240, h = 820, k = 0.7, [c, q] = sheet(w * k, h * k); p = q; p.scale(k, k); if (Math.random() < 0.5) lay(marks[0], w / 2, h / 2, 0.9, 0, ink, 0.4);
    if (at.code) { const tilt = rnd(-0.12, 0.12), adv = g.map((q) => (got.get(q.f).width - 2 * q.m + 52) * s); let x = -adv.reduce((m, v) => m + v, 0) / 2; g.forEach((q, i) => { x += adv[i] / 2; lay(q, w / 2 + x * Math.cos(tilt), h * 0.42 + x * Math.sin(tilt) + rnd(-12, 12), s, tilt + rnd(-0.09, 0.09), ink, 1); x += adv[i] / 2; }); } // the four digits that open the phone
    else lay(g, w / 2 + rnd(-40, 40), h * 0.42, s, rnd(-0.22, 0.22), ink, 1); const map = tex(c, true); map.flipY = true; return { at, w: w / 1000, h: h / 1000, map, t }; };
  return { wall: m, code, tags: tags.map(patch) };
}

/** Stretches of rock flat enough to write on, found by measuring the finished mine: x, y, z, then the way the wall faces. A handful are used each time. */
const FLAT = {
  near: [[-0.93, 1.45, -2.9, 1, -0.04, 0.08], [1.7, 1.47, -8.34, -0.99, 0.08, 0.07], [1.18, 1.3, -13.14, -1, 0.01, 0.06], [-1.55, 1.4, -16.02, 0.99, 0.17, -0.02]],
  wings: [[5.6, 1.45, -46.83, -0.45, -0.23, 0.86], [0.26, 1.45, -47.44, 0.38, 0.04, -0.92], [-12.02, 1.45, -42.22, -0.38, -0.02, -0.92], [-20.77, 1.45, -37.61, 0.65, -0.06, 0.76], [-37, 1.45, -43.54, -0.98, 0.06, -0.17], [-38.75, 1.44, -41.59, 0.9, -0.05, -0.43], [-22.47, 1.45, -50.6, -0.95, -0.05, -0.31], [-20.79, 1.45, -63.87, 0.77, 0.04, 0.63], [-14.72, 1.45, -61.78, -0.96, -0.07, 0.26], [-3.05, 1.45, -63.35, -0.72, -0.03, 0.7]],
  works: [[15.86, 1.51, -55.33, -1, -0.08, -0.01], [7.04, 1.45, -49.3, 0.99, 0.13, -0.11], [13.94, 1.45, -45.64, 0.05, -0.02, -1]] };
/** Of those, the ones that can be read from any side, for the phone's four digits: never in the tunnel the phone is in. */
const CLEAR = [...FLAT.near.map((s) => ['near', s]), ...FLAT.wings.map((s) => ['wings', s])].filter(([, s]) => [1.18, -1.55, 5.6, 0.26, -37, -3.05].includes(s[0]) && Math.hypot(s[0] - SPOT.x, s[2] - SPOT.z) > 9);
function places() {
  const ask = import.meta.env.DEV && new URLSearchParams(location.search), all = ask && ask.has('alltags'), out = []; if (ask && ask.has('codes')) return CLEAR.map(([zone, s]) => ({ zone, s, code: true }));
  { const [zone, s] = pick(CLEAR); out.push({ zone, s, code: true }); }
  for (const [zone, n] of [['near', 1], ['wings', 5], ['works', 1]]) { let k = 0; for (const s of [...FLAT[zone]].sort(() => Math.random() - 0.5)) if (all && out[0].s !== s || !all && k < n && out.every((o) => Math.hypot(o.s[0] - s[0], o.s[2] - s[2]) > 6)) { out.push({ zone, s }); k++; } }
  return out;
}
/** Wrap each patch of paint round the rock behind it. */
export function spray(tags, solids, skin) {
  const from = solids.filter((o) => /^Rock/.test(o.userData.surface ?? '')), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), o3 = new THREE.Object3D(), D = 0.6;
  const todo = tags.map((t) => { const [x, y, z, nx, ny, nz] = t.at.s; o3.position.set(x, y, z); o3.lookAt(x + nx, y + ny, z + nz); o3.updateMatrixWorld(); return { ...t, pos: o3.position.clone(), rot: o3.rotation.clone(), out: new THREE.Vector3(nx, ny, nz).normalize(), P: [], N: [] }; });
  for (const o of from) {
    const P = o.geometry.attributes.position, N = o.geometry.attributes.normal, I = o.geometry.index, M = o.matrixWorld, R = new THREE.Matrix3().getNormalMatrix(M); o.geometry.computeBoundingBox(); const box = o.geometry.boundingBox.clone().applyMatrix4(M).expandByScalar(0.9), here = todo.filter((t) => box.containsPoint(t.pos)); if (!here.length) continue;
    for (let i = 0; i < I.count; i += 3) {
      a.fromBufferAttribute(P, I.getX(i)).applyMatrix4(M);
      for (const t of here) {
        if (Math.abs(a.x - t.pos.x) > 0.95 || Math.abs(a.z - t.pos.z) > 0.95 || Math.abs(a.y - t.pos.y) > 0.8) continue;
        b.fromBufferAttribute(P, I.getX(i + 1)).applyMatrix4(M); c.fromBufferAttribute(P, I.getX(i + 2)).applyMatrix4(M); n.copy(b).sub(a).cross(c.clone().sub(a)).normalize(); if (n.dot(t.out) < 0.12) continue; // a can only reaches what faces it
        t.P.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); for (let k = 0; k < 3; k++) { n.fromBufferAttribute(N, I.getX(i + k)).applyMatrix3(R).normalize(); t.N.push(n.x, n.y, n.z); }
      }
    }
  }
  return todo.map((t) => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(t.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(t.N, 3)); const m = new THREE.Mesh(g); m.updateMatrixWorld();
    const d = new THREE.Mesh(new DecalGeometry(m, t.pos, t.rot, new THREE.Vector3(t.w, t.h, D)), painted(skin, t.map)); d.name = 'Tag'; d.receiveShadow = true; d.castShadow = false; d.renderOrder = 1; d.userData = { map: t.map, zone: t.at.zone, t: t.t, at: t.at.s }; g.dispose(); return d;
  });
}
/** Paint has no surface of its own: it keeps the bumps of the rock, and misses the deepest of them. */
function painted(skin, map, dried) {
  const m = skin.clone(); m.name = 'Paint'; m.transparent = true; m.depthWrite = false; m.vertexColors = false; m.color.set(0xffffff); m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; m.customProgramCacheKey = () => dried ? 'dried' : 'paint'; const spin = { value: map };
  m.onBeforeCompile = (s) => {
    skin.onBeforeCompile(s); s.uniforms.paint = spin; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPaint;').replace('#include <project_vertex>', '#include <project_vertex>\nvPaint = uv;');
    const n = s.fragmentShader.length; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D paint; varying vec2 vPaint;').replace('diffuseColor.rgb *= col;', dried ? `vec4 can = texture2D(paint, vPaint); float hollow = dot(col, vec3(.33)); diffuseColor.rgb = can.rgb * (.30 + 2.6 * hollow); diffuseColor.a = can.a * smoothstep(-.35, .35, can.a - .30 + (vn(vTP * 23.) - .5) * .7);` : `vec4 can = texture2D(paint, vPaint); float hollow = dot(rockC.rgb, vec3(.33)), miss = smoothstep(.012, .055, hollow + .05 * (vn(vTP * 31.) - .5)); diffuseColor.rgb = can.rgb * (.7 + 2.2 * hollow); diffuseColor.a = can.a * mix(.25, .96, miss);`);
    if (s.fragmentShader.length < n + 150) throw new Error('paint: the skin shader has changed');
  };
  return m;
}

/** The stain on the floor beside the phone, shaped to the mud it soaked into. */
export function spill(solids, skin) {
  const P = [], N = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), way = SPOT.way, at = new THREE.Vector3(SPOT.x - Math.sin(way) * 0.95, 0.05, SPOT.z - Math.cos(way) * 0.95);
  for (const o of solids) {
    if (!o.userData.surface) continue; const A = o.geometry.attributes.position, B = o.geometry.attributes.normal, I = o.geometry.index, M = o.matrixWorld, R = new THREE.Matrix3().getNormalMatrix(M); o.geometry.computeBoundingBox(); if (!o.geometry.boundingBox.clone().applyMatrix4(M).expandByScalar(2).containsPoint(at)) continue;
    for (let i = 0; i < I.count; i += 3) { a.fromBufferAttribute(A, I.getX(i)).applyMatrix4(M); if (Math.abs(a.x - at.x) > 2.2 || Math.abs(a.z - at.z) > 2.2 || Math.abs(a.y) > 0.6) continue; b.fromBufferAttribute(A, I.getX(i + 1)).applyMatrix4(M); c.fromBufferAttribute(A, I.getX(i + 2)).applyMatrix4(M); n.copy(b).sub(a).cross(c.clone().sub(a)).normalize(); if (n.y < 0.3) continue; P.push(...a, ...b, ...c); for (let k = 0; k < 3; k++) { n.fromBufferAttribute(B, I.getX(i + k)).applyMatrix3(R).normalize(); N.push(n.x, n.y, n.z); } }
  }
  if (!P.length) throw new Error('no floor under the stain');
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); const m = new THREE.Mesh(g), map = stain(), d = new THREE.Mesh(new DecalGeometry(m, at, new THREE.Euler(-Math.PI / 2, 0, way), new THREE.Vector3(1.35, 2.7, 0.8)), painted(skin, map, true)); d.name = 'Stain'; d.receiveShadow = true; d.renderOrder = 1; d.userData.map = map; g.dispose(); return d;
}

const Q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), V = new THREE.Vector3();
/** Timber, pipes and machines that have been waiting for someone to brush against them. */
export class Falls {
  constructor(root) {
    this.log = []; this.list = []; root.traverse((o) => {
      if (!/^Fall_\d+$/.test(o.name)) return; const u = o.userData, b = new THREE.Box3(), inv = o.matrixWorld.clone().invert(); o.traverse((m) => { if (m.isMesh) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).applyMatrix4(inv)); } });
      const slung = u.kind !== 'drop' && !u.h, len = slung ? b.max.z : b.max.y, at = o.getWorldPosition(new THREE.Vector3()), tip = o.localToWorld(slung ? new THREE.Vector3(0, 0, len) : new THREE.Vector3(0, u.end < 1.45 ? 0.5 : 0.05, len * 0.8));
      this.list.push({ o, ...u, slung, len: Math.max(0.6, len), at, tip, base: o.quaternion.clone(), y: o.position.y, a: 0, v: 0, state: 'up' });
    });
  }
  near(f, p) { if (!f.slung) return Math.hypot(f.at.x - p.x, f.at.z - p.z); const dx = f.tip.x - f.at.x, dz = f.tip.z - f.at.z, t = Math.max(0, Math.min(1, ((p.x - f.at.x) * dx + (p.z - f.at.z) * dz) / (dx * dx + dz * dz))); return Math.hypot(f.at.x + dx * t - p.x, f.at.z + dz * t - p.z); }
  go(f, S, sound) { f.state = 'going'; f.t = 0; f.v = 0.25; this.log.push([f.o.name, f.kind, f.late ? 'late' : 'brushed', +S.time.toFixed(1)]); if (f.kind !== 'drop') sound?.creak(V.copy(f.at).setY(f.at.y + 1), 1.2); else sound?.hit(sound.at(f.at, 0.8), 'wood', 1.2); }
  update(dt, S, fwd, sound, ending) {
    this.puff = Math.max(0, (this.puff || 0) - dt * 0.28);
    for (const f of this.list) {
      if (f.state === 'down') continue;
      const d = this.near(f, S.pos);
      if (f.state === 'up') {
        if (ending.running || Math.abs(f.at.y - S.pos.y) > 3) continue;
        if (!f.late) { if (d < f.r && Math.hypot(S.vel.x, S.vel.y) > 0.1) this.go(f, S, sound); continue; }
        // passed close by, long enough ago that it might not have been you
        if (d < f.r) f.passed = S.time + rnd(5.5, 8.5);
        if (f.passed && S.time > f.passed && d > 3.2 && V.copy(f.at).sub(S.pos).normalize().dot(fwd) < 0.25) { this.go(f, S, sound); S.unsure = S.time + 1.2; }
        continue;
      }
      f.t += dt;
      if (f.kind === 'drop') { f.o.position.y = f.y - 4.9 * f.t * f.t; f.o.quaternion.copy(f.base).multiply(Q.setFromAxisAngle(X, f.t * 1.9)); if (f.t > 1.12) { f.state = 'down'; f.o.visible = false; sound?.crash(V.copy(f.at).setY(f.at.y - 5), 'timber', 0.55); } continue; }
      f.v += 14.7 / f.len * (f.slung ? Math.cos(f.a) : Math.sin(f.a + 0.10)) * dt * 0.85; f.a += f.v * dt;
      if (f.a >= f.end) { f.a = f.end; const hard = f.v; f.v *= -0.2; if (!f.hit) { f.hit = true; sound?.crash(f.tip, f.kind, 1); if (d < 6) { S.glitch = Math.max(S.glitch, 0.3); this.puff = 0.9; } } if (hard < 0.35) f.state = 'down'; }
      f.o.quaternion.copy(f.base).multiply(Q.setFromAxisAngle(X, f.a));
    }
  }
}

/** Eyes, anywhere: a pair of glints at the edge of the beam, a quarter of a second, then nothing there. */
const DEEP = 2.5, W = new THREE.Vector3();
export class Glints {
  constructor(eyes) { this.o = eyes.clone(); this.m = new THREE.MeshBasicMaterial({ color: 0xd9ecff }); this.o.traverse((q) => { if (q.isMesh) { q.material = this.m; q.castShadow = q.receiveShadow = false; } }); this.o.visible = false; this.next = rnd(35, 60); this.log = []; }
  place(S, map, camera, hall) {
    for (let n = 0; n < 60; n++) {
      const a = S.yaw + (hall ? rnd(0, 0.34) : rnd(0.10, 0.42)) * (Math.random() < 0.5 ? -1 : 1), d = rnd(4.5, 10), x = camera.position.x - Math.sin(a) * d, z = camera.position.z - Math.cos(a) * d, k = map.idx(x, z), y = map.floor[k] + rnd(0.45, 1.85);
      if (map.dist[k] < 0.35 || y > map.ceil[k] - 0.12) continue;
      V.set(x, y, z).sub(camera.position).normalize(); if (this.clear(map, camera.position, d) < d + DEEP) continue; // only where the dark goes on behind them, never against rock
      this.o.position.set(x, y, z); this.o.lookAt(camera.position); this.o.rotateZ(rnd(-0.25, 0.25)); return d;
    }
    return 0;
  }
  /** How far you could see that way, past the eyes and to each side of them. */
  clear(map, from, d) { let far = 99; for (const s of [0, -0.3, 0.3]) far = Math.min(far, map.ray(from, W.set(V.x * d - V.z * s, V.y * d, V.z * d + V.x * s).normalize(), d + DEEP + 0.1)); return far; }
  update(dt, S, map, camera, sound, ending, busy, mods) {
    const hall = inTunnel(S.pos, mods); if (hall && !this.hall && Math.random() < 0.35) this.next = Math.min(this.next, S.time + rnd(1.5, 7)); this.hall = hall; // now and then a tunnel has something in it; mostly it does not
    if (this.o.visible) { this.t += dt; if (this.t > this.life || ending.running) { this.o.visible = false; if (Math.random() < 0.4) sound?.hit(sound.at(this.o.position, 1.2), 'pat', 0.7); } return; }
    if (ending.running || S.time < this.next || busy || S.dip || S.level < 0.6 || !S.eyesGone && S.pos.z > -21) return;
    const d = this.place(S, map, camera, hall); if (!d) { this.next = S.time + 0.7; return; }
    this.o.visible = true; this.t = 0; this.life = rnd(0.18, 0.28); this.m.color.setHex(0xd9ecff).multiplyScalar(0.55 * S.level); this.next = S.time + (hall ? rnd(25, 60) : rnd(40, 90)); this.log.push([+S.time.toFixed(1), +d.toFixed(1), hall ? 'tunnel' : 'open']);
  }
}
