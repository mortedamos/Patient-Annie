/** Development only: walks the mine along the widest route by holding W, stepping the real game update. */
export function walker(g) {
  const { S, map: m, keys } = g, W = m.W;
  const route = (x, z, r) => {
    const goal = m.idx(x, z), st = m.idx(S.pos.x, S.pos.z), N = m.dist.length, prev = new Int32Array(N).fill(-1); prev[goal] = goal; let q = [goal];
    const buckets = [q]; // cheap preference for open ground: visit wide cells first
    for (let c = 0; c < buckets.length && prev[st] < 0; c++) for (let i = 0; buckets[c] && i < buckets[c].length; i++) { const k = buckets[c][i]; for (const d of [1, -1, W, -W]) { const n = k + d; if (prev[n] < 0 && !m.fall[n] && m.dist[n] >= r) { prev[n] = k; const w = c + 1 + Math.round(Math.max(0, 0.45 - m.dist[n]) * 14); (buckets[w] ??= []).push(n); } } }
    if (prev[st] < 0) return null; const p = []; let k = st; while (k !== goal) { p.push(k); k = prev[k]; } p.push(goal); return p;
  };
  const go = (x, z, { r = 0.13, max = 90, look = 0.45, until } = {}) => {
    const p = route(x, z, r); if (!p) return { ok: false, why: 'no route' };
    const at = (j) => [m.x0 + (p[j] % W + 0.5) * m.C, m.z0 + (Math.floor(p[j] / W) + 0.5) * m.C]; let i = 0, t = 0, minEye = 9, log = [], next = 0, slow = 0;
    keys.add('KeyW'); S.nextDip = 1e9;
    while (t < max && i < p.length - 1) {
      while (i < p.length - 1 && Math.hypot(at(i)[0] - S.pos.x, at(i)[1] - S.pos.z) < look) i++;
      const [ax, az] = at(i); let a = Math.atan2(-(ax - S.pos.x), -(az - S.pos.z)) - S.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); S.yaw += a * 0.15; S.pitch = -0.05;
      const x0 = S.pos.x, z0 = S.pos.z; g.update(1 / 60); t += 1 / 60; const v = Math.hypot(S.pos.x - x0, S.pos.z - z0) * 60; slow = v < 0.03 ? slow + 1 / 60 : 0; if (slow > 4) break;
      minEye = Math.min(minEye, S.eye); if (t > next) { next += 1.5; log.push([+S.pos.x.toFixed(1), +S.pos.z.toFixed(1), +S.eye.toFixed(2), +v.toFixed(2)].join(' ')); }
      if (until && until()) break;
    }
    keys.delete('KeyW'); return { ok: i >= p.length - 1, t: +t.toFixed(1), minEye: +minEye.toFixed(2), stuck: slow > 4, log };
  };
  return { route, go };
}
