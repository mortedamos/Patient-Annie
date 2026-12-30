"""Flashlight views of the crawl and chamber, using render.py's camera and light. blender -b deep.blend --python render_deep.py -- <outdir> [view ...]"""
import os, re, sys
t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'render.py'),encoding='utf8').read()
V={'d1_mouth':((1.35,21.2,1.5),(2.75,23.9,.60)),'d2_crawl':((3.35,24.5,.50),(5.0,26.9,.42)),'d3_slot':((5.08,27.5,.48),(5.65,29.8,.95)),'d4_enter':((5.9,30.5,1.25),(8.9,36.2,1.15)),'d5_chains':((7.2,33.0,1.15),(9.4,37.6,1.35)),'d6_back':((7.4,33.2,1.2),(5.75,30.0,.75)),'d7_kibble':((7.3,33.6,1.05),(8.6,34.7,.9)),'d8_ladder':((8.2,35.6,1.2),(12.0,37.6,1.7))}
t,n=re.subn(r"(?m)^V=\{.*\}$",lambda m:'V='+repr(V),t); assert n==1
for a,b in(("location=(0,11,1)","location=(6,32,2)"),("v.scale=(16,31,6)","v.scale=(24,30,12)")): assert t.count(a)==1; t=t.replace(a,b)
exec(t)
