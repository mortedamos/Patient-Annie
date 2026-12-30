/** One-off sounds built sample by sample when the game starts: footsteps for each dry surface, and small stones. */
export function foley(C) {
  const R = C.sampleRate, rnd = (a = 1, b = 0) => b + Math.random() * (a - b);
  const buf = (d) => new Float32Array(Math.ceil(d * R));
  // band-passed noise with a quick attack and exponential tail, added into o
  const hiss = (o, t, d, f, q, g, a = 0.002, f1 = f) => {
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0; const i0 = Math.floor(t * R), n = Math.floor((a + d * 2.2) * R);
    for (let i = 0, b0, a1, a2; i < n && i0 + i < o.length; i++) {
      if (!(i & 31)) { const w = 2 * Math.PI * Math.min(0.45 * R, f * Math.pow(f1 / f, Math.min(1, i / n))) / R, al = Math.sin(w) / (2 * q), k = 1 + al; b0 = al / k; a1 = -2 * Math.cos(w) / k; a2 = (1 - al) / k; }
      const x = Math.random() * 2 - 1, y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; const s = i / R; o[i0 + i] += y * g * Math.sqrt(q) * (s < a ? s / a : Math.exp(-(s - a) / d * 2.3));
    }
  };
  const ring = (o, t, f, d, g, up = 1) => { const i0 = Math.floor(t * R), n = Math.floor(d * 3 * R); let ph = 0; for (let i = 0; i < n && i0 + i < o.length; i++) { const s = i / R; ph += 2 * Math.PI * f * (1 + (up - 1) * Math.min(1, s / d)) / R; o[i0 + i] += Math.sin(ph) * g * Math.min(1, s / 0.0012) * Math.exp(-s / d * 2.3); } };
  const grains = (o, t, span, n, lo, hi, g) => { for (let i = 0; i < n; i++) hiss(o, t + Math.pow(Math.random(), 1.6) * span, rnd(0.014, 0.004), rnd(hi, lo), 2.2, g * rnd(1, 0.15), 0.0006); };
  const bubbles = (o, t, span, n, lo, hi, g) => { for (let i = 0; i < n; i++) ring(o, t + Math.random() * span, rnd(hi, lo), rnd(0.05, 0.015), g * rnd(1, 0.2), rnd(1.6, 1.1)); };
  const make = {
    grit: (o) => { hiss(o, 0, 0.05, 105, 0.8, 1.1); grains(o, 0, 0.09, 26, 1300, 5200, 0.55); hiss(o, 0.11, 0.05, 150, 0.8, 0.4); grains(o, 0.11, 0.11, 22, 1700, 6000, 0.40); },
    mud: (o) => { hiss(o, 0, 0.07, 90, 0.9, 1.1, 0.006); hiss(o, 0.01, 0.09, 420, 1.2, 0.55, 0.02, 230); hiss(o, rnd(0.20, 0.15), 0.08, 380, 1.6, 0.42, 0.045, 1250); bubbles(o, 0.14, 0.14, 7, 260, 820, 0.10); },
    rock: (o) => { hiss(o, 0, 0.022, 2300, 0.8, 0.55, 0.0008); hiss(o, 0, 0.05, 190, 1.4, 0.9); hiss(o, 0.09, 0.05, 3200, 0.7, 0.16, 0.02); grains(o, 0.02, 0.16, 8, 2200, 6500, 0.30); hiss(o, 0.12, 0.03, 240, 1.4, 0.35); },
    // sleepers and rails: a boot on something solid, all thud and scuff. No ringing notes here, they sound like a marimba
    wood: (o) => { hiss(o, 0, 0.055, rnd(125, 95), 0.8, 1.1, 0.002); hiss(o, 0, 0.022, rnd(420, 320), 0.8, 0.40, 0.001); grains(o, 0.004, 0.07, 9, 900, 3200, 0.22); hiss(o, 0.10, 0.045, 140, 0.8, 0.45, 0.004); hiss(o, 0.09, 0.07, 1500, 0.6, 0.12, 0.03); grains(o, 0.10, 0.10, 9, 1300, 4500, 0.20); },
    metal: (o) => { hiss(o, 0, 0.045, rnd(150, 115), 0.8, 1.1, 0.0015); hiss(o, 0, 0.012, 1900, 0.6, 0.30, 0.0006); hiss(o, 0.03, 0.10, 2600, 0.6, 0.13, 0.03, 1700); grains(o, 0.01, 0.12, 14, 1800, 5200, 0.26); hiss(o, 0.11, 0.045, 170, 0.8, 0.40, 0.004); grains(o, 0.11, 0.09, 9, 1700, 5000, 0.22); },
    crawl: (o) => { hiss(o, 0, 0.20, 700, 0.6, 0.42, 0.10, 1150); hiss(o, rnd(0.08, 0.02), 0.04, 170, 1, 0.8); grains(o, 0.02, 0.36, 26, 1500, 5600, 0.30); hiss(o, 0.30, 0.13, 480, 0.8, 0.30, 0.07, 800); },
    bare: (o) => { hiss(o, 0, 0.045, 165, 1, 1.0); hiss(o, 0, 0.03, 950, 0.9, 0.35, 0.002, 520); hiss(o, 0.09, 0.05, 1500, 0.7, 0.10, 0.03); },
    // a pebble landing: a flat pat with a little spray
    pat: (o) => { hiss(o, 0, 0.012, rnd(2600, 1500), 1.1, 0.55, 0.0005); hiss(o, 0.002, 0.03, 520, 1.5, 0.45); grains(o, 0.008, 0.05, 5, 3000, 7000, 0.16); },
  };
  const len = { crawl: 0.8, pat: 0.2 }, bank = {};
  for (const k in make) bank[k] = Array.from({ length: 6 }, () => {
    const o = buf(len[k] ?? 0.5); make[k](o); let m = 0; for (const v of o) m = Math.max(m, Math.abs(v)); const e = Math.floor(0.03 * R);
    for (let i = 0; i < o.length; i++) o[i] *= 0.9 / m * Math.min(1, (o.length - i) / e); const b = C.createBuffer(1, o.length, R); b.copyToChannel(o, 0); return b;
  });
  return bank;
}
