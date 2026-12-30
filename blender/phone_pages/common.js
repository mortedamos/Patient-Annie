let seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, rr = (a, b) => a + R() * (b - a);
const H = (x, y) => { let n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (H(i, j) * (1 - u) + H(i + 1, j) * u) * (1 - v) + (H(i, j + 1) * (1 - u) + H(i + 1, j + 1) * u) * v; };
const fbm = (x, y, o = 4) => { let s = 0, a = 0.5; for (; o--; a /= 2) { s += a * vn(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; } return s; };
// old paper: fibres, foxing, brown edges, folds
function age(c, w, h, base, folds, strength = 1) {
  const g = c.getContext('2d'), im = g.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, e = Math.min(x, y, w - x, h - y), b = fbm(x / 260, y / 260), f = fbm(x / 34 + 50, y / 34); let k = 1 - strength * (0.16 * Math.exp(-e / 60) + 0.16 * Math.max(0, b - 0.45) * 2 + 0.05 * (f - 0.45) + 0.05 * (H(x, y) - 0.5));
    const spot = Math.max(0, fbm(x / 22 + 90, y / 22 + 40, 3) - 0.66) * 3 * strength; let r = 1, q = 1;
    for (const [ax, at] of folds) { const t = (ax === 'x' ? x : y) - at - 5 * (vn((ax === 'x' ? y : x) / 60, at) - 0.5), wear = vn((ax === 'x' ? y : x) / 9, at + 3); k *= 1 - 0.20 * Math.exp(-((t - 3) ** 2) / 30) + 0.10 * Math.exp(-((t + 4) ** 2) / 24); if (Math.abs(t) < 1.6 + 2.2 * wear * wear) r = 0.55; k *= 1 + 0.035 * Math.sign(t) * Math.exp(-Math.abs(t) / 130); }
    for (let n = 0; n < 3; n++) { let v = d[i + n] / 255; v = v * r + (1 - r) * 0.93; d[i + n] = 255 * v * base[n] * k * (1 - spot * [0.18, 0.34, 0.55][n]) * [1, 0.985, 0.955][n] ** (6 * (1 - k)); }
  }
  g.putImageData(im, 0, 0);
}
