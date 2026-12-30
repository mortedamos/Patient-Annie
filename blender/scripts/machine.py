"""Exit passage + machinery chamber + shaft station, joined to the chain chamber. blender -b --python machine.py -- <projectBlenderDir>
Opens deep.blend, trims its dead-end passage, adds the new section and saves machine.blend. deep.blend is not modified."""
import bpy, bmesh, sys, math, random, ast, time, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import openvdb
ROOT=sys.argv[sys.argv.index('--')+1]; T0=time.time()
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/deep.blend'); scn=bpy.context.scene; old=set(scn.objects)
keep=[]
for f,extra in(('build.py',('perm','grad','jit','til','circ','rect')),('deep.py',('EXIT',))):
    for n in ast.parse(open(f'{ROOT}/scripts/{f}',encoding='utf8').read()).body:
        if isinstance(n,ast.FunctionDef) and (f=='build.py' or n.name in('tube','smin')) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in extra) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(23)
M={k:bpy.data.materials[k.title()] for k in('rock','mud','timber','rust','rockdark')}; slabs=[bpy.data.meshes[f'Rock_{i}'] for i in range(8)]
def flat(n,c,r):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; m.use_backface_culling=False; return m
M['sheet']=flat('Sheet',(.30,.36,.40),.85); M['bone']=flat('Bone',(.20,.155,.095),.85)
CUT=40.2; MC=np.array([11.5,51.5]); MH=np.array([4.4,5.8]); SX,SY=11.5,60.0
PASS=np.vstack([EXIT,[(10.9,43.2,.02,.80,2.05),(10.6,44.9,.02,1.0,2.25),(10.6,46.8,.0,1.15,2.4)]]); THR=np.array([(11.5,56.4,0,1.65,2.75),(11.5,58.9,0,1.65,2.75)])
VX=.06; lo=np.array([.6,22.,-1.7])+VX*np.array([96,290,-70]); hi=np.array([17.0,62.2,8.6]); dim=np.ceil((hi-lo)/VX).astype(int)
D=np.empty(tuple(dim),np.float32); yy=lo[1]+np.arange(dim[1])*VX; zz=lo[2]+np.arange(dim[2])*VX
for i in range(dim[0]):
    x=lo[0]+i*VX; g=np.stack(np.meshgrid(yy,zz,indexing='ij'),-1).reshape(-1,2); p=np.column_stack([np.full(len(g),x),g]); y,z=p[:,1],p[:,2]
    pa,_=tube(p,PASS); th,_=tube(p,THR); a=rbox(x-MC[0],y-MC[1],MH[0],MH[1],1.1); top=3.55-1.0*np.clip(abs(x-MC[0])/MH[0],0,1.2)**2.4+.15*np.sin(y*.8)
    b=np.maximum(-z,z-top); rm=np.where((a>-.45)&(b>-.45),np.hypot(np.maximum(a+.45,0),np.maximum(b+.45,0))-.45,np.maximum(a,b))
    sh=np.maximum(rbox(x-SX,y-SY,1.38,1.28,.2),np.maximum(-5.2-z,z-7.9)); D[i]=np.minimum(smin(smin(rm,pa,.35),th,.2),sh).reshape(dim[1],dim[2])
idx=np.argwhere(np.abs(D)<.62); pts=lo+idx*VX; y=pts[:,1]
fold=pts+.35*np.stack([fbm(pts*.7+3,2),fbm(pts*.7+31,2),0*y],1); rid=1-2*np.abs(perlin(fold*np.array([1.9,1.9,.42])))*1.6; rid2=1-2*np.abs(perlin(fold*np.array([4.3,4.3,.8])+7))*1.6
w1=ss(.05,.55,pts[:,2]+.8); nat=(.30+.70*w1)*(-.15*(rid-.45)-.05*(rid2-.45))+.16*fbm(pts*.7,2)+.045*fbm(pts*3.1,3)+.42*fbm(pts*.33+5,2)*w1+.10*facets(pts*np.array([.9,.9,1.3]))*w1
w=np.maximum(ss(.05,.55,pts[:,2]),ss(58.5,58.9,y)); bed=pts@np.array([.22,.10,1.0])+.12*fbm(pts*.9,2)
cutr=w*(.17*facets(pts*np.array([1.3,1.1,1.9]))+.10*((bed*3.1)%1.0-.5)+.17*fbm(pts*.8,2)+.10*fbm(pts*.33+5,2))+(.35+.65*w)*.055*fbm(pts*3.1,3); cutr*=1-.45*ss(57.2,58.4,y)
c=ss(41.2,44.4,y+.4*fbm(pts*.6,2)); n=nat*(1-c)+cutr*c; n=.5*np.tanh(n/.5); D[tuple(idx.T)]+=n.astype(np.float32)
for a_ in range(3): D=(np.roll(D,1,a_)+2*D+np.roll(D,-1,a_))/4
g=openvdb.FloatGrid(background=1.0); g.copyFromArray(D); P_,Q=g.convertToQuads(isovalue=0.0); P_=np.asarray(P_,float)*VX+lo
ob=mesh('Works',P_,np.asarray(Q)); bm=bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table(); seen=np.zeros(len(bm.verts),bool); comps=[]
for v0 in bm.verts:
    if seen[v0.index]: continue
    st=[v0]; seen[v0.index]=True; c=[]
    while st:
        v=st.pop(); c.append(v)
        for e in v.link_edges:
            o=e.other_vert(v)
            if not seen[o.index]: seen[o.index]=True; st.append(o)
    comps.append(c)
comps.sort(key=len); print('PIECES',len(comps)); bmesh.ops.delete(bm,geom=[v for c in comps[:-1] for v in c],context='VERTS'); bm.to_mesh(ob.data); bm.free()
md=ob.modifiers.new('d','DECIMATE'); md.ratio=.30; me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=me; me.name='Works'
bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y<CUT-.03],context='FACES'); bm.to_mesh(me); bm.free()
if min(me.polygons,key=lambda q:(q.center-Vector((11,50,0))).length).normal.z<0: me.flip_normals()
me.update()
dp=bpy.data.objects['Deep']; bm=bmesh.new(); bm.from_mesh(dp.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y>CUT],context='FACES'); bm.to_mesh(dp.data); bm.free()
# ---------- slots, uv, colour
for k in('rock','mud','rockdark'): me.materials.append(M[k])
nv=len(me.vertices); co=np.empty(nv*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); nf=len(me.polygons); fn=np.empty(nf*3); me.polygons.foreach_get('normal',fn); fn=fn.reshape(-1,3); fc=np.empty(nf*3); me.polygons.foreach_get('center',fc); fc=fc.reshape(-1,3)
lt=np.full(nf,3); lv=np.empty(nf*3,int); me.loops.foreach_get('vertex_index',lv); lf=np.repeat(np.arange(nf),3); p=co[lv]; fy=fc[:,1]; c_=np.maximum(np.bincount(lv,minlength=nv),1)
isf=(fn[:,2]>.6)&(fc[:,2]<np.interp(fy,PASS[:,1],PASS[:,2])+.34)&(fc[:,2]>-1); q_=isf.astype(float)
for _ in range(7): q_=(np.bincount(lv,q_[lf],nv)/c_)[lv].reshape(-1,3).mean(1)
isf=(q_>.5)&(fn[:,2]>.25); wob=1.1*fbm(fc*.8,3); me.polygons.foreach_set('material_index',np.where(isf,1,np.where((fy+wob>43.4)&(fy+wob<57.6),0,2)).astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(nf,bool))
sn=fn.copy(); vn=np.zeros((nv,3))
for _ in range(6):
    vn[:]=0; np.add.at(vn,lv,sn[lf]); vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9); sn=vn[lv].reshape(-1,3,3).sum(1); sn/=np.maximum(np.linalg.norm(sn,axis=1,keepdims=True),1e-9)
uv=p[:,:2]/1.5; f0=np.arange(nf)*3
inpass=~isf&(fy<45.75); insh=~isf&(fy>58.72); inth=~isf&(fy>57.35)&~insh; rm=~isf&~inpass&~insh&~inth; rf=rm&(sn[:,2]<-.60); wl=rm&~rf
k=rf[lf]; uv[k]=p[k][:,:2]/2.4+.3
def wrap(sel,c,h,off,cut): # around a vertical axis, measured along the wall so the texture keeps its size
    a=np.linspace(0,2*math.pi,721); r=1/np.maximum(np.abs(np.cos(a))/h[0],np.abs(np.sin(a))/h[1]); q=np.column_stack([r*np.cos(a),r*np.sin(a)]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]
    k=sel[lf]; t=np.mod(np.arctan2(p[k,1]-c[1],p[k,0]-c[0]),2*math.pi); u=np.mod(np.interp(t,a,s)-np.interp(cut%(2*math.pi),a,s),s[-1]).reshape(-1,3); u=np.where(u.max(1,keepdims=True)-u>s[-1]/2,u+s[-1],u).ravel(); uv[k]=np.column_stack([u,p[k,2]])/2.4+off
wrap(wl,MC,MH,.1,math.radians(-99)); wrap(insh,(SX,SY),(1.38,1.28),.7,math.radians(-90))
k=inth[lf]; uv[k]=np.column_stack([p[k,1],np.arctan2(p[k,0]-11.5,p[k,2]-1.2)*1.6])/2.4+.45; k=(inth&(np.abs(sn[:,1])>.62))[lf]; uv[k]=p[k][:,[0,2]]/2.4+.15
door=wl&(fy<46.6)&(np.abs(fc[:,0]-10.6)<1.05); k=door[lf]; uv[k]=p[k][:,[0,2]]/2.4+.2; strip=wl&~door
def wallinit(X):
    a=np.linspace(0,2*math.pi,721); r=1/np.maximum(np.abs(np.cos(a))/MH[0],np.abs(np.sin(a))/MH[1]); q=np.column_stack([r*np.cos(a),r*np.sin(a)]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]
    t=np.mod(np.arctan2(X[:,1]-MC[1],X[:,0]-MC[0]),2*math.pi); return np.stack([np.mod(np.interp(t,a,s)-np.interp(math.radians(261),a,s),s[-1]),X[:,2]],1)
rk=~isf; uvstats(uv,'before'); relax(np.nonzero(strip)[0],wallinit,26,26); relax(np.nonzero(rf)[0],lambda X:X[:,:2].copy(),26,26)
for n_,k_ in(('walls',strip),('roof',rf),('door',door),('throat',inth),('shaft',insh)): rk=k_; uvstats(uv,n_)
rk=inpass
def tubeinit(X):
    S=np.r_[0,np.cumsum(np.linalg.norm(np.diff(PASS[:,:2],axis=0),axis=1))]; best=np.full(len(X),1e9); s=np.zeros(len(X)); a=np.zeros(len(X))
    for i in range(len(PASS)-1):
        d=PASS[i+1,:2]-PASS[i,:2]; L=np.linalg.norm(d); d=d/L; t=np.clip((X[:,:2]-PASS[i,:2])@d,0,L); e=X[:,:2]-PASS[i,:2]-d*t[:,None]; h=np.linalg.norm(e,axis=1); side=e[:,1]*d[0]-e[:,0]*d[1]; m=h<best; best[m]=h[m]; s[m]=(S[i]+t)[m]; a[m]=np.arctan2(side,X[:,2]-1.0)[m]
    return np.stack([s,a*1.1],1)
relax(np.nonzero(rk)[0],tubeinit,30,30); uvstats(uv,'passage'); rk=~isf; uvstats(uv,'whole section')
me.uv_layers.new(name='UVMap').data.foreach_set('uv',uv.ravel().astype(np.float32))
low=fbm(co*.55,3); lum=np.clip(.80+.34*low,.42,1)[:,None]; t=np.clip(.5+.9*fbm(co*.35+9,2),0,1)[:,None]; col=lum*(np.array([.76,.84,.95])*(1-t)+np.array([1.,.90,.76])*t)
def stain(x0,y0,r,amt): d=np.hypot(co[:,0]-x0,co[:,1]-y0)+.35*fbm(co*np.array([2.2,2.2,.5]),3); return (np.clip(ss(r,r*.35,d)*(1+1.1*fbm(co*np.array([4,4,1.]),2)),0,1)*amt)[:,None]
for s in(stain(7.2,52.8,1.3,.85),stain(15.8,49.0,.9,.8),stain(9.9,57.4,.8,.8),stain(12.9,60.8,1.0,.9),stain(11.5,43.1,.6,.7)): col=col*(1-s)+np.array([.98,.52,.12])*s
ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.clip(col,0,1),np.ones((nv,1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
bvh=BVHTree.FromObject(ob,bpy.context.evaluated_depsgraph_get())
def cast(o,d): h=bvh.ray_cast(Vector(o),Vector(d)); return h[0]
def gnd(x,y,z0=1.):
    h=bvh.ray_cast(Vector((x,y,z0)),Vector((0,0,-1))); u=bvh.ray_cast(Vector((x,y,z0)),Vector((0,0,1))); return h[0].z if h[0] and h[1].z>.2 and h[0].z>-1 and u[0] and u[1].z<0 else None
def G(x,y): z=gnd(x,y); return 0. if z is None else z
def roofz(x,y): h=cast((x,y,1.2),(0,0,1)); return h.z if h else 3.
print('ROCK seconds',round(time.time()-T0,1))
# ---------- shape helpers
I4=Matrix.Identity(4); RU=M['rust']; TI=M['timber']
def fin(name,bm,mat,smooth=False,dent=0.,s=.7):
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); m=bpy.data.meshes.new(name); bm.to_mesh(m); bm.free()
    if dent:
        v=np.array([a.co for a in m.vertices]); d=dent*perlin(v*3.1+random.random()*9)
        for a,q in zip(m.vertices,d): a.co+=a.normal*float(q)
    boxuv(m,s); m.materials.append(mat); m.polygons.foreach_set('use_smooth',np.full(len(m.polygons),smooth))
    if smooth: m.set_sharp_from_angle(angle=math.radians(40))
    o=bpy.data.objects.new(name,m); scn.collection.objects.link(o); return o
def plate(name,poly,th,ax,at,mat=None,bev=.006): # flat plate cut to `poly`, thickness along axis ax (0 x, 1 y, 2 z), sitting at `at`
    bm=bmesh.new(); f=lambda q,h:{0:(at+h,q[0],q[1]),1:(q[0],at+h,q[1]),2:(q[0],q[1],at+h)}[ax]; a=[bm.verts.new(f(q,-th/2)) for q in poly]; b=[bm.verts.new(f(q,th/2)) for q in poly]; n=len(poly); bm.faces.new(a[::-1]); bm.faces.new(b)
    for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    if bev: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,th*.3),segments=1,affect='EDGES')
    return fin(name,bm,mat or RU)
def lathe(name,prof,seg,mat=None,at=(0,0,0),dent=0.,s=.6): # prof (radius, along x), closed loop
    bm=bmesh.new(); rows=[[bm.verts.new((at[0]+x,at[1]+r*math.cos(a),at[2]+r*math.sin(a))) for a in np.linspace(0,2*math.pi,seg,endpoint=False)] for r,x in prof]
    for a,b in zip(rows,rows[1:]+rows[:1]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    return fin(name,bm,mat or RU,True,dent,s)
def bolt(a,d,r=.017,h=.016): a=Vector(a); return sweep('Bolt',circ(r,6),[a,a+Vector(d)*h],RU,.5)
def bar(n,a,b,pr,mat=None,wob=.002,k=3): return sweep(n,pr,line(a,b,k,wob),mat or RU,.7,.015)
def curve(ps,n=8): # Catmull-Rom through ps
    ps=[Vector(q) for q in ps]; ps=[ps[0]*2-ps[1]]+ps+[ps[-1]*2-ps[-2]]; out=[]
    for a,b,c,d in zip(ps,ps[1:],ps[2:],ps[3:]):
        for t in np.linspace(0,1,n,endpoint=False): out.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return out+[ps[-2]]
ANG=[(-.025,-.025),(.025,-.025),(.025,-.017),(-.017,-.017),(-.017,.025),(-.025,.025)]
def group(f): # objects made by f
    b=set(scn.objects); f(); return [o for o in scn.objects if o not in b]
# ---------- track from the shaft to the loader
TX=11.5; ys=np.arange(47.2,58.7,.4); RP=[(-.035,0),(.035,0),(.035,.012),(.009,.022),(.009,.06),(.022,.068),(.022,.09),(-.022,.09),(-.022,.068),(-.009,.06),(-.009,.022),(-.035,.012)]
for s in(-1,1): sweep('WRail',RP,[(TX+s*.31+.010*math.sin(y*3+s),y,.085+.010*math.sin(y*1.7+s)) for y in ys],RU,.8,smooth=True)
for i,y in enumerate(np.arange(47.4,58.4,.74)):
    if i in(4,11): continue
    a=random.uniform(-.08,.08); sweep('WSleeper',rect(.085,.055,.02),line((TX-.56,y-a,.03),(TX+.56,y+a,.03),4,.008),TI,.9,.06)
# ---------- rocker loader, local +Y towards its bucket, wheels on z=0
def loader():
    side=[(-.62,.34),(.60,.34),(.66,.46),(.66,1.18),(.62,1.29),(.52,1.36),(-.50,1.36),(-.62,1.34)]
    for s in(-1,1):
        plate('LSide',side,.022,0,s*.40)
        for q in((-.55,.42),(-.55,.80),(-.55,1.22),(-.2,1.28),(.2,1.28),(.55,1.18),(.58,.80),(.55,.42),(.1,.40),(-.25,.40)): bolt((s*.411,*q),(s,0,0))
        bar('LRunner',(s*.415,-.62,.35),(s*.415,.66,.35),rect(.030,.045,.006)); bar('LEdge',(s*.39,-.63,.36),(s*.39,-.63,1.36),ANG)
        plate('LArm',[(.35,.52),(.55,.40),(1.02,.46),(1.10,.62),(.95,.68),(.60,.66)],.035,0,s*.30); sweep('LPin',circ(.05,10),[(s*.27,1.02,.57),(s*.44,1.02,.57)],RU,.5,smooth=True)
    plate('LTop',[(-.41,-.64),(.41,-.64),(.41,.56),(-.41,.56)],.025,2,1.365); plate('LFront',[(-.40,.40),(.40,.40),(.40,1.30),(-.40,1.30)],.02,1,.64); plate('LDeck',[(-.42,-.72),(.42,-.72),(.42,.70),(-.42,.70)],.05,2,.33)
    plate('LTorn',[(-.12,1.36),(.14,1.36),(.20,1.62),(.02,1.72),(-.16,1.58)],.012,0,-.30)
    bar('LRearLip',(-.42,-.63,1.34),(.42,-.63,1.34),rect(.05,.03,.006)); bar('LRearSill',(-.42,-.64,.40),(.42,-.64,.40),rect(.04,.05,.006))
    lathe('LDrum',[(.05,-.24),(.30,-.24),(.30,-.20),(.17,-.18),(.16,-.06),(.175,.0),(.16,.06),(.17,.18),(.30,.20),(.30,.24),(.05,.24)],26,at=(0,-.22,.74)); sweep('LShaft',circ(.045,10),[(-.39,-.22,.74),(.39,-.22,.74)],RU,.5,smooth=True)
    lathe('LMotor',[(.02,-.16),(.17,-.16),(.19,-.12),(.19,.12),(.17,.16),(.02,.16)],18,at=(.16,.25,.62))
    for y in(-.38,.38):
        sweep('LAxle',circ(.04,8),[(-.42,y,.17),(.42,y,.17)],RU,.5)
        for s in(-1,1): lathe('LWheel',[(.03,-.05),(.15,-.045),(.205,-.05),(.205,-.03),(.165,-.02),(.16,.045),(.10,.035),(.09,.06),(.03,.06)] if s>0 else [(.03,.05),(.15,.045),(.205,.05),(.205,.03),(.165,.02),(.16,-.045),(.10,-.035),(.09,-.06),(.03,-.06)],22,at=(s*.31,y,.165))
    # controls on the left, the side the player passes
    seen_=set(scn.objects); X=-.415; lathe('LValve',[(.01,-.03),(.10,-.03),(.10,.03),(.07,.045),(.01,.045)],18,at=(X-.02,-.28,1.10)); bar('LLever',(X-.06,-.30,1.08),(X-.10,-.10,1.27),rect(.012,.022,.004)); lathe('LKnob',[(.005,-.03),(.03,-.02),(.03,.02),(.005,.03)],10,at=(X-.10,-.09,1.28))
    lathe('LCyl',[(.005,-.05),(.065,-.05),(.065,.05),(.005,.05)],14,at=(X-.05,.33,.98)); sweep('LCylBody',circ(.055,12),[(X-.06,.33,.74),(X-.06,.33,1.0)],RU,.5,smooth=True); lathe('LManifold',[(.005,-.05),(.06,-.05),(.06,.05),(.005,.05)],12,at=(X-.05,.02,.86)); bar('LRod',(X-.03,-.55,.93),(X-.03,.10,.90),rect(.014,.014,.004))
    sweep('LHandle',circ(.013,7),curve([(X-.02,.12,1.30),(X-.09,.20,1.31),(X-.10,.27,1.18),(X-.03,.29,1.05)],6),RU,.5,smooth=True)
    for k in(0,1): sweep('LHose',circ(.021,8),curve([(X-.08,.0,.88-.05*k),(X-.16-.03*k,-.20,.87-.05*k),(X-.19-.04*k,-.36-.04*k,.66),(X-.15-.05*k,-.30+.10*k,.36),(X-.10-.12*k,-.12+.2*k,.10+.02*k),(X-.22-.1*k,.15+.25*k,-.03)]),M['rockdark'],.5,smooth=True)
    sweep('LHoseUp',circ(.024,8),curve([(X-.08,.05,.90),(X-.15,.02,1.05),(X-.05,-.02,1.42),(-.27,-.22,1.43),(-.36,-.50,1.42),(-.44,-.70,1.15),(-.47,-.76,.55),(-.40,-.95,.0),(-.15,-1.30,-.12),(-.30,-1.62,-.13)]),M['rockdark'],.5,smooth=True)
    for o in set(scn.objects)-seen_: o.data.transform(Matrix.Scale(-1,4,(1,0,0))); o.data.flip_normals()
    # bucket: curved scoop, open to the front, tipped down onto the floor
    pr=[(.62,1.06),(.70,.62),(.74,.34),(.90,.12),(1.12,.04),(1.62,.02)]; bm=bmesh.new(); W_=.46; out=[pr[0]]; 
    for a,b in zip(pr,pr[1:]): out+=[tuple(np.array(a)+(np.array(b)-np.array(a))*t) for t in(.34,.67,1.)]
    xs=np.linspace(-W_,W_,9); rows=[[bm.verts.new((x,q[0]+.34,q[1])) for q in out] for x in xs]
    for a,b in zip(rows,rows[1:]):
        for i in range(len(out)-1): bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
    b=fin('LBucket',bm,RU,False,.035); md=b.modifiers.new('s','SOLIDIFY'); md.thickness=.02; nm=bpy.data.meshes.new_from_object(b.evaluated_get(bpy.context.evaluated_depsgraph_get())); b.modifiers.clear(); b.data=nm
    cheek=[(q[0]+.34,q[1]) for q in pr]+[(1.90,.10),(1.42,.70),(1.12,1.04)]
    for s in(-1,1): plate('LCheek',cheek,.018,0,s*W_)
    bar('LBLip',(-.48,1.97,.03),(.48,1.97,.03),rect(.05,.016,.004)); bar('LBRim',(-.47,.97,1.07),(.47,.97,1.07),rect(.03,.02,.005)); bar('LBHinge',(-.40,1.03,.57),(.40,1.03,.57),circ(.04,8))
LO=group(loader); LM=Matrix.Translation((TX,49.8,.175))@Euler((.0,.035,math.pi+.03)).to_matrix().to_4x4(); parent('Loader',LO,LM)
# slack haul chain hanging out of the loader's open back
lk=bpy.data.meshes['Link']; q=curve([LM@Vector(v) for v in((.0,-.40,.72),(.02,-.70,.42),(.05,-.95,.08),(-.10,-1.25,-.13),(.18,-1.55,-.14),(.42,-1.50,-.14))],40); acc=0; n=0; last=q[0]
for a,b in zip(q,q[1:]):
    acc+=(b-a).length
    if acc>=.0945:
        acc=0; o=bpy.data.objects.new('WLink',lk); scn.collection.objects.link(o); z=max(a.z,G(a.x,a.y)+.02); o.matrix_world=Matrix.Translation((a.x,a.y,z))@(b-a).to_track_quat('Y','Z').to_matrix().to_4x4()@Matrix.Rotation((n%2)*math.pi/2+random.gauss(0,.2),4,'Y')@Matrix.Scale(1.35,4); n+=1
# ---------- winding drum, axis along x
DX,DY,DZ=9.05,52.6,1.02
def drum():
    r=[(.05,-.70),(.60,-.70)]+[(.62+(.016 if i%2 else 0),-.66+1.32*i/64) for i in range(65)]+[(.60,.70),(.05,.70)]; lathe('Barrel',r,44,s=.8)
    for s in(-1,1):
        x=s*.76; lathe('Rim',[(.74,x-.06),(.88,x-.06),(.90,x-.045),(.90,x+.045),(.88,x+.06),(.74,x+.06)],44); lathe('Hub',[(.05,x-.09),(.16,x-.09),(.16,x+.09),(.05,x+.09)],20)
        for k in range(6):
            a=k*math.pi/3+.35; d=Vector((0,math.cos(a),math.sin(a))); e=Vector((0,-d.z,d.y)); vs=[]; bm=bmesh.new()
            for u,ww in((.13,.055),(.78,.085)):
                for sx,sw in((-1,-1),(1,-1),(1,1),(-1,1)): vs.append(bm.verts.new(Vector((x+sx*.028,0,0))+d*u+e*sw*ww))
            for i in range(4): bm.faces.new((vs[i],vs[(i+1)%4],vs[4+(i+1)%4],vs[4+i]))
            bm.faces.new(vs[:4]); bm.faces.new(vs[4:]); fin('Spoke',bm,RU)
    sweep('DShaft',circ(.055,12),[(-1.12,0,0),(1.12,0,0)],RU,.5,smooth=True)
    for s in(-1,1):
        x=s*1.0; plate('Bearing',[(-.30,-.62)]+[(.20*math.cos(a),.20*math.sin(a)) for a in np.linspace(math.pi,0,9)]+[(.30,-.62)],.12,0,x); plate('BearFoot',[(-.42,-.66),(.42,-.66),(.42,-.60),(-.42,-.60)],.20,0,x)
        for y in(-.36,.36): bolt((x+.04,y,-.60),(0,0,1),.022,.03)
        sweep('Plinth',rect(.17,.20,.02),line((x,-1.05,-.84),(x,1.05,-.84),6,.01),TI,.9,.05)
    bar('BLever',(1.32,-.95,-1.0),(1.30,-1.05,.42),rect(.016,.045,.004)); bar('BGrip',(1.30,-1.05,.42),(1.30,-1.075,.68),circ(.020,8)); sweep('BQuad',rect(.012,.028,.004),[(1.28,-1.0+.46*math.sin(a),-.62+.50*math.cos(a)) for a in np.linspace(-.9,.9,11)],RU,.5)
    bar('BLink',(1.26,-.98,-.52),(.80,-.30,-.70),rect(.014,.03,.004)); sweep('BBand',rect(.05,.008,.003),[(.76,.925*math.cos(a),.925*math.sin(a)) for a in np.linspace(math.radians(200),math.radians(385),20)],RU,.5)
    for s in(-1,1): bar('BPost',(1.28,-1.0+s*.36,-1.02),(1.28,-1.0+s*.36,-.28),rect(.014,.026,.004))
parent('WindingDrum',group(drum),Matrix.Translation((DX,DY,DZ)))
# the haulage rope left the drum and lies slack across the floor to the shaft, where it parted
rp=[(DX+.35,DY+.60,DZ-.30),(DX+.36,DY+.85,.45)]+[(x,y,G(x,y)+.03) for x,y in((9.55,54.0),(9.2,54.9),(9.9,55.5),(10.6,55.0),(10.9,55.7),(10.3,56.5),(10.7,57.4),(11.0,58.2))]; pe=curve(rp,9)
for a in pe[14:]: a.z=max(a.z,G(a.x,a.y)+.022)
sweep('Rope',circ(.021,7),pe,RU,.25,.04,8.,smooth=True); e=pe[-1]
for i in range(9): sweep('Fray',circ(.004,4),curve([e,e+Vector((random.uniform(-.08,.08),.10,random.uniform(.02,.10))),e+Vector((random.uniform(-.2,.2),random.uniform(.15,.3),random.uniform(0,.2)))],4),RU,.3)
# ---------- shaft station: timbers, guides, sheave, cage
def tpost(a,b,r): return sweep('WPost',[(x*random.uniform(.9,1.08),z*random.uniform(.9,1.08)) for x,z in circ(r,9)],line(a,b,9,.010),TI,.9,.035,random.uniform(-.3,.3),smooth=True)
for s in(-1,1): tpost((TX+s*1.36,57.9,-.1),(TX+s*1.30,57.95,2.42),.12)
sweep('WCap',rect(.12,.11,.02),line((TX-1.75,57.95,2.50),(TX+1.75,57.92,2.46),9,.01),TI,.9,.03,.05)
for x in(-1.05,1.05):
    for y in(-.92,.92): bar('Guide',(SX+x,SY+y,-5.1),(SX+x+random.uniform(-.04,.04),SY+y,7.6),rect(.055,.045,.008),RU if y>0 else TI,.012,12)
for z in(-3.4,-1.5,3.05,5.4):
    for y in(-1.02,1.02): bar('Bunton',(SX-1.6,SY+y,z+random.uniform(-.05,.05)),(SX+1.6,SY+y,z),rect(.07,.08,.01),TI,.008,6)
bar('SheaveBeam',(SX-1.6,SY,3.22),(SX+1.6,SY,3.22),[(-.07,-.11),(.07,-.11),(.07,-.095),(.012,-.085),(.012,.085),(.07,.095),(.07,.11),(-.07,.11),(-.07,.095),(-.012,.085),(-.012,-.085),(-.07,-.095)])
lathe('Sheave',[(.05,-.05),(.09,-.05),(.09,-.02),(.23,-.018),(.24,-.045),(.31,-.05),(.27,.0),(.31,.05),(.24,.045),(.23,.018),(.09,.02),(.09,.05),(.05,.05)],32,at=(SX+.02,SY-.14,2.78))
for s in(-1,1): bar('SheaveHang',(SX+.02+s*.075,SY-.14,3.16),(SX+.02+s*.075,SY-.14,2.70),rect(.010,.04,.003))
sweep('SheavePin',circ(.03,8),[(SX-.10,SY-.14,2.78),(SX+.14,SY-.14,2.78)],RU,.5)
def cage():
    w,d,h=.74,.68,2.08
    for x in(-w,w):
        for y in(-d,d): bar('CPost',(x,y,0),(x,y,h),ANG,k=5)
        for z in(.03,1.02,h): bar('CRail',(x,-d,z),(x,d,z),ANG)
        bar('CBrace',(x,-d,.05),(x,d,1.0),rect(.004,.024,.002))
    for z in(.03,1.02,h): bar('CRailB',(-w,d,z),(w,d,z),ANG)
    for z in(.03,h): bar('CRailF',(-w,-d,z),(w,-d,z),ANG)
    for i in range(7): x=-w+.11+i*.212; sweep('CFloor',rect(.095,.018,.005),line((x,-d,.05+random.uniform(-.006,.006)),(x,d-(.35 if i==5 else 0),.05),4,.004),TI,.9,.03)
    plate('CRoof',[(-w-.03,-d-.03),(w+.03,-d-.03),(w+.03,d+.03),(-w-.03,d+.03)],.014,2,h+.03); bar('CHead',(-w,0,h+.09),(w,0,h+.09),rect(.05,.05,.008)); sweep('CEye',circ(.014,8),[(.0,.07*math.cos(a),h+.19+.07*math.sin(a)) for a in np.linspace(0,2*math.pi,15)],RU,.4,smooth=True)
def wire(o,u,v,U,Vv,sp=.072): # diamond mesh over a U by Vv panel starting at o
    o,u,v=Vector(o),Vector(u),Vector(v); vs=[]; fs=[]; nn=u.cross(v)*.0022
    for s in(0,1):
        c=-Vv+sp*.5
        while c<U:
            t0=max(0,-c); t1=min(Vv,U-c)
            if t1-t0>.02 and random.random()>.03:
                f=lambda t:o+u*((c+t) if not s else U-(c+t))+v*t; a,b=f(t0),f(t1); r=(b-a).normalized().cross(nn.normalized())*.0024; k=len(vs); vs+=[a+nn,a+r-nn,a-r-nn,b+nn,b+r-nn,b-r-nn]; fs+=[(k,k+1,k+4,k+3),(k+1,k+2,k+5,k+4),(k+2,k,k+3,k+5)]
            c+=sp*1.42
    o_=mesh('Wire',vs,fs); boxuv(o_.data,.3); o_.data.materials.append(RU); return o_
def cagemesh():
    for x in(-.75,.75): wire((x,-.68,.03),(0,1,0),(0,0,1),1.36,2.03)
    wire((-.74,.69,.03),(1,0,0),(0,0,1),1.48,2.03)
def gate():
    for x in(0,.66,1.32): bar('GBar',(x,0,0),(x,0,1.30),ANG)
    for z in(0,1.30): bar('GRail',(0,0,z),(1.32,0,z),ANG)
    bar('GDiag',(.02,0,.03),(.64,0,1.27),rect(.016,.006,.002)); bar('GDiag',(1.30,0,.03),(.68,0,1.27),rect(.016,.006,.002)); wire((0,.012,0),(1,0,0),(0,0,1),1.32,1.30)
    # torn pale sheet thrown over the gate
    nx,ny=40,30; vs=[]; 
    for j in range(ny):
        t=j/(ny-1)
        for i in range(nx):
            u=i/(nx-1); hem=.80+.16*math.sin(u*5.1+.6)+.07*math.sin(u*13+2)+.05*math.sin(u*29); L=-.30-.10*math.sin(u*4)+(.30+.10*math.sin(u*4)+hem)*t; amp=.035*min(1,abs(L)*3); f=amp*math.sin(u*17+L*2.2)+.02*math.sin(u*31+1); x=.12+.62*u+.05*math.sin(L*3)-.10*(u-.5)*max(0,L)
            if L<0: vs.append((x,.045+abs(f),1.335+L))
            elif L<.06: a=L/.06*math.pi; vs.append((x,.045*math.cos(a),1.335+.03*math.sin(a)))
            else: vs.append((x,-.045-abs(f)*(.4+L)-.05*L,1.335-(L-.06)))
    fs=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1) if not (.62<i/nx<.62+.05*(j/ny-.55) ) and math.hypot(i/nx-.30,j/ny-.72)>.055+.02*math.sin(i*2.1+j) and math.hypot(i/nx-.80,j/ny-.50)>.035]
    s=mesh('Sheet',vs,fs); boxuv(s.data,.6); s.data.materials.append(M['sheet']); s.data.polygons.foreach_set('use_smooth',np.ones(len(fs),bool))
CM=Matrix.Translation((SX+.02,SY-.05,-.16))@Euler((.035,-.055,.03)).to_matrix().to_4x4(); parent('Cage',group(cage)+group(cagemesh),CM); parent('CageGate',group(gate),CM@Matrix.Translation((-.74,-.72,.10))@Matrix.Rotation(math.radians(-38),4,'Z'))
top=CM@Vector((0,0,2.33)); 
def links(a,b,s=1.35):
    d=b-a; n=int(d.length/(.070*s)); R=d.to_track_quat('Y','X').to_matrix().to_4x4()
    for i in range(n+1): o=bpy.data.objects.new('WLink',lk); scn.collection.objects.link(o); o.matrix_world=Matrix.Translation(a+d*(i/max(n,1)))@R@Matrix.Rotation((i%2)*math.pi/2+random.gauss(0,.12),4,'Y')@Matrix.Scale(s,4)
links(top,Vector((SX+.02,SY-.43,2.78)),1.35); links(Vector((SX+.02,SY+.15,2.76)),Vector((SX+.05,SY+.17,2.2)),1.35)
sweep('Bridge',rect(.13,.022,.006),line((TX-.30,58.35,G(TX-.3,58.35)+.05),(TX-.22,59.42,-.02),5,.006),TI,.9,.03)
# ---------- roof timbers
for y,a,b,brk in((48.3,8.3,14.3,0),(55.3,8.0,14.6,1)):
    h=min(roofz(x,y) for x in(a+.4,(a+b)/2-1.5,(a+b)/2+1.5,b-.4))-.16; h=min(h,2.75); tpost((a,y,G(a,y)-.1),(a+.12,y+.06,h),.12); tpost((b,y,G(b,y)-.1),(b-.05,y-.08,h),.12)
    if brk: m_=Vector(((a+b)/2+.9,y+.1,h-.28)); sweep('WCap',rect(.11,.11,.02),line((a-.3,y+.05,h+.1),m_,8,.01),TI,.9,.03,.1); sweep('WCap',rect(.11,.11,.02),line(m_+Vector((.02,.05,.03)),(b+.3,y-.05,h+.1),6,.01),TI,.9,.03,-.1)
    else: sweep('WCap',rect(.11,.11,.02),line((a-.3,y+.05,h+.1),(b+.3,y-.05,h+.08),11,.012),TI,.9,.03,.05)
tpost((12.95,55.25,G(12.95,55.25)-.1),(13.15,55.3,2.36),.10); tpost((13.6,52.4,G(13.6,52.4)+.10),(15.3,51.2,.32),.11)
# ---------- air pipe on the right wall, scrap heap, broken wheel
def wallx(y,z): h=cast((13.,y,z),(1,0,0)); return h.x if h else 15.7
sy=np.arange(46.9,56.6,.5); xs=np.array([wallx(y,2.0) for y in sy]); xs=np.array([xs[max(0,i-2):i+3].min() for i in range(len(xs))])-.14; xs=np.convolve(np.pad(xs,2,'edge'),np.ones(5)/5,'valid'); pp=[(float(x),float(y),2.0+.03*math.sin(y*2)) for x,y in zip(xs,sy)]; sweep('WPipe',circ(.075,14),pp,RU,.8,.01,smooth=True)
for i in(1,7,13): a=Vector(pp[i]); d=(Vector(pp[i+1])-a).normalized(); sweep('WFlange',circ(.12,14),[a-d*.03,a+d*.03],RU,.6,smooth=True); bar('WHang',a+Vector((-.03,.0,.0)),a+Vector((-.03,.01,max(.2,roofz(a.x-.05,a.y)-a.z+.05))),rect(.012,.004,.001))
for i in range(15):
    c=Vector((14.6+random.gauss(0,.35),53.9+random.gauss(0,.45),0)); a=random.uniform(-.7,.7)+(math.pi/2 if i%3 else .3); L=random.uniform(.6,1.35); d=Vector((math.cos(a)*L,math.sin(a)*L,random.uniform(-.1,.32))); p0,p1=c-d,c+d; zz_=.06+i*.035
    if cast((c.x,c.y,.9),d.normalized()) and (cast((c.x,c.y,.9),d.normalized())-Vector((c.x,c.y,.9))).length<L: p1=c+d*.45
    p0.z=max(p0.z+zz_,.05); p1.z=max(p1.z+zz_,.05); bar('Scrap',p0,p1,(circ(random.uniform(.03,.06),10),rect(.05,.05,.01),ANG)[i%3],(RU,TI,RU)[i%3],.006,5)
o=plate('ScrapPlate',[(-.35,-.02),(.38,0),(.42,.5),(.10,.62),(-.36,.45)],.012,2,0); o.matrix_world=Matrix.Translation((13.75,54.4,.17))@Euler((.35,.18,.7)).to_matrix().to_4x4()
def wheel(): lathe('BWheel',[(.04,-.03),(.06,-.03),(.20,-.012),(.27,-.03),(.30,-.03),(.30,.03),(.27,.03),(.20,.012),(.06,.03),(.04,.03)],26); sweep('BWPin',circ(.032,8),[(-.02,0,0),(.32,.0,.0)],RU,.5)
parent('LooseWheel',group(wheel),Matrix.Translation((13.35,53.35,.16))@Euler((0,-1.15,.5)).to_matrix().to_4x4())
# ---------- bones behind the drum
def bone(a,b,r):
    a,b=Vector(a),Vector(b); m=(a+b)/2+Vector((random.gauss(0,.01),random.gauss(0,.01),.006)); sweep('Bone',circ(1,8),curve([a,m,b],7),M['bone'],.3,.06,taper=lambda t:r*(1+1.25*(abs(2*t-1)**7)-.55*(abs(2*t-1)>.99)),smooth=True)
BX,BY=8.15,54.75
for i in range(9): x,y=BX+random.gauss(0,.28),BY+random.gauss(0,.26); a=random.uniform(0,6.3); L=random.uniform(.10,.20); z=G(x,y)+random.uniform(-.004,.014); bone((x-L*math.cos(a),y-L*math.sin(a),z),(x+L*math.cos(a),y+L*math.sin(a),z+random.uniform(0,.03)),random.uniform(.009,.014))
for i in range(11):
    x,y=BX+.15+random.gauss(0,.22),BY+random.gauss(0,.24); a=random.gauss(.6,.8) if i<6 else random.uniform(0,6.3); d=Vector((math.cos(a),math.sin(a),0)); e=Vector((-d.y,d.x,0))*random.choice((-1,1)); up=random.uniform(.0,.10) if i<5 else .012; L=random.uniform(.18,.30); z=G(x,y)+.002; o=Vector((x,y,z))
    sweep('Bone',rect(.007,.0045,.002),curve([o,o+d*L*.3+e*.05+Vector((0,0,up*.8+.008)),o+d*L*.7+e*.06+Vector((0,0,up+.008)),o+d*L+e*.0+Vector((0,0,.004))],6),M['bone'],.3,.05,smooth=True)
for i in range(10): x=BX+.05+(i*.045 if i<4 else random.gauss(.1,.3)); y=BY-.10+(i*.012 if i<4 else random.gauss(0,.26)); lathe('Bone',[(.004,-.012),(.020,-.013),(.017,0),(.020,.013),(.004,.012)],8,M['bone'],at=(x,y,G(x,y)+.012))
# ---------- mineral straws above the drum, rubble, shaft water
n=0
for _ in range(120):
    if n>=46: break
    x,y=DX+random.gauss(.1,.9),DY+random.gauss(.2,1.0); h=cast((x,y,2.3),(0,0,1))
    if not h: continue
    n+=1; L=min(.55,random.lognormvariate(-1.7,.6)); sweep('Straw',circ(.0045,5),line((x,y,h.z+.03),(x+random.gauss(0,.006),y,h.z-L),2),M['bone'],.3,taper=lambda t:1-.45*t)
def drop(x,y,s):
    z=gnd(x,y)
    if z is None or z>.7: return
    o=rock(x,y,s,z); o.name='WRubble'
for _ in range(430):
    y=random.uniform(46.,57.4); s=random.choice((-1,1)); h=cast((TX,y,.5),(s,0,0))
    if h: drop(h.x-s*abs(random.gauss(.05,.33)),y,min(.40,random.lognormvariate(-2.3,.65)))
for _ in range(150): i=random.randrange(1,len(PASS)-1); t=random.random(); q=PASS[i]*(1-t)+PASS[i+1]*t; drop(q[0]+random.choice((-1,1))*q[3]*random.uniform(.5,1.05),q[1],random.uniform(.02,.13))
for _ in range(190): drop(random.uniform(7.4,15.6),random.uniform(46,58),random.uniform(.015,.05))
for _ in range(34): drop(12.5+random.gauss(0,.55),56.1+random.gauss(0,.4),random.uniform(.06,.24))
wm=bpy.data.materials['Water']; wo=mesh('ShaftWater',[(SX-1.9,SY-1.8,-3.7),(SX+1.9,SY-1.8,-3.7),(SX+1.9,SY+1.8,-3.7),(SX-1.9,SY+1.8,-3.7)],[(0,1,2,3)]); boxuv(wo.data,1.); wo.data.materials.append(wm)
def mark(n,l): e=bpy.data.objects.new(n,None); scn.collection.objects.link(e); e.location=l; e.empty_display_size=.15
for i,(x,y) in enumerate(((10.9,43.0),(9.2,51.6),(13.9,49.4),(12.0,55.9),(11.9,60.7))): h=cast((x,y,1.),(0,0,1)); mark(f'WDrip_{i}',(x,y,h.z))
mark('WorksEntry',(10.6,46.4,1.3)); mark('ShaftEntry',(11.5,58.1,1.3))
# ---------- checks
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
RT=[(9.9,39.5),(10.3,41.3),(10.9,43.2),(10.6,45),(10.5,47),(10.45,49.5),(10.7,51.2),(10.75,53),(10.75,54.6),(11.2,56),(11.5,57.3),(11.5,58.2)]; worst=(9,)
for a,b in zip(RT,RT[1:]):
    for t in np.linspace(0,1,10,endpoint=False):
        x,y=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t
        for z in(.45,.9,1.5):
            for k in range(24):
                d=Vector((math.cos(k*math.pi/12),math.sin(k*math.pi/12),0)); h=scn.ray_cast(dg,Vector((x,y,z)),d,distance=2)
                if h[0]: worst=min(worst,((h[1]-Vector((x,y,z))).length,round(x,2),round(y,2),z,h[4].name))
        h=scn.ray_cast(dg,Vector((x,y,1.0)),Vector((0,0,1)));  worst2=min(globals().get('worst2',(9,)),(h[1].z,round(x,2),round(y,2),h[4].name)) if h[0] else globals().get('worst2',(9,))
print('ROUTE tightest side clearance',worst,'lowest roof',worst2)
bm=bmesh.new(); bm.from_mesh(dp.data); bd={v for e in bm.edges if e.is_boundary and e.verts[0].co.y>CUT-.3 for v in e.verts}; gaps=sorted(bvh.find_nearest(v.co)[3] for v in bd); bm.free(); print('JOIN verts',len(gaps),'median gap mm %.1f p95 %.1f max %.1f'%(1e3*gaps[len(gaps)//2],1e3*gaps[int(len(gaps)*.95)],1e3*gaps[-1]))
tr={}
for o in scn.objects:
    if o in old or o.type!='MESH': continue
    o.data.calc_loop_triangles(); k=o.parent.name if o.parent else o.name.split('.')[0]; tr[k]=tr.get(k,0)+len(o.data.loop_triangles)
print('TRIS new',sum(tr.values()),sorted(tr.items(),key=lambda q:-q[1])[:14],'seconds',round(time.time()-T0,1))
bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/machine.blend',compress=True); print('MACHINE OK')
