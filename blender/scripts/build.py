"""20 m test corridor. blender -b --python build.py -- <projectBlenderDir>. Metres; +Y is into the mine."""
import bpy, bmesh, sys, math, random, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import openvdb
ROOT=sys.argv[sys.argv.index('--')+1]; random.seed(4); rng=np.random.default_rng(4)
bpy.ops.wm.read_factory_settings(use_empty=True); scn=bpy.context.scene
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def cx(y): y=np.asarray(y,float); return .35*np.sin(y*.24)+.07*np.maximum(0,y-17.5)**2
def dip(y): return ss(11.3,12.8,y)*(1-ss(15.2,16.6,y))
def floor0(y): return -.36*dip(np.asarray(y,float))
WATER=-.10
# ---------- noise
perm=rng.permutation(256); grad=rng.standard_normal((256,3)); grad/=np.linalg.norm(grad,axis=1)[:,None]
def hsh(i): return perm[(perm[(perm[i[:,0]&255]+i[:,1])&255]+i[:,2])&255]
def perlin(p):
    i=np.floor(p).astype(np.int64); f=p-i; u=f*f*f*(f*(f*6-15)+10); r=0
    for c in range(8):
        o=np.array([c&1,c>>1&1,c>>2&1]); w=np.prod(np.where(o,u,1-u),axis=1); r=r+w*np.einsum('ij,ij->i',grad[hsh(i+o)],f-o)
    return r
def fbm(p,o=4): return sum(perlin(p*2**k+k*17.3)/2**k for k in range(o))
jit=rng.random((256,3)); til=rng.standard_normal((256,4))
def facets(p):
    i=np.floor(p).astype(np.int64); best=np.full(len(p),9.); out=np.zeros(len(p))
    for a in(-1,0,1):
        for b in(-1,0,1):
            for c in(-1,0,1):
                k=i+np.array([a,b,c]); h=hsh(k); d=p-(k+jit[h]); q=np.einsum('ij,ij->i',d,d); m=q<best
                best=np.where(m,q,best); out=np.where(m,np.einsum('ij,ij->i',d,til[h,:3])*.5+til[h,3]*.35,out)
    return out
# ---------- tunnel as a distance field
VX=.05; lo=np.array([-7.,-3.4,-1.1]); hi=np.array([6.4,25.4,3.4]); dim=np.ceil((hi-lo)/VX).astype(int)
X,Y,Z=[(lo[k]+np.arange(dim[k])*VX).astype(np.float32) for k in range(3)]
def rbox(a,b,ha,hb,r):
    qa=np.abs(a)-(ha-r); qb=np.abs(b)-(hb-r); return np.hypot(np.maximum(qa,0),np.maximum(qb,0))+np.minimum(np.maximum(qa,qb),0)-r
gx=X[:,None,None]; gy=Y[None,:,None]; gz=Z[None,None,:]
fl=floor0(Y).astype(np.float32)[None,:,None]; top=(2.25+.18*np.sin(Y*.9)+.12*np.sin(Y*2.3+1)).astype(np.float32)[None,:,None]
hw=(1.28+.12*np.sin(Y*.7+2)).astype(np.float32)[None,:,None]
d1=rbox(gx-cx(Y).astype(np.float32)[None,:,None],gz-(fl+top)/2,hw,(top-fl)/2,.5); d1=np.maximum(d1,np.maximum(gy-25,-3-gy))
by=17.3+.10*(X-0.)**2*.6; d2=rbox(gy-by.astype(np.float32)[:,None,None],gz-.93,.72,.93,.4); d2=np.maximum(d2,np.maximum(gx-.3,-6.6-gx))
D=np.minimum(d1,d2).astype(np.float32); D=np.broadcast_to(D,tuple(dim)).copy()
idx=np.argwhere(np.abs(D)<.42); pts=lo+idx*VX
w=ss(.05,.55,pts[:,2]-floor0(pts[:,1]))
bed=pts@np.array([.22,.10,1.0])+.12*fbm(pts*.9,2); saw=(bed*3.1)%1.0
n=w*(.15*facets(pts*np.array([1.5,1.1,2.1]))+.10*(saw-.5)+.17*fbm(pts*.8,2))+(.35+.65*w)*.055*fbm(pts*3.1,3)
n=.33*np.tanh(n/.33) # stay inside the displaced band, or the surface tears into voxel-sized holes
D[tuple(idx.T)]+=n.astype(np.float32)
for a_ in range(3): D=(np.roll(D,1,a_)+2*D+np.roll(D,-1,a_))/4
g=openvdb.FloatGrid(background=1.0); g.copyFromArray(D); P,Q=g.convertToQuads(isovalue=0.0)
P=np.asarray(P,float)*VX+lo; Q=np.asarray(Q)
def mesh(name,v,f):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(a) for a in v],[],[tuple(int(j) for j in a) for a in f]); me.update(); ob=bpy.data.objects.new(name,me); scn.collection.objects.link(ob); return ob
tun=mesh('Tunnel',P,Q)
bm=bmesh.new(); bm.from_mesh(tun.data); seen=set(); comps=[]
for v0 in bm.verts:
    if v0.index in seen: continue
    st=[v0]; seen.add(v0.index); c=[]
    while st:
        v=st.pop(); c.append(v)
        for e in v.link_edges:
            o=e.other_vert(v)
            if o.index not in seen: seen.add(o.index); st.append(o)
    comps.append(c)
comps.sort(key=len); print('PIECES',len(comps),'loose verts',sum(len(c) for c in comps[:-1]),'of',len(bm.verts))
bmesh.ops.delete(bm,geom=[v for c in comps[:-1] for v in c],context='VERTS'); bm.to_mesh(tun.data); bm.free()
md=tun.modifiers.new('d','DECIMATE'); md.ratio=.42
dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(tun.evaluated_get(dg)); tun.modifiers.clear(); tun.data=me; me.name='Tunnel'
bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); me.update()
# normals must face the air
c0=min(me.polygons,key=lambda p:(p.center-Vector((float(cx(2)),2,0))).length)
if c0.normal.z<0: me.flip_normals()
me.update()
# ---------- materials
def img(n,col):
    i=bpy.data.images.load(f'{ROOT}/textures/final/{n}.jpg',check_existing=True); i.colorspace_settings.name='sRGB' if col else 'Non-Color'; return i
def material(name,tex,vc=False,rough=1.0,tint=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=next(n for n in N if n.type=='BSDF_PRINCIPLED')
    T=lambda s,c:(lambda t:(setattr(t,'image',img(f'{tex}_{s}',c)),t)[1])(N.new('ShaderNodeTexImage'))
    c=T('color',True); nm=T('normal',False); o=T('orm',False); src=c.outputs[0]
    if vc:
        a=N.new('ShaderNodeVertexColor'); a.layer_name='Col'; x=N.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1
        L.new(c.outputs[0],x.inputs[6]); L.new(a.outputs[0],x.inputs[7]); src=x.outputs[2]
    L.new(src,b.inputs['Base Color']); n=N.new('ShaderNodeNormalMap'); n.inputs[0].default_value=1; L.new(nm.outputs[0],n.inputs[1]); L.new(n.outputs[0],b.inputs['Normal'])
    s=N.new('ShaderNodeSeparateColor'); L.new(o.outputs[0],s.inputs[0]); L.new(s.outputs[1],b.inputs['Roughness']); b.inputs['Metallic'].default_value=0
    return m
M={k:material(k.title(),k,vc=k in('rock','mud','rockdark')) for k in('rock','mud','timber','rust','rockdark')}
wm=bpy.data.materials.new('Water'); wm.use_nodes=True; b=next(n for n in wm.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(.040,.062,.066,1); b.inputs['Roughness'].default_value=.03; b.inputs['Alpha'].default_value=.72
em=bpy.data.materials.new('Eyes'); em.use_nodes=True; b=next(n for n in em.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Emission Color'].default_value=(.85,.95,1,1); b.inputs['Emission Strength'].default_value=1.2
# ---------- tunnel uv, colour, slots
for k in('rock','mud','rockdark'): me.materials.append(M[k])
nv=len(me.vertices); co=np.empty(nv*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
nf=len(me.polygons); fn=np.empty(nf*3); me.polygons.foreach_get('normal',fn); fn=fn.reshape(-1,3); fc=np.empty(nf*3); me.polygons.foreach_get('center',fc); fc=fc.reshape(-1,3)
br=fc[:,0]<cx(fc[:,1])-1.75; isf=(fn[:,2]>.6)&(fc[:,2]<floor0(fc[:,1])*(~br)+.33); dark=fc[:,1]+.55*fc[:,2]+.5*fbm(fc*1.3,3)>12.1; me.polygons.foreach_set('material_index',np.where(isf,1,np.where(dark,2,0)).astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(nf,bool))
lt=np.empty(nf,int); me.polygons.foreach_get('loop_total',lt); lv=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',lv); lf=np.repeat(np.arange(nf),lt); p=co[lv]
# box projection from smoothed normals: no stretching where ledges turn away
sn=fn.copy(); vn=np.zeros((nv,3))
for _ in range(3):
    vn[:]=0; np.add.at(vn,lv,sn[lf]); vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9)
    s_=np.zeros_like(sn); np.add.at(s_,lf,vn[lv]); sn=s_/np.maximum(np.linalg.norm(s_,axis=1,keepdims=True),1e-9)
ax=np.argmax(np.abs(sn)*np.array([1.1,.9,1.]),axis=1); ax[isf]=2; al=ax[lf]
uv=np.where((al==0)[:,None],p[:,[1,2]],np.where((al==1)[:,None],p[:,[0,2]]+.37,p[:,[0,1]]+.61*(~isf[lf])[:,None]))/np.where(isf[lf],1.5,2.4)[:,None]
def uvstats(uv,tag):
    f0=np.concatenate([[0],np.cumsum(lt)[:-1]]); k=(lt==3)&rk; A=f0[k]; P0,P1,P2=p[A],p[A+1],p[A+2]; e1=P1-P0; e2=P2-P0; l1=np.linalg.norm(e1,axis=1); xh=e1/l1[:,None]; x2=(e2*xh).sum(1); y2=np.linalg.norm(e2-xh*x2[:,None],axis=1); ok=(l1>1e-5)&(y2>1e-5)
    d1=(uv[A+1]-uv[A])*2.4; d2=(uv[A+2]-uv[A])*2.4; with_=np.errstate(all='ignore'); with_.__enter__(); ju=d1/l1[:,None]; jv=(d2-ju*x2[:,None])/y2[:,None]; with_.__exit__(None,None,None)
    J=np.stack([ju,jv],2)[ok]; sv=np.linalg.svd(J,compute_uv=False); ar=(l1*y2)[ok]; lowq=sv[:,1]
    seam={}; tot=cut=0
    nxt=np.arange(len(lv))+1; e_=f0+lt; nxt[e_-1]=f0
    va,vb=lv,lv[nxt]; key=np.minimum(va,vb).astype(np.int64)*nv+np.maximum(va,vb); L_=np.nonzero(rk[lf])[0]; o=L_[np.argsort(key[L_],kind='stable')]; same=key[o[1:]]==key[o[:-1]]; i,j=o[1:][same],o[:-1][same]
    fl=va[i]!=va[j]; ui=np.where(fl[:,None],uv[nxt[j]],uv[j]); gap=np.linalg.norm(uv[i]-ui,axis=1)>1e-4; ln=np.linalg.norm(p[i]-p[nxt[i]],axis=1)
    print(f'UV {tag}: seam length {ln[gap].sum():.1f} m of {ln.sum():.0f} m edges; smeared area (texture stretched over 2x) {100*ar[lowq<.5].sum()/ar.sum():.1f}%, over 1.5x {100*ar[lowq<.667].sum()/ar.sum():.1f}%, squeezed over 2x {100*ar[sv[:,0]>2].sum()/ar.sum():.1f}%')
cap=(fc[:,1]<-2.75)|(fc[:,1]>24.7)|(fc[:,0]<-6.35); rk=~isf&~cap
uvstats(uv,'box projection')
# continuous unwrap: one sheet for the main tunnel, one for the side passage, meeting at the doorway corner.
# As-rigid-as-possible relaxation, starting from the tunnel's own cylinder coordinates.
import time; t0=time.time(); f0=np.concatenate([[0],np.cumsum(lt)[:-1]]); assert (lt==3).all()
def relax(fs,init,outer=44,cgit=34):
    loops=(f0[fs][:,None]+np.arange(3)); vid,F=np.unique(lv[loops],return_inverse=True); F=F.reshape(-1,3); n_=len(vid); X3=co[vid]; q=init(X3)
    a,b,c=X3[F[:,0]],X3[F[:,1]],X3[F[:,2]]; e1=b-a; l1=np.maximum(np.linalg.norm(e1,axis=1),1e-6); xh=e1/l1[:,None]; e2=c-a; x2=(e2*xh).sum(1); y2=np.maximum(np.linalg.norm(e2-xh*x2[:,None],axis=1),1e-6)
    R=np.zeros((len(F),3,2)); R[:,1,0]=l1; R[:,2,0]=x2; R[:,2,1]=y2
    pr_=[(0,1,2),(1,2,0),(2,0,1)]; I=[];Jx=[];Wt=[];RE=[]
    for s_,d_,o_ in pr_:
        g1=R[:,s_]-R[:,o_]; g2=R[:,d_]-R[:,o_]; cot=(g1*g2).sum(1)/np.maximum(np.abs(g1[:,0]*g2[:,1]-g1[:,1]*g2[:,0]),1e-9); I.append(F[:,s_]); Jx.append(F[:,d_]); Wt.append(np.clip(cot,.08,4)); RE.append(R[:,d_]-R[:,s_])
    I=np.concatenate(I); Jx=np.concatenate(Jx); Wt=np.concatenate(Wt); RE=np.concatenate(RE); m_=len(F); W0=Wt.copy(); boost=np.ones(m_); A3=(l1*y2).sum(); qa,qb=q[F[:,1]]-q[F[:,0]],q[F[:,2]]-q[F[:,0]]; q=q*math.sqrt(A3/abs((qa[:,0]*qb[:,1]-qa[:,1]*qb[:,0]).sum())); print('start scale',round(math.sqrt(A3/abs((qa[:,0]*qb[:,1]-qa[:,1]*qb[:,0]).sum())),2))
    def lap(v): d=(v[Jx]-v[I])*Wt[:,None]; return np.stack([np.bincount(I,-d[:,k],n_)+np.bincount(Jx,d[:,k],n_) for k in(0,1)],1)+1e-5*v
    for it in range(outer):
        if it>=20: # push hardest on triangles that are still squashed or folded
            g1=(q[F[:,1]]-q[F[:,0]])/l1[:,None]; g2=(q[F[:,2]]-q[F[:,0]]-g1*x2[:,None])/y2[:,None]; dt=g1[:,0]*g2[:,1]-g1[:,1]*g2[:,0]; fr=(g1**2).sum(1)+(g2**2).sum(1); s1=np.sqrt(np.maximum((fr+np.sqrt(np.maximum(fr*fr-4*dt*dt,0)))/2,1e-12)); s2=dt/s1
            boost=.5*boost+.5*np.clip(1/np.maximum(s2,.12),1,6)
        Wt=W0*np.tile(boost,3); dia=np.bincount(I,Wt,n_)+np.bincount(Jx,Wt,n_)+1e-5
        e=q[Jx]-q[I]; cs=((e*RE).sum(1)*Wt).reshape(3,m_).sum(0); sn_=((RE[:,0]*e[:,1]-RE[:,1]*e[:,0])*Wt).reshape(3,m_).sum(0); h=np.maximum(np.hypot(cs,sn_),1e-12); C_=np.tile(cs/h,3); S_=np.tile(sn_/h,3)
        tg=np.stack([C_*RE[:,0]-S_*RE[:,1],S_*RE[:,0]+C_*RE[:,1]],1)*Wt[:,None]; rhs=np.stack([np.bincount(Jx,tg[:,k],n_)-np.bincount(I,tg[:,k],n_) for k in(0,1)],1)+1e-5*q
        x=q.copy(); r=rhs-lap(x); z=r/dia[:,None]; d=z.copy(); rz=(r*z).sum(0)
        for _ in range(cgit): Ad=lap(d); al_=rz/np.maximum((d*Ad).sum(0),1e-20); x+=al_*d; r-=al_*Ad; z=r/dia[:,None]; rn=(r*z).sum(0); d=z+rn/np.maximum(rz,1e-20)*d; rz=rn
        q=x
    out=q[F]; k=loops.ravel(); uv[k]=out.reshape(-1,2)/2.4+np.array([.13,.41]); return len(fs)
import hashlib,os
ck=hashlib.md5(co.astype(np.float32).tobytes()+lv.tobytes()+rk.tobytes()+open(__file__,'rb').read().split(b'def relax')[1].split(b'import hashlib')[0]).hexdigest(); cf=f'{ROOT}/scripts/.unwrap_cache.npz'
hit=os.path.exists(cf) and str(np.load(cf)['key'])==ck
if hit: uv=np.load(cf)['uv']
else: relax(np.nonzero(rk&~br)[0],lambda X:np.stack([X[:,1],-np.arctan2(X[:,0]-cx(X[:,1]),X[:,2]-1.0)*1.35],1))
if not hit: relax(np.nonzero(rk&br)[0],lambda X:np.stack([X[:,0],np.arctan2(X[:,1]-17.3-.06*X[:,0]**2,X[:,2]-.9)*1.0],1))
if not hit: np.savez(cf,key=ck,uv=uv)
uvstats(uv,'continuous unwrap'); print('unwrap seconds',round(time.time()-t0,1))
me.uv_layers.new(name='UVMap').data.foreach_set('uv',uv.ravel().astype(np.float32))
low=fbm(co*.55,3); lum=np.clip(.86+.32*low,.5,1)[:,None]; blue=np.array([.80,.86,.95]); warm=np.array([1.,.88,.72]); t=np.clip(.5+.9*fbm(co*.35+9,2),0,1)[:,None]
col=lum*(blue*(1-t)+warm*t); side=co[:,0]-cx(co[:,1]); wob=.16*fbm(co*np.array([2.5,2.5,.7]),3)
def stain(y0,wd,sg,z0=0.,amt=1.): 
    k=ss(wd,wd*.35,np.abs(co[:,1]-y0+wob*2.2+.12*(2-co[:,2])))*(sg*side>.15)*ss(z0-.3,z0+.2,co[:,2]); return (np.clip(k*(1+1.2*fbm(co*4,2)),0,1)*amt)[:,None]
for s in(stain(13.4,.55,-1),stain(8.9,.30,1,0,.7),stain(17.9,.4,1,.3,.8),stain(2.6,.35,-1,.4,.6)): col=col*(1-s)+np.array([.98,.50,.10])*s
iny=ss(11.2,12,co[:,1])*(1-ss(16.2,17,co[:,1])); wl=co[:,2]-WATER-.05*fbm(co*2,2); crust=(np.exp(-((wl-.13)/.06)**2)*iny*.8)[:,None]; col=col*(1-crust)+np.array([1.,.98,.92])*crust
wet=((wl<.05)*iny)[:,None]; col=col*(1-.55*wet); col=np.clip(col,0,1)
ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([col,np.ones((nv,1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
bvh=BVHTree.FromObject(tun,bpy.context.evaluated_depsgraph_get())
def ground(x,y): h=bvh.ray_cast(Vector((x,y,1.0)),Vector((0,0,-1))); return h[0].z if h[0] else 0.
def roof(x,y): h=bvh.ray_cast(Vector((x,y,1.0)),Vector((0,0,1))); return h[0].z if h[0] else 2.2
def wall(y,z,s): h=bvh.ray_cast(Vector((float(cx(y)),y,z)),Vector((s,0,0))); return h[0].x if h[0] else float(cx(y))+s*1.2
# ---------- prop helpers
def sweep(name,prof,path,mat,uvs=1.0,jitter=0.,twist=0.,taper=None,smooth=False):
    prof=np.array(prof,float); path=[Vector(a) for a in path]; k=len(prof); vs=[]; L=[0]
    for i in range(1,len(path)): L.append(L[-1]+(path[i]-path[i-1]).length)
    for i,c in enumerate(path):
        d=(path[min(i+1,len(path)-1)]-path[max(i-1,0)]).normalized(); up=Vector((0,0,1)) if abs(d.z)<.8 else Vector((0,1,0)); r=d.cross(up).normalized(); up=r.cross(d); a=twist*i/max(1,len(path)-1); s=taper(i/(len(path)-1)) if taper else 1
        for q in prof:
            x=(q[0]*math.cos(a)-q[1]*math.sin(a))*s; z=(q[0]*math.sin(a)+q[1]*math.cos(a))*s; j=1+random.uniform(-jitter,jitter); vs.append(c+r*x*j+up*z*j)
    fs=[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for i in range(len(path)-1) for j in range(k)]+[tuple(range(k))[::-1],tuple(range((len(path)-1)*k,len(path)*k))]
    ob=mesh(name,vs,fs); m=ob.data; per=np.concatenate([[0],np.cumsum(np.linalg.norm(np.roll(prof,-1,0)-prof,axis=1))]); ul=m.uv_layers.new(name='UVMap').data; off=random.random(); fi=0
    for po in m.polygons:
        ls=list(po.loop_indices)
        if fi<(len(path)-1)*k:
            i,j=divmod(fi,k)
            for l,(U,V) in zip(ls,((per[j],L[i]),(per[j+1],L[i]),(per[j+1],L[i+1]),(per[j],L[i+1]))): ul[l].uv=(U/uvs+off,V/uvs+off)
        else:
            for l in ls: c=prof[m.loops[l].vertex_index%k]; ul[l].uv=(c[0]/uvs+off,c[1]/uvs*.15+off)
        fi+=1
    bm=bmesh.new(); bm.from_mesh(m); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(m); bm.free()
    m.materials.append(mat)
    if smooth: m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),bool)); m.set_sharp_from_angle(angle=math.radians(50))
    return ob
circ=lambda r,n=10:[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n)) for i in range(n)]
rect=lambda a,b,c=.012:[(-a+c,-b),(a-c,-b),(a,-b+c),(a,b-c),(a-c,b),(-a+c,b),(-a,b-c),(-a,-b+c)]
def line(a,b,n,wob=0.):
    a=Vector(a); b=Vector(b); return [a.lerp(b,i/n)+Vector([random.uniform(-wob,wob) for _ in range(3)]) for i in range(n+1)]
def boxuv(m,s=1.):
    ul=(m.uv_layers.get('UVMap') or m.uv_layers.new(name='UVMap')).data
    for po in m.polygons:
        a=max(range(3),key=lambda i:abs(po.normal[i])); i,j=[(1,2),(0,2),(0,1)][a]
        for l in po.loop_indices: c=m.vertices[m.loops[l].vertex_index].co; ul[l].uv=(c[i]/s,c[j]/s)
def parent(name,obs,mw):
    e=bpy.data.objects.new(name,None); scn.collection.objects.link(e)
    for o in obs: o.parent=e
    e.matrix_world=mw; return e
# ---------- track
def rail_z(y): return float(floor0(y))+.10
G=.31; prof=[(-.035,0),(.035,0),(.035,.012),(.009,.022),(.009,.06),(.022,.068),(.022,.09),(-.022,.09),(-.022,.068),(-.009,.06),(-.009,.022),(-.035,.012)]
ys=np.arange(-2.8,24,.4)
for s in(-1,1): sweep(f'Rail_{"LR"[s>0]}',prof,[(float(cx(y))+s*G+.012*math.sin(y*3+s),y,rail_z(y)+.012*math.sin(y*1.7+s)) for y in ys],M['rust'],.8,smooth=True)
for i,y in enumerate(np.arange(-2.5,23.5,.72)):
    if random.random()<.08: continue
    c=float(cx(y)); a=random.uniform(-.09,.09); L_=random.uniform(.50,.62); z=rail_z(y)-.055
    sweep(f'Sleeper_{i:02d}',rect(.085,.055,.02),line((c-L_,y-a*L_,z+random.uniform(-.015,.01)),(c+L_,y+a*L_,z+random.uniform(-.015,.01)),4,.008),M['timber'],.9,.06)
# ---------- timber sets, third one cracked
def post(name,a,b,r): return sweep(name,[(x*random.uniform(.9,1.08),z*random.uniform(.9,1.08)) for x,z in circ(r,9)],line(a,b,9,.010),M['timber'],.9,.035,random.uniform(-.3,.3),smooth=True)
for i,(y,l1,l2) in enumerate([(4.4,.10,-.05),(5.5,-.04,.16),(6.7,.20,-.13),(7.9,.05,.09)]):
    L_=wall(y,1.0,-1)+.17; R=wall(y,1.0,1)-.17; h=min(roof(L_+.25,y),roof(R-.25,y),roof(float(cx(y)),y))-.17; h=max(1.86,min(h,2.12))
    A=Vector((L_+max(0,l1)*.8,y+l1,h)); B=Vector((R-abs(l2)*.6,y+l2,h-.03))
    post(f'Post_{i}L',(L_,y,ground(L_+.05,y)-.12),A,.105); post(f'Post_{i}R',(R,y+.05,ground(R-.05,y)-.12),B,.10)
    if i==2:
        mid=(A+B)/2+Vector((.12,0,-.27)); sweep('Cap_2a',rect(.10,.095,.02),line(A+Vector((-.22,0,.10)),mid,6,.008),M['timber'],.9,.03,.15); sweep('Cap_2b',rect(.10,.095,.02),line(mid+Vector((-.05,.04,.05)),B+Vector((.2,0,.10)),6,.008),M['timber'],.9,.03,-.1)
        for k in range(7): c=mid+Vector((random.uniform(-.06,.06),random.uniform(-.08,.08),random.uniform(-.05,.09))); sweep(f'Splinter_{k}',[(-.012,-.006),(.012,-.006),(0,.01)],line(c,c+Vector((random.uniform(-.28,.28),random.uniform(-.04,.04),random.uniform(-.17,.02))),3,.004),M['timber'],.9,taper=lambda t:1-.85*t)
    else: sweep(f'Cap_{i}',rect(.10,.095,.02),line(A+Vector((-.24,0,.10)),B+Vector((.24,0,.10)),9,.008),M['timber'],.9,.03,random.uniform(-.1,.1))
    if i<3:
        for k in range(4):
            x=L_+.15+(R-L_-.3)*(k+random.random()*.6)/4; y2=y+random.uniform(.95,1.2); z=h+.225+random.uniform(0,.03)
            sweep(f'Lag_{i}{k}',rect(random.uniform(.07,.11),.016,.006),line((x,y-.12,z),(x+random.uniform(-.1,.1),y2,z-.02+(random.uniform(-.35,-.1) if random.random()<.2 else 0)),5,.006),M['timber'],.9,.02,random.uniform(-.1,.1))
# ---------- tipping tub (local +Y along track)
tub=[]; pr=[(-.40,1.02),(-.50,.66),(-.20,.24),(.20,.24),(.50,.66),(.40,1.02)]; Lh=.72; tk=.012
bm=bmesh.new(); NY=12; rows=[]
sub=[]; 
for a,b in zip(pr,pr[1:]): sub+= [tuple(np.array(a)+(np.array(b)-np.array(a))*t/4) for t in range(4)]
sub.append(pr[-1])
for j in range(NY+1): rows.append([bm.verts.new((x,-Lh+2*Lh*j/NY,z)) for x,z in sub])
for j in range(NY):
    for i in range(len(sub)-1): bm.faces.new((rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i]))
for r in(rows[0],rows[-1]):
    n=len(r)
    for i in range(n//2): 
        q=[r[i],r[i+1],r[n-2-i],r[n-1-i]]; q=list(dict.fromkeys(q))
        if len(q)>2: bm.faces.new(q)
bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
m=bpy.data.meshes.new('TubBody'); bm.to_mesh(m); bm.free(); v=np.array([a.co for a in m.vertices]); dn=.022*perlin(v*3.3)+.03*perlin(v*1.4+5); 
for a,k in zip(m.vertices,dn): a.co+=a.normal*float(k)
ob=bpy.data.objects.new('TubBody',m); scn.collection.objects.link(ob); boxuv(m,.9); m.materials.append(M['rust']); md=ob.modifiers.new('s','SOLIDIFY'); md.thickness=tk
nm=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=nm; tub.append(ob)
R_=lambda n,p,a,b,k=4:tub.append(sweep(n,p,line(a,b,k,.003),M['rust'],.7))
for s in(-1,1):
    R_('TubRim',rect(.022,.018,.004),(s*.41,-Lh-.02,1.02),(s*.41,Lh+.02,1.02)); R_('TubEndRim',rect(.018,.022,.004),(-.42,s*Lh,1.02),(.42,s*Lh,1.02))
    R_('Chassis',rect(.03,.05,.006),(s*.22,-.80,.20),(s*.22,.80,.20)); R_('Cross',rect(.03,.04,.006),(-.25,s*.76,.20),(.25,s*.76,.20))
    R_('Strap',rect(.028,.010,.003),(-.47,s*(Lh+.035),.88),(.30,s*(Lh+.035),.34)); R_('Strap',rect(.028,.010,.003),(.47,s*(Lh+.05),.88),(-.30,s*(Lh+.05),.34)); R_('Hook',circ(.02,8),(0,s*.78,.2),(0,s*.95,.17))
    R_('Axle',circ(.022,8),(-.37,s*.42,.13),(.37,s*.42,.13))
    for q in(-1,1):
        w_=sweep('Wheel',circ(.13,20),[(q*.265,s*.42,.13),(q*.275,s*.42,.13),(q*.33,s*.42,.13),(q*.335,s*.42,.13)],M['rust'],.5,taper=lambda t:1.18 if t<.4 else .92,smooth=True); tub.append(w_); R_('Hub',circ(.045,10),(q*.33,s*.42,.13),(q*.365,s*.42,.13),1)
    for q in np.linspace(-.6,.6,5):
        tub.append(sweep('Rivet',circ(.014,6),[(s*.445,q,.90),(s*.468,q,.90)],M['rust'],.5))
ty=10.1; parent('TippingTub',tub,Matrix.Translation((float(cx(ty))+.42,ty,rail_z(ty)+.03))@Euler((.02,.10,-.13)).to_matrix().to_4x4())
# ---------- rubble
slabs=[]
for i in range(8):
    bm=bmesh.new(); fl_=random.uniform(.3,.75)
    for _ in range(13): bm.verts.new(Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized()*random.uniform(.8,1.)*1.0)
    for v_ in bm.verts: v_.co.z*=fl_; v_.co.y*=random.uniform(.85,1.)
    r=bmesh.ops.convex_hull(bm,input=bm.verts); bmesh.ops.delete(bm,geom=[g_ for g_ in r['geom_interior'] if isinstance(g_,bmesh.types.BMVert)],context='VERTS')
    bmesh.ops.dissolve_limit(bm,angle_limit=.25,verts=bm.verts,edges=bm.edges); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.045,segments=1,affect='EDGES'); bmesh.ops.triangulate(bm,faces=bm.faces)
    m=bpy.data.meshes.new(f'Rock_{i}'); bm.to_mesh(m); bm.free(); boxuv(m,3.2); c=m.color_attributes.new('Col','FLOAT_COLOR','POINT'); k=random.uniform(.55,.85); c.data.foreach_set('color',np.tile([k,k*.95,k*.88,1],len(m.vertices)).astype(np.float32)); m.materials.append(M['rock']); slabs.append(m)
def rock(x,y,s,z=None):
    o=bpy.data.objects.new('Rubble',random.choice(slabs)); scn.collection.objects.link(o); o.location=(x,y,(ground(x,y) if z is None else z)+s*.2); o.scale=(s,s*random.uniform(.7,1.1),s*random.uniform(.6,1.)); o.rotation_euler=(random.gauss(0,.22),random.gauss(0,.22),random.uniform(0,6.3)); return o
for _ in range(430):
    y=random.uniform(-2.5,23); s=random.choice((-1,1)); x=wall(y,.35,s)-s*abs(random.gauss(.02,.27)); rock(x,y,min(.34,random.lognormvariate(-2.45,.6)))
for _ in range(45): a=random.gauss(7.1,.6); rock(float(cx(a))+random.gauss(-.6,.3),a,random.uniform(.05,.21))
for _ in range(150): a=random.uniform(-2.5,22); rock(float(cx(a))+random.uniform(-.9,.9),a,random.uniform(.015,.045))
tw=bpy.data.objects['TippingTub'].matrix_world
for _ in range(15): 
    p_=tw@Vector((random.uniform(-.24,.24),random.uniform(-.5,.5),random.uniform(.42,.62))); rock(p_.x,p_.y,random.uniform(.10,.17),p_.z)
# ---------- pipe, cable, chain, loose timber
pz=lambda y:1.83+.03*math.sin(y*2)-(.0 if y<17.6 else (y-17.6)*.42); px=lambda y:wall(y,1.75,1)-.20
sy=np.arange(8.6,18.7,.5); xs=np.convolve(np.pad([px(y) for y in sy],2,'edge'),np.ones(5)/5,'valid')
pp=[(min(float(x),wall(y,1.75,1)-.1),y,pz(y)) for x,y in zip(xs,sy)]; sweep('Pipe',circ(.065,14),pp,M['rust'],.8,.01,smooth=True)
for i in(0,5,10,15): a=Vector(pp[i]); b_=Vector(pp[i+1]); d=(b_-a).normalized(); sweep(f'Flange_{i}',circ(.105,14),[a-d*.028,a+d*.028],M['rust'],.6,smooth=True); sweep(f'Hanger_{i}',rect(.012,.003,.001),[a,a+Vector((0,.01,roof(a.x-.05,a.y)-a.z+.05))],M['rust'],.6)
cb=[]
for a,b_ in((1.0,3.6),(3.6,6.0),(6.0,9.2),(9.2,12.6),(12.6,15.4)):
    for t in np.linspace(0,1,10,endpoint=False): y=a+(b_-a)*t; cb.append((wall(y,1.6,-1)+.07,y,1.80-.30*4*t*(1-t)))
cb+=[(wall(15.4,1.6,-1)+.12,15.5,1.72),(wall(15.4,1.6,-1)+.18,15.56,1.2),(wall(15.4,1.6,-1)+.2,15.6,.55)]; sweep('Cable',circ(.014,6),cb,M['timber'],.4,smooth=True)
bpy.ops.mesh.primitive_torus_add(major_radius=.030,minor_radius=.0072,major_segments=14,minor_segments=6); lk=bpy.context.object.data; bpy.data.objects.remove(bpy.context.object); lk.name='Link'
for v_ in lk.vertices: v_.co.y*=1.45
lk.materials.append(M['rust']); lk.polygons.foreach_set('use_smooth',np.ones(len(lk.polygons),bool)); hx,hy=float(cx(16.9))+.45,16.9; rz=roof(hx,hy); ch=[]
for i in range(20): o=bpy.data.objects.new('Link',lk); scn.collection.objects.link(o); o.matrix_world=Matrix.Translation((0,0,-i*.070))@Euler((0,0,(i%2)*math.pi/2)).to_matrix().to_4x4()@Euler((math.pi/2,0,0)).to_matrix().to_4x4()@Euler((0,0,0)).to_matrix().to_4x4(); ch.append(o)
parent('Chain',ch,Matrix.Translation((hx,hy,rz)))
for i,(y,s,z1) in enumerate([(12.6,-1,.95),(14.3,1,.7),(15.6,-1,.8),(2.2,1,1.1)]): xw=wall(y,z1,s); a=Vector((xw-s*.62,y+.2,ground(xw-s*.62,y+.2)-.03)); sweep(f'Plank_{i}',rect(.10,.018,.006),line(a,(xw-s*.03,y-.3,z1),6,.006),M['timber'],.9,.03,.12)
# ---------- water, eyes, markers
xs_=np.linspace(-1.9,2.3,8); yy=np.linspace(11.2,16.8,12); wv=[(x,y,WATER) for y in yy for x in xs_]; wf=[(j*8+i,j*8+i+1,(j+1)*8+i+1,(j+1)*8+i) for j in range(11) for i in range(7)]; wo=mesh('Water',wv,wf); boxuv(wo.data,1.); wo.data.materials.append(wm)
ey,ex=21.3,float(cx(21.3))-.55; e_=[]
for s in(-1,1): bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=6,radius=.0085,location=(s*.034,0,0)); o=bpy.context.object; o.name='Eye'; o.data.materials.append(em); e_.append(o)
parent('StalkerEyes',e_,Matrix.Translation((ex,ey,1.78)))
def mark(n,l): o=bpy.data.objects.new(n,None); scn.collection.objects.link(o); o.location=l; o.empty_display_size=.15
mark('PlayerStart',(float(cx(0)),0,1.62))
for i,y in enumerate((12.4,13.4,14.6,6.2,17.4)): x=float(cx(y))+random.uniform(-.4,.4); mark(f'Drip_{i}',(x,y,roof(x,y)))
tris=0; uniq=0
for o in scn.objects:
    if o.type=='MESH': o.data.calc_loop_triangles(); tris+=len(o.data.loop_triangles)
print('TRIS total',tris,'tunnel',len(me.loop_triangles),'objects',len(scn.objects))
bpy.ops.file.pack_all() if False else None
bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/corridor.blend',compress=True); print('BUILD OK')
