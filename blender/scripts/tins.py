"""The miners' tinned food: soldered tins with rolled rims, dents, rust and what the damp has left of their paper labels.
blender -b --factory-startup --python tins.py -- <blenderDir> <tmpDir> [preview.png]  ->  props/tins.glb"""
import bpy, sys, ast, os, math, random, numpy as np
from mathutils import Vector, Matrix
ARG = sys.argv[sys.argv.index('--') + 1:]; R, T = ARG[:2]
rng = np.random.default_rng(23); random.seed(23)
exec('\n'.join(ast.unparse(n) for n in ast.parse(open(R + '/scripts/signs.py', encoding='utf8').read()).body if isinstance(n, ast.FunctionDef) and n.name in ('load', 'fit', 'noise', 'fbm', 'ss', 'lettering')))
words = [lettering([(a, .40, .40, .86), (b, .15, .74, .7)], 512, 256, 'ROCKB.TTF') for a, b in (('TOMATOES', 'EXTRA QUALITY'), ('PEACHES', 'IN HEAVY SYRUP'))]
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
rusty = load(R + '/textures/rust_color.jpg')
W_, H_, B = 1024, 1536, 384 # three sides, each unrolled across the sheet, then lid, base and inside along the bottom
C = np.zeros((H_, W_, 3)); G = np.ones((H_, W_))
def over(c, to, k): return c * (1 - k[..., None]) + np.asarray(to) * k[..., None]
def metal(h, w, amount, edge):
    m = np.array([.47, .45, .41]) * (.72 + .5 * fbm(h, w, 60))[..., None]; m = over(m, (.33, .30, .24), .7 * ss(.45, .75, fbm(h, w, 110))) # tin gone grey, then brown
    q = fbm(h, w, 90) + .16 * (noise(h, w, 7) - .5) + edge; th = 1 - amount; halo = ss(th - .14, th, q); k = ss(th, th + .035, q); r = fit(rusty, h, w, 1.7, rng.integers(900), rng.integers(900)) * np.array([1.0, .92, .86]) * (.62 + .55 * fbm(h, w, 34))[..., None]
    m = over(m, (.36, .22, .12), .6 * halo); m = m * (1 - k[..., None]) + r * k[..., None]; m = over(m, (.07, .05, .04), .85 * ss(.60, .70, fbm(h, w, 26)) * k) # eaten through to black
    return m, np.clip(.48 + .45 * np.maximum(k, .5 * halo) + .12 * (noise(h, w, 9) - .5), .3, 1)
y, x = np.mgrid[0:B, 0:W_].astype(float); rimmed = np.exp(-y / 16) + np.exp(-(B - 1 - y) / 16)
for v, (amount, hue) in enumerate(((.40, (.50, .17, .12)), (.47, (.55, .40, .17)), (.74, None))):
    c, g = metal(B, W_, amount, .30 * rimmed + .12 * np.exp(-(B - y) / 90))
    if hue: # a printed label, brown with age, hanging on where the glue was
        lab = np.array([.62, .53, .37]) * np.ones((B, W_, 1)); band = ((y > 62) & (y < 96)) | ((y > 288) & (y < 322)); lab = over(lab, hue, .8 * band.astype(float)); face = np.zeros((B, W_)); face[92:300, 180:596] = fit(words[v], 208, 416, 256 / 208); lab = over(lab, np.array(hue) * .75, .85 * face)
        lab *= (.55 + .65 * fbm(B, W_, 70))[..., None]; lab = over(lab, (.20, .13, .07), .75 * ss(.50, .74, fbm(B, W_, 120))); lab = over(lab, (.10, .09, .06), .6 * ss(.60, .72, fbm(B, W_, 22))) # water stains, then mould
        away = fbm(B, W_, 130) + .10 * (noise(B, W_, 11) - .5) + .9 * np.maximum(0, .16 - np.minimum(y - 30, 354 - y) / 220) + (.10 if v else 0) + .22 * ss(600, 860, x); on = ss(.605, .595, away) * (y > 30) * (y < 354); torn = ss(.56, .595, away) * on
        lab = over(lab, (.60, .54, .42), .6 * torn); shade = np.clip(np.roll(on, (3, 3), (0, 1)) - on, 0, 1); c *= (1 - .55 * shade)[..., None]; c = c * (1 - on[..., None]) + lab * on[..., None]; g = g * (1 - on) + .95 * on
    runs = ss(.55, .8, noise(1, W_, 13)[0])[None] * ss(0, 60, y) * np.exp(-y / 150); c = over(c, (.27, .13, .06), .6 * runs)
    c = over(c, (.13, .10, .07), .75 * np.exp(-(B - 1 - y) / 34)); c = over(c, (.42, .39, .34), .55 * np.exp(-((np.minimum(x, W_ - x)) / 5) ** 2) * (1 - .6 * fbm(B, W_, 30))) # dirt round the foot; the soldered seam
    C[v * B:(v + 1) * B] = c; G[v * B:(v + 1) * B] = g
n = 341; yy, xx = np.mgrid[0:n, 0:n]; rad = np.hypot(xx - n / 2, yy - n / 2) / (n / 2)
for i, a in enumerate((.50, .66, .92)):
    c, g = metal(n, n, a, .25 * ss(.72, .95, rad)); 
    if i == 0: d = .75 * ss(.40, .62, fbm(n, n, 70)); c = over(c, (.33, .28, .21), d); g = np.maximum(g, d + .2) # dust lying on the lid
    if i == 2: c = over(c, (.05, .035, .025), .55 + .3 * fbm(n, n, 50))
    C[3 * B:3 * B + n, i * n:(i + 1) * n] = c; G[3 * B:3 * B + n, i * n:(i + 1) * n] = np.clip(g, 0, 1)
mat = bpy.data.materials.new('Tinplate'); mat.use_nodes = True; t = mat.node_tree; bs = next(q for q in t.nodes if q.type == 'BSDF_PRINCIPLED')
for nme, a, cs in (('tins_col', C, 'sRGB'), ('tins_orm', np.dstack([np.ones_like(G), G, np.zeros_like(G)]), 'Non-Color')):
    im = bpy.data.images.new(nme, W_, H_, alpha=False); im.colorspace_settings.name = cs; im.pixels.foreach_set(np.dstack([np.clip(a, 0, 1), np.ones((H_, W_))]).astype(np.float32)[::-1].ravel()); im.update()
    if cs != 'sRGB': im.scale(W_ // 2, H_ // 2)
    im.pack(); k = t.nodes.new('ShaderNodeTexImage'); k.image = im
    if cs == 'sRGB': t.links.new(k.outputs[0], bs.inputs['Base Color'])
    else: z = t.nodes.new('ShaderNodeSeparateColor'); t.links.new(k.outputs[0], z.inputs[0]); t.links.new(z.outputs['Green'], bs.inputs['Roughness'])
N = 28; TOP = .105; side = lambda v, u, z: (u, 1 - (v + 1 - np.clip(z / TOP, .004, .996)) * B / H_); disc = lambda i, px, py: ((i + .5 + px / .046 * .5) * n / W_, 1 - (3 * B + n * (.5 - py / .046 * .5)) / H_)
def tin(name, v, dents, opened=False):
    P = [(0, .002, 1), (.038, .002, 1), (.0400, 0, 1), (.0443, 0, 's'), (.0449, .0022, 's'), (.0432, .0042, 's')] + [(.0430, z, 's') for z in np.linspace(.012, .093, 8)] + [(.0432, .1008, 's'), (.0449, .1028, 's'), (.0443, .1050, 's'), (.0400, .1050, 0)]
    P += [(.0392, .1000, 2), (.0405, .060, 2), (.0405, .016, 2), (0, .012, 2)] if opened else [(.0385, .1020, 0), (.0310, .1020, 0), (.0295, .1008, 0), (.0275, .1020, 0), (0, .1022, 0)]
    vs, fs, uv = [], [], []
    for r, z, _ in P:
        for k in range(N):
            a = k / N * math.tau; rr = r
            for da, dz, dep, wid in dents: q = (a - da + math.pi) % math.tau - math.pi; rr -= dep * math.exp(-(q / wid) ** 2 - ((z - dz) / (.6 * wid * .043)) ** 2) * (r / .043) ** 2
            vs.append((rr * math.cos(a), rr * math.sin(a), z))
    for i in range(len(P) - 1):
        kind = P[i + 1][2] if P[i][2] == 's' and P[i + 1][2] != 's' else P[i][2]
        for k in range(N):
            q = [(i, k), (i, k + 1), (i + 1, k + 1), (i + 1, k)]; q = [e for j, e in enumerate(q) if not (P[e[0]][0] == 0 and j in (1, 2) and False)]; fs.append([a * N + b % N for a, b in q])
            uv.append([side(v, b / N, P[a][1]) if kind == 's' else disc(kind, *vs[a * N + b % N][:2]) for a, b in q])
    if opened: # hacked round with a knife, and the lid bent back
        o = len(vs); jag = [.0365 + random.uniform(-.0028, .0022) for _ in range(N)]; X = Matrix.Translation((-.034, 0, .1035)) @ Matrix.Rotation(math.radians(-68), 4, 'Y')
        ring = lambda s: [X @ Vector((.034 + jag[k] * s * math.cos(k / N * math.tau), jag[k] * s * math.sin(k / N * math.tau), .010 * ((s * math.cos(k / N * math.tau) + 1) / 2) ** 2)) for k in range(N)]
        for s in (0, .55, 1): vs += [tuple(p) for p in ring(s)]
        for s0, s1, r0, r1 in ((0, 1, 0, .55), (1, 2, .55, 1)):
            for k in range(N): e = [(s0, k, r0), (s1, k, r1), (s1, k + 1, r1), (s0, k + 1, r0)]; fs.append([o + a * N + b % N for a, b, _ in e]); uv.append([disc(0, jag[b % N] * r * math.cos(b / N * math.tau), jag[b % N] * r * math.sin(b / N * math.tau)) for _, b, r in e])
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); d = me.uv_layers.new(name='UVMap').data
    for p, q in zip(me.polygons, uv):
        for l, w in zip(p.loop_indices, q): d[l].uv = w
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free()
    me.materials.append(mat); me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=math.radians(42)); o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); me.calc_loop_triangles(); print('TIN', name, len(me.loop_triangles)); return o
obs = [tin('WTin_0', 0, [(2.6, .035, .005, .5), (5.1, .08, .003, .35)]), tin('WTin_1', 1, [(.9, .06, .004, .45)]), tin('WTin_2', 2, [(1.6, .07, .009, .55), (4.2, .03, .006, .5)]), tin('WTin_3', 1, [(3.6, .05, .005, .5)], True)]
bpy.ops.object.select_all(action='SELECT'); OUT = R + '/props/tins.glb'
bpy.ops.export_scene.gltf(filepath=OUT, use_selection=True, export_format='GLB', export_yup=True, export_image_format='WEBP', export_image_quality=88, export_animations=False); print('TINS OK', round(os.path.getsize(OUT) / 1e3), 'KB')
if len(ARG) > 2:
    for i, o in enumerate(obs): o.location.x = .12 * i; o.rotation_euler.z = (2.3, 2.5, .5, 2.0)[i]
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); cam.data.lens = 60; cam.location = (.18, -.72, .34); cam.rotation_euler = (math.radians(69), 0, 0); scn.collection.objects.link(cam); scn.camera = cam
    l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = 7; l.data.size = .3; l.location = (-.3, -.7, .7); l.rotation_euler = (.75, 0, -.5); scn.collection.objects.link(l)
    scn.world = bpy.data.worlds.new('w'); scn.world.color = (.05, .05, .05); scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.render.resolution_x, scn.render.resolution_y = 1200, 600; scn.view_settings.view_transform = 'AgX'; scn.render.image_settings.file_format = 'PNG'; scn.render.filepath = ARG[2]; bpy.ops.render.render(write_still=True)
