"""Flashlight views of the passage, machinery chamber and shaft, using render.py's camera and light. blender -b machine.blend --python render_machine.py -- <outdir> [view ...]"""
import os, re, sys
t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'render.py'),encoding='utf8').read()
V={'m1_passage':((10.0,39.8,1.5),(10.8,43.6,1.15)),'m2_enter':((10.6,45.6,1.55),(11.3,50.5,.95)),'m3_loader':((9.75,49.0,1.45),(11.5,49.85,.80)),'m4_loader_back':((10.6,52.6,1.5),(11.55,50.2,.75)),'m5_drum':((11.35,50.6,1.5),(9.2,52.8,1.35)),'m6_bones':((9.2,55.6,1.2),(8.3,54.7,.10)),'m7_shaft':((11.0,55.0,1.55),(11.5,59.8,1.20)),'m8_cage':((11.75,57.6,1.55),(11.35,59.6,1.05))}
t,n=re.subn(r"(?m)^V=\{.*\}$",lambda m:'V='+repr(V),t); assert n==1
for a,b in(("location=(0,11,1)","location=(11,50,2)"),("v.scale=(16,31,6)","v.scale=(24,30,16)")): assert t.count(a)==1; t=t.replace(a,b)
exec(t)
