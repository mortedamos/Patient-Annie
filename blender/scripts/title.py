"""The still behind the title screen: the first tunnel, off to the right so the menu has dark rock behind it.
blender -b corridor.blend --python title.py -- <out.png> <mood: torch|haze|glow> [width] [samples]"""
import os, re, sys
a=sys.argv[sys.argv.index('--')+1:]; OUT_,MOOD=a[0],a[1]; WIDE=int(a[2]) if len(a)>2 else 960; SAMP=int(a[3]) if len(a)>3 else 64
t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'render.py'),encoding='utf8').read()
t=t[:t.index("V={'1_entry'")].replace("a=sys.argv[sys.argv.index('--')+1:]; OUT=a[0]; want=a[1:]",""); exec(t)
c.samples=SAMP; c.max_bounces=6; c.volume_bounces=1
s.render.resolution_x=WIDE; s.render.resolution_y=WIDE*9//16; s.render.image_settings.file_format='PNG'
p.inputs['Density'].default_value=.022; p.inputs['Anisotropy'].default_value=.35
q=Vector((.12,2.55,1.42)); t=Vector((.16,8.2,1.32)); cam.location=q; cam.rotation_euler=(t-q).to_track_quat('-Z','Y').to_euler(); cam.data.lens=24; cam.data.shift_x=-.17
torch,wash=L
for l in L: l.location=q+Vector((.28,-.35,-.25)); l.rotation_euler=(Vector((.2,8.6,1.25))-l.location).to_track_quat('-Z','Y').to_euler()
torch.data.energy,wash.data.energy={'torch':(900,70),'haze':(750,55),'glow':(900,60)}[MOOD]
if MOOD!='torch':   # something pale, far down the drift, beyond the tub
    b=spot({'haze':260,'glow':330}[MOOD],100,1,(.80,.88,1),.35); b.location=(.62,13.2,1.0) if MOOD=='haze' else (.2,15.5,2.2); b.rotation_euler=(Vector((.1,8,1.3))-b.location).to_track_quat('-Z','Y').to_euler()
s.render.filepath=OUT_; bpy.ops.render.render(write_still=True); print('TITLE OK')
