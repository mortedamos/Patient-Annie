"""The title: worn paint in the mine's own lettering. The A of ANNIE is a timbered entrance, and there is room in it for eyes.
blender -b --factory-startup --python logo.py -- <blender folder> <game assets folder>"""
import bpy, sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); src = open(HERE + '/signs.py', encoding='utf8').read(); exec(src[:src.index('# ---------- the plate')]) # the same noise, wear and image helpers

def strokes(items, w, h):
    """items: ('t', words, x, baseline, cap height, width or None) or ('p', [points]); in pixels, y up. White on black; also returns the right edge of each."""
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; f = bpy.data.fonts.load('C:/Windows/Fonts/ROCKB.TTF'); m = bpy.data.materials.new('w'); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); e = n.nodes.new('ShaderNodeEmission'); o = n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(e.outputs[0], o.inputs[0])
    for it in items:
        if it[0] == 't':
            _, words, x, b, cap, wide = it; c = bpy.data.curves.new('t', 'FONT'); c.body = words; c.font = f; c.size = 100; c.offset = .9; c.materials.append(m); t = bpy.data.objects.new('t', c); s.collection.objects.link(t); bpy.context.view_layer.update(); lo = [min(v[i] for v in t.bound_box) for i in (0, 1)]; k = cap / t.dimensions.y; kx = wide / t.dimensions.x if wide else k; t.scale = (kx, k, 1); t.location = (x - lo[0] * kx, b - lo[1] * k, 0)
        else:
            me = bpy.data.meshes.new('p'); me.from_pydata([(a, b, 0) for a, b in it[1]], [], [list(range(len(it[1])))]); me.materials.append(m); s.collection.objects.link(bpy.data.objects.new('p', me))
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = max(w, h); k = bpy.data.objects.new('c', cam); k.location = (w / 2, h / 2, 50); s.collection.objects.link(k); s.camera = k; s.world = bpy.data.worlds.new('w'); s.world.color = (0, 0, 0)
    s.render.engine = 'CYCLES'; s.cycles.samples = 16; s.cycles.use_denoising = False; s.render.resolution_x, s.render.resolution_y = w, h; s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'PNG'; s.render.filepath = T + '/t.png'; bpy.ops.render.render(write_still=True); return ss(.12, .95, load(T + '/t.png')[..., 0])

def portal(x, b, H, W): # a timber set: two posts leaning in, a cap laid over them, a brace across
    q = lambda *p: ('p', [(x + a * W, b + c * H) for a, c in p]); th = .20
    return [q((-.02, 0), (-.02 + th, .012), (.17 + th, .84), (.17, .84)), q((1.02 - th, 0), (1.02, -.008), (.84, .84), (.84 - th, .84)), q((.015, .80), (.985, .83), (.98, 1.015), (.01, .985)), q((.13, .27), (.88, .225), (.885, .355), (.13, .40))]

def finish(t, w, h, name):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); inside = t
    for r in (3, 5): inside = sum(np.roll(inside, (i, j), (0, 1)) for i in range(-r, r + 1, 2) for j in range(-r, r + 1, 2)) / (r + 1) ** 2
    rim = t * (1 - inside) * 1.5 * noise(h, w, 24)
    grain = np.repeat(noise(h, w // 70 + 2, 3)[:, :], 70, 1)[:, :w] * .5 + fbm(h, w, 14) * .5; big = fbm(h, w, 190); wear = big * .62 + grain * .30 + .30 * rim
    keep = 1 - ss(.575, .635, wear); scrape = np.ones((h, w), np.float32)
    for _ in range(13): a, c, l, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(60, 330), rng.uniform(-.35, .35); d = np.abs((y - c) - (x - a) * r); scrape *= 1 - .75 * ((x > a) & (x < a + l)) * np.exp(-(d / rng.uniform(.8, 2.0)) ** 2)
    old = t * .30; paint = t * keep * scrape; halo = ss(.47, .60, wear)[..., None]
    col = np.array([.90, .86, .76]) * (1 - .16 * ss(.35, .75, fbm(h, w, 90)))[..., None]; col = col * (1 - .75 * halo * np.array([.28, .62, .86])); rust = fit(load(R + '/textures/rust_color.jpg'), h, w, 1.5) * 1.15
    a = np.maximum(old * (1 + ss(.5, .7, wear)), paint); rgb = np.where(a[..., None] > 0, (rust * (a - paint)[..., None] + col * paint[..., None]) / np.maximum(a, 1e-4)[..., None], col)
    low = np.array([np.max(np.where(t[:, i] > .5, np.arange(h), 0)) for i in range(w)]) # rust that has run out of the feet of the letters
    for _ in range(60):
        c = int(rng.uniform(20, w - 20))
        if low[c] < h * .5 or rng.random() < .72: continue
        wd, ln = rng.uniform(1.2, 3.4), rng.uniform(18, .16 * h); s = np.exp(-((x - c - 1.5 * np.sin(y / 19)) / wd) ** 2) * (y > low[c] - 4) * np.exp(-np.maximum(y - low[c], 0) / ln) * .62 * (1 - t); rgb = np.where((s > a)[..., None], np.array([.34, .15, .06]), rgb); a = np.maximum(a, s)
    rgb *= (1 - .28 * ss(.35, 1, y / h))[..., None]; sheet(rgb, a, A + f'/{name}.webp')

def where(x, b, H, W, w, h): print('EYES', *(f'{100 * v:.2f}%' for v in ((x + .5 * W) / w, 1 - (b + .60 * H) / h, .34 * W / w)))
# stacked, for most screens
w, h, m = 1200, 640, 26; top = 214; H = 290; W = 292; b = 58
finish(strokes([('t', 'PATIENT', m, h - 20 - top, top, w - 2 * m)] + portal(m + 14, b, H, W) + [('t', 'NNIE', m + W + 44, b, H, w - 2 * m - W - 44)], w, h), w, h, 'logo'); where(m + 14, b, H, W, w, h)
# in one line, for a phone on its side
w, h, m = 1500, 210, 14; H = 140; W = 148; b = 50; g = 742
finish(strokes([('t', 'PATIENT', m, b, H, 640)] + portal(g, b, H, W) + [('t', 'NNIE', g + W + 20, b, H, w - m - g - W - 20)], w, h), w, h, 'logo_wide'); where(g, b, H, W, w, h); print('LOGO OK')
