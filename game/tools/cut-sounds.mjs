// Cuts the recordings in audio-source/ into single sounds: node tools/cut-sounds.mjs (needs ffmpeg)
import { execFileSync as run } from 'child_process'; import fs from 'fs';
const R = 44100, SRC = 'audio-source/', OUT = 'public/assets/sound/';
const load = (f, af) => { const b = run('ffmpeg', ['-v', 'error', '-i', SRC + f + '.mp3', '-af', af, '-ac', '1', '-ar', R, '-f', 'f32le', '-'], { maxBuffer: 1e9 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const lev = (a, t, w = 0.03) => { let e = 0, n = 0; for (let i = Math.max(0, (t - w / 2) * R | 0); i < Math.min(a.length, (t + w / 2) * R); i++, n++) e += a[i] * a[i]; return 10 * Math.log10(e / Math.max(1, n) + 1e-12); };
const quiet = (a, t, r = 0.12) => { let b = t, m = 1e9; for (let x = t - r; x <= t + r; x += 0.01) { const v = lev(a, x, 0.04); if (v < m) { m = v; b = x; } } return Math.max(0, b); };
const cut = (a, t0, t1, { i = 0.004, o = 0.08 } = {}) => { const c = a.slice(Math.max(0, t0 * R | 0), Math.min(a.length, t1 * R | 0)), n = c.length; for (let k = 0; k < n; k++) c[k] *= Math.min(1, k / (i * R), (n - k) / (o * R)); return c; };
// level by the loudest 50 ms, never letting a peak past 0.95
// over > 1 rounds off the sharpest peaks, so short sounds can carry
const norm = (c, db, over = 1) => { let m = -99, p = 0; for (let t = 0.025; t < c.length / R; t += 0.02) m = Math.max(m, lev(c, t, 0.05)); for (const v of c) p = Math.max(p, Math.abs(v)); const g = Math.min(10 ** ((db - m) / 20), 0.95 * over / p); return c.map((v) => over > 1 ? 0.95 * Math.tanh(v * g / 0.95) : v * g); };
const bank = {};
const breaths = (f, af, marks, db) => { const a = load(f, af), q = marks.map(([s, e]) => [quiet(a, s), quiet(a, e)]); return q.map(([s, e]) => norm(cut(a, s, e, { i: 0.03, o: 0.06 }), db)); };

{ const a = load('chain', 'highpass=f=90'), segs = []; let s = -1, last = 0;
  for (let t = 0; t < a.length / R; t += 0.01) { if (lev(a, t, 0.02) > -58) { if (s < 0) s = t; last = t; } else if (s >= 0 && t - last > 0.16) { if (last - s > 0.25) segs.push([s, last]); s = -1; } }
  const h = load('chains_hang', 'highpass=f=90'); bank.chain = [...segs.map(([s, e]) => norm(cut(a, s - 0.015, e + 0.12), -15, 2.2)), ...[[0.35, 1.45], [3.1, 4.4], [5.6, 6.55]].map(([s, e]) => norm(cut(h, s, e, { o: 0.2 }), -15, 2.2))]; }
{ const a = load('chains_rattling', 'highpass=f=90'); bank.far = [[1.2, 2.85], [3.1, 4.35], [5.0, 7.15], [8.7, 11.0], [16.9, 19.95], [21.3, 22.75]].map(([s, e]) => norm(cut(a, s, e, { i: 0.05, o: 0.35 }), -15, 2.2)); }
{ const a = load('drip_on_water', 'highpass=f=220,afftdn=nr=14:nf=-50'), hits = []; let hold = 0;
  for (let k = 0; k < a.length; k++) if (k > hold && Math.abs(a[k]) > 0.008) { let p = k; for (let j = k; j < k + R * 0.05 && j < a.length; j++) if (Math.abs(a[j]) > Math.abs(a[p])) p = j; hits.push([k / R, Math.abs(a[p])]); hold = k + R * 0.3; }
  hits.sort((x, y) => y[1] - x[1]); bank.drip = hits.slice(0, 14).map(([t]) => norm(cut(a, t - 0.006, t + 0.34, { o: 0.22 }), -15, 2.2)); const d = load('water_drop', 'highpass=f=150'); bank.drip.push(norm(cut(d, 0, 0.3, { o: 0.15 }), -15, 2.2)); console.log('drops found', hits.length); }
bank.calm = breaths('breath_slow', 'highpass=f=140', [[0.1, 1.9], [2.8, 4.9], [5.3, 7.1], [7.85, 9.95], [11.0, 12.9]], -20);
bank.hard = breaths('breath_heavy', 'highpass=f=160,afftdn=nr=8:nf=-60', [[1.3, 2.6], [2.6, 3.9], [3.9, 5.2], [5.2, 6.5], [6.5, 7.9], [7.9, 9.2], [9.2, 10.7], [10.7, 12.1], [12.1, 13.85]], -20);
{ const a = load('breath_scared', 'highpass=f=110'), v = []; for (let t = 0.3; t < 35.4; t += 0.02) { const l = lev(a, t, 0.05); if (l < -39 && l <= lev(a, t - 0.02, 0.05) && l <= lev(a, t + 0.02, 0.05) && t - (v.at(-1) ?? -1) > 0.25) v.push(t); }
  bank.scared = []; let i = 0; const T = []; while (i < v.length - 1) { let j = i + 1; while (j < v.length && v[j] - v[i] < 1.0) j++; if (j >= v.length) break; if (v[j] - v[i] < 2.7) { T.push([v[i], v[j]]); bank.scared.push(norm(cut(a, v[i], v[j], { i: 0.03, o: 0.05 }), -20)); } i = j; } console.log('scared phrases', T.map((x) => x.map((y) => y.toFixed(1)).join('-')).join(' '));
  bank.effort = [23.6, 25.1, 26.2, 31.3, 33.1].map((t) => { const s = quiet(a, t - 0.06, 0.06); return norm(cut(a, s, s + 0.62, { i: 0.015, o: 0.2 }), -18); }); }

{ const a = load('cough', 'highpass=f=110'); bank.cough = [[0.54, 1.5, -14], [2.2, 3.35, -14], [6.64, 7.75, -17], [4.27, 4.62, -22], [7.82, 8.1, -23]].map(([s, e, db]) => norm(cut(a, s, e, { i: 0.01, o: 0.14 }), db, 1.6)); }

// Wading. Each clip starts as the boot breaks the surface, so it lands with the step: a short slap in the shallows, a longer, lower push of water
// where it is deep. adeclick takes out the ticks in the recording, and a soft thud underneath is the foot finding the bottom.
{ const a = load('water_wading', 'highpass=f=110,adeclick=w=55:o=75:t=3,lowpass=f=7500'), thud = (n, f, d) => { const o = new Float32Array(n); let l = 0, m = 0, s = 7; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; l += (s / 1073741823.5 - 1 - l) * f / 7000; m += (l - m) * f / 7000; o[i] = m * Math.min(1, i / (0.008 * R)) * Math.exp(-i / (d * R)); } return norm(o, -21); };
  const at = (r, c) => { const n = c.length / r | 0, o = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i * r, k = x | 0; o[i] = c[k] + ((c[k + 1] ?? 0) - c[k]) * (x - k); } return o; };
  const wet = (s, d, r, f, db) => { const c = norm(at(r, cut(a, s - 0.02, s + d, { i: 0.012, o: d * 0.6 })), db, 2.2), b = thud(c.length, f, 0.05); return norm(c.map((v, i) => v + b[i]), -16, 1.8); };
  const S = [0.54, 4.84, 6.38, 12.40, 13.45, 14.47, 18.86, 21.50, 24.25]; bank.water = S.map((s) => wet(s, 0.34, 1.12, 260, -16)); bank.deep = S.map((s) => wet(s, 0.62, 0.90, 150, -16)); }
// The scream. Slowing a recording lowers its pitch and makes the throat behind it sound bigger: 0.75 is about 5 semitones down
{ const fox = load('fox_scream', 'highpass=f=150'), pig = load('pig_scream', 'highpass=f=80');
  const slow = (c, r0, r1 = r0) => { const o = []; let p = 0; while (p < c.length - 1) { const i = p | 0; o.push(c[i] + (c[i + 1] - c[i]) * (p - i)); p += r0 + (r1 - r0) * (p / c.length); } return Float32Array.from(o); };
  const mix = (parts) => { const n = Math.max(...parts.map(([c, at]) => (at * R | 0) + c.length)), o = new Float32Array(n); for (const [c, at, g] of parts) { const s = at * R | 0; for (let i = 0; i < c.length; i++) o[s + i] += c[i] * g; } return o; };
  const f = (s, e) => norm(cut(fox, s, e, { i: 0.006, o: 0.12 }), -12), p = norm(cut(pig, 0.02, 1.3, { i: 0.01, o: 0.3 }), -12);
  bank.scream = [[[5.5, 6.35], [29.33, 30.05], 1.7], [[22.33, 23.2], [8.8, 9.55], 2.6]].map(([x, y, g]) => { const m = mix([[slow(f(...x), 0.84, 0.76), 0, g], [slow(f(...y), 0.76, 0.66), 0.5, 1], [slow(p, 0.78, 0.68), 0, 0.8]]); const c = cut(m, 0, m.length / R, { i: 0.004, o: 0.4 });
    let e = 0; const n = 1.2 * R | 0; for (let i = 0; i < n; i++) e += c[i] * c[i]; const k = 10 ** (-7 / 20) / Math.sqrt(e / n); return c.map((v) => 0.95 * Math.tanh(v * k / 0.95)); }); } // both versions equally loud over their first second

const map = {}, all = []; let at = 0; const gap = new Float32Array(R * 0.05 | 0);
for (const k in bank) { map[k] = bank[k].map((c) => { const s = at; all.push(c, gap); at += c.length + gap.length; return [+(s / R).toFixed(4), +(c.length / R).toFixed(4)]; }); console.log(k, bank[k].length, map[k].map((x) => x[1].toFixed(2)).join(' ')); }
const pcm = Buffer.concat(all.map((c) => Buffer.from(c.buffer, c.byteOffset, c.byteLength)));
run('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', R, '-ac', '1', '-i', '-', '-c:a', 'libvorbis', '-q:a', '5', OUT + 'clips.ogg'], { input: pcm }); fs.writeFileSync(OUT + 'clips.json', JSON.stringify(map));
run('ffmpeg', ['-v', 'error', '-y', '-i', SRC + 'cave_drips.mp3', '-af', 'afade=t=in:d=0.8,afade=t=out:st=87.8:d=2', '-c:a', 'libvorbis', '-q:a', '2', OUT + 'cave.ogg']);
