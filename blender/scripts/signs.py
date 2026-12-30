"""The mine's name: a rusted enamel plate for underground, and a painted board wired to the gate in the entrance photo.
blender -b --factory-startup --python signs.py -- <blender folder> <game assets folder>"""
import bpy, sys, os, tempfile, numpy as np
R, A = sys.argv[sys.argv.index('--') + 1:][:2]; T = tempfile.mkdtemp(); rng = np.random.default_rng(1887)

def load(p):
    i = bpy.data.images.load(p); i.colorspace_settings.name = 'Non-Color'; w, h = i.size; a = np.empty(w * h * 4, np.float32); i.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1, :, :3].copy()
def save(a, p, q=90):
    h, w = a.shape[:2]; i = bpy.data.images.new('o', w, h); i.colorspace_settings.name = 'Non-Color'; b = np.ones((h, w, 4), np.float32); b[..., :3] = np.clip(a, 0, 1); i.pixels.foreach_set(b[::-1].ravel()); s = bpy.context.scene; s.render.image_settings.quality = q; i.filepath_raw = p; i.file_format = 'JPEG'; i.save(quality=q)
def fit(a, h, w, zoom=1.0, oy=0, ox=0):
    y = (np.arange(h) * zoom + oy).astype(int) % a.shape[0]; x = (np.arange(w) * zoom + ox).astype(int) % a.shape[1]; return a[y][:, x]
def noise(h, w, cell):
    g = rng.random((h // cell + 3, w // cell + 3)); y = np.arange(h) / cell; x = np.arange(w) / cell; i, j = y.astype(int), x.astype(int); f, k = y - i, x - j; f, k = (f * f * (3 - 2 * f))[:, None], (k * k * (3 - 2 * k))[None]
    return g[i][:, j] * (1 - f) * (1 - k) + g[i + 1][:, j] * f * (1 - k) + g[i][:, j + 1] * (1 - f) * k + g[i + 1][:, j + 1] * f * k
def fbm(h, w, c): return sum(noise(h, w, max(2, c >> i)) * .5 ** i for i in range(5)) / 1.9375
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def lettering(rows, w, h, font):
    """rows: words, height of the line and middle of the line as fractions of the plate, widest it may run. White on black."""
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; f = bpy.data.fonts.load('C:/Windows/Fonts/' + font); m = bpy.data.materials.new('w'); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); e = n.nodes.new('ShaderNodeEmission'); o = n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(e.outputs[0], o.inputs[0]); asp = h / w
    for words, size, mid, wide in rows:
        c = bpy.data.curves.new('t', 'FONT'); c.body = words; c.font = f; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.space_character = 1.06; c.size = size * asp * 1.4; c.materials.append(m); t = bpy.data.objects.new('t', c); s.collection.objects.link(t); bpy.context.view_layer.update(); k = min(1, wide / t.dimensions.x); t.scale = (k, max(k, .82), 1); t.location = (0, (.5 - mid) * asp, 0)
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = 1; k = bpy.data.objects.new('c', cam); k.location = (0, 0, 2); s.collection.objects.link(k); s.camera = k; s.world = bpy.data.worlds.new('w'); s.world.color = (0, 0, 0)
    s.render.engine = 'CYCLES'; s.cycles.samples = 16; s.cycles.use_denoising = False; s.render.resolution_x, s.render.resolution_y = w, h; s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'PNG'; s.render.filepath = T + '/t.png'; bpy.ops.render.render(write_still=True); return load(T + '/t.png')[..., 0]

def soft_ink(a): return sum(np.roll(a, (i, j), (0, 1)) for i in (-6, 0, 6) for j in (-6, 0, 6)) / 9
def sheet(a, al, p):
    h, w = al.shape; i = bpy.data.images.new('s', w, h, alpha=True); i.colorspace_settings.name = 'Non-Color'; i.alpha_mode = 'CHANNEL_PACKED'; i.pixels.foreach_set(np.dstack([np.clip(a, 0, 1), np.clip(al, 0, 1)]).astype(np.float32)[::-1].ravel()); i.filepath_raw = p; i.file_format = 'WEBP'; i.save(quality=88)
def edge(h, w): y, x = np.mgrid[0:h, 0:w]; return np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)).astype(np.float32)

# ---------- the plate: cream enamel, black letters, chipped to rusty iron from the edges and the nail holes inward
w, h = 1024, 320; t = lettering([('PATIENT ANNIE', .42, .37, .72), ('SAWATCH RANGE    EST. 1879', .17, .73, .72)], w, h, 'ROCKB.TTF')
E = edge(h, w); line = ((E > 15) & (E < 20)).astype(np.float32); ink = np.maximum(t, line); holes = [(34, 40), (w - 34, 40), (34, h - 40), (w - 34, h - 40)]; y, x = np.mgrid[0:h, 0:w]; D = np.min([np.hypot(x - a, y - b) for a, b in holes], axis=0)
grime = fbm(h, w, 160); enamel = np.array([.70, .66, .54]) * (1 - .38 * ss(.42, .72, grime))[..., None]; paint = enamel * (1 - ink[..., None]) + np.array([.055, .05, .05]) * ink[..., None]
rust = fit(load(R + '/textures/rust_color.jpg'), h, w, 1.3); wear = fbm(h, w, 90) + .55 * np.exp(-E / 16) + .5 * np.exp(-np.maximum(D - 8, 0) / 20) + .10 * fbm(h, w, 12); off = ss(.80, .86, wear)[..., None]; halo = ss(.66, .82, wear)[..., None]
runs = np.zeros((h, w), np.float32)
for a, b in holes[:2] + [(int(v), int(rng.uniform(30, 200))) for v in rng.uniform(60, w - 60, 9)]: wd = rng.uniform(3, 9); ln = rng.uniform(60, 200); runs = np.maximum(runs, np.exp(-((x - a - 3 * np.sin(y / 40)) / wd) ** 2) * (y > b) * np.exp(-np.maximum(y - b, 0) / ln) * .6)
p = paint * (1 - .55 * halo * np.array([.35, .75, 1.])); p = p * (1 - runs[..., None] * np.array([.35, .68, .88])); p = p * (1 - off) + rust * off * .8; was = rng.bit_generator.state # most of the enamel has let go since: islands of it are left, on iron that is itself going
wear = fbm(h, w, 130) * .75 + fbm(h, w, 30) * .25 + .40 * np.exp(-E / 34) + .45 * np.exp(-np.maximum(D - 8, 0) / 34); off = ss(.475, .515, wear)[..., None]; halo = ss(.36, .50, wear)[..., None]
iron = rust * (.45 + .75 * fbm(h, w, 60))[..., None]; pit = ss(.60, .72, noise(h, w, 7) * .5 + noise(h, w, 15) * .5); iron *= (1 - .45 * pit)[..., None]; iron *= 1 - .74 * ink[..., None] # the letters have stained what is under them
flake = np.clip(np.roll(off, (-2, -2), (0, 1)) - off, 0, 1) # a dark lip where the enamel stands proud
p = enamel * (1 - ink[..., None]) + np.array([.055, .05, .05]) * ink[..., None]; p = p * (1 - .80 * halo * np.array([.40, .74, .97])); p = p * (1 - runs[..., None] * np.array([.45, .78, .95])); p = p * (1 - .6 * flake); p = p * (1 - off) + iron * off * 1.2; p[D < 8] *= .12
gone = ss(.735, .755, fbm(h, w, 70) + .34 * np.exp(-E / 13)) * (1 - ss(.3, .6, soft_ink(ink))); p *= (1 - .55 * ss(.60, .74, fbm(h, w, 70) * 0 + gone))[..., None]; rng.bit_generator.state = was
sheet(p, 1 - gone, A + '/sign.webp')

# ---------- the board: two planks, more than a century in the weather. One wire has rusted through, so it hangs by the other
w, h = 1200, 330; t = lettering([('PATIENT ANNIE', .47, .31, .80), ('SAWATCH RANGE  EST. 1879', .25, .75, .84)], w, h, 'ROCKB.TTF')
y, x = np.mgrid[0:h, 0:w].astype(np.float32); seam = 171 + 4 * np.sin(x / 170) + 5 * (fbm(h, w, 80)[:1] - .5); top = y < seam
def grainy(cy, cx): # noise drawn out along the plank
    n = noise(h, w // cx + 2, cy); return n[:, np.minimum((x[0] / cx).astype(int), n.shape[1] - 1)] * (1 - (x[0] / cx) % 1) + n[:, np.minimum((x[0] / cx).astype(int) + 1, n.shape[1] - 1)] * ((x[0] / cx) % 1)
ridge = grainy(2, 60) * .55 + grainy(5, 130) * .33 + noise(h, w, 5) * .12; ridge = (ridge - ridge.mean()) / ridge.std()
stain = fbm(h, w, 220); wood = np.clip(.40 + .036 * ridge + .30 * (stain - .5), .03, .9)[..., None] * np.array([1.0, .985, .95]) # bleached silver, dark where the soft grain has washed out
wood = wood * (1 - .30 * ss(1.1, 2.4, -ridge))[..., None]; wood *= np.where(top, 1.0, .86)[..., None]
E = edge(h, w); damp = ss(.52, .74, fbm(h, w, 120) + .30 * np.exp(-(h - y) / 40)); wood *= (1 - .45 * damp)[..., None] * np.array([1, 1, 1])
peel = fbm(h, w, 60) + .10 * ridge - .22 * np.exp(-E / 45); coat = t * (.30 + .70 * ss(.24, .46, peel)) * (.45 + .55 * ss(-1.6, .2, ridge)); ghost = t * .55 # where the letters kept the sun off, the wood is a shade darker
board = wood * (1 - ghost[..., None]); board = board * (1 - .80 * coat[..., None]) + np.array([.80, .78, .71]) * .80 * coat[..., None]
for tone, at, seed in [((.42, .41, .26), .72, 0), ((.52, .55, .47), .70, 1)]: # lichen
    l = fbm(h, w, 74) * .88 + noise(h, w, 9) * .12; l = ss(at, at + .09, l + .08 * np.exp(-E / 60)); board = board * (1 - .75 * l[..., None]) + np.array(tone) * (.8 + .25 * noise(h, w, 4))[..., None] * .75 * l[..., None]
alpha = ss(2, 6, E + 16 * (fbm(h, w, 34) - .62)); hurt = np.ones((h, w), np.float32)
def crack(x0, x1, y0, wide, drift): # a split running in from the end of a plank
    global alpha, board
    k = np.clip((x - x0) / (x1 - x0), 0, 1); on = (x >= min(x0, x1)) & (x <= max(x0, x1)); c = y0 + drift * k + 3 * np.sin(x / 37 + y0) + 2 * np.sin(x / 11); d = np.abs(y - c); g = wide * (1 - k) ** .7; alpha = np.where(on & (d < g * .55), 0, alpha); board *= (1 - .8 * on * np.exp(-(d / (g + 1.2)) ** 2))[..., None]
crack(w, 760, 40, 8, -6); crack(0, 230, 150, 6, 6); crack(0, 420, 222, 7, -8); crack(w, 850, 286, 8, 6); crack(w, 930, 214, 5, 5); crack(0, 180, 60, 5, -4)
jag = 5 * np.sin(y / 17) + 26 * (grainy(5, 400) - .5) + 24 * (grainy(17, 400) - .5)
alpha *= np.where(top, 1, ss(0, 3, x - (30 + (y - 171) * .34 + jag))) # the low plank has lost its end, along the grain
alpha *= np.where(top, ss(0, 3, (w - 14 - np.maximum(0, 46 - y) * 1.5 + jag) - x), ss(0, 3, (w - 34 - (h - y) * .16 + jag) - x))
alpha *= 1 - ss(.70, .73, fbm(h, w, 40) + .30 * np.exp(-E / 10)) * (E < 30) # rot along the edges
alpha *= 1 - (np.abs(y - seam) < 2.2 + 5 * ss(500, w, x)).astype(np.float32) # and the two have drawn apart
board *= (1 - .75 * np.exp(-(np.maximum(0, np.abs(y - seam) - 4) / 5) ** 2))[..., None]
def rusty(a, b, r, run, eaten=0):
    global alpha, board
    d = np.hypot((x - a) * .8, y - b) * (1 + .35 * (noise(h, w, 13) - .5)); s = np.maximum(np.exp(-(d / (r * 3.0)) ** 2), .85 * np.exp(-((x - a - 4 * np.sin(y / 23)) / (r * .9)) ** 2) * (y > b) * np.exp(-np.maximum(y - b, 0) / run)); board = board * (1 - .80 * s[..., None] * np.array([.35, .72, .95])); board = np.where((d < r)[..., None], np.array([.13, .06, .035]), board)
    if eaten: alpha = np.where(d < eaten, 0, alpha)
for a, b in [(66, 40), (w - 90, 58), (60, 146), (w - 66, 150), (96, 206), (w - 84, 204), (110, 296), (w - 100, 300)]: rusty(a, b, 6.5, 40)
P1, P2 = (300, 30), (900, 34); rusty(*P1, 9, 90); rusty(*P2, 15, 150, 11) # the hole that still holds, and the one that has rusted right out
board *= (.45 + .55 * ss(0, 1, alpha))[..., None]

ph = load(R + '/source/entrance_photo.jpg'); H, V = ph.shape[1], ph.shape[0]
turn, K = np.radians(43), 322 / 1200; HANG = (266, 409)
def on(p): u, v = (p[0] - P1[0]) * K, (p[1] - P1[1]) * K * 1.03; s = 1 + .00016 * u; return HANG[0] + (u * np.cos(turn) - v * np.sin(turn)) * s, HANG[1] + (u * np.sin(turn) + v * np.cos(turn)) * s
quad = [on(p) for p in [(0, 0), (w, 0), (w, h), (0, h)]]
def homography(src, dst):
    M = []
    for (u, v), (a, b) in zip(src, dst): M += [[u, v, 1, 0, 0, 0, -a * u, -a * v, -a], [0, 0, 0, u, v, 1, -b * u, -b * v, -b]]
    return np.linalg.svd(np.array(M, float))[2][-1].reshape(3, 3)
def warp(im, q, sub=4):
    M = homography(q, [(0, 0), (w, 0), (w, h), (0, h)]); acc = 0
    for i in range(sub):
        for j in range(sub):
            Y, X = np.mgrid[0:V, 0:H] + np.array([(i + .5) / sub, (j + .5) / sub])[:, None, None]; u, v, k = np.tensordot(M, np.stack([X, Y, np.ones_like(X)]), 1); u, v = u / k, v / k; ok = (u >= 0) & (v >= 0) & (u < w) & (v < h); acc = acc + im[np.clip(v, 0, h - 1).astype(int), np.clip(u, 0, w - 1).astype(int)] * ok[..., None]
    return acc / sub ** 2
def soft(a, n):
    for ax in (0, 1): a = sum(np.roll(a, i, ax) for i in range(-n, n + 1)) / (2 * n + 1)
    return a
def wire(im, pts, r, col): # a rusty strand through the points
    Y, X = np.mgrid[0:V, 0:H] + .5; best = np.full((V, H), 99.)
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]): s = np.clip(((X - x0) * (x1 - x0) + (Y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2 + 1e-6), 0, 1); best = np.minimum(best, np.hypot(X - x0 - s * (x1 - x0), Y - y0 - s * (y1 - y0)))
    a = np.clip(r + .5 - best, 0, 1)[..., None]; return im * (1 - a) + np.array(col) * a
lit = board * np.array([1.62, 1.44, 1.17]); a3 = alpha[..., None] # the low sun the rest of the gate is standing in
layer = warp(np.dstack([lit * a3, alpha]), quad); shade = soft(warp(a3, [(a + 9, b + 8) for a, b in quad], 2), 2); side = warp(a3, [(a - 1.6, b + 2.6) for a, b in quad])
out = ph * (1 - .55 * shade); out = out * (1 - side) + np.array([.10, .075, .05]) * side; out = out * (1 - layer[..., 3:]) + layer[..., :3]
hx, hy = HANG; RW, DK = (.36, .19, .10), (.17, .085, .05)
for pts, c in [([(hx - 5, 374), (hx - 6, 384), (hx + 2, 396), (hx + 1, hy + 1)], DK), ([(hx + 4, 374), (hx + 5, 385), (hx - 3, 397), (hx, hy + 1)], RW), ([(hx - 6, 368), (hx - 1, 366), (hx + 5, 368), (hx + 5, 375)], RW)]: out = wire(out, pts, 1.15, c)
bx = 424 # what is left of the other: a loop on the bar, and a tail that ends in nothing
for pts, c in [([(bx - 5, 383), (bx - 5, 375), (bx, 372), (bx + 5, 375), (bx + 4, 385)], RW), ([(bx + 4, 385), (bx + 1, 393), (bx + 4, 400), (bx + 9, 404), (bx + 10, 409)], RW), ([(bx - 5, 383), (bx - 2, 391), (bx - 6, 397)], DK)]: out = wire(out, pts, .95, c)
qx, qy = on(P2); out = wire(out, [(qx - 1, qy + 1), (qx + 4, qy - 5), (qx + 10, qy - 6)], .9, RW) # and its other end, still in the hole
area = np.clip(layer[..., 3:] + side, 0, 1); out = np.clip(out + rng.normal(0, .014, out.shape) * area, 0, 1)
save(out, A + '/phone/entrance.jpg', 84); print('SIGNS OK')
