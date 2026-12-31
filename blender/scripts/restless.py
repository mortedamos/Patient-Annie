"""The plastered figures in the larder, twice more, each time a little less still. blender -b --python restless.py -- <projectBlenderDir> <out.glb>
Same builder, same places as wing.py; the game swaps them while nobody is looking."""
import bpy,bmesh,sys,math,random,ast,numpy as np,openvdb
from mathutils import Vector,Matrix,Euler
from mathutils.bvhtree import BVHTree
ROOT,OUT=sys.argv[sys.argv.index('--')+1:][:2]; bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/wing.blend'); scn=bpy.context.scene; keep=[]
for f,extra,fns in(('build.py',('perm','grad','jit','til','circ','rect'),None),('deep.py',(),('tube','smin')),('wing.py',(),('cos','cast_mud','upright','_upright','seated'))):
    for n in ast.parse(open(f'{ROOT}/scripts/{f}',encoding='utf8').read()).body:
        if (isinstance(n,ast.FunctionDef) and (fns is None or n.name in fns)) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in extra) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); PACK=bpy.data.materials['Packed']
room=bpy.data.objects['Mod_larder']; at=[(room.matrix_world.inverted()@o.matrix_world) for o in sorted((o for o in bpy.data.objects if o.name.startswith('Cast')),key=lambda o:o.name)]; at=[(m.translation.x,m.translation.y,m.to_euler().z,m.translation.z) for m in at]; print('AT',[[round(v,2) for v in a] for a in at])
arm=lambda s,e,h:[((.23*s,.02,1.28),e,.056,.046),(e,h,.044,.032)]; low=lambda s,e,h:[((.23*s,.03,.64),e,.054,.044),(e,h,.042,.030)]
def lean(c,k,z0=.86): f=lambda p:(p[0],p[1]-k*max(0,p[2]-z0),p[2]); return [(f(a),f(b),r,s) for a,b,r,s in c]
def head(c,a,b): return [(a,b,.085,.098)]+c[1:]
U,D=_upright(0),seated(0); legs,sl=U[9:],D[3:8]; body=lambda h:[h]+U[1:5]; sat=lambda h:[h]+D[1:8]
one=[ # heads up; a hand or two come away from the chest
 body(((.02,-.05,1.52),(-.05,-.14,1.61),.085,.098))+arm(-1,(-.29,-.17,1.10),(-.17,-.42,1.20))+U[7:9]+legs,
 body(((.0,-.05,1.52),(.09,-.13,1.60),.085,.098))+arm(-1,(-.31,-.06,1.02),(-.34,-.22,.80))+arm(1,(.31,-.06,1.00),(.35,-.22,.78))+legs,
 body(((.0,-.05,1.52),(-.04,-.15,1.60),.085,.098))+arm(-1,(-.36,-.14,1.38),(-.27,-.34,1.60))+arm(1,(.36,-.14,1.38),(.28,-.34,1.58))+legs,
 sat(((-.02,-.14,.86),(-.07,-.21,.94),.086,.098))+low(-1,(-.31,-.22,.56),(-.22,-.52,.62))+D[10:],
 D[1:8]+low(-1,(-.34,-.20,.46),(-.30,-.55,.30))+low(1,(.34,-.20,.46),(.30,-.55,.30))]
two=[ # leaning out of the wall after you, and one of them no longer on it
 lean(body(((.0,-.07,1.50),(.0,-.19,1.57),.085,.098))+arm(-1,(-.29,-.20,1.22),(-.17,-.42,1.30))+arm(1,(.28,-.20,1.20),(.13,-.44,1.24)),.26)+legs,
 body(((.03,-.05,1.52),(.10,-.12,1.59),.085,.098))+arm(-1,(-.29,-.02,1.01),(-.27,-.12,.73))+arm(1,(.29,-.02,1.00),(.27,-.12,.72))+legs,
 lean(body(((-.02,-.07,1.50),(-.07,-.19,1.56),.085,.098))+arm(-1,(-.31,-.18,1.24),(-.24,-.42,1.36))+arm(1,(.27,-.10,1.02),(.20,-.34,.92)),.30)+legs,
 lean(sat(((.0,-.18,.84),(.0,-.27,.90),.086,.098))+low(-1,(-.30,-.26,.52),(-.17,-.56,.56))+low(1,(.30,-.26,.52),(.17,-.56,.54)),.22,.3),
 D[1:8]+low(-1,(-.33,-.24,.52),(-.20,-.56,.60))+low(1,(.33,-.24,.52),(.20,-.56,.58))]
tall=[1.86,1.86,1.86,1.08,1.02]; out=[]
for k,poses in((1,one),(2,two)):
    got=[]
    for i,(c,(x,y,a,z)) in enumerate(zip(poses,at)):
        if k==2 and i==1: x,y,a=.62,-at[0][1]-.02,.10
        random.seed(900+i); o=cast_mud(f'A{k}_{i}',c,x,y,a,z,tall[i]); got.append(o)
    for o in bpy.context.view_layer.objects: o.select_set(False)
    for o in got: o.select_set(True)
    bpy.context.view_layer.objects.active=got[0]; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); bpy.ops.object.join(); o=got[0]; o.name=f'Restless_{k}'; out.append(o); c=cos(o.data); print('ALT',k,len(o.data.polygons),c.min(0).round(2),c.max(0).round(2))
for o in bpy.context.view_layer.objects: o.select_set(o in out)
bpy.ops.export_scene.gltf(filepath=OUT,use_selection=True,export_format='GLB',export_yup=True,export_materials='PLACEHOLDER',export_vertex_color='ACTIVE',export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6,export_draco_position_quantization=13,export_animations=False); print('RESTLESS OK')
