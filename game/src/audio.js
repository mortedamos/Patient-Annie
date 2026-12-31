import { foley } from './foley.js';

const shift = () => 0.95 + Math.random() * 0.10;
export const FEET = 0.6;
let clips = null;
/** Older iPhones cannot read .ogg, so there is an .mp3 beside each one. */
export async function decode(C, name) {
  let err; for (const ext of ['ogg', 'mp3']) { try { const r = await fetch(`${import.meta.env.BASE_URL}assets/sound/${name}.${ext}`); if (!r.ok) throw new Error(`${name}: ${r.status}`); const b = await C.decodeAudioData(await r.arrayBuffer()); b.mp3 = ext === 'mp3'; return b; } catch (e) { err = e; } }
  throw err;
}
/** Fetch the recordings (see audio-source/CREDITS.md) and split them into single sounds. Everything else is generated. */
export async function loadClips() {
  const get = async (n) => { const r = await fetch(`${import.meta.env.BASE_URL}assets/sound/${n}`); if (!r.ok) throw new Error(`${n}: ${r.status}`); return r; };
  const D = new OfflineAudioContext(1, 1, 44100), pcm = (n) => decode(D, n);
  const [all, cave, map] = await Promise.all([pcm('clips'), pcm('cave'), get('clips.json').then((r) => r.json())]), bank = {}, end = Math.max(...Object.values(map).flat().map(([s, l]) => s + l));
  const d = all.getChannelData(0).subarray(all.mp3 && all.length - end * 44100 > 1000 ? 1105 : 0); // some players leave the mp3's lead-in on the front
  for (const k in map) bank[k] = map[k].map(([s, len]) => { const i = Math.round(s * 44100), n = Math.round(len * 44100), b = D.createBuffer(1, n, 44100); b.copyToChannel(d.subarray(i, i + n), 0); return b; });
  clips = { bank, cave };
}

/** When in a recorded breath the air turns round and starts to come out: its quietest moment, somewhere in the middle. */
function turn(b) { const d = b.getChannelData(0), n = Math.floor(b.sampleRate * 0.05), N = Math.floor(d.length / n); let best = N * 0.45, low = Infinity; for (let k = Math.floor(N * 0.28); k < N * 0.66; k++) { let e = 0; for (let i = (k - 1) * n; i < (k + 2) * n; i++) e += (d[i] ?? 0) ** 2; if (e < low) { low = e; best = k; } } return (best + 0.5) * n / b.sampleRate; }

/** Recorded chains, drips and breathing; the rest is synthesised here. */
export class Sound {
  constructor(ctx = new AudioContext()) {
    const C = this.C = ctx; this.bank = { ...foley(C), ...clips.bank }; this.out = C.createGain(); this.out.gain.value = 0.9;
    const lim = this.lim = C.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8; 
    // nothing leaves here above 0.9: headphones are recommended, so no sound may spike or distort
    const top = C.createWaveShaper(), c = new Float32Array(2049); for (let i = 0; i < c.length; i++) { const x = (i / 1024 - 1) * 4, a = Math.abs(x); c[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.3 * Math.tanh((a - 0.6) / 0.3)); } top.curve = c;
    const pre = C.createGain(); pre.gain.value = 0.25; this.out.connect(lim).connect(pre).connect(top).connect(C.destination);
    this.noise = C.createBuffer(1, C.sampleRate * 3, C.sampleRate); const n = this.noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    const len = C.sampleRate * 3.2, ir = C.createBuffer(2, len, C.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < len; i++) { const t = i / len; lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.45 * t); d[i] = lp * Math.pow(1 - t, 3.2) * (i < 900 ? i / 900 : 1); } }
    this.verb = C.createConvolver(); this.verb.buffer = ir; const vg = C.createGain(); vg.gain.value = 0.55; this.verb.connect(vg).connect(this.out);
    // air moving through the mine, and a low drone under it
    const air = this.loop('bandpass', 170, 0.5, 0.05); const lfo = C.createOscillator(), lg = C.createGain(); lfo.frequency.value = 0.06; lg.gain.value = 0.028; lfo.connect(lg).connect(air.gain); lfo.start();
    this.loop('lowpass', 70, 0.7, 0.20);
    const cave = C.createBufferSource(), cg = C.createGain(); cave.buffer = clips.cave; cave.loop = true; cg.gain.value = 0.16; cave.connect(cg).connect(this.out); cave.start(0, Math.random() * 60);
  }
  loop(type, f, q, g) { const C = this.C, s = C.createBufferSource(), b = C.createBiquadFilter(), v = C.createGain(); s.buffer = this.noise; s.loop = true; s.loopStart = Math.random(); b.type = type; b.frequency.value = f; b.Q.value = q; v.gain.value = g; s.connect(b).connect(v).connect(this.out); s.start(); return v; }
  listener(p, f) { const L = this.C.listener; if (L.positionX) { L.positionX.value = p.x; L.positionY.value = p.y; L.positionZ.value = p.z; L.forwardX.value = f.x; L.forwardY.value = f.y; L.forwardZ.value = f.z; } else { L.setPosition(p.x, p.y, p.z); L.setOrientation(f.x, f.y, f.z, 0, 1, 0); } }
  /** Every effect opens its output here, which also picks its pitch: up to 5% either way, held for the whole effect. */
  at(p, wet = 0.6, cut = 0) { this.k = shift(); const C = this.C, i = C.createGain(); let o = i; if (cut) { o = C.createBiquadFilter(); o.type = 'lowpass'; o.frequency.value = cut; i.connect(o); } if (p) { const n = new PannerNode(C, { panningModel: 'HRTF', distanceModel: 'inverse', refDistance: 1.2, rolloffFactor: 1.1, positionX: p.x, positionY: p.y, positionZ: p.z }); o.connect(n); o = n; } o.connect(this.out); const w = C.createGain(); w.gain.value = wet; o.connect(w).connect(this.verb); return i; }
  /** Play one of the prepared variations, never quite the same twice. */
  hit(dst, kind, g = 1, rate = 1, delay = 0) { const C = this.C, b = this.bank[kind], s = C.createBufferSource(), v = C.createGain(); this.last ??= {}; let i = Math.floor(Math.random() * b.length); if (i === this.last[kind]) i = (i + 1) % b.length; this.last[kind] = i; s.buffer = b[i]; s.playbackRate.value = rate * shift(); v.gain.value = g; s.connect(v).connect(dst); s.start(C.currentTime + delay); }
  burst(dst, { f = 800, q = 1, type = 'bandpass', g = 0.3, a = 0.004, d = 0.12, delay = 0, to = f }) {
    const C = this.C, t = C.currentTime + delay, s = C.createBufferSource(), b = C.createBiquadFilter(), v = C.createGain(); s.buffer = this.noise; b.type = type; b.Q.value = q;
    b.frequency.setValueAtTime(f * this.k, t); b.frequency.exponentialRampToValueAtTime(to * this.k, t + a + d); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    s.connect(b).connect(v).connect(dst); s.start(t, Math.random() * 2); s.stop(t + a + d + 0.05);
  }
  tone(dst, f0, f1, g, d, delay = 0) { const C = this.C, t = C.currentTime + delay, o = C.createOscillator(), v = C.createGain(); o.frequency.setValueAtTime((f0) * this.k, t); o.frequency.exponentialRampToValueAtTime((f1) * this.k, t + d * 0.6); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.003); v.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(v).connect(dst); o.start(t); o.stop(t + d + 0.05); }
  drip(p, wet, g = 1) { this.hit(this.at(p, 1.5, wet ? 0 : 3200), 'drip', (wet ? 3.6 : 6.5) * g * (0.6 + Math.random() * 0.5), wet ? 1 : 1.4); }
  /** FEET is the overall footstep volume. */
  step(kind, hard) { const deep = kind === 'deep', o = this.at(null, kind === 'crawl' ? 0.25 : 0.4), g = { grit: 0.52, mud: 0.36, rock: 0.52, wood: 0.46, metal: 0.46, water: 0.36, deep: 0.42, crawl: 0.34 }[kind]; this.hit(o, kind, FEET * g * (hard ? 1.4 : 1) * (0.85 + Math.random() * 0.3), hard && !deep ? 1.06 : 1); }
  /** One recorded breath, in and out. The breaths of a recording play in order, so its rhythm carries on. Returns its length. */
  breath(mood, g = 1) {
    const b = this.bank[mood]; this.nth ??= {}; const i = this.nth[mood] = ((this.nth[mood] ?? Math.floor(Math.random() * b.length)) + 1) % b.length, r = shift();
    this.hush(); const C = this.C, s = C.createBufferSource(), v = this.air = C.createGain(); s.buffer = b[i]; s.playbackRate.value = r; v.gain.value = g; s.connect(v).connect(this.at(null, 0.10)); s.start(); this.turns ??= new WeakMap(); if (!this.turns.has(b[i])) this.turns.set(b[i], turn(b[i])); this.outAt = this.turns.get(b[i]) / r; return b[i].duration / r;
  }
  /** Break off the breath in progress. */
  hush() { if (!this.air) return; const g = this.air.gain, t = this.C.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, 0.03); this.air = null; }
  /** One of the recorded coughs, 0 and 1 the hardest, 3 and 4 the smallest. Returns its length. */
  cough(i, g = 0.55) { this.hush(); const C = this.C, s = C.createBufferSource(), v = C.createGain(); s.buffer = this.bank.cough[i]; const r = s.playbackRate.value = shift(); v.gain.value = g; s.connect(v).connect(this.at(null, 0.3)); s.start(); return s.buffer.duration / r; }
  /** What it does when it comes for you: two foxes and a pig, slowed down. */
  scream(p) { this.hit(this.at(p, 0.7), 'scream', 1.7); }
  /** A long way off, and you were too loud. */
  howl(p, g = 1, near) { const k = near ? 'answer' : 'howl'; if (this.bank[k]) this.hit(this.at(p, 0.7), k, 6 * g); }
  /** Three long calls and two short ones, made by tools/cut-howl.py with their distance already in them. */
  async loadHowls() { const b = await Promise.all([0, 1, 2, 3, 4].map((i) => decode(this.C, `howl_${i}`))); this.bank.howl = b.slice(0, 3); this.bank.answer = b.slice(3); }
  /** A knuckle, or something as hard, on old timber: k is how near and impatient. No ring to it. */
  knock(p, g = 1, k = 0) { const o = this.at(p, 1.4 - 0.7 * k, 900 + 2200 * k), G = g * (17 - 6 * k); this.burst(o, { f: 92, type: 'lowpass', g: 1.5 * G, a: 0.002, d: 0.13 }); this.burst(o, { f: 330, to: 210, q: 0.9, g: 0.7 * G, a: 0.001, d: 0.045 }); this.hit(o, 'wood', 0.55 * G, 0.7); }
  /** The breath forced out of you getting down low, or back up. */
  strain(down) { this.hush(); const o = this.at(null, 0.15); this.hit(o, 'effort', 0.48, down ? 0.96 : 1.03); this.hit(o, 'crawl', 0.16, 0.9, 0.1); }
  creak(p, g = 1) { const C = this.C, o = this.at(p, 1.2), t = C.currentTime, s = C.createOscillator(), b = C.createBiquadFilter(), v = C.createGain(), f = 210 + Math.random() * 120; s.type = 'sawtooth'; s.frequency.setValueAtTime((f) * this.k, t); s.frequency.linearRampToValueAtTime((f * (1.15 + Math.random() * 0.25)) * this.k, t + 0.45); b.type = 'bandpass'; b.frequency.value = f * 4.2 * this.k; b.Q.value = 9; v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.16 * g, t + 0.12); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); s.connect(b).connect(v).connect(o); s.start(t); s.stop(t + 0.65); }
  /** The ending. Everything but the last breath stays below the level of a dropped tool. */
  thud(g = 1) { const o = this.at(null, 0.8); this.burst(o, { f: 75, type: 'lowpass', g: 0.9 * g, d: 0.28 }); this.burst(o, { f: 900, to: 300, q: 0.8, g: 0.3 * g, d: 0.10 }); this.burst(o, { f: 2600, q: 4, g: 0.16 * g, d: 0.05, delay: 0.09 }); }
  bare(p, g = 1, delay = 0) { this.hit(this.at(p, 0.9), 'bare', 2.4 * g, 1, delay); }
  wade(p, g = 1) { this.hit(this.at(p, 1), 'deep', 0.85 * g, 0.92); }
  rasp(p, g = 1, d = 1.6) { const C = this.C, o = this.at(p, 0.7), t = C.currentTime, n = C.createBufferSource(), b = C.createBiquadFilter(), v = C.createGain(), m = C.createGain(), l = C.createOscillator(), lg = C.createGain(); n.buffer = this.noise; n.loop = true; b.type = 'bandpass'; b.Q.value = 2.2; b.frequency.setValueAtTime((740) * this.k, t); b.frequency.linearRampToValueAtTime((1620) * this.k, t + d * 0.6); b.frequency.linearRampToValueAtTime((980) * this.k, t + d); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.5 * g, t + d * 0.45); v.gain.exponentialRampToValueAtTime(0.0001, t + d); l.type = 'sawtooth'; l.frequency.setValueAtTime((23) * this.k, t); l.frequency.linearRampToValueAtTime((34) * this.k, t + d); lg.gain.value = 0.55; m.gain.value = 0.5; l.connect(lg).connect(m.gain); n.connect(b).connect(m).connect(v).connect(o); n.start(t, Math.random()); l.start(t); n.stop(t + d + 0.05); l.stop(t + d + 0.05); }
  sting() { const C = this.C, o = this.at(null, 0.9), t = C.currentTime; for (const [f, k] of [[61, 0.30], [64.7, 0.26], [185, 0.10], [277, 0.08], [831, 0.035]]) { const s = C.createOscillator(), v = C.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime((f * 1.06) * this.k, t); s.frequency.exponentialRampToValueAtTime((f * 0.93) * this.k, t + 1.3); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(k, t + 0.03); v.gain.exponentialRampToValueAtTime(0.0001, t + 1.5); s.connect(v).connect(o); s.start(t); s.stop(t + 1.6); } this.rasp(null, 1.5, 1.0); }
  /** Something heavy coming down. All noise and wood, nothing that rings a note. */
  crash(p, kind, g = 1) {
    const o = this.at(p, 1.1), r = (a, b) => a + Math.random() * (b - a), metal = kind !== 'timber', big = kind === 'machine' ? 1.35 : 1; g *= 1.5;
    for (const [t, k] of [[0, 1], [r(0.10, 0.17), 0.5], [r(0.26, 0.4), 0.26]]) {
      this.burst(o, { f: r(70, 100) / big, type: 'lowpass', g: 1.3 * k * g * big, a: 0.003, d: 0.26, delay: t }); this.hit(o, metal ? 'metal' : 'wood', 1.9 * k * g, r(0.62, 0.85) / big, t); this.burst(o, { f: r(420, 700), to: 240, q: 0.8, g: 0.8 * k * g, a: 0.002, d: 0.10, delay: t });
      if (metal) { this.hit(o, 'chain', 1.0 * k * g, r(0.55, 0.75), t + 0.02); for (let i = 0; i < 4; i++) this.burst(o, { f: r(900, 4200), q: 2.2, g: 0.32 * k * g, a: 0.001, d: r(0.05, 0.22), delay: t + r(0, 0.03) }); }
    }
    for (let i = 0; i < 9; i++) this.hit(o, 'pat', r(0.2, 0.7) * g, r(0.7, 1.5), r(0.15, 1.3)); // what it shook loose
  }
  /** Going through the surface: a slap, a rush of water, then the world shut out. */
  splash() {
    const o = this.at(null, 0.7); this.burst(o, { f: 130, to: 55, type: 'lowpass', g: 1.3, a: 0.004, d: 0.7 }); this.burst(o, { f: 1500, to: 380, q: 0.5, g: 0.8, a: 0.01, d: 0.55 }); for (let i = 0; i < 3; i++) this.hit(o, 'deep', 1.1 - i * 0.25, 0.7 + i * 0.12, i * 0.09);
    const C = this.C, t = C.currentTime, f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(9000, t + 0.15); f.frequency.exponentialRampToValueAtTime(260, t + 0.75); this.out.disconnect(); this.out.connect(f).connect(this.lim); this.under = true;
  }
  bubbles(g = 1) { const o = this.at(null, 0.2); let t = 0; for (let i = 0; i < 11; i++) { const f = 120 + Math.random() * 170; this.tone(o, f, f * 1.7, 0.5 * g * Math.random(), 0.09, t); this.burst(o, { f: 220, q: 0.8, g: 0.7 * g * Math.random(), a: 0.02, d: 0.10, delay: t }); t += 0.03 + Math.random() * 0.12; } }
  /** Teeth meeting, close to the microphone. */
  snap() { const o = this.at(null, 0.3); this.burst(o, { f: 2100 + Math.random() * 900, q: 3, g: 0.75, a: 0.001, d: 0.022 }); this.burst(o, { f: 640, q: 1.6, g: 0.5, a: 0.001, d: 0.035 }); this.burst(o, { f: 1300, to: 500, q: 0.8, g: 0.10, a: 0.05, d: 0.09, delay: 0.03 }); }
  /** One heave of a dead weight over the ground, d seconds long: it sticks, gives, catches on things and settles. */
  heave(d, g = 1) {
    g *= 2.8; const o = this.at(null, 0.7), r = (a, b) => a + Math.random() * (b - a); let t = 0;
    while (t < d) { // cloth and flesh over grit, in overlapping scraps that never repeat
      const k = t / d, w = g * Math.min(1, k * 6 + 0.25) * (1 - 0.55 * k) * r(0.35, 1), l = r(0.07, 0.24);
      this.burst(o, { f: r(170, 330), to: r(140, 420), q: 0.6, g: 0.62 * w, a: l * 0.4, d: l, delay: t }); if (Math.random() < 0.7) this.burst(o, { f: r(1100, 2600), to: r(800, 1800), q: 0.8, g: 0.13 * w, a: l * 0.3, d: l * 0.8, delay: t + r(0, 0.05) }); t += l * r(0.35, 0.8);
    }
    for (let n = Math.floor(r(1, 4)); n--;) this.burst(o, { f: r(1800, 3800), q: 3, g: r(0.05, 0.16) * g, a: 0.002, d: r(0.02, 0.05), delay: r(0, d) }); // stones turned over
    if (Math.random() < 0.6) this.burst(o, { f: 85, type: 'lowpass', g: 0.7 * g, a: 0.01, d: 0.2, delay: d * r(0.8, 1) }); // and it drops
  }
  fade(d) { const g = this.out.gain, t = this.C.currentTime; g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + d); }
  click() { const o = this.at(null, 0.15); this.burst(o, { f: 2600, q: 3, g: 0.3, a: 0.001, d: 0.02 }); this.burst(o, { f: 1500, q: 3, g: 0.2, a: 0.001, d: 0.025, delay: 0.045 }); }
  chain(p, g = 1) { this.hit(this.at(p, 1), 'chain', 2.4 * g); }
  /** Links dragging and settling a long way off: the rock takes the top off it and the tunnel does the rest. */
  farChain(p) { this.hit(this.at(p, 2.6, 2400), 'far', 16, 0.86); }
  /** Nails, or something like them, drawn slowly down rock. */
  scrape(p) { const o = this.at(p, 1.1); for (let k = 0; k < 3; k++) { let t = k * 0.85 + Math.random() * 0.1; const e = t + 0.5; while (t < e) { this.burst(o, { f: 1500 + 1700 * (e - t) + Math.random() * 500, q: 5, g: 1.7 * (0.4 + Math.random() * 0.6), a: 0.002, d: 0.022, delay: t }); t += 0.009 + Math.random() * 0.013; } } }
  /** A few stones coming down the shaft. */
  trickle(p, g = 1, delay = 0) { const o = this.at(p, 1); let t = delay; const n = 5 + Math.random() * 9 | 0; for (let i = 0; i < n; i++) { this.hit(o, Math.random() < 0.3 ? 'rock' : 'pat', g * (0.25 + 0.6 * Math.random()), 0.6 + Math.random() * 0.9, t); t += 0.04 + Math.random() * Math.random() * 0.4; } this.burst(o, { f: 1900, to: 900, q: 0.5, g: 0.10 * g, a: 0.3, d: 1.1, delay }); }
  /** The first seconds: the last of the roof coming down, and your ears ringing. */
  aftermath(p) {
    const C = this.C, t = C.currentTime + 0.05, o = this.at(null, 0.8); this.burst(o, { f: 95, to: 42, type: 'lowpass', g: 0.9, a: 0.05, d: 4.2 }); this.burst(o, { f: 320, to: 110, q: 0.5, g: 0.35, a: 0.1, d: 3.0 });
    for (let i = 0; i < 9; i++) this.hit(this.at(p, 0.9), 'rock', 1.5 * (1 - i / 11), 0.35 + Math.random() * 0.35, 0.05 + i * 0.21 + Math.random() * 0.2); this.trickle(p, 1.2, 0.7); this.trickle(p, 0.9, 2.3); this.trickle(p, 0.6, 4.2);
    for (const [f, g] of [[3650, 0.020], [3707, 0.014]]) { const s = C.createOscillator(), v = C.createGain(); s.frequency.value = f * this.k; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 7.5); s.connect(v).connect(this.out); s.start(t); s.stop(t + 7.6); }
  }
  /** Pressure more than sound. */
  swell() { const C = this.C, o = this.at(null, 0.5), t = C.currentTime; for (const f of [43, 45.6, 86.5]) { const s = C.createOscillator(), v = C.createGain(); s.frequency.setValueAtTime((f) * this.k, t); s.frequency.linearRampToValueAtTime((f * 0.92) * this.k, t + 4); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(f > 80 ? 0.07 : 0.11, t + 1.5); v.gain.linearRampToValueAtTime(0.0001, t + 4); s.connect(v).connect(o); s.start(t); s.stop(t + 4.1); } }
  groan(p, g = 1) { const C = this.C, o = this.at(p, 1.6), t = C.currentTime, s = C.createOscillator(), b = C.createBiquadFilter(), v = C.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime((52) * this.k, t); s.frequency.linearRampToValueAtTime((37) * this.k, t + 3.4); b.type = 'bandpass'; b.Q.value = 5; b.frequency.setValueAtTime((140) * this.k, t); b.frequency.linearRampToValueAtTime((260) * this.k, t + 1.4); b.frequency.linearRampToValueAtTime((110) * this.k, t + 3.4); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.8 * g, t + 1.1); v.gain.exponentialRampToValueAtTime(0.0001, t + 3.6); s.connect(b).connect(v).connect(o); s.start(t); s.stop(t + 3.8); }
}
