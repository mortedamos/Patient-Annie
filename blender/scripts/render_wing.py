"""Flashlight views of the old workings, using render.py's camera and light. blender -b wing.blend --python render_wing.py -- <outdir> [view ...]"""
import os, re, sys
t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'render.py'),encoding='utf8').read()
V={'w1_door':((10.0,40.6,1.55),(9.4,42.6,1.1)),'w2_bones':((4.2,42.6,1.5),(1.9,42.3,.2)),'w3_fork':((-2.6,42.6,1.55),(-5.5,42.9,1.1)),'w4_red':((-8.6,38.5,1.55),(-12,38.7,.5)),'w5_body':((-10.3,38.3,1.55),(-11.5,39.1,.05)),'w6_stope':((-14.2,45.6,1.5),(-11.2,46.4,2.0)),'w7_pit':((-2.6,47.3,1.55),(-2.6,51.5,-.4)),'w8_shoe':((-2.4,49.0,1.5),(-1.65,49.8,-.95)),'w9_gap':((3.5,55.0,1.55),(3.4,51,.4)),'wa_block':((10.4,46.6,1.5),(10.7,43.8,.9)),'n1_cabin':((-46.3,44.6,1.55),(-50.5,45.6,1.0)),'n2_pick':((-51.0,44.6,1.35),(-52.1,45.8,.4)),'n3_larder':((-19.2,72.2,1.55),(-18.3,75.6,.9)),'n4_hollow':((-19.0,75.2,1.5),(-21.6,76.65,.9)),'n7_casts':((-20.0,75.6,1.5),(-17.4,75.2,.9)),'n5_carts':((-8.4,71.6,1.55),(-8.5,75.4,.6)),'n6_carts':((-8.3,77.6,1.55),(-8.6,74.4,.6)),'wb_face':((-3.9,37.2,1.5),(-3.0,34.9,1.35))}
t,n=re.subn(r"(?m)^V=\{.*\}$",lambda m:'V='+repr(V),t); assert n==1
for a,b in(("location=(0,11,1)","location=(0,48,1)"),("v.scale=(16,31,6)","v.scale=(30,24,16)")): assert t.count(a)==1; t=t.replace(a,b)
exec(t)
