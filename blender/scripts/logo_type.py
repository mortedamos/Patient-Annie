"""The title, typed on a machine nobody has serviced: every key lands a little off, the ribbon is nearly dry.
blender -b --factory-startup --python logo_type.py -- <blender folder> <output folder>"""
import bpy, sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); src = open(HERE + '/signs.py', encoding='utf8').read(); exec(src[:src.index('# ---------- the plate')])
t = open(HERE + '/logo.py', encoding='utf8').read(); exec(t[t.index('def strokes('):t.index('def portal(')].replace('ROCKB.TTF', 'courbd.ttf').replace('c.offset = .9', 'c.offset = -.55'))
rng = np.random.default_rng(1931); TEXT = 'PATIENT ANNIE'; P, CAP, M = 112, 106, 34; w, h = P * len(TEXT) + 2 * M, 200
y, x = np.mgrid[0:h, 0:w].astype(np.float32); ink = np.zeros((h, w), np.float32); ghost = np.zeros((h, w), np.float32); cache = {}
def blur(a, rs):
    for r in rs: a = sum(np.roll(a, (i, j), (0, 1)) for i in (-r, 0, r) for j in (-r, 0, r)) / 9
    return a
def glyph(ch):
    if ch not in cache: cache[ch] = strokes([('t', ch, 30, 47, CAP, None)], 200, 200); g = cache[ch]; c = np.nonzero(g.max(0) > .5)[0]; cache[ch] = np.roll(g, 100 - int(c.mean() if ch != 'P' else (c[0] + c[-1]) / 2), 1)
    return cache[ch]
yy, xx = np.mgrid[0:200, 0:200].astype(np.float32) - 100
for i, ch in enumerate(TEXT):
    if ch == ' ': continue
    g = glyph(ch); a = np.radians(rng.normal(0, .9)); dx, dy = rng.normal(0, 1.6), rng.normal(0, 3.0) + (5 if i == 10 else 0); u = xx * np.cos(a) + yy * np.sin(a) + 100; v = -xx * np.sin(a) + yy * np.cos(a) + 100
    s = g[np.clip(np.rint(v), 0, 199).astype(int), np.clip(np.rint(u), 0, 199).astype(int)]; s = blur(s, (1,))
    tilt = rng.normal(0, 1, 2); press = np.clip(rng.uniform(.70, 1.0) + .16 * (tilt[0] * xx + tilt[1] * yy) / 55, .35, 1.05) # the type bar strikes harder on one side
    cx = int(M + P * (i + .5) + dx); X0 = cx - 100; a0, a1 = max(0, X0), min(w, X0 + 200); piece = np.roll(s * press, int(round(dy)), 0)[:, a0 - X0:a1 - X0]; ink[:, a0:a1] = np.maximum(ink[:, a0:a1], piece)
    if i in (4, 8, 11): ghost[:, a0:a1] = np.maximum(ghost[:, a0:a1], np.roll(piece, (3, 6), (0, 1)) * .30) # the carriage slipped, and it struck twice
weave = .5 + .5 * np.sin(x * 2.1) * np.sin(y * 2.1); fine = noise(h, w, 2) * .55 + noise(h, w, 5) * .45; dry = fbm(h, w, 60) # ribbon cloth, and where it has no ink left
edge_ = blur(ink, (2, 3)); body = ss(.34, .60, ink * .72 + edge_ * .28 + .30 * (fine - .5)) # letters fatten and fray
tone = np.clip(ink * (.72 + .38 * fine) * (.86 + .14 * weave), 0, 1) * (1 - .62 * ss(.52, .74, dry * .7 + fine * .3)); spots = 1 - .8 * ss(.76, .84, fine)
a = body * tone * spots; a = np.maximum(a, ghost * ss(.35, .7, fine) * (1 - body)); a = np.where(a < .02, 0, np.clip(a, 0, 1))
rgb = np.ones((h, w, 3), np.float32) * np.array([.86, .855, .82]); sheet(rgb, a, A + '/logo.webp'); print('TYPE OK', w, h)
