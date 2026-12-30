"""The opening: a collapsed air shaft behind the start of the corridor. blender -b --python cavein.py -- <projectBlenderDir>
Opens machine.blend (whole mine), replaces the corridor's blind end and saves cavein.blend. machine.blend is not modified."""
import bpy, bmesh, sys, math, random, ast, time, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import openvdb
ROOT=sys.argv[sys.argv.index('--')+1]; T0=time.time()
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/machine.blend'); scn=bpy.context.scene; old=set(scn.objects)
keep=[]
for n in ast.parse(open(f'{ROOT}/scripts/build.py',encoding='utf8').read()).body:
    if isinstance(n,ast.FunctionDef) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in('perm','grad','jit','til','circ','rect')) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(31)
M={k:bpy.data.materials[k.title()] for k in('rock','mud','timber','rust','rockdark')}; slabs=[bpy.data.meshes[f'Rock_{i}'] for i in range(8)]
CUT=-1.0; SC=np.array([-.12,-3.95]); TOP=13.4
def axis(z): return SC[0]+.030*z+.10*np.sin(z*.5), SC[1]-.012*z+.08*np.sin(z*.7+1)
def heap(x,y): return 2.35*ss(-3.35,-5.5,y)+.30*ss(-3.2,-4.2,y)*np.cos(x*2.1+.6)+.25*ss(.5,1.3,np.abs(x+.1))*ss(-2.7,-3.9,y)
VX=.05; lo=np.array([-7.,-3.4,-1.1])+VX*np.array([86,-66,0]); hi=np.array([2.6,-.5,14.0]); dim=np.ceil((hi-lo)/VX).astype(int)
gx,gy,gz=np.meshgrid(*[lo[k]+np.arange(dim[k])*VX for k in range(3)],indexing='ij')
top=2.25+.18*np.sin(gy*.9)+.12*np.sin(gy*2.3+1); hw=1.28+.12*np.sin(gy*.7+2)
d1=np.maximum(rbox(gx-cx(gy),gz-top/2,hw,top/2,.5),-6.3-gy)
ax_,ay_=axis(gz); r=1.12-.022*gz+.55*np.exp(-((gz-2.2)/.9)**2); sh=np.maximum(np.maximum(np.hypot(gx-ax_,(gy-ay_)*.96)-r,1.2-gz),gz-TOP)
D=np.minimum(d1,sh); idx=np.argwhere(np.abs(D)<.45); pts=lo+idx*VX
w=ss(.05,.55,pts[:,2]); bed=pts@np.array([.22,.10,1.0])+.12*fbm(pts*.9,2); saw=(bed*3.1)%1.0
n=w*(.15*facets(pts*np.array([1.5,1.1,2.1]))+.10*(saw-.5)+.17*fbm(pts*.8,2))+(.35+.65*w)*.055*fbm(pts*3.1,3); n=.33*np.tanh(n/.33); D[tuple(idx.T)]+=n
hp=gz-heap(gx,gy); q=np.argwhere((np.abs(hp)<.4)&(gy<-2.6)); pq=lo+q*VX; hp[tuple(q.T)]+=.16*facets(pq*2.6)+.10*fbm(pq*2.2,3); D=np.where(gy<-2.6,np.maximum(D,-hp),D).astype(np.float32)
for a_ in range(3): D=(np.roll(D,1,a_)+2*D+np.roll(D,-1,a_))/4
g=openvdb.FloatGrid(background=1.0); g.copyFromArray(D); P_,Q=g.convertToQuads(isovalue=0.0); P_=np.asarray(P_,float)*VX+lo
ob=mesh('CaveIn',P_,np.asarray(Q)); bm=bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table(); seen=np.zeros(len(bm.verts),bool); comps=[]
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
md=ob.modifiers.new('d','DECIMATE'); md.ratio=.36; me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=me; me.name='CaveIn'
bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y>CUT+.03 or f.calc_center_median().z>TOP-.25],context='FACES'); bm.to_mesh(me); bm.free()
if min(me.polygons,key=lambda q:(q.center-Vector((float(cx(-2)),-2,0))).length).normal.z<0: me.flip_normals()
me.update()
tp=bpy.data.objects['Tunnel']; bm=bmesh.new(); bm.from_mesh(tp.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y<CUT],context='FACES'); bm.to_mesh(tp.data); bm.free()
# ---------- slots, uv, colour
for k in('rock','mud'): me.materials.append(M[k])
nv=len(me.vertices); co=np.empty(nv*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); nf=len(me.polygons); fn=np.empty(nf*3); me.polygons.foreach_get('normal',fn); fn=fn.reshape(-1,3); fc=np.empty(nf*3); me.polygons.foreach_get('center',fc); fc=fc.reshape(-1,3)
lt=np.full(nf,3); lv=np.empty(nf*3,int); me.loops.foreach_get('vertex_index',lv); lf=np.repeat(np.arange(nf),3); p=co[lv]; f0=np.arange(nf)*3
isf=(fn[:,2]>.55)&(fc[:,2]<.33)&(heap(fc[:,0],fc[:,1])<.12); me.polygons.foreach_set('material_index',isf.astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(nf,bool))
uv=p[:,:2]/1.5; pile=~isf&(fc[:,2]<heap(fc[:,0],fc[:,1])+.35)&(fn[:,2]>.2); shf=~isf&~pile&(fc[:,2]>2.55); tn=~isf&~pile&~shf
uv[pile[lf]]=p[pile[lf]][:,:2]/2.0+.3
k=shf[lf]; q_=p[k]; a_x,a_y=axis(q_[:,2]); u=np.arctan2(q_[:,0]-a_x,-(q_[:,1]-a_y)).reshape(-1,3); u=np.where(u.max(1,keepdims=True)-u>math.pi,u+2*math.pi,u).ravel() # cut on the corridor side, out of sight from below
uv[k]=np.column_stack([u*2.4*3/(2*math.pi),q_[:,2]])/2.4+.2; lid=(shf&(np.abs(fn[:,2])>.75))[lf]; uv[lid]=p[lid][:,:2]/2.4+.1; rk=shf; uvstats(uv,'shaft')
rk=tn; relax(np.nonzero(tn)[0],lambda X:np.stack([X[:,1],-np.arctan2(X[:,0]-cx(X[:,1]),X[:,2]-1.0)*1.35],1),30,30); uvstats(uv,'tunnel end')
me.uv_layers.new(name='UVMap').data.foreach_set('uv',uv.ravel().astype(np.float32))
low=fbm(co*.55,3); lum=np.clip(.86+.32*low,.5,1)[:,None]; t=np.clip(.5+.9*fbm(co*.35+9,2),0,1)[:,None]; col=lum*(np.array([.80,.86,.95])*(1-t)+np.array([1.,.88,.72])*t)
vn=np.empty(nv*3); me.vertices.foreach_get('normal',vn); vn=vn.reshape(-1,3); near=1-ss(-2.2,-1.1,co[:,1]); dust=(np.clip(vn[:,2],0,1)**1.5*near*.55*(1-ss(4,7,co[:,2])))[:,None]; col=col*(1-dust)+np.array([1.,.97,.90])*dust; col*=(1-.45*ss(3,12,co[:,2]))[:,None]
ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.clip(col,0,1),np.ones((nv,1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
bvh=BVHTree.FromObject(ob,bpy.context.evaluated_depsgraph_get())
def cast(o,d): h=bvh.ray_cast(Vector(o),Vector(d)); return h[0]
def drop(x,y,s,z0=2.4,sink=.2,tilt=.35):
    h=cast((x,y,z0),(0,0,-1))
    if h is None: return
    o=bpy.data.objects.new('CRubble',random.choice(slabs)); scn.collection.objects.link(o); o.location=(x,y,h.z+s*sink); o.scale=(s,s*random.uniform(.7,1.1),s*random.uniform(.6,1.)); o.rotation_euler=(random.gauss(0,tilt),random.gauss(0,tilt),random.uniform(0,6.3)); return o
for x,y,s in((-.95,-4.0,.46),(.75,-4.15,.52),(-.15,-4.85,.62),(-1.0,-5.1,.60),(.85,-5.2,.66),(.15,-3.85,.30),(-1.15,-3.25,.27),(1.0,-3.35,.30),(-.45,-4.45,.38),(.45,-4.6,.42)): drop(x,y,s)
for _ in range(120): y=-5.7+abs(random.gauss(0,1.15)); x=random.uniform(-1.35,1.25); drop(x,y,min(.30,random.lognormvariate(-2.0,.45))) if y<-3.25 or abs(x+.15)>.75 else None
for _ in range(330): drop(random.uniform(-1.35,1.25),-5.6+abs(random.gauss(0,1.9)),random.uniform(.018,.07))
# ---------- timbers the shaft brought down with it
TI=M['timber']; bar=lambda n,a,b,pr,k=6,tw=.1: sweep(n,pr,line(a,b,k,.008),TI,.9,.035,tw)
def splinters(c,d,n=7):
    for k in range(n): e=Vector(c)+Vector([random.uniform(-.05,.05) for _ in range(3)]); sweep('CSplinter',[(-.012,-.006),(.012,-.006),(0,.01)],line(e,e+Vector(d)*random.uniform(.12,.34)+Vector([random.uniform(-.06,.06) for _ in range(3)]),3,.004),TI,.9,taper=lambda t:1-.85*t)
sq=rect(.085,.08,.015); pl=rect(.11,.018,.006)
bar('CBeam',(-1.15,-5.2,1.75),(.35,-3.42,.16),sq); splinters((.35,-3.42,.16),(.6,.6,-.1)); bar('CBeam',(1.15,-5.3,2.3),(.62,-3.75,.42),sq); splinters((.62,-3.75,.42),(-.3,.8,-.3))
bar('CBeam',(-1.25,-3.1,.12),(-1.05,-4.7,1.9),rect(.07,.07,.012)); bar('CPlank',(-.7,-4.7,1.55),(-.35,-3.2,.12),pl); bar('CPlank',(1.2,-3.5,.25),(.2,-4.3,1.0),pl); bar('CPlank',(-.2,-5.3,2.2),(.9,-4.2,1.25),pl)
for z,a0 in((3.6,.4),(5.1,2.1),(6.9,4.0),(8.6,1.2),(10.3,3.2),(11.9,5.3)): # snapped cribbing still wedged in the walls
    ax0,ay0=axis(z)
    for da in(0,1.9):
        a=a0+da; e=cast((ax0,ay0,z),(math.cos(a),math.sin(a),0)); 
        if e: i=Vector((ax0,ay0,z-.15)).lerp(e,random.uniform(.50,.72)); bar('CCrib',e+Vector((math.cos(a),math.sin(a),0))*.12,i,sq,4); splinters(i,(-math.cos(a)*.7,-math.sin(a)*.7,-.2),5)
# the ladder stops well out of reach
la=math.radians(268); up=[]
for z in np.arange(4.9,13.0,.5): ax0,ay0=axis(z); h=cast((ax0,ay0,z),(math.cos(la),math.sin(la),0)); up.append(((h.x if h else ax0),(h.y if h else ay0-1)+.17,z))
xs=np.mean([u[0] for u in up]); ys=np.array([u[1] for u in up]); ys=np.convolve(np.pad(ys,2,'edge'),np.ones(5)/5,'valid'); ys=np.maximum(ys,[u[1]-.05 for u in up])
for s in(-1,1): sweep('CLadder',rect(.022,.04,.005),[(xs+s*.2+(.10 if i==0 and s>0 else 0),float(y),u[2]-(.45 if i==0 and s<0 else 0)) for i,(u,y) in enumerate(zip(up,ys))],TI,.9,.02)
for i,z in enumerate(np.arange(5.0,12.9,.3)):
    if i in(1,2,5,11,17): continue
    y=float(np.interp(z,[u[2] for u in up],ys)); bar('CRung',(xs-.2,y,z),(xs+.2,y+.01,z+random.uniform(-.02,.02)),circ(.017,7),2,0)
# ---------- the hole at the top: rotten boards over daylight, one of them gone
tx,ty=axis(TOP-.3); BZ=TOP-.32; GAP=.16
for k in range(-6,7):
    x=tx+k*.205+random.uniform(-.012,.012)
    if k==0: bar('CLid',(x,ty-1.5,BZ),(x+.03,ty-.30,BZ-.03),rect(.098,.02,.006)); splinters((x,ty-.30,BZ),(0,.7,-.25)); continue
    bar('CLid',(x,ty-1.5,BZ+random.uniform(0,.03)),(x,ty+1.5,BZ+random.uniform(0,.03)),rect(.0985 if k!=1 else .085,.02,.006))
sk=bpy.data.materials.new('Sky'); sk.use_nodes=True; b=next(q for q in sk.node_tree.nodes if q.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Emission Color'].default_value=(.80,.90,1,1); b.inputs['Emission Strength'].default_value=1
so=mesh('Sky',[(tx-1.7,ty-1.7,TOP+.25),(tx+1.7,ty-1.7,TOP+.25),(tx+1.7,ty+1.7,TOP+.25),(tx-1.7,ty+1.7,TOP+.25)],[(0,3,2,1)]); boxuv(so.data,1.); so.data.materials.append(sk)
def mark(n,l):
    e=bpy.data.objects.get(n) or bpy.data.objects.new(n,None)
    if e.name not in scn.objects: scn.collection.objects.link(e)
    e.location=l; e.empty_display_size=.15
A=Vector((tx+.02,ty+.12,BZ)); best=None
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
for hx in np.linspace(-.7,.6,14):
    for hy in np.linspace(-4.7,-3.5,13):
        c=0; hit=None
        for ox,oy in((0,0),(.12,0),(-.12,0),(0,.12),(0,-.12)):
            o=A+Vector((ox*.6,oy,-.08)); h=scn.ray_cast(dg,o,(Vector((hx+ox,hy+oy,0))-o).normalized(),distance=20); c+=bool(h[0]) and h[1].z<1.75; hit=hit or h[1].copy()
        sc=(c,-abs(hy+4.05)-abs(hx)*.6)
        if best is None or sc>best[0]: best=(sc,hit)
print('SUN clear rays',best[0][0],'of 5, lands at',[round(v,2) for v in best[1]]); mark('SunTop',A); mark('SunHit',best[1]); mark('PlayerStart',(float(cx(-2.35)),-2.35,1.62)); mark('CDrip_0',(axis(4)[0]+.6,-3.6,cast((axis(4)[0]+.6,-3.6,2.5),(.35,0,1)).z if cast((axis(4)[0]+.6,-3.6,2.5),(.35,0,1)) else 5))
bv2=BVHTree.FromObject(tp,bpy.context.evaluated_depsgraph_get()); bm=bmesh.new(); bm.from_mesh(me); bd={v for e in bm.edges if e.is_boundary and e.verts[0].co.y>CUT-.3 for v in e.verts}; gp=sorted(bv2.find_nearest(v.co)[3] for v in bd); bm.free(); print('JOIN verts',len(gp),'median mm %.1f max %.1f'%(1e3*gp[len(gp)//2],1e3*gp[-1]))
tr=0
for o in scn.objects:
    if o not in old and o.type=='MESH': o.data.calc_loop_triangles(); tr+=len(o.data.loop_triangles)
print('TRIS new',tr,'seconds',round(time.time()-T0,1)); bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/cavein.blend',compress=True); print('CAVEIN OK')
