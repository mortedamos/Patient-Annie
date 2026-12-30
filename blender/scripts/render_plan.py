"""Cutaway overview: roof removed, evenly lit. blender -b deep.blend --python render_plan.py -- <out.jpg>"""
import bpy, bmesh, sys, math
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:]; OUT=A[0]; WK='Works' in bpy.data.objects; s=bpy.context.scene
for n,z in(('Tunnel',1.75),('Deep',None))+((('Works',1.9),) if WK else ()):
    m=bpy.data.objects[n].data; bm=bmesh.new(); bm.from_mesh(m); kill=[]
    for f in bm.faces:
        c=f.calc_center_median(); lim=z or (1.75 if c.y<24 else .62 if c.y<28.2 else 1.75)
        if c.z>lim: kill.append(f)
    bmesh.ops.delete(bm,geom=kill,context='FACES'); bm.to_mesh(m); bm.free()
s.render.engine='CYCLES'; s.cycles.samples=64; s.cycles.use_denoising=True
try:
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); s.cycles.device='GPU'
    for d in pr.devices: d.use=d.type=='OPTIX'
except Exception as e: print(e)
w=bpy.data.worlds.new('W'); s.world=w; w.use_nodes=True
for n in w.node_tree.nodes:
    if n.type=='BACKGROUND': n.inputs[0].default_value=(.8,.9,1,1); n.inputs[1].default_value=1.1
l=bpy.data.lights.new('S','SUN'); l.energy=4; l.angle=.1; o=bpy.data.objects.new('S',l); s.collection.objects.link(o); o.rotation_euler=(.5,.35,0)
c=bpy.data.cameras.new('C'); c.type='ORTHO'; c.ortho_scale=44 if WK else 26; co=bpy.data.objects.new('C',c); s.collection.objects.link(co); s.camera=co; t=Vector((8.6,43.5,0) if WK else (5.2,29.4,0)); d=Vector((.42,-.42,1)).normalized(); co.location=t+d*40; co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
s.render.resolution_x=1600; s.render.resolution_y=1100; s.view_settings.view_transform='AgX'; s.render.film_transparent=False; s.render.image_settings.file_format='JPEG'; s.render.filepath=OUT; bpy.ops.render.render(write_still=True); print('PLAN OK')
