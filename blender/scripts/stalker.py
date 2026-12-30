"""The stalker in two poses, sculpted from distance fields. blender -b --python stalker.py -- <projectBlenderDir>
Writes export/stalker.glb, stalker.blend and test renders in the cage. machine.blend is only read. Figures face -Y with their feet at the origin."""
import bpy, bmesh, sys, math, random, ast, time, os, numpy as np
from mathutils import Vector, Matrix, Euler
import openvdb
ROOT=sys.argv[sys.argv.index('--')+1]; T0=time.time()
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/machine.blend'); scn=bpy.context.scene; keep=[]
for n in ast.parse(open(f'{ROOT}/scripts/build.py',encoding='utf8').read()).body:
    if isinstance(n,ast.FunctionDef) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in('perm','grad','jit','til','circ','rect')) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(5)
def flat(n,c,r,e=None):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Specular IOR Level'].default_value=.0 if r>.52 else .22; m.use_backface_culling=False
    if e: b.inputs['Emission Color'].default_value=(*e,1); b.inputs['Emission Strength'].default_value=2.2
    return m
CLOTH=flat('Shroud',(.0016,.0015,.0014),.95); SKIN=flat('Skin',(.0052,.0043,.0035),.50); HAIR=flat('Hair',(.0008,.0008,.0008),.55); EYE=flat('StalkerEye',(0,0,0),.2,(.85,.93,1.))
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb; a=np.array(a,float); d=np.array(b,float)-a; t=np.clip(((p-a)@d)/max(d@d,1e-9),0,1); return np.linalg.norm(p-a-d*t[:,None],axis=1)-(ra+(rb-ra)*t)
def ell(p,c,r): q=(p-np.array(c))/np.array(r); k=np.linalg.norm(q,axis=1); return (k-1)*min(r)
def sm(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def cut(a,b,k): return -sm(-a,b,k)
def vox(name,fn,lo,hi,vx,mat,ratio):
    lo=np.array(lo,float); dim=np.ceil((np.array(hi)-lo)/vx).astype(int); g=np.stack(np.meshgrid(*[lo[i]+np.arange(dim[i])*vx for i in range(3)],indexing='ij'),-1).reshape(-1,3); D=np.concatenate([fn(g[i:i+400000]) for i in range(0,len(g),400000)]).reshape(tuple(dim)).astype(np.float32)
    f=openvdb.FloatGrid(background=1.); f.copyFromArray(D); V,Q=f.convertToQuads(isovalue=0.); o=mesh(name,np.asarray(V,float)*vx+lo,np.asarray(Q)); md=o.modifiers.new('d','DECIMATE'); md.ratio=ratio; m=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data=m
    bm=bmesh.new(); bm.from_mesh(m); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(m); bm.free(); m.materials.append(mat); m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),bool)); boxuv(m,.5); return o
def elbow(s,h,L,pole): s,h=Vector(s),Vector(h); d=h-s; l=min(d.length,L*.995); k=math.sqrt(max((L/2)**2-(l/2)**2,0)); pole=Vector(pole); pole-=d*(pole.dot(d)/d.length_squared); return s+d*.5+pole.normalized()*k
def hand(p,M,side,curl): # wrist at M's origin, fingers along +Y, palm towards -Z
    inv=np.array(M.inverted()); q=p@inv[:3,:3].T+inv[:3,3]; d=cap(q,(-.012*side,.0,0),(-.018*side,.062,0),.017,.014); d=sm(d,cap(q,(.014*side,.0,0),(.024*side,.060,0),.016,.013),.014)
    for i in range(4):
        x=(-.030+.020*i)*side; L=(.052,.060,.057,.044)[i]; a=np.array([x,.066,0.]); th=curl*.35; r=.0088
        for k in range(3): b=a+np.array([x*.10,math.cos(th),-math.sin(th)])*L*(1-.16*k); d=sm(d,cap(q,a,b,r,r*.80),.006); d=np.minimum(d,np.linalg.norm(q-b,axis=1)-r*.98); a=b; r*=.80; th+=curl*(.75+.2*k)
        b=a+np.array([0,math.cos(th),-math.sin(th)])*.020; d=np.minimum(d,cap(q,a,b,.0045,.0012))
    a=np.array([-.026*side,.012,-.004])
    for L,th,r in((.045,.9,.0095),(.040,.5,.0078),(.034,.35,.006)): b=a+np.array([-math.sin(th)*side,math.cos(th),-.28*curl])*L; d=sm(d,cap(q,a,b,r,r*.8),.006); a=b
    return d
def figure(name,hd,tilt,arms,mouth,lean):
    obs=[]; ch=np.array([0,lean*.55,1.40]); nk=np.array([hd[0]*.5,hd[1]*.55,1.70]); HM=Matrix.Translation(hd)@Euler(tilt).to_matrix().to_4x4(); inv=np.array(HM.inverted()); A=[]
    for s,(w,R,curl,pole) in zip((-1,1),arms): sh=(s*.185+ch[0],ch[1]+.01,1.60); A.append((s,sh,elbow(sh,w,.86,pole),Vector(w),Matrix.Translation(w)@R,curl))
    def cloth(p):
        z=p[:,2]; d=cap(p,(-.16,ch[1],1.585),(.16,ch[1],1.585),.075); d=sm(d,cap(p,(0,ch[1],1.52),(0,lean*.2,1.10),.150,.120),.12); d=sm(d,cap(p,(0,lean*.2,1.10),(0,.02,.0),.125,.235),.12); d=sm(d,cap(p,(0,ch[1],1.60),nk,.060,.045),.06)
        for s,sh,el,w,M,c in A: k=el.lerp(w,.62); d=sm(d,cap(p,sh,el,.050,.037),.05); d=sm(d,cap(p,el,k,.037,.046),.03); hang=el.lerp(w,.45); d=sm(d,cap(p,hang,hang+Vector((0,0,-.20)),.030,.010),.06)
        a=np.arctan2(p[:,1]-lean*.2,p[:,0]); n=fbm(p*np.array([3.,3.,.8]),3); fold=ss(1.60,.55,z); d+=.020*fold*np.sin(a*9+7*n+z*1.3)+.010*np.sin(a*17+9*n)*(.35+.65*fold)+.022*fbm(p*np.array([9,9,2.2]),2)
        hem=.05+.11*np.abs(perlin(np.column_stack([np.cos(a)*3.1,np.sin(a)*3.1,0*a+2.])))+.05*np.abs(np.sin(a*7+2*np.sin(a*3))); return np.maximum(d,hem-z)
    r=1.0; obs.append(vox(name+'Cloth',cloth,(-.75,-1.0,-.02),(.95,.45,1.80),.0125,CLOTH,.34))
    def head(p):
        q=p@inv[:3,:3].T+inv[:3,3]; d=ell(q,(0,.012,.045),(.074,.095,.098)); d=sm(d,ell(q,(0,-.030,-.035),(.052,.058,.082)),.035); d=sm(d,cap(q,(-.013,-.062,-.098-mouth*1.5),(.013,-.062,-.098-mouth*1.5),.013),.030); d=sm(d,cap(q,(-.045,-.010,-.045),(-.013,-.058,-.096-mouth*1.5),.011),.018); d=sm(d,cap(q,(.045,-.010,-.045),(.013,-.058,-.096-mouth*1.5),.011),.018); d=sm(d,cap(q,(-.055,-.045,-.012),(.055,-.045,-.012),.020),.022); d=sm(d,cap(q,(-.040,-.076,.040),(.040,-.076,.040),.013),.016)
        for s in(-1,1): d=cut(d,ell(q,(s*.031,-.092,.012),(.024,.036,.021)),.010); d=cut(d,ell(q,(s*.054,-.060,-.052),(.019,.030,.036)),.018)
        d=sm(d,cap(q,(0,-.080,.020),(0,-.094,-.022),.0075,.0095),.012); d=cut(d,ell(q,(0,-.088,-.066-mouth*.72),(.023+mouth*.05,.050,.0045+mouth*.80)),.007)
        nki=Vector(nk); d=sm(d,cap(p,nki,HM@Vector((0,.03,-.05)),.040,.044),.030)
        for s in(-1,1): d=sm(d,cap(p,nki+Vector((s*.03,-.02,0)),HM@Vector((s*.035,-.01,-.06)),.008),.012)
        return d+.0030*fbm(q*np.array([30,30,55.]),3)+.004*fbm(q*9,2)
    c=np.array(hd); obs.append(vox(name+'Head',head,c-[.14,.17,.30],c+[.14,.17,.17],.0048,SKIN,.42))
    for s,sh,el,w,M,cu in A:
        f=lambda p: sm(cap(p,el.lerp(w,.35),w,.030,.019),hand(p,M,s,cu),.014)+.0016*fbm(p*45,2); e=np.array([w,M@Vector((0,.26,-.06)),M@Vector((0,.26,.05)),M@Vector((.09,.1,-.1)),M@Vector((-.09,.1,-.1)),el.lerp(w,.35)]); obs.append(vox(name+'Hand',f,e.min(0)-.05,e.max(0)+.05,.0042,SKIN,.40))
        fo=(s*.10,-.02,.05); g=lambda p,s=s,fo=fo: np.minimum.reduce([sm(cap(p,(s*.09,.05,.30),(s*.09,.05,.06),.034,.030),cap(p,(s*.09,.06,.035),(s*.125,-.27,.022),.034,.026),.03)]+[cap(p,(s*(.092+.013*i),-.275,.018),(s*(.102+.019*i),-.345+.010*i,.010),.0105,.0065) for i in range(5)]); obs.append(vox(name+'Foot',g,(min(0,s*.24),-.40,-.02),(max(0,s*.24),.13,.36),.006,SKIN,.40))
    for i in range(330): # long wet hair, parted, hanging past the face
        a=random.uniform(-2.35,2.35)+math.pi/2; e=random.uniform(.05,1.4); o=Vector((math.cos(a)*math.cos(e)*.077,.012+math.sin(a)*math.cos(e)*.098,.045+math.sin(e)*.102)); 
        if o.y<-.045 and abs(o.x)<.034 and random.random()<.72: continue
        w0=HM@o; n_=(HM.to_3x3()@Vector((o.x,o.y*.8,.02))).normalized(); L=random.uniform(.26,.74); q=[HM@(o*.96)]
        for t in np.linspace(.12,1,8): b=w0+n_*(.012+.05*t*(1-t*.5))+Vector((random.gauss(0,.004),random.gauss(0,.004)-.02*t,-L*t)); rad=math.hypot(b.x,(b.y-ch[1])*1.1); need=.13*ss(1.66,1.52,b.z)+.07*ss(1.76,1.60,b.z); k=max(1,need/max(rad,1e-3)); q.append(Vector((b.x*k,ch[1]+(b.y-ch[1])*k,b.z)))
        obs.append(sweep(name+'Hair',[(-.0042,0),(0,.0014),(.0042,0),(0,-.0014)],q,HAIR,.2,taper=lambda t:1.15-1.0*t,smooth=True))
    def scalp(p): q=p@inv[:3,:3].T+inv[:3,3]; return np.maximum(ell(q,(0,.018,.050),(.081,.102,.103))+.004*fbm(q*40,2),np.minimum(.088-q[:,2]+.25*np.abs(q[:,0]),-.022-q[:,1]))
    obs.append(vox(name+'Scalp',scalp,c-[.14,.17,.12],c+[.14,.17,.19],.0055,HAIR,.4)); ey=[]
    for s in(-1,1): bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.0062,location=(0,0,0)); o=bpy.context.object; o.name=name+'Eye'; o.data.materials.append(EYE); o.matrix_world=Matrix.Translation(HM@Vector((s*.031,-.064,.011))); ey.append(o)
    bpy.context.view_layer.update(); bpy.ops.object.select_all(action='DESELECT')
    for o in obs+ey: o.data=o.data.copy(); o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); o=bpy.context.view_layer.objects.active; o.name=name; o.data.name=name; return o
def frame(y,z): y=Vector(y).normalized(); z=Vector(z); z=(z-y*z.dot(y)).normalized(); x=y.cross(z); return Matrix((x,y,z)).transposed().to_4x4()
# in the cage: one hand round the front post, the other hanging
SX,SY=11.5,60.0; CM=Matrix.Translation((SX+.02,SY-.05,-.16))@Euler((.035,-.055,.03)).to_matrix().to_4x4(); FP=Vector((11.60,59.72,-.07)); post=CM@Vector((.74,-.68,1.52)); w=post-FP+Vector((-.085,-.045,0))
A=figure('StalkerCage',(.0,-.075,1.83),(.16,.20,.05),[((-.27,-.06,.86),frame((-.05,-.12,-1),(-1,.1,0)),.38,(-.4,.6,0)),(tuple(w),frame((1,-.10,.10),(0,-1,.05)),1.15,(.5,.2,-1))],.004,-.03)
A.location=FP
B=figure('StalkerClose',(.02,-.23,1.72),(.02,-.36,.05),[((-.25,-.60,1.40),frame((.22,-1,.32),(0,.25,1)),.42,(-1,.1,-.5)),((.29,-.55,1.30),frame((-.20,-1,.45),(0,.4,1)),.55,(1,.1,-.6))],.030,-.16)
B.location=(0,0,0)
for o in(A,B): o.data.calc_loop_triangles(); print(o.name,'TRIS',len(o.data.loop_triangles),'size',[round(v,2) for v in o.dimensions],'mats',[m.name for m in o.data.materials])
bpy.context.view_layer.update(); bpy.ops.object.select_all(action='DESELECT'); A.select_set(True); B.select_set(True); bpy.context.view_layer.objects.active=A
bpy.ops.export_scene.gltf(filepath=f'{ROOT}/export/stalker.glb',use_selection=True,export_format='GLB',export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6,export_yup=True,export_apply=True,export_cameras=False,export_lights=False)
bpy.data.libraries.write(f'{ROOT}/stalker.blend',{A,B},compress=True); print('STALKER OK',os.path.getsize(f'{ROOT}/export/stalker.glb'),round(time.time()-T0,1),'s')
# ---------- test views: sheet gone, then the close pose in the station
for o in list(scn.objects):
    if o.name.startswith('Sheet'): bpy.data.objects.remove(o)
B.location=(11.4,57.2,.0)
import re
t=open(f'{ROOT}/scripts/render.py',encoding='utf8').read(); V={'s1_cage':((11.35,56.7,1.6),(11.6,59.7,1.35)),'s2_hand':((11.9,58.0,1.6),(11.9,59.5,1.5)),'s3_close':((11.38,56.2,1.62),(11.42,57.0,1.68)),'s4_floor':((11.0,55.95,.34),(11.4,57.2,.45))}
t=re.sub(r"(?m)^V=\{.*\}$",lambda m:'V='+repr(V),t); t=t.replace("location=(0,11,1)","location=(11,50,2)").replace("v.scale=(16,31,6)","v.scale=(24,30,16)").replace("for n,(q,t) in V.items():","for n,(q,t) in V.items():\n    B.hide_render=n in('s1_cage','s2_hand')")
sys.argv=['x','--',f'{ROOT}/renders/stalker']; exec(t)
