"""Crawl + chain chamber, joined to the corridor's far end. blender -b --python deep.py -- <projectBlenderDir>
Opens corridor.blend, trims its end cap, adds the new section and saves deep.blend. corridor.blend is not modified.
Shares its noise and prop helpers with build.py (only the function definitions are taken from it)."""
import bpy, bmesh, sys, math, random, ast, time, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import openvdb
ROOT=sys.argv[sys.argv.index('--')+1]; T0=time.time()
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/corridor.blend'); scn=bpy.context.scene
src=open(f'{ROOT}/scripts/build.py',encoding='utf8').read(); keep=[]
for n in ast.parse(src).body:
    if isinstance(n,ast.FunctionDef) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in('perm','grad','jit','til','circ','rect')) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(11)
M={k:bpy.data.materials[k.title()] for k in('rock','mud','timber','rust','rockdark')}; slabs=[bpy.data.meshes[f'Rock_{i}'] for i in range(8)]
WATER=-.35; CUT=23.2; CC=np.array([8.2,34.8]); CR=np.array([5.4,4.6])
# x, y, floor, half width, height
NODES=np.array([(2.35,23.2,.03,.62,1.0),(2.85,23.95,.05,.58,.92),(3.55,24.75,.12,.56,.86),(4.40,25.70,.16,.52,.78),(5.02,26.85,.11,.49,.74),(5.12,28.0,.02,.41,.95),(5.50,29.1,-.06,.36,1.85),(5.95,30.3,-.22,.50,2.1),(6.55,31.6,-.60,.95,2.3)])
EXIT=np.array([(9.2,37.6,-.62,.95,2.3),(9.9,39.4,-.15,.75,2.0),(10.3,41.3,.0,.72,1.95)])
PIL=[(6.2,35.7,.62),(10.6,34.3,.72)]
def tube(p,N):
    """distance to a tunnel of varying width, height and floor that follows the nodes N"""
    best=np.full(len(p),9.,np.float32); par=np.zeros(len(p),np.float32)
    for i in range(len(N)-1):
        a,b=N[i],N[i+1]; d=b[:2]-a[:2]; L2=d@d; t=np.clip(((p[:,:2]-a[:2])@d)/L2,0,1); q=a+(b-a)*(t*t*(3-2*t))[:,None]; c=a[:2]+d*t[:,None]; h=np.linalg.norm(p[:,:2]-c,axis=1)
        k=rbox(h,p[:,2]-q[:,2]-q[:,4]/2,q[:,3],q[:,4]/2,.55*np.minimum(q[:,3],q[:,4]/2)); m=k<best; best[m]=k[m]; par[m]=(i+t)[m]
    return best,par
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
VX=.06; lo=np.array([.6,22.,-1.7]); hi=np.array([15.2,42.4,6.3]); dim=np.ceil((hi-lo)/VX).astype(int)
D=np.empty(tuple(dim),np.float32); yy=lo[1]+np.arange(dim[1])*VX; zz=lo[2]+np.arange(dim[2])*VX
for i in range(dim[0]):
    x=lo[0]+i*VX; g=np.stack(np.meshgrid(yy,zz,indexing='ij'),-1).reshape(-1,2); p=np.column_stack([np.full(len(g),x),g])
    y,z=p[:,1],p[:,2]; fl=floor0(y); top=2.25+.18*np.sin(y*.9)+.12*np.sin(y*2.3+1); hw=1.28+.12*np.sin(y*.7+2)
    corr=np.maximum(rbox(x-cx(y),z-(fl+top)/2,hw,(top-fl)/2,.5),y-23.75)
    cr,_=tube(p,NODES); ex,_=tube(p,EXIT)
    r=np.hypot((x-CC[0])/CR[0],(y-CC[1])/CR[1]); roofz=4.9-1.7*np.clip(r,0,1.1)**2; floorz=-.85+.35*ss(.72,1.05,r)
    a,b,c_=(r-1)*4.9,floorz-z,z-roofz; ch=np.maximum(np.maximum(a,b),c_); ch=np.where((a>-.7)&(np.maximum(b,c_)>-.7),np.hypot(np.maximum(a+.7,0),np.maximum(np.maximum(b,c_)+.7,0))-.7,ch)
    d=smin(smin(ch,cr,.35),ex,.35)
    for px_,py_,pr_ in PIL: d=np.maximum(d,pr_*(1+.16*np.clip((z-1.4)/1.8,-1.6,2)**2)-np.hypot(x-px_,y-py_))
    D[i]=np.minimum(d,corr).reshape(dim[1],dim[2])
idx=np.argwhere(np.abs(D)<.62); pts=lo+idx*VX; y=pts[:,1]
cave=ss(24.2,26.5,y+.4*fbm(pts*.6,2)); room=ss(30.0,31.8,y); tight=ss(23.6,24.3,y)*(1-ss(28.4,30.4,y)); w=ss(.05,.55,pts[:,2]-np.where(y<24.5,0,np.where(y>31,-.8,-.05)))
bed=pts@np.array([.22,.10,1.0])+.12*fbm(pts*.9,2); mine=w*(.15*facets(pts*np.array([1.5,1.1,2.1]))+.10*((bed*3.1)%1.0-.5)+.17*fbm(pts*.8,2))+(.35+.65*w)*.055*fbm(pts*3.1,3)
fold=pts+.35*np.stack([fbm(pts*.7+3,2),fbm(pts*.7+31,2),0*y],1); rid=1-2*np.abs(perlin(fold*np.array([1.9,1.9,.42])))*1.6; rid2=1-2*np.abs(perlin(fold*np.array([4.3,4.3,.8])+7))*1.6
nat=(.30+.70*w)*(-.15*(rid-.45)-.05*(rid2-.45))+.16*fbm(pts*.7,2)+.045*fbm(pts*3.1,3)
big=room*(.42*fbm(pts*.33+5,2)*w+.10*facets(pts*np.array([.9,.9,1.3]))*w)
n=((mine*(1-cave)+nat*cave)*(1-.30*tight)+big+tight*w*.10*facets(pts*np.array([2.3,2.3,3.1]))); n=.5*np.tanh(n/.5); D[tuple(idx.T)]+=n.astype(np.float32)
for a_ in range(3): D=(np.roll(D,1,a_)+2*D+np.roll(D,-1,a_))/4
g=openvdb.FloatGrid(background=1.0); g.copyFromArray(D); P_,Q=g.convertToQuads(isovalue=0.0); P_=np.asarray(P_,float)*VX+lo
ob=mesh('Deep',P_,np.asarray(Q)); bm=bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table(); seen=np.zeros(len(bm.verts),bool); comps=[]
for v0 in bm.verts:
    if seen[v0.index]: continue
    st=[v0]; seen[v0.index]=True; c=[]
    while st:
        v=st.pop(); c.append(v)
        for e in v.link_edges:
            o=e.other_vert(v)
            if not seen[o.index]: seen[o.index]=True; st.append(o)
    comps.append(c)
comps.sort(key=len); print('PIECES',len(comps),'loose',sum(map(len,comps[:-1])),'of',len(bm.verts)); bmesh.ops.delete(bm,geom=[v for c in comps[:-1] for v in c],context='VERTS'); bm.to_mesh(ob.data); bm.free()
md=ob.modifiers.new('d','DECIMATE'); md.ratio=.34; me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=me; me.name='Deep'
bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y<CUT-.03],context='FACES'); bm.to_mesh(me); bm.free()
f0_=min(me.polygons,key=lambda q:(q.center-Vector((8.2,33.2,-.85))).length)
if f0_.normal.z<0: me.flip_normals()
me.update()
# open up the corridor's end
tun=bpy.data.objects['Tunnel']; bm=bmesh.new(); bm.from_mesh(tun.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y>CUT],context='FACES'); bm.to_mesh(tun.data); bm.free()
# ---------- slots, uv, colour
for k in('rock','mud','rockdark'): me.materials.append(M[k])
nv=len(me.vertices); co=np.empty(nv*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); nf=len(me.polygons); fn=np.empty(nf*3); me.polygons.foreach_get('normal',fn); fn=fn.reshape(-1,3); fc=np.empty(nf*3); me.polygons.foreach_get('center',fc); fc=fc.reshape(-1,3)
lt=np.full(nf,3); lv=np.empty(nf*3,int); me.loops.foreach_get('vertex_index',lv); lf=np.repeat(np.arange(nf),3); p=co[lv]; fy=fc[:,1]
base=np.interp(fy,np.r_[NODES[:,1],33,EXIT[:,1]],np.r_[NODES[:,2],-.85,EXIT[:,2]]); isf=(fn[:,2]>.6)&(fc[:,2]<base+np.where((fy>24)&(fy<30),.16,.36)); v_=np.zeros(nv); c_=np.maximum(np.bincount(lv,minlength=nv),1)
q_=isf.astype(float)
for _ in range(7): q_=(np.bincount(lv,q_[lf],nv)/c_)[lv].reshape(-1,3).mean(1)
isf=(q_>.5)&(fn[:,2]>.25); wob=.7*fbm(fc*.9,3); pale=(fy+wob>25.3)&(fy+wob<31.6)
me.polygons.foreach_set('material_index',np.where(isf,1,np.where(pale,0,2)).astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(nf,bool))
sn=fn.copy(); vn=np.zeros((nv,3))
for _ in range(6):
    vn[:]=0; np.add.at(vn,lv,sn[lf]); vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9); sn=vn[lv].reshape(-1,3,3).sum(1); sn/=np.maximum(np.linalg.norm(sn,axis=1,keepdims=True),1e-9)
uv=p[:,:2]/1.5
inroom=fy>31.0; roofc=inroom&~isf&(sn[:,2]<-.62); pd=np.stack([np.hypot(fc[:,0]-a,fc[:,1]-b)-r for a,b,r in PIL],1); pil=inroom&~isf&~roofc&(pd.min(1)<.55); wal=inroom&~isf&~roofc&~pil
k=roofc[lf]; uv[k]=p[k][:,:2]/2.4+.3
def cyl(sel,c,R,off,cut): # wrap around a vertical axis, the join hidden at angle `cut`
    k=sel[lf]; a=np.mod(np.arctan2(p[k,1]-c[1],p[k,0]-c[0])-cut,2*math.pi).reshape(-1,3); a=np.where(a.max(1,keepdims=True)-a>math.pi,a+2*math.pi,a).ravel(); uv[k]=np.column_stack([a*R,p[k,2]])/2.4+off
cyl(wal,CC,5.0,.1,math.radians(-122))
for j,(a,b,r) in enumerate(PIL): cyl(pil&(pd.argmin(1)==j),(a,b),r*1.1,.5+j*.23,math.radians(90))
rk=~isf&~inroom; f0=np.arange(nf)*3
def tubeinit(X):
    N=np.vstack([[1.6,22.2,0,.9,2.2],NODES]); S=np.r_[0,np.cumsum(np.linalg.norm(np.diff(N[:,:2],axis=0),axis=1))]; best=np.full(len(X),1e9); s=np.zeros(len(X)); a=np.zeros(len(X))
    for i in range(len(N)-1):
        d=N[i+1,:2]-N[i,:2]; L=np.linalg.norm(d); d=d/L; t=np.clip((X[:,:2]-N[i,:2])@d,0,L); c=N[i,:2]+d*t[:,None]; e=X[:,:2]-c; h=np.linalg.norm(e,axis=1); side=e[:,1]*d[0]-e[:,0]*d[1]; q=N[i]+(N[i+1]-N[i])*(t/L)[:,None]; m=h<best; best[m]=h[m]; s[m]=(S[i]+t)[m]; a[m]=np.arctan2(side,X[:,2]-q[:,2]-q[:,4]*.45)[m]
    return np.stack([s,a*.8],1)
relax(np.nonzero(rk)[0],tubeinit,30,30); uvstats(uv,'crawl')
me.uv_layers.new(name='UVMap').data.foreach_set('uv',uv.ravel().astype(np.float32))
low=fbm(co*.55,3); lum=np.clip(.84+.34*low,.45,1)[:,None]; t=np.clip(.5+.9*fbm(co*.35+9,2),0,1)[:,None]; col=lum*(np.array([.78,.86,.96])*(1-t)+np.array([1.,.90,.76])*t)
def stain(x0,y0,r,amt): d=np.hypot(co[:,0]-x0,co[:,1]-y0)+.35*fbm(co*np.array([2.2,2.2,.5]),3); return (np.clip(ss(r,r*.35,d)*(1+1.1*fbm(co*np.array([4,4,1.]),2)),0,1)*amt)[:,None]
for s in(stain(5.1,29.7,.75,.75),stain(12.9,33.4,1.0,.9),stain(6.6,38.6,.9,.8),stain(2.2,24.0,.6,.6)): col=col*(1-s)+np.array([.98,.52,.12])*s
inr=ss(30.2,31.0,co[:,1]); wl=co[:,2]-WATER-.06*fbm(co*1.7,2); cr=(np.exp(-((wl-.16)/.07)**2)*inr*.8)[:,None]; col=col*(1-cr)+np.array([1.,.98,.92])*cr; col=col*(1-.5*((wl<.06)*inr)[:,None]); col=np.clip(col,0,1)
ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([col,np.ones((nv,1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
bvh=BVHTree.FromObject(ob,bpy.context.evaluated_depsgraph_get())
def cast(o,d): h=bvh.ray_cast(Vector(o),Vector(d)); return h[0]
def gnd(x,y,z0): # floor height, or None when the point is buried in rock
    h=bvh.ray_cast(Vector((x,y,z0)),Vector((0,0,-1))); u=bvh.ray_cast(Vector((x,y,z0)),Vector((0,0,1)))
    return h[0].z if h[0] and h[1].z>.2 and u[0] and u[1].z<0 else None
def nodeat(y): return [np.interp(y,NODES[:,1],NODES[:,k]) for k in(0,2,3,4)]
dk=[]
for m_ in slabs:
    c=m_.copy(); c.name='Dark'+m_.name; a_=c.color_attributes['Col'].data; v_=np.empty(len(a_)*4,np.float32); a_.foreach_get('color',v_); v_=v_.reshape(-1,4); v_[:,:3]*=np.array([.50,.50,.52]); a_.foreach_set('color',v_.ravel()); c.materials[0]=M['rockdark']; dk.append(c)
pale_src=slabs[2]; slabs=dk
# ---------- the collapse at the crawl's mouth
def drop(x,y,s,z0=.5,tint=None):
    z=gnd(x,y,z0)
    if z is None or z>z0-.02: return
    o=rock(x,y,s,z); o.name='DeepRubble'; return o
mx,my=2.75,23.75
for a,b,s in((1.55,23.35,.42),(1.95,23.72,.34),(1.75,23.05,.26),(1.1,22.5,.22)): o=rock(a,b,s,0.); o.name='DeepRubble'
for _ in range(90): a=random.uniform(22.4,24.2); drop(float(cx(a))+random.gauss(0,.6),a,random.uniform(.02,.10),.6)
sweep('FallenPost',circ(.10,9),line((.75,22.15,.12),(2.0,23.75,1.45),9,.01),M['timber'],.9,.035,.3,smooth=True)
sweep('FallenCap',rect(.10,.09,.02),line((1.55,23.62,1.50),(4.0,23.35,1.16),9,.008),M['timber'],.9,.03,.2)
for i,(a,b) in enumerate((((1.2,22.2,.10),(2.5,22.75,.13)),((2.9,22.0,.16),(3.35,23.1,.10)),((3.2,22.9,.08),(3.75,23.5,1.05)),((1.5,22.9,.12),(1.75,23.6,.95)),((1.0,21.6,.14),(1.9,22.5,.11)))): sweep(f'FallenLag_{i}',rect(.09,.016,.006),line(a,b,5,.006),M['timber'],.9,.02,.2)
for _ in range(120):
    a=random.uniform(24.2,30.6); X,f,h,H=nodeat(a); q=random.choice((-1,1))*h*random.uniform(.55,1.1); drop(X+q,a,random.uniform(.02,.10),f+.35)
# ---------- chamber: water, girders, chains
def inroomxy(x,y,m=.9): return math.hypot((x-CC[0])/CR[0],(y-CC[1])/CR[1])<m and all(math.hypot(x-a,y-b)>r+.35 for a,b,r in PIL)
wx=np.linspace(4.4,14.4,14); wy=np.linspace(29.9,40.2,14); wo=mesh('DeepWater',[(x,y,WATER) for y in wy for x in wx],[(j*14+i,j*14+i+1,(j+1)*14+i+1,(j+1)*14+i) for j in range(13) for i in range(13)]); boxuv(wo.data,1.); wo.data.materials.append(bpy.data.materials['Water'])
I=[(-.07,-.11),(.07,-.11),(.07,-.095),(.012,-.085),(.012,.085),(.07,.095),(.07,.11),(-.07,.11),(-.07,.095),(-.012,.085),(-.012,-.085),(-.07,-.095)]; GZ=[]
for i,(gy,z,tilt) in enumerate(((32.6,2.95,.05),(34.6,3.15,-.10),(36.9,2.90,.16))):
    c=Vector((8.2,gy,z)); a=cast(c,(-1,-tilt,.02)); b_=cast(c,(1,tilt,-.02)); d=(b_-a).normalized(); sweep(f'Girder_{i}',I,line(a-d*.7,b_+d*.7,14,.004),M['rust'],.8,.01,smooth=True); GZ.append((a,b_))
lk=bpy.data.meshes['Link']; chains=[]
def chain(name,x,y,zt,ze,s=1.,lean=0.,az=0.):
    n=max(3,int((zt-ze)/(.070*s))); L=[]; pos=Vector((0,0,0)); R=Matrix.Rotation(az,4,'Z')
    for i in range(n):
        a=lean*(.35+.65*i/n); o=bpy.data.objects.new('DLink',lk); scn.collection.objects.link(o)
        o.matrix_world=R@Matrix.Translation(pos)@Matrix.Rotation(-a,4,'Y')@Matrix.Rotation((i%2)*math.pi/2+random.gauss(0,.10),4,'Z')@Matrix.Rotation(math.pi/2,4,'X')@Matrix.Scale(s,4); L.append(o); pos=pos+Vector((math.sin(a),0,-math.cos(a)))*.070*s
    e=parent(name,L,Matrix.Translation((x,y,zt))); chains.append((name,x,y,n)); return e,R@pos
spots=[]
def free(x,y,m=.55): return all(math.hypot(x-a,y-b)>m for a,b in spots)
for i,(a,b_) in enumerate(GZ):
    k=0
    for _ in range(200):
        if k>=(6,7,6)[i]: break
        t=random.uniform(.10,.90); q=a.lerp(b_,t)
        if not inroomxy(q.x,q.y,.86) or not free(q.x,q.y) or math.hypot(q.x-8.45,q.y-34.6)<.9: continue
        spots.append((q.x,q.y)); k+=1; ze=random.choice((WATER-.25,WATER-.1,.25,.7,1.15,1.5)); chain(f'DChain_G{i}{k}',q.x,q.y,q.z-.11,ze,random.choice((1.,1.35,1.7)),random.uniform(0,.02),random.uniform(0,6))
KX=[(8.45,34.4),(8.45,34.8)]; k=0
for _ in range(400):
    if k>=9: break
    x=random.uniform(4.2,12.4); y=random.uniform(31.2,38.4)
    if not inroomxy(x,y,.80) or not free(x,y,.8) or min(math.hypot(x-a,y-b) for a,b in KX)<.85: continue
    h=cast((x,y,1.2),(0,0,1))
    if not h: continue
    spots.append((x,y)); k+=1; chain(f'DChain_R{k}',x,y,h.z+.05,random.choice((WATER-.2,.1,.6,1.3)),random.choice((1.,1.35)),random.uniform(0,.02),random.uniform(0,6))
sw=Vector((9.15,37.35)); h=cast((sw.x,sw.y,1.2),(0,0,1)); chain('DChain_Swing',sw.x,sw.y,h.z+.05,.35,1.35,.26,math.radians(200))
# ---------- kibble (sinking bucket) on a heavy chain
kb=GZ[1][0].lerp(GZ[1][1],(8.45-GZ[1][0].x)/(GZ[1][1].x-GZ[1][0].x)); chain('DChain_Kibble',kb.x,kb.y,kb.z-.11,1.38,1.7); lastz=kb.z-.11-(chains[-1][3]-1)*.119
bm=bmesh.new(); prof=[(0,0),(.27,.0),(.33,.06),(.385,.32),(.37,.60),(.335,.72),(.355,.74),(.335,.755),(.31,.72),(.345,.58),(.355,.32),(.30,.08),(0,.05)]; rows=[[bm.verts.new((r*math.cos(a),r*math.sin(a),z)) for a in np.linspace(0,2*math.pi,28,endpoint=False)] for r,z in prof[1:-1]]
for a,b in zip(rows,rows[1:]):
    for i in range(28): bm.faces.new((a[i],a[(i+1)%28],b[(i+1)%28],b[i]))
bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); m=bpy.data.meshes.new('Kibble'); bm.to_mesh(m); bm.free(); v=np.array([a.co for a in m.vertices]); dn=.020*perlin(v*4.1)
for a,q in zip(m.vertices,dn): a.co+=a.normal*float(q)
boxuv(m,.8); m.materials.append(M['rust']); m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),bool)); m.set_sharp_from_angle(angle=math.radians(45)); ko=bpy.data.objects.new('KibbleBody',m); scn.collection.objects.link(ko)
arc=[(.37*math.cos(a),0,.60+.42*math.sin(a)) for a in np.linspace(0,math.pi,15)]; bail=sweep('KibbleBail',circ(.016,8),arc,M['rust'],.5,smooth=True); hoops=[sweep('KibbleHoop',rect(.012,.028,.004),[(r*math.cos(a),r*math.sin(a),z) for a in np.linspace(0,2*math.pi,29)],M['rust'],.6) for r,z in((.392,.33),(.355,.10))]
KR=Euler((.05,.09,.7)).to_matrix().to_4x4(); ap=KR@Vector((0,0,1.02)); parent('Kibble',[ko,bail]+hoops,Matrix.Translation((kb.x-ap.x,kb.y-ap.y,lastz-.050-ap.z))@KR); print('KIBBLE base z %.2f'%(lastz-.05-ap.z))
# ---------- ladder up the far wall, pale block, rubble shore, drowned timber
d=Vector((.80,.60,0)); foot=cast((8.6,35.2,.4),d); hd=cast((8.6,35.2,2.4),d); side=Vector((-d.y,d.x,0)); a=foot-d*.55; a.z=-.95; b_=hd-d*.14; b_.z=2.4; b_=a+(b_-a)*1.38; rail=[]
for s in(-1,1): sweep('LadderRail',rect(.045,.03,.006),line(a+side*s*.21,b_+side*s*.21,10,.006),M['timber'],.9,.02)
for i in range(15):
    if i in(6,9,10): continue
    q=a.lerp(b_,(i+.7)/15.5); dz=-.16 if i==12 else 0; sweep('LadderRung',circ(.019,7),line(q-side*.25,q+side*.25+Vector((0,0,dz)),2,.002),M['timber'],.6,.03,smooth=True)
pm=pale_src.copy(); pm.name='PaleRock'; pm.color_attributes['Col'].data.foreach_set('color',np.tile([.93,.99,1.,1],len(pm.vertices)).astype(np.float32)); o=bpy.data.objects.new('PaleBlock',pm); scn.collection.objects.link(o); o.location=(7.55,36.2,WATER+.02); o.scale=(.46,.30,.27); o.rotation_euler=(.1,-.12,.5)
for _ in range(230):
    a=random.uniform(0,2*math.pi); r=random.uniform(.80,1.0)
    x=CC[0]+CR[0]*r*math.cos(a); y=CC[1]+CR[1]*r*math.sin(a)
    if y<31.6 and 5.3<x<7.3: continue
    drop(x,y,min(.55,random.lognormvariate(-1.75,.62)),1.2)
for a,b,r in PIL:
    for _ in range(16): q=random.uniform(0,6.3); drop(a+(r+.35)*math.cos(q),b+(r+.35)*math.sin(q),random.uniform(.08,.26),1.0)
for i,(a,b) in enumerate((((6.9,33.4,-.62),(8.3,33.0,-.16)),((10.0,36.0,-.55),(11.6,37.0,.25)),((5.0,33.6,-.6),(4.6,35.3,.35)))): sweep(f'DrownedTimber_{i}',circ(.09,9),line(a,b,8,.012),M['timber'],.9,.04,.2,smooth=True)
def mark(n,l): e=bpy.data.objects.new(n,None); scn.collection.objects.link(e); e.location=l; e.empty_display_size=.15
for i,(x,y) in enumerate(((6.9,32.6),(8.6,33.6),(9.6,35.8),(7.3,37.2),(5.1,28.6))): z0=.6 if y<30 else 1.2; h=cast((x,y,z0),(0,0,1)); mark(f'DDrip_{i}',(x,y,h.z))
mark('DeepEntry',(2.6,23.3,.6)); mark('ChamberEntry',(5.95,30.3,1.3)); mark('ChamberExit',(9.9,39.4,1.3))
# ---------- fit checks along the route
print('FIT  y  height  width  at body height')
worst=[9,9]
for yq in np.arange(23.85,31.6,.45):
    X,f,h,H=nodeat(yq); i=np.searchsorted(NODES[:,1],yq); d=NODES[min(i,len(NODES)-1),:2]-NODES[max(i-1,0),:2]; d/=np.linalg.norm(d); o=(X,yq,f+min(.33,H/2)); up=cast(o,(0,0,1)); dn=cast(o,(0,0,-1)); l=cast(o,(-d[1],d[0],0)); r=cast(o,(d[1],-d[0],0))
    ht=(up-dn).length if up and dn else -1; wd=(l-r).length if l and r else -1; worst=[min(worst[0],ht),min(worst[1],wd)]; print(f'FIT {yq:.2f} {ht:.2f} {wd:.2f}')
print('FIT tightest height %.2f width %.2f'%tuple(worst))
bm=bmesh.new(); bm.from_mesh(tun.data); bd={v for e in bm.edges if e.is_boundary and e.verts[0].co.y>CUT-.3 for v in e.verts}; gaps=sorted(bvh.find_nearest(v.co)[3] for v in bd); bm.free(); print('JOIN verts',len(gaps),'median gap mm %.1f p95 %.1f max %.1f'%(1e3*gaps[len(gaps)//2],1e3*gaps[int(len(gaps)*.95)],1e3*gaps[-1]))
new=[o for o in scn.objects if o.type=='MESH' and (o.name.startswith(('Deep','DLink','Fallen','Girder','Kibble','Ladder','Drowned','Pale')))]; tr=0
for o in new: o.data.calc_loop_triangles(); tr+=len(o.data.loop_triangles)
me.calc_loop_triangles(); print('BUCKET clearance %.2f m'%(min(math.hypot(c[1]-kb.x,c[2]-kb.y) for c in chains if c[0]!='DChain_Kibble')-.39)); print('TRIS new',tr,'rock',len(me.loop_triangles),'links',sum(c[3] for c in chains),'chains',len(chains),'seconds',round(time.time()-T0,1))
bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/deep.blend',compress=True); print('DEEP OK')
