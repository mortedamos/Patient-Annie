/** A broken screen. The glass is a millimetre thick: every break is a groove with one wall that catches the light and one that doesn't, and it throws a shadow on the display underneath. */
export function crack(canvas) {
  const x = canvas.getContext('2d'), LX = -0.55, LY = -0.83; // lit from above, a little to the left
  const draw = () => {
    const box = canvas.getBoundingClientRect(), w = canvas.offsetWidth, h = canvas.offsetHeight, d = Math.min(3, devicePixelRatio || 1); if (!w || !h || !box.width) return;
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.lineCap = 'round'; x.lineJoin = 'round';
    let s = 7717; const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646, q = (a, b) => a + r() * (b - a);
    const cx = w * 0.86, cy = h * 0.17, far = Math.hypot(w, h), cuts = [], rays = [];
    const run = (px, py, a, len, wide, bend) => { // glass breaks in straight pieces that change their mind
      const p = [[px, py]]; let gone = 0; while (gone < len) { const l = q(0.05, 0.13) * w * (1 + gone / len); a += q(-bend, bend); px += Math.cos(a) * l; py += Math.sin(a) * l; gone += l; p.push([px, py]); if (px < -4 || py < -4 || px > w + 4 || py > h + 4) break; }
      cuts.push({ p, wide }); return p;
    };
    const way = [-2.75, -1.95, -1.1, -0.2, 0.75, 1.45, 1.95, 2.35, 2.85];
    way.forEach((a, i) => rays.push(run(cx + q(-3, 3), cy + q(-3, 3), a + q(-0.08, 0.08), far * [0.4, 1, 1, 1, 1, 0.5, 1, 0.75, 0.42][i], [1.7, 1.5, 1.6, 1.8, 1.7, 1.5, 2.2, 1.9, 1.6][i], 0.17)));
    for (const [i, k, a, l] of [[6, 3, 2.75, 0.3], [7, 3, 1.75, 0.34], [4, 2, 1.7, 0.2], [1, 1, -2.5, 0.16]]) { const p = rays[i][Math.min(k, rays[i].length - 1)]; run(p[0], p[1], a, far * l, 1.2, 0.2); }
    for (const [ring, from, to] of [[0.075, 0, 8], [0.17, 4, 8], [0.31, 5, 7]]) for (let i = from; i < to; i++) { // and round, from one ray to the next
      if (ring > 0.1 && r() < 0.25) continue; const at = (p) => { let g = ring * w * q(0.85, 1.2); for (let k = 1; k < p.length; k++) { const l = Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]); if (g <= l) return [p[k - 1][0] + (p[k][0] - p[k - 1][0]) * g / l, p[k - 1][1] + (p[k][1] - p[k - 1][1]) * g / l]; g -= l; } return p[p.length - 1]; };
      const a = at(rays[i]), b = at(rays[i + 1]); cuts.push({ p: [a, [(a[0] + b[0]) / 2 + q(-3, 3), (a[1] + b[1]) / 2 + q(-3, 3)], b], wide: 1.3 });
    }
    // the plates between the rays no longer lie quite flat, so each returns the light differently
    for (let i = 0; i < rays.length - 1; i++) { const a = rays[i], b = rays[i + 1], k = q(-1, 1), g = x.createLinearGradient(cx, cy, a[a.length - 1][0], a[a.length - 1][1]); g.addColorStop(0, k > 0 ? `rgba(225,236,250,${0.13 * k})` : `rgba(0,3,8,${-0.24 * k})`); g.addColorStop(1, 'rgba(120,130,140,0)'); x.fillStyle = g; x.beginPath(); a.forEach((p, j) => x[j ? 'lineTo' : 'moveTo'](p[0], p[1])); [...b].reverse().forEach((p) => x.lineTo(p[0], p[1])); x.fill(); }
    const each = (fn) => { for (const c of cuts) { let gone = 0; const all = c.p.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - c.p[i][0], p[1] - c.p[i][1]), 0); for (let i = 1; i < c.p.length; i++) { const [ax, ay] = c.p[i - 1], [bx, by] = c.p[i], l = Math.hypot(bx - ax, by - ay) || 1; const t = gone / all; gone += l; fn(ax, ay, bx, by, -(by - ay) / l, (bx - ax) / l, c.wide * (1 - 0.5 * t)); } } };
    const seg = (ax, ay, bx, by, ox, oy, wide, ink) => { x.strokeStyle = ink; x.lineWidth = wide; x.beginPath(); x.moveTo(ax + ox, ay + oy); x.lineTo(bx + ox, by + oy); x.stroke(); };
    x.save(); x.filter = 'blur(1.1px)'; each((ax, ay, bx, by, nx, ny, t) => seg(ax, ay, bx, by, 1.3, 2.1, t * 1.5, 'rgba(0,0,0,.42)')); x.restore(); // its shadow, a glass's thickness below
    each((ax, ay, bx, by, nx, ny, t) => { // the two walls of the groove, then the split itself
      const lit = nx * LX + ny * LY, o = t * 0.55, up = Math.sign(lit) || 1, k = Math.abs(lit);
      seg(ax, ay, bx, by, -nx * o * up, -ny * o * up, t * 0.8, `rgba(236,244,255,${0.16 + 0.50 * k})`); seg(ax, ay, bx, by, nx * o * up, ny * o * up, t * 0.8, `rgba(2,5,9,${0.35 + 0.3 * k})`); seg(ax, ay, bx, by, 0, 0, t * 0.45, 'rgba(10,15,20,.75)');
      for (let n = 0; n < 2; n++) if (r() < 0.5) { const u = q(0, 0.8), v = u + q(0.04, 0.18), e = o * 1.25; seg(ax + (bx - ax) * u, ay + (by - ay) * u, ax + (bx - ax) * v, ay + (by - ay) * v, -nx * e * up, -ny * e * up, 0.7, `rgba(255,255,255,${0.35 + 0.5 * k})`); } // where the edge is sharp
    });
    for (let i = 0; i < 26; i++) { // where it landed: crushed, with some of it gone
      const a = q(0, 6.283), g = Math.abs(q(-1, 1)) * q(0.2, 1) * w * 0.05, z = q(1.2, 4.4), px = cx + Math.cos(a) * g, py = cy + Math.sin(a) * g, n = 3 + (r() * 2 | 0), pts = []; for (let k = 0; k < n; k++) { const b = a + (k + q(-0.25, 0.25)) / n * 6.283; pts.push([px + Math.cos(b) * z, py + Math.sin(b) * z]); }
      const path = (ox, oy) => { x.beginPath(); pts.forEach((p, k) => x[k ? 'lineTo' : 'moveTo'](p[0] + ox, p[1] + oy)); x.closePath(); }; path(0.8, 1.3); x.fillStyle = 'rgba(0,0,0,.45)'; x.fill(); path(0, 0); const v = r(); x.fillStyle = v < 0.35 ? 'rgba(6,9,13,.85)' : `rgba(${200 + 40 * v},${210 + 38 * v},${222 + 30 * v},${0.14 + 0.4 * v})`; x.fill(); x.strokeStyle = 'rgba(240,247,255,.38)'; x.lineWidth = 0.5; x.stroke();
    }
  };
  new ResizeObserver(draw).observe(canvas); draw();
}
