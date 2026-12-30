"""Flashlight test views. blender -b corridor.blend --python render.py -- <outdir> [view ...]"""
import bpy, sys, math
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; OUT=a[0]; want=a[1:]
s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.samples=48; c.use_denoising=True; c.max_bounces=5; c.volume_bounces=0; c.sample_clamp_indirect=3
try:
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
    for d in pr.devices: d.use=d.type=='OPTIX'
    c.device='GPU'; c.denoiser='OPTIX'
except Exception as e: print('GPU unavailable',e)
s.render.resolution_x=960; s.render.resolution_y=540; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=90
w=bpy.data.worlds.new('W'); s.world=w; w.use_nodes=True
for n in w.node_tree.nodes:
    if n.type=='BACKGROUND': n.inputs[1].default_value=0
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,11,1)); v=bpy.context.object; v.scale=(16,31,6); m=bpy.data.materials.new('Mist'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); p=nt.nodes.new('ShaderNodeVolumeScatter'); p.inputs['Density'].default_value=.011; p.inputs['Anisotropy'].default_value=.45; nt.links.new(p.outputs[0],o.inputs['Volume']); v.data.materials.append(m)
cam=bpy.data.objects.new('Cam',bpy.data.cameras.new('Cam')); s.collection.objects.link(cam); s.camera=cam; cam.data.lens=21; cam.data.clip_start=.03
def spot(e,ang,bl,col,r):
    l=bpy.data.lights.new('F','SPOT'); l.energy=e; l.spot_size=math.radians(ang); l.spot_blend=bl; l.color=col; l.shadow_soft_size=r; ob=bpy.data.objects.new('F',l); s.collection.objects.link(ob); return ob
L=[spot(950,34,.85,(1,.95,.86),.012),spot(230,92,1,(1,.93,.82),.012)]
V={'1_entry':((.02,.2,1.6),(.35,7,1.1)),'2_frames':((.25,3.0,1.6),(.35,8.2,1.25)),'3_tub':((-.35,7.9,1.6),(.55,10.8,.65)),'4_pool':((-.3,10.6,1.55),(.0,16.5,.85)),'5_dark':((-.2,15.3,1.5),(-.35,21.3,1.45)),'7_side':((.3,14.9,1.55),(-2.4,17.6,1.1)),'8_roof':((.1,1.0,1.2),(.15,3.4,2.45)),'9_change_left':((.25,9.2,1.5),(-1.0,12.3,1.4)),'10_change_roof':((-.45,11.2,1.3),(-.2,12.9,2.5)),'11_wall_close':((.0,1.6,1.5),(1.3,2.4,1.4)),'6_cap':((.1,5.4,1.55),(.35,6.8,1.95))}
for n,(q,t) in V.items():
    if want and n not in want: continue
    q=Vector(q); t=Vector(t); cam.location=q; cam.rotation_euler=(t-q).to_track_quat('-Z','Y').to_euler()
    r=cam.rotation_euler.to_matrix()
    for l in L: l.location=q+r@Vector((.20,-.22,.02)); l.rotation_euler=(t-l.location).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=f'{OUT}/{n}.jpg'; bpy.ops.render.render(write_still=True)
print('RENDER OK')
