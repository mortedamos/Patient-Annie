"""The other title: the name clawed into the dark, and she is standing in it as the I of ANNIE.
blender -b --factory-startup --python logo_dread.py -- <blender folder> <output folder>"""
import bpy, sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); src = open(HERE + '/signs.py', encoding='utf8').read(); exec(src[:src.index('# ---------- the plate')])
rng = np.random.default_rng(1879)
# letters as the strokes a hand would make: x in cap heights, y up from the foot
L = {'P': (.40, [[(0, 1.02), (.01, -.03)], [(-.05, .97), (.22, .96), (.33, .90), (.385, .80), (.37, .67), (.28, .56), (.14, .50), (.0, .47)]]),
     'A': (.50, [[(.27, 1.05), (-.02, -.04)], [(.24, 1.0), (.51, -.02)], [(.04, .33), (.47, .29)]]),
     'T': (.48, [[(-.04, .95), (.52, 1.0)], [(.25, 1.0), (.23, -.08)]]),
     'I': (.10, [[(.05, 1.03), (.04, -.03)]]),
     'E': (.36, [[(.01, 1.0), (.0, .0)], [(-.03, .98), (.38, 1.01)], [(.0, .53), (.30, .50)], [(-.02, .02), (.40, -.02)]]),
     'N': (.46, [[(.0, -.05), (.01, 1.0)], [(.0, 1.02), (.45, -.02)], [(.45, -.01), (.46, 1.06)]])}
def line(m, pts, wid):
    for (x0, y0), (x1, y1), a, b in zip(pts, pts[1:], wid, wid[1:]):
        r = max(a, b) + 2; X0, X1 = int(max(0, min(x0, x1) - r)), int(min(m.shape[1], max(x0, x1) + r + 1)); Y0, Y1 = int(max(0, min(y0, y1) - r)), int(min(m.shape[0], max(y0, y1) + r + 1))
        if X1 <= X0 or Y1 <= Y0: continue
        yy, xx = np.mgrid[Y0:Y1, X0:X1]; dx, dy = x1 - x0, y1 - y0; s = np.clip(((xx - x0) * dx + (yy - y0) * dy) / (dx * dx + dy * dy + 1e-6), 0, 1); d = np.hypot(xx - x0 - s * dx, yy - y0 - s * dy); m[Y0:Y1, X0:X1] = np.maximum(m[Y0:Y1, X0:X1], np.clip(a + (b - a) * s + .5 - d, 0, 1))
def resample(p, step):
    p = np.array(p, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; n = max(4, int(d[-1] / step)); t = np.linspace(0, d[-1], n); return np.c_[np.interp(t, d, p[:, 0]), np.interp(t, d, p[:, 1])]
def wander(n, every, amp): k = max(2, n // every + 2); return np.interp(np.linspace(0, k - 1, n), np.arange(k), rng.normal(0, amp, k))
def claw(m, thin, pts, H): # one pull of the hand: a deep gouge, and the other fingers beside it
    c = resample(pts, 3); c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4; n = len(c); g = np.gradient(c, axis=0); g /= np.hypot(*g.T)[:, None] + 1e-6; q = np.c_[-g[:, 1], g[:, 0]]; s = np.linspace(0, 1, n)
    for k in range(34):
        f = rng.normal(0, 1); f = np.clip(f, -2.1, 2.1); core = abs(f) < 1.25; off = f * .0215; w = rng.uniform(.0014, .0050) if core else rng.uniform(.0009, .0022)
        a, b = int(n * rng.uniform(0, .05 if k < 12 else .45)), int(n * (rng.uniform(.93, 1.0) if k < 12 else rng.uniform(.5, 1.0)))
        if b - a < 8: continue
        o = off * H * np.linspace(rng.uniform(.6, 1.5), rng.uniform(.3, 1.3), n) + wander(n, 22, .0035 * H) + wander(n, 5, .0010 * H); u = np.linspace(0, 1, b - a)
        line(m if core else thin, (c + q * o[:, None])[a:b], np.maximum(.25, w * H * np.minimum(1, u / .06 + .1) * (1 - u ** 3) * (1 + wander(b - a, 7, .22))))
def her(m, x, foot, H): # where the I should be
    P = lambda a, b: (x + a * H, foot - b * H); limb = lambda pts, wd: line(m, resample([P(*p) for p in pts], 3), np.interp(np.linspace(0, 1, len(resample([P(*p) for p in pts], 3))), np.linspace(0, 1, len(wd)), wd) * H)
    limb([(.012, .985), (.018, .945), (.016, .905)], [.030, .037, .020]); limb([(.012, .90), (.002, .83)], [.013, .015]) # the head, hung to one side
    limb([(-.050, .815), (.0, .835), (.052, .822)], [.016, .020, .015]); limb([(.0, .82), (.0, .68), (-.002, .57), (.0, .50)], [.042, .036, .021, .029])
    limb([(-.056, .81), (-.072, .62), (-.064, .44), (-.070, .33)], [.014, .0085, .008, .006]); limb([(.056, .815), (.074, .62), (.068, .43), (.076, .31)], [.013, .0085, .008, .006])
    for a, sgn in [(-.070, -1), (.076, 1)]:
        for k in range(4): limb([(a, .335), (a + sgn * (.008 - .007 * k), .28), (a + sgn * (.010 - .009 * k), .215 + .012 * abs(k - 1))], [.0042, .0032, .0012])
    for a, b, c in [(-.030, -.050, -.058), (-.012, -.020, -.026), (.012, .018, .020), (.032, .050, .060)]: limb([(a * .7, .60), (b * .8, .34), (c, .0)], [.022, .022, .020]) # a gown, hanging straight
    for k in range(46): # her hair, long and wet, parted over the face
        s = -1 if k % 2 else 1; o = rng.uniform(.0, 1); limb([(.012 + s * .006, 1.012), (.013 + s * (.026 + .010 * o), .975), (.012 + s * (.030 + .014 * o), .92), (.004 + s * (.030 + .030 * o), .84), (s * (.026 + .036 * o) + rng.normal(0, .004), rng.uniform(.56, .74))], [.004, .0048, .0042, .0034, .0008])
def word(m, thin, t, x, foot, H, gap, man=None):
    out = None
    for i, ch in enumerate(t):
        k = H * rng.uniform(.95, 1.07); dy = rng.uniform(-.022, .022) * H; lean = rng.uniform(-.035, .035)
        if i == man: out = (x + .125 * H, foot + .01 * H); her(m[1], *out, H * 1.03); x += .25 * H + gap; continue
        for st in L[ch][1]: claw(m[0], thin, [(x + (a + lean * b) * k, foot + dy - b * k) for a, b in st], H)
        x += L[ch][0] * k + gap
    return x, out
def blur(a, rs):
    for r in rs: a = sum(np.roll(a, (i, j), (0, 1)) for i in (-r, 0, r) for j in (-r, 0, r)) / 9
    return a
def finish(gouge, man, thin, w, h, name, eyes, H):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); grit = noise(h, w, 2) * .5 + noise(h, w, 4) * .5; big = fbm(h, w, 170)
    ex, ey = eyes; pool = np.exp(-(((x - ex + .10 * w) / (.52 * w)) ** 2 + ((y - ey) / (.60 * h)) ** 2)); pool = .13 + 1.0 * pool ** 1.5 * (.62 + .75 * big) # one weak light, and it is on her
    skip = 1 - .9 * ss(.56, .70, grit * .6 + fbm(h, w, 26) * .4); g = gouge * skip; t = thin * .55 * ss(.35, .6, fbm(h, w, 50))
    lip = np.clip(gouge - np.roll(gouge, (2, 2), (0, 1)), 0, 1) # raw edge of the cut, towards the light
    val = np.clip((.56 + .42 * lip + .30 * (grit - .5)) * pool * 1.2, 0, 1); rgb = val[..., None] * np.array([1.0, .955, .86])
    old = .8 * ss(.60, .78, fbm(h, w, 120) + .17 * np.exp(-((x - ex) / (.20 * w)) ** 2)) ; rgb = rgb * (1 - old[..., None] * np.array([.50, .82, .88])) # something dried in the cuts nearest her
    a = np.maximum(g, t)
    acc = np.zeros(w, np.float32); run = np.zeros((h, w), np.float32); fall = .93 + .066 * noise(1, w, 1)[0] ** 1.5; src_ = gouge * old * (noise(1, w, 3) > .66)
    for i in range(h): acc = np.maximum(acc * fall, src_[i]); run[i] = acc
    run = blur(run, (1,)) * (1 - a) * .75; rgb = (rgb * a[..., None] + np.array([.13, .022, .014]) * run[..., None] * pool[..., None] * 1.5) / np.maximum(a + run, 1e-4)[..., None]; a = np.clip(a + run, 0, 1)
    dust = blur(gouge, (3, 9, 22)) * .30 * (.5 + big) * pool * (1 - a); rgb = (rgb * a[..., None] + np.array([.36, .33, .28]) * dust[..., None]) / np.maximum(a + dust, 1e-4)[..., None]; a = np.clip(a + dust, 0, 1)
    # her: a body only where the light catches an edge of it, and nothing at all below the knee
    body = np.clip(blur(man, (1,)), 0, 1); soft_ = blur(man, (2, 4, 5)); edge_ = np.clip(body - np.roll(soft_, (0, 5), (0, 1)), 0, 1); sink = 1 - ss(.22, .84, (y - ey) / H)
    b = np.clip(.028 + .80 * edge_ ** 1.15 + .05 * (grit - .5), 0, 1) * sink * (.6 + .6 * fbm(h, w, 40)); keep = 1 - body; rgb = rgb * keep[..., None] + (b[..., None] * np.array([1.0, .93, .82])) * body[..., None]; a = np.maximum(a * keep, body * np.clip(sink * 1.4, 0, 1))
    for s in (-1, 1):
        d = np.hypot(x - ex - s * .0125 * H, (y - ey - s * .0035 * H)); rgb *= (1 - .9 * np.exp(-(d / (.0095 * H)) ** 2) * body)[..., None]; p = (np.exp(-(d / max(1.0, .0028 * H)) ** 2) + .16 * np.exp(-(d / (.011 * H)) ** 2))[..., None]; rgb = rgb * (1 - np.minimum(p, 1)) + np.array([.93, .97, .78]) * np.minimum(p, 1)
    fade = ss(0, 26, np.minimum(np.minimum(x, w - x), np.minimum(y, h - y))); sheet(rgb, a * fade, A + f'/{name}.webp'); print('DREAD', name, f'{100 * ex / w:.1f}% {100 * ey / h:.1f}%')
def make(w, h, name, words):
    m = [np.zeros((h, w), np.float32), np.zeros((h, w), np.float32)]; thin = np.zeros((h, w), np.float32); who = None
    for t, x, foot, H, gap, man in words:
        end, o = word(m, thin, t, x, foot, H, gap, man); print('END', t, end)
        if o: who = o; HH = H * 1.03
    finish(np.clip(m[0], 0, 1), np.clip(m[1], 0, 1), thin, w, h, name, (who[0] + .018 * HH, who[1] - .952 * HH), HH)
make(1200, 900, 'dread', [('PATIENT', 96, 330, 270, 38, None), ('ANNIE', 60, 800, 410, 52, 3)])
make(1700, 330, 'dread_wide', [('PATIENT', 50, 275, 212, 26, None), ('ANNIE', 945, 275, 222, 30, 3)])
