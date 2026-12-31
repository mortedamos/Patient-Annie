import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { shuffle, weigh, ground, graffiti, spray, spill, carry } from './workings.js';
import { rig } from './body.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

/** Daylight that falls down the shaft. It is added to the rock directly, so it needs no extra light or shadow map. */
export const sun = { top: { value: new THREE.Vector3() }, hit: { value: new THREE.Vector3() }, shade: { value: 0 }, flare: { value: 0 } }; // shade: how much of it somebody at the top is standing in
function daylit(m) {
  const c = m.clone(); c.name = m.name; c.customProgramCacheKey = () => 'daylit' + m.customProgramCacheKey();
  c.onBeforeCompile = (s) => {
    m.onBeforeCompile(s);
    s.uniforms.sunTop = sun.top; s.uniforms.sunHit = sun.hit; s.uniforms.sunShade = sun.shade;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDay;').replace('#include <project_vertex>', '#include <project_vertex>\nvDay = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vDay; uniform vec3 sunTop, sunHit; uniform float sunShade;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { vec3 ab = sunHit - sunTop, n = inverseTransformDirection(normal, viewMatrix); float t = clamp(dot(vDay - sunTop, ab) / dot(ab, ab), 0., 1.), d = length(vDay - sunTop - ab * t), h = clamp((vDay.y - 1.) / 12., 0., 1.);
        float inShaft = 1. - smoothstep(1.2, 2.1, length(vDay.xz - mix(sunHit.xz, sunTop.xz, h)));
        float ray = exp(-pow(d / .27, 4.)) * max(dot(n, -normalize(ab)), 0.) * 1.5;
        float sky = inShaft * (.34 * h * h * h * h + .020 * h + .006 * max(n.y, 0.) + exp(-d * d * 1.3) * .035 * (1. - h));
        vec3 lip = sunHit + vec3(0., .5, -.4) - vDay; float far2 = dot(lip, lip); // what comes off the lit rubble and a little way down the first tunnel
        float spill = .30 / (1.6 + far2) * (.25 + .75 * max(dot(n, lip) / sqrt(far2), 0.)) * smoothstep(-11., -1., vDay.z) * (1. - smoothstep(3., 6., vDay.y));
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.80, .92, 1.) * (ray * (1. - sunShade) + sky * (1. - .6 * sunShade) + spill * (1. - .6 * sunShade)); }`);
  };
  return c;
}

const SHUT = ['bones', 'gap', 'pit', 'red', 'stope', 'cabin', 'larder', 'carts', '1', '3'].map((k) => 'Shut_' + k);

export async function loadMine(renderer, onProgress) {
  const base = import.meta.env.BASE_URL;
  const draco = new DRACOLoader().setDecoderPath(base + 'draco/');
  const gltf = await new GLTFLoader().setDRACOLoader(draco).loadAsync(base + 'assets/mine.glb',
    (e) => onProgress(Math.min(0.99, e.loaded / (e.total || 23.4e6))));
  const root = gltf.scene, [restless, given, frock, stalker, visage, trainer, theo] = (await Promise.all([...['restless', 'gifts', 'gown'].map((n) => new GLTFLoader().setDRACOLoader(draco).loadAsync(`${base}assets/${n}.glb`)), new GLTFLoader().setDRACOLoader(draco).loadAsync(base + 'assets/stalker.glb'), new GLTFLoader().loadAsync(base + 'assets/face.glb'), new GLTFLoader().loadAsync(base + 'assets/shoe.glb'), new GLTFLoader().loadAsync(base + 'assets/theo.glb')])).map((g) => g.scene);
  root.updateMatrixWorld(true); const modules = shuffle(root);
  draco.dispose(); root.userData.theo = theo;
  const solids = [];
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const chain = root.getObjectByName('Chain'), eyes = root.getObjectByName('StalkerEyes'), kibble = root.getObjectByName('Kibble');
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    const m = o.material;
    for (const k of ['map', 'normalMap', 'roughnessMap']) if (m[k]) m[k].anisotropy = aniso;
    let p = o, loose = false;
    while (p) { if (p === chain || p === eyes || p === kibble || /^(Fall_\d|Shoe$|Hole_|WalkDeck_|Shut_)/.test(p.name) || /Water$/.test(p.name)) loose = true; p = p.parent; }
    if (!loose) solids.push(o);
    if (m.name === 'Enamel') m.color.setRGB(0.66, 0.64, 0.59); // or the torch bleaches the dirt off it
    if (m.name === 'Eyes') { o.castShadow = false; o.material.color.set(0); }
  });
  const pools = ['Water', 'DeepWater', 'PitWater'].map((n) => { const w = root.getObjectByName(n), b = new THREE.Box3().setFromObject(w); w.removeFromParent(); if (n === 'DeepWater') { b.min.x = 1.2; b.max.x = 15; b.min.z = -41; b.max.z = -29; } return b; }); // the chamber floor dips below the water a good way past the sheet that was modelled, so run it on into the rock
  const hung = [], drips = [];
  root.traverse((o) => { if (o.name.startsWith('DChain_')) hung.push(o); if (/^[CDW]?Drip_/.test(o.name)) drips.push(o.getWorldPosition(new THREE.Vector3())); });
  const pick = (re) => root.children.filter((o) => re.test(o.name));
  const near = pick(/^(Tunnel|CaveIn|Fall_x|Sky|TippingTub|Static_|StaticCave_|Chain$)/), far = pick(/^(Deep|StaticDeep_)/), works = pick(/^(Works|StaticWorks_|Loader|WindingDrum|LooseWheel|Cage|ShaftWater)/);
  const wings = pick(/^(Wing$|StaticWing_|GraffitiWall)/), loose = root.children.filter((o) => /^Fall_\d/.test(o.name)); for (const o of loose) (o.position.z > -24 ? near : wings).push(o);
  const marks = (re) => { const out = []; root.traverse((o) => { if (o.isMesh && re.test(o.name)) { o.visible = false; out.push(o); } }); return out; }, zones = { strips: marks(/^WalkDeck_/), gaps: marks(/^Hole_gap/), pits: marks(/^Hole_pit/) };
  let skin; { // every tunnel wears the same skin
    const M = {}; root.traverse((o) => { if (o.isMesh && /^(Rock|Mud|Rockdark)$/.test(o.material.name)) M[o.material.name] ??= o.material; }); skin = ground(M);
    for (const n of ['Tunnel', 'CaveIn', 'Deep', 'Works', 'Wing', 'Rock_bones', 'Rock_gap', 'Rock_pit', 'Rock_red', 'Rock_stope', 'Rock_cabin', 'Rock_larder', 'Rock_carts', ...SHUT]) { const g = root.getObjectByName(n), parts = []; if (!g) throw new Error('no ' + n); g.traverse((o) => { if (o.isMesh && M[o.material.name]) parts.push(o); }); if (n === 'Wing' || /^Shut_\d/.test(n)) carry(modules, parts); weigh(parts); for (const o of parts) { o.userData.surface = o.material.name; o.material = skin; } }
  }
  const wall = root.getObjectByName('GraffitiWall'); const ink = await graffiti(aniso, base); wall.material = ink.wall; const tags = spray(ink.tags, solids, skin); for (const t of tags) { root.add(t); ({ near, wings, works })[t.userData.zone].push(t); } const mark = spill(solids, skin); root.add(mark); wings.push(mark); tags.push(mark); { // the mine's name, still on the first beam by one good nail
    const map = await new THREE.TextureLoader().loadAsync(base + 'assets/sign.webp'); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = aniso; const face = new THREE.MeshStandardMaterial({ map, roughness: 0.86, bumpMap: map, bumpScale: 1.4, alphaTest: 0.5, side: THREE.DoubleSide });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.225), face); plate.name = 'MineSign'; plate.position.set(0.02, 1.885, -4.292); plate.rotation.set(0.05, -0.06, -0.075); plate.castShadow = plate.receiveShadow = true; root.add(plate); near.push(plate);
  }
  const shoe = new THREE.Group(); { // someone was here much more recently than the miners
    const spot = root.getObjectByName('ShoeSpot'), t = trainer; t.rotation.x = 0.95; t.position.set(0, 0.012 - 0.055 * Math.cos(0.95), -0.055 * Math.sin(0.95)); t.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.metalness = 0; o.material.metalnessMap = null; o.material.roughness = 0.65; o.material.color.setScalar(1.7); o.material.envMapIntensity = 0; } });
    shoe.name = 'Shoe'; shoe.position.copy(spot.position); shoe.rotation.order = 'YXZ'; shoe.rotation.y = 0.8; shoe.add(t); spot.parent.add(shoe);
    // its fellow, for the other foot, lying dry in the larder in front of the place that is still empty
    const room = modules.find((m) => m.name === 'Mod_larder'), rock = []; room.traverse((o) => { if (o.isMesh && o.material === skin) rock.push(o); });
    const at = room.localToWorld(new THREE.Vector3(0.62, 0.9, -1.12)), hit = new THREE.Raycaster(at, new THREE.Vector3(0, -1, 0), 0, 2).intersectObjects(rock, false)[0]; if (!hit) throw new Error('no floor for the other shoe');
    const other = new THREE.Group(), u = trainer.clone(); u.position.set(0, 0, 0); u.rotation.set(0, 0, 0); u.scale.x *= -1; u.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.setRGB(0.78, 0.68, 0.55); o.material.roughness = 0.9; } }); other.add(u); other.name = 'OtherShoe'; other.rotation.order = 'YXZ'; other.rotation.set(1.35, 2.3, 0); room.add(other); other.position.copy(room.worldToLocal(hit.point.clone())); other.updateWorldMatrix(true, true);
    other.position.y += hit.point.y - new THREE.Box3().setFromObject(other, true).min.y - 0.016; }
  let sheet; root.traverse((o) => { if (o.isMesh && o.material.name === 'Sheet') sheet = o; if (o.name === 'ShaftWater') o.traverse((w) => { if (w.isMesh) w.material = new THREE.MeshStandardMaterial({ color: 0x050807, roughness: 0.12 }); }); });
  // the figure: cloth and hair swallow the light, skin barely returns any, the eyes shine only when the torch finds them
  const eyeShine = new THREE.MeshStandardMaterial({ color: 0, emissive: 0xd9ecff, emissiveIntensity: 0, roughness: 0.4 });
  const looks = { Shroud: new THREE.MeshLambertMaterial({ color: 0x050504, side: THREE.DoubleSide }), Hair: new THREE.MeshLambertMaterial({ color: 0x020202, side: THREE.DoubleSide }), Skin: new THREE.MeshStandardMaterial({ color: 0x4b3f33, roughness: 0.72, side: THREE.DoubleSide }), StalkerEye: eyeShine };
  stalker.traverse((o) => { if (o.isMesh) { o.userData.kind = o.material.name; o.material = looks[o.material.name]; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } });
  const caged = stalker.getObjectByName('StalkerCage'), old = stalker.getObjectByName('StalkerClose'), close = new THREE.Group(); old.parent.add(close); old.removeFromParent();
  // the face: up close it is all there is of him. Its jaw is a morph target, 0 wide open and 1 shut
  const jaws = [], mood = [], balls = [], eyeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, emissive: 0xd9ecff }); Object.defineProperty(eyeMat, 'emissiveIntensity', { get: () => eyeShine.emissiveIntensity * 0.16, set() {} });
  eyeMat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.55)) * .74; // so that the iris can be followed even with the torch full on it'); };
  visage.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; if (/Hair/.test(o.material.name)) o.material = new THREE.MeshLambertMaterial({ color: 0x050403, side: THREE.DoubleSide }); else if (o.material.name.startsWith('Eye')) o.material = eyeMat; else { o.material.side = THREE.DoubleSide; if (o.material.map) o.material.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= smoothstep(.005, .022, max(diffuseColor.r, diffuseColor.g)); // where the skin is painted black, below the jaw, nothing may shine\n#include <opaque_fragment>'); }; } });
  const head = (parent, jaw) => { const h = visage.clone(); h.traverse((o) => { if (!o.morphTargetInfluences) return; const D = o.morphTargetDictionary; o.morphTargetInfluences = Object.keys(D).map(() => 0); o.morphTargetInfluences[D.Shut] = jaw; if (parent !== close) { if ('Dread' in D) o.morphTargetInfluences[D.Dread] = 0.7; return; } jaws.push(o.morphTargetInfluences); if ('Dread' in D) mood.push(o.morphTargetInfluences, D); }); if (parent === close) h.traverse((o) => { if (o.isMesh && o.material === eyeMat) balls.push([o, o.quaternion.clone()]); }); parent.add(h); return h; };
  head(close, 0).position.set(0.02, 1.70 - 0.735, 0.24 - 0.11);
  // the same head on the figure in the cage, mouth shut, set so that its eyes sit where the glints already are
  { const h = head(caged, 0.94), e = new THREE.Vector3(0, 0.767, 0.131), tilt = new THREE.Euler(0.16, 0.05, -0.05, 'XYZ'); h.rotation.copy(tilt); h.position.set(0, 1.83 + 0.011, 0.075 + 0.070).sub(e.applyEuler(tilt));
    caged.updateWorldMatrix(true, true); const inv = caged.matrixWorld.clone().invert(), at = new THREE.Vector3();
    caged.traverse((o) => {
      if (!o.isMesh || (o.material !== looks.Skin && o.material !== looks.Hair)) return; const g = o.geometry, p = g.attributes.position, m = inv.clone().multiply(o.matrixWorld), keep = [], top = o.material === looks.Skin ? 1.60 : 1.74;
      const gone = (i) => { at.fromBufferAttribute(p, i).applyMatrix4(m); return Math.abs(at.x) < 0.17 && at.y > top && at.z < 0.30; };
      for (let i = 0; i < g.index.count; i += 3) { const k = [g.index.getX(i), g.index.getX(i + 1), g.index.getX(i + 2)]; if (!k.some(gone)) keep.push(...k); } g.setIndex(keep);
    });
    // the sculpted gown and feet give way to a body in separate pieces, with a skirt that hangs from it
    const old = []; caged.traverse((o) => { if (!o.isMesh) return; if (o.material === looks.Shroud) old.push(o); if (o.material !== looks.Skin) return; const g = o.geometry, p = g.attributes.position, keep = []; for (let i = 0; i < g.index.count; i += 3) { const a = g.index.getX(i); if (p.getY(a) > 0.40) keep.push(a, g.index.getX(i + 1), g.index.getX(i + 2)); } g.setIndex(keep); }); for (const o of old) o.removeFromParent();
    for (const o of [...frock.children]) { const skin = o.name.startsWith('Leg'); o.userData.part = o.name; o.userData.kind = skin ? 'Skin' : 'Shroud'; o.material = skin ? looks.Skin : looks.Shroud; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; caged.add(o); }
    rig(caged, h); }
  const day = new Map(); root.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material.name === 'Sky') { o.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(5.2, 6.0, 6.6) }); o.castShadow = false; return; }
    let c = false; for (let p = o; p; p = p.parent) c ||= /^(CaveIn|StaticCave_|Tunnel$|Static_)/.test(p.name); if (!c) return;
    if (!day.has(o.material)) day.set(o.material, daylit(o.material)); o.material = day.get(o.material);
  });
  // the same mud, the same bones: these two files bring only shapes
  const own = (n) => { let m; root.traverse((o) => { if (o.isMesh && o.material.name === n) m ??= o.material; }); if (!m) throw new Error('no material ' + n); return m; }, larder = modules.find((m) => m.name === 'Mod_larder'); let packed; larder.traverse((o) => { if (o.isMesh && o.material.name === 'Packed') packed = o; });
  const alive = [1, 2].map((k) => { const o = restless.getObjectByName('Restless_' + k); o.traverse((m) => { if (m.isMesh) { m.material = packed.material; m.castShadow = m.receiveShadow = true; } }); larder.add(o); return o; });
  const plain = (n) => { const m = own(n).clone(); m.vertexColors = false; m.side = THREE.DoubleSide; return m; }, stuff = { Bone: plain('Bone'), Timber: plain('Timber'), ClothC: plain('ClothC'), Hair_: new THREE.MeshLambertMaterial({ color: 0x050403, side: THREE.DoubleSide }) }, gifts = given.children.filter((o) => o.name.startsWith('Gift_'));
  stuff.Bone.map = null; stuff.Bone.color.setRGB(0.37, 0.31, 0.215); stuff.Bone.roughness = 0.62; for (const g of gifts) g.traverse((o) => { if (o.isMesh) { o.material = stuff[Object.keys(stuff).find((n) => o.name.endsWith(n)) ?? 'Bone']; o.castShadow = o.receiveShadow = true; } });
  const pos = (n) => root.getObjectByName(n).getWorldPosition(new THREE.Vector3());
  sun.top.value.copy(pos('SunTop')); sun.hit.value.copy(pos('SunHit'));
  // the rooms that close: Random C and Random B on mine_map.png. Whichever room is in the slot brings its own unbroken wall
  for (const n of SHUT) root.getObjectByName(n).visible = false;
  const ways = [['C', 1], ['B', 3]].map(([name, i]) => { const held = (n) => { const o = root.getObjectByName(n), g = new THREE.Group(); root.add(g); g.attach(o); wings.push(g); return o; }, room = modules.find((m) => m.userData.slot === i); return { name, room, rock: room.getObjectByName('Shut_' + room.name.slice(4)), end: held('Shut_' + i), door: held('Door_' + i) }; }); root.updateMatrixWorld(true);
  return { packed, restless: alive, gifts, ways, modules, wings, zones, wall, tags, code: ink.code, shoe, root, chain, eyes, kibble, pools, hung, near, far, works, sheet, stalker, caged, close, jaws, mood, balls, eyeShine, solids, start: pos('PlayerStart'), drips };
}

const CRAWL = [-23.3, -28.7]; // along the tunnel
const DOOR = [9.7, 12.2, -43.98, -43.12]; // the rusted door and its frame: up to it, never into it
const BRINK = -58.45; // the edge of the shaft

/** Top-down map of the mine: where you can stand, how high the floor is, how low the roof is. */
export class WalkMap {
  constructor(solids, start, zones) {
    const C = this.C = 0.04, x0 = this.x0 = -57.6, z0 = this.z0 = -83.8;
    const W = this.W = Math.ceil(74.6 / C), H = this.H = Math.ceil(91.2 / C), N = W * H;
    const floor = this.floor = new Float32Array(N).fill(-9), ceil = this.ceil = new Float32Array(N).fill(9);
    const block = new Uint8Array(N);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const each = this.each = (mesh, fn) => {
      const g = mesh.geometry, P = g.attributes.position, I = g.index, M = mesh.matrixWorld;
      for (let i = 0; i < I.count; i += 3) {
        a.fromBufferAttribute(P, I.getX(i)).applyMatrix4(M); b.fromBufferAttribute(P, I.getX(i + 1)).applyMatrix4(M); c.fromBufferAttribute(P, I.getX(i + 2)).applyMatrix4(M);
        const n = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / (C * 0.8)));
        for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) {
          const s = u / n, t = v / n, r = 1 - s - t;
          const gx = ((a.x * r + b.x * s + c.x * t - x0) / C) | 0, gz = ((a.z * r + b.z * s + c.z * t - z0) / C) | 0;
          if (gx >= 0 && gz >= 0 && gx < W && gz < H) fn(gz * W + gx, a.y * r + b.y * s + c.y * t);
        }
      }
    };
    const isMud = (m) => (m.userData.surface ?? m.material.name) === 'Mud';
    for (const m of solids) if (isMud(m)) each(m, (k, y) => { if (y > floor[k]) floor[k] = y; });
    for (let pass = 0; pass < 24; pass++) { // spread the floor height a little under the walls
      const src = floor.slice();
      for (let k = W + 1; k < N - W - 1; k++) if (src[k] < -8) floor[k] = Math.max(src[k - 1], src[k + 1], src[k - W], src[k + W]);
    }
    // the two holes: planks and rails to walk on; beside the trestle nothing, beside the pit rails a long way down
    const fall = this.fall = new Uint8Array(N), over = new Uint8Array(N), deck = new Uint8Array(N); for (const m of zones.strips) each(m, (k) => { deck[k] = 1; }); for (const m of zones.gaps) each(m, (k) => { over[k] = 1; }); for (const m of zones.pits) each(m, (k) => { over[k] = 2; });
    for (let k = 0; k < N; k++) if (over[k]) { if (deck[k]) floor[k] = 0.02; else if (over[k] === 1) floor[k] = -9; else { floor[k] = 0.02; fall[k] = 1; } }
    this.deck = deck.map((d, k) => d && over[k] ? 1 : 0); const ground = floor.slice(), surf = this.surf = new Uint8Array(N); // 0 bare ground, 1 rock, 2 wood, 3 metal
    // In the crawl, a low roof is something to get under. Everywhere else, anything below head height is an obstacle.
    const crawl = (k) => { const z = z0 + ((k / W) | 0) * C; return z < CRAWL[0] && z > CRAWL[1]; };
    for (const m of solids) if (!isMud(m)) each(m, (k, y) => {
      const rel = y - ground[k];
      if (ground[k] < -8) return;
      if (rel < 0.32) { if (y > floor[k]) { floor[k] = y; if (rel > 0.012) surf[k] = { Timber: 2, Rust: 3 }[m.material.name] ?? 1; } } else if (rel < 1.2 && !crawl(k)) block[k] = 1; else if (rel < 0.52) block[k] = 1; else if (y < ceil[k]) ceil[k] = y;
    });
    // mud that stands up like a wall is a wall: 40 cm in the length of a hand is not a floor
    for (let k = 3 * W; k < N - 3 * W; k++) if (ground[k] > -8) for (const d of [3, -3, 3 * W, -3 * W]) if (ground[k + d] > -8 && ground[k] - ground[k + d] > 0.4) { block[k] = 1; break; }
    for (let k = 0; k < Math.floor((BRINK - z0) / C) * W; k++) if (x0 + (k % W) * C > 7) block[k] = 1;
    for (let z = DOOR[2]; z < DOOR[3]; z += C) for (let x = DOOR[0]; x < DOOR[1]; x += C) block[this.idx(x, z)] = 1;
    // everything not connected to the start is solid
    const seen = new Uint8Array(N), stack = [this.idx(start.x, start.z)]; seen[stack[0]] = 1;
    while (stack.length) { const k = stack.pop(); for (const d of [1, -1, W, -W]) { const q = k + d; if (q >= 0 && q < N && !seen[q] && !block[q] && ground[q] > -8) { seen[q] = 1; stack.push(q); } } }
    const D = this.dist = new Float32Array(N), S = Math.SQRT2;
    for (let k = 0; k < N; k++) D[k] = seen[k] ? 1e3 : 0;
    for (let z = 1; z < H - 1; z++) for (let x = 1; x < W - 1; x++) { const k = z * W + x; D[k] = Math.min(D[k], D[k - 1] + 1, D[k - W] + 1, D[k - W - 1] + S, D[k - W + 1] + S); }
    for (let z = H - 2; z > 0; z--) for (let x = W - 2; x > 0; x--) { const k = z * W + x; D[k] = Math.min(D[k], D[k + 1] + 1, D[k + W] + 1, D[k + W + 1] + S, D[k + W - 1] + S); }
    for (let k = 0; k < N; k++) D[k] *= C;
    // smooth the floor and widen low roof so the camera never brushes it
    const f = this.raw = floor.slice(), r = ceil.slice(), R = 4;
    for (let z = R; z < H - R; z++) for (let x = R; x < W - R; x++) {
      const k = z * W + x; if (!seen[k]) continue;
      let s = 0, n = 0, lo = 9;
      for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const q = k + j * W + i; if (seen[q]) { s += f[q]; n++; } if (r[q] < lo) lo = r[q]; }
      floor[k] = s / n; ceil[k] = lo;
    }
  }
  idx(x, z) { return Math.min(this.H - 1, Math.max(0, ((z - this.z0) / this.C) | 0)) * this.W + Math.min(this.W - 1, Math.max(0, ((x - this.x0) / this.C) | 0)); }
  sample(A, x, z) {
    const u = (x - this.x0) / this.C - 0.5, v = (z - this.z0) / this.C - 0.5, i = Math.floor(u), j = Math.floor(v), s = u - i, t = v - j, k = j * this.W + i;
    return (A[k] * (1 - s) + A[k + 1] * s) * (1 - t) + (A[k + this.W] * (1 - s) + A[k + this.W + 1] * s) * t;
  }
  /** Does this boot come down on something that stands clear of the water? */
  clear(x, z, level) { let up = 0, all = 0; for (let j = -3; j <= 3; j++) for (let i = -2; i <= 2; i++) { const k = this.idx(x + i * this.C, z + j * this.C); all++; if (this.deck[k] || this.surf[k] && this.raw[k] > level + 0.005) up++; } return up > all * 0.3; }
  /** What a boot lands on: whatever covers a good part of the sole, or the ground of that stretch of the mine. */
  under(x, z, pools) {
    const n = [0, 0, 0, 0]; let all = 0; for (let j = -3; j <= 3; j++) for (let i = -2; i <= 2; i++) { n[this.surf[this.idx(x + i * this.C, z + j * this.C)]]++; all++; }
    const k = n.indexOf(Math.max(n[1], n[2], n[3]), 1); if (n[k] > all * 0.22) return ['', 'rock', 'wood', 'metal'][k];
    if (this.deck[this.idx(x, z)]) return 'wood'; // out on a bridge, whatever lies below it
    if (z < -23.3 && z > -43 && x > -1) return 'rock'; // natural cave
    return pools.some((w) => { const b = w.box; return x > b.min.x - 1.6 && x < b.max.x + 1.6 && z > b.min.z - 2.2 && z < b.max.z + 2.2; }) ? 'mud' : 'grit';
  }
  /** Work out, ahead of time, how a stretch of the map changes if these meshes were rock. */
  plug(meshes, solid) {
    const { C, W, H, dist, floor } = this, hit = new Set(); let a = W, b = H, c = 0, d = 0; const tick = (k) => { const x = k % W, z = (k / W) | 0; hit.add(k); a = Math.min(a, x); b = Math.min(b, z); c = Math.max(c, x); d = Math.max(d, z); };
    for (const o of meshes) o.traverse((m) => { if (m.isMesh) this.each(m, (k, y) => { const r = y - floor[k]; if (r > 0.3 && r < 1.25) tick(k); }); });
    for (let z = b, z1 = d; z <= z1; z++) for (let x = a, x1 = c; x <= x1; x++) if (solid(this.x0 + (x + 0.5) * C, this.z0 + (z + 0.5) * C)) tick(z * W + x);
    const pad = Math.ceil(3.2 / C), i = Math.max(1, a - pad), j = Math.max(1, b - pad), w = Math.min(W - 2, c + pad) - i, h = Math.min(H - 2, d + pad) - j, open = new Float32Array(w * h), s = C * Math.SQRT2;
    for (let z = 0; z < h; z++) open.set(dist.subarray((j + z) * W + i, (j + z) * W + i + w), z * w);
    const D = open.slice(); for (const k of hit) { const x = k % W - i, z = ((k / W) | 0) - j; D[z * w + x] = 0; }
    for (let z = 1; z < h - 1; z++) for (let x = 1; x < w - 1; x++) { const k = z * w + x; D[k] = Math.min(D[k], D[k - 1] + C, D[k - w] + C, D[k - w - 1] + s, D[k - w + 1] + s); }
    for (let z = h - 2; z > 0; z--) for (let x = w - 2; x > 0; x--) { const k = z * w + x; D[k] = Math.min(D[k], D[k + 1] + C, D[k + w] + C, D[k + w + 1] + s, D[k + w - 1] + s); }
    return { i, j, w, h, open, shut: D };
  }
  fit(q, shut) { const A = shut ? q.shut : q.open; for (let z = 0; z < q.h; z++) this.dist.set(A.subarray(z * q.w, (z + 1) * q.w), (q.j + z) * this.W + q.i); }
  /** Slide p by (dx,dz), keeping radius r clear of walls. */
  move(p, dx, dz, r) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.03)), e = 0.05;
    for (let s = 0; s < n; s++) {
      const ox = p.x, oz = p.z; p.x += dx / n; p.z += dz / n;
      for (let it = 0; it < 4; it++) {
        const d = this.sample(this.dist, p.x, p.z); if (d >= r) break;
        let gx = this.sample(this.dist, p.x + e, p.z) - this.sample(this.dist, p.x - e, p.z), gz = this.sample(this.dist, p.x, p.z + e) - this.sample(this.dist, p.x, p.z - e);
        const l = Math.hypot(gx, gz); if (l < 1e-5) break;
        p.x += gx / l * (r - d); p.z += gz / l * (r - d);
      }
      if (this.sample(this.dist, p.x, p.z) < r - 0.015) { p.x = ox; p.z = oz; break; }
    }
  }
  /** Distance to the first surface along a view ray. */
  ray(o, d, max = 14) {
    for (let t = 0.1; t < max; t += 0.08) {
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t, k = this.idx(x, z);
      if (this.dist[k] <= 0 || y < this.floor[k] || y > Math.min(this.ceil[k], 5)) return t;
    }
    return max;
  }
}
