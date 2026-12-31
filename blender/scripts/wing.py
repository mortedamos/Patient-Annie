"""The old workings: eight interchangeable 8 m chambers and the passages, fork, branch and dead ends that link them. blender -b --python wing.py -- <projectBlenderDir>
Opens cavein.blend (whole mine), blocks the passage, joins the loop to it on both sides of the block and saves wing.blend. cavein.blend is not modified."""
import bpy, bmesh, sys, math, random, ast, time, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import openvdb
ROOT=sys.argv[sys.argv.index('--')+1]; T0=time.time()
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/cavein.blend'); scn=bpy.context.scene; old=set(scn.objects); keep=[]
for f,extra,fns in(('build.py',('perm','grad','jit','til','circ','rect'),None),('deep.py',(),('tube','smin')),('machine.py',('ANG',),('flat','fin','plate','lathe','bar','curve','bolt'))):
    for n in ast.parse(open(f'{ROOT}/scripts/{f}',encoding='utf8').read()).body:
        if (isinstance(n,ast.FunctionDef) and (fns is None or n.name in fns)) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in extra) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(57)
M={k:bpy.data.materials[k.title()] for k in('rock','mud','timber','rust','rockdark','bone')}; slabs=[bpy.data.meshes[f'Rock_{i}'] for i in range(8)]; RU=M['rust']; TI=M['timber']
WM=bpy.data.materials['Water']

# ---------- the plan. Chambers are built around the origin, entrance at x=-4, way out at x=+4, and dropped into slots; the game shuffles them.
WM=bpy.data.materials['Water']; VX=.06; WL=-.95
SLOTS=[((-4.5,43.2),180),((-29.6,36.5),180),((-29.6,48.4),0),((-14.6,55.2),90),((-2.6,55.6),-90),((-49.9,44.4),180),((-19.4,75.9),90),((-8.4,75.2),90)]; ORDER=('bones','red','stope','pit','gap','cabin','larder','carts') # the last three slots are off the route, down side tunnels
E=lambda *n:np.array([(q[0],q[1],0,q[2],q[3] if len(q)>3 else 2.05) for q in n],float)
SK=[E((10.15,42.2,.72),(8.3,42.45,.66),(6.4,42.9,.74),(4.2,43.1,.70,1.98),(2.0,42.8,.74),(.4,43.2,.8),(-.5,43.2,.8),(-1.2,43.2,.8)), # in, to the first room
 E((-7.8,43.2,.8),(-8.5,43.2,.8),(-10.4,43.6,.72),(-12.8,42.7,.76),(-15.0,42.6,.9),(-16.4,42.6,1.25,2.3)), # on to the fork
 E((-16.4,42.4,1.0,2.2),(-17.9,40.5,.72),(-19.4,37.7,.74),(-21.6,36.2,.70,1.98),(-23.9,36.7,.76),(-25.6,36.5,.8),(-26.3,36.5,.8)), # the long arm
 E((-32.9,36.5,.8),(-33.6,36.5,.8),(-35.5,37.2,.75),(-37.4,39.4,.74),(-38.0,42.6,.9,2.2),(-37.4,45.6,.74),(-35.6,47.8,.75),(-33.6,48.4,.8),(-32.9,48.4,.8)),
 E((-26.3,48.4,.8),(-25.6,48.4,.8),(-23.9,49.3,.74),(-22.7,51.8,.68,1.95),(-23.2,55.6,.72,1.95),(-22.2,59.4,.74),(-20.6,63.0,.78),(-18.2,65.6,.9),(-15.4,66.2,1.1,2.3)),
 E((-16.4,42.6,1.0,2.2),(-16.0,44.6,.72),(-14.3,46.3,.74),(-13.7,48.4,.72,1.98),(-14.6,50.3,.78),(-14.6,51.2,.8),(-14.6,51.9,.8)), # the short arm
 E((-14.6,58.5,.8),(-14.6,59.2,.8),(-15.3,61.2,.72),(-16.0,63.6,.74),(-15.4,66.2,1.1,2.3)),
 E((-15.4,66.2,1.1,2.3),(-12.6,67.0,.78),(-9.4,66.4,.74),(-6.4,64.8,.70,1.98),(-3.6,62.9,.76),(-2.6,60.8,.8),(-2.6,59.6,.8),(-2.6,58.9,.8)), # joined again
 E((-2.6,52.3,.8),(-2.6,51.6,.8),(-2.0,49.8,.74),(.3,48.1,.70,2.0),(3.4,47.2,.72,2.0),(5.9,45.9,.66,1.95),(8.2,44.5,.64,1.9),(10.2,44.55,.64,2.0)), # and home
 E((-38.0,42.6,.8),(-40.1,43.2,.7,1.95),(-42.6,44.7,.74),(-45.2,44.5,.76),(-45.9,44.4,.8),(-46.6,44.4,.8)),E((-53.2,44.4,.8),(-53.9,44.4,.8),(-55.3,45.0,.74,1.92),(-55.95,46.7,.70,1.9),(-55.5,48.7,.76,1.95),(-54.7,50.9,.72,1.9)), # side rooms, each with a stub beyond it
 E((-18.2,65.6,.7),(-19.8,67.8,.68,1.9),(-19.6,70.0,.72),(-19.4,71.2,.8),(-19.4,71.9,.8),(-19.4,72.6,.8)),E((-19.4,79.2,.8),(-19.4,79.9,.8),(-19.0,82.0,.7,1.85)),
 E((-9.4,66.4,.74),(-8.6,68.7,.70,1.95),(-8.4,70.5,.76),(-8.4,71.2,.8),(-8.4,71.9,.8)),E((-8.4,78.5,.8),(-8.4,79.2,.8),(-7.9,81.3,.7,1.85)),E((-17.9,40.5,.7),(-16.5,38.3,.62,1.85),(-15.2,35.6,.8,2.1))]
# what each room's rock looks like. The rooms keep it right up to their doors; the game carries it on into whichever tunnels they end up beside, and lets it fade.
DOOR={'bones':(.92,.84,.69),'red':(.74,.29,.16),'stope':(.62,.71,.80),'pit':(.56,.69,.60),'gap':(.76,.64,.52),'cabin':(.80,.75,.63),'larder':(.60,.51,.42),'carts':(.82,.60,.46)}
def slotxy(q,s): (cx_,cy_),a=s; a=math.radians(a); d=q[:,:2]-np.array([cx_,cy_]); return d[:,0]*math.cos(a)+d[:,1]*math.sin(a),-d[:,0]*math.sin(a)+d[:,1]*math.cos(a)
def gapy(x): return .24*np.sin(np.asarray(x,float)*.75)
def pity(x): return .10*np.sin(np.asarray(x,float)*.6)
END=E((-4.7,0,.8),(-4.,0,.8),(-3.2,0,.86),(-2.2,0,1.)),E((2.2,0,1.),(3.2,0,.86),(4.,0,.8),(4.7,0,.8))
def room(x,y,z,h,top,r=.45):
    a=(np.hypot(x/h[0],y/h[1])-1)*min(h); b=np.maximum(-z,z-top); return np.where((a>-r)&(b>-r),np.hypot(np.maximum(a+r,0),np.maximum(b+r,0))-r,np.maximum(a,b))
def shape(k,x,y,z):
    if k=='bones': return room(x,y,z,(2.4,2.05),2.55-.09*x*x),.35
    if k=='gap': return np.maximum(rbox(x,y,2.95,1.85+.18*np.sin(z*1.1+x*.5),.7),np.maximum(-6.3-z,z-(2.85+.2*np.sin(x*1.3)))),.12
    if k=='pit': return np.maximum(rbox(x,y,3.1,2.2,.8),np.maximum(-3.3-z,z-(2.75-.10*y*y))),.12
    if k=='stope': return room(x-.17*np.maximum(z,0),y,z,(2.55,2.1),6.0),.35
    if k=='cabin': return np.maximum(rbox(x,y,2.75,1.95,.4),np.maximum(-z,z-2.4)),.12
    if k=='carts': return np.maximum(rbox(x,y,3.0,2.0,.8),np.maximum(-z,z-(2.6-.10*y*y))),.2
    if k=='larder': return room(x,y,z,(2.75,2.15),2.35-.06*x*x),.35
    if k=='red': return tube(np.column_stack([x+0*z,y+0*z,z]),E((-2.7,0,1.45,2.4),(2.7,0,1.45,2.4)))[0],.25
FACES={'bones':[((.7,1.98,1.45),(0,-1,0),1.4)],'stope':[((.3,2.02,2.3),(0,-1,0),2.1)],'pit':[((-.6,2.2,1.15),(0,-1,0),1.7)],'red':[],'gap':[],'cabin':[],'carts':[],'larder':[],None:[((-15.0,34.85,1.35),(0,1,0),1.4),((4.29,45.86,1.3),(.461,.887,0),1.2)]}
def facecoord(q,F): c,nm,s=F; nm=np.array(nm,float); nm/=np.linalg.norm(nm); u=np.cross([0,0,1.],nm); r=q-np.array(c); return (r@u)/s,r[:,2]/s,(r@nm)/s
def cos(me): a=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',a); return a.reshape(-1,3)
def clip(me,val,iso):
    bm=bmesh.new(); bm.from_mesh(me); L=bm.verts.layers.float.new('v'); bm.verts.ensure_lookup_table()
    for v,k in zip(bm.verts,val): v[L]=float(k)-iso
    for e in [e for e in bm.edges if e.verts[0][L]*e.verts[1][L]<0]:
        a,b=e.verts; t=a[L]/(a[L]-b[L]); _,nv_=bmesh.utils.edge_split(e,a,min(.999,max(.001,t))); nv_[L]=0.
    for f in list(bm.faces):
        z_=[v for v in f.verts if v[L]==0.]
        if len(f.verts)>3 and len(z_)==2:
            try: bmesh.utils.face_split(f,*z_)
            except ValueError: pass
    dead=[f for f in bm.faces if sum(v[L] for v in f.verts)<0]; bmesh.ops.delete(bm,geom=dead,context='FACES'); bmesh.ops.triangulate(bm,faces=bm.faces); bm.verts.layers.float.remove(L); bm.to_mesh(me); bm.free(); me.update(); return len(dead)

WB=(8.95,12.6,40.9,45.3) # the stretch of old passage that is carved again: x, then y
def rim(me,keep): # open edges as pairs of points, in the order that a face continuing the surface must run
    bm=bmesh.new(); bm.from_mesh(me); r=[]
    for e in bm.edges:
        if len(e.link_faces)==1 and keep(e.verts[0].co) and keep(e.verts[1].co): l=e.link_loops[0]; r.append((l.link_loop_next.vert.co.copy(),l.vert.co.copy()))
    bm.free(); return r
def onrim(p,R,far): # nearest point on those edges
    best,d=None,far
    for a,b in R:
        u=b-a; k=max(0,min(1,(p-a).dot(u)/max(1e-9,u.length_squared))); q=a+u*k; l=(p-q).length
        if l<d: best,d=q,l
    return best
def stitch(me,other,far=.6): # skin the crack between two cut edges, from both sides
    keep=lambda c:WB[0]<c.x<WB[1] and min(abs(c.y-WB[2]),abs(c.y-WB[3]))<.12
    A,B_=rim(me,keep),rim(other,keep); bm=bmesh.new(); bm.from_mesh(me); n=0; worst=0
    for R,Q_ in((A,B_),(B_,A)):
        for a,b in R:
            c,d=onrim(a,Q_,far),onrim(b,Q_,far)
            if c is None or d is None or (c-d).length>.5: continue
            worst=max(worst,(a-c).length)
            for tri in((a,b,d),(a,d,c)):
                if ((tri[1]-tri[0]).cross(tri[2]-tri[0])).length<1e-7: continue
                bm.faces.new([bm.verts.new(q) for q in tri]); n+=1
    bmesh.ops.remove_doubles(bm,verts=[v for v in bm.verts if keep(v.co) and any(len(e.link_faces)==1 for e in v.link_edges)],dist=2e-4) # one skin, so the shading runs on from the rock
    bm.to_mesh(me); bm.free(); me.update(); return n,'edges',len(A),len(B_),'widest %.2f'%worst

HOL=.75 # where along its wall the empty place is
TRAP=((-15.4,66.2),math.radians(106),.10) # where the two arms meet: seen from here, which way, height of its feet
def figure(u,v):
    """Someone stood upright in a crack, slumped, head fallen to one side. (how far they stand out, distance outside their edge)"""
    H=np.zeros(len(u)); E_=np.full(len(u),9.)
    def cap(a,b,r0,r1,h,h1=None):
        nonlocal H,E_
        a=np.array(a);b=np.array(b); d=b-a; t=np.clip(((u-a[0])*d[0]+(v-a[1])*d[1])/max(1e-9,d@d),0,1); r=r0+(r1-r0)*t; q=np.hypot(u-a[0]-d[0]*t,v-a[1]-d[1]*t)/r; hh=(h+((h if h1 is None else h1)-h)*t)*np.sqrt(np.clip(1-q*q,0,1)); H=np.maximum(H,hh); E_=smin(E_,(q-1)*r,.085)
    cap((.135,1.45),(.105,1.55),.080,.100,.15,.14); cap((.02,1.34),(.085,1.45),.062,.056,.08) # the head, hanging
    cap((-.175,1.36),(.185,1.25),.075,.070,.10,.09); cap((-.01,1.24),(.0,1.02),.155,.125,.115,.085); cap((.0,1.02),(.01,.90),.125,.135,.085,.085); cap((-.075,.86),(.085,.85),.098,.095,.085)
    cap((-.225,1.31),(-.285,1.03),.056,.046,.085,.075); cap((-.285,1.03),(-.255,.78),.043,.034,.075,.065); cap((-.255,.76),(-.245,.66),.040,.026,.065,.05) # one arm straight down
    cap((.225,1.27),(.290,1.02),.055,.046,.085,.08); cap((.290,1.02),(.075,.97),.043,.036,.095,.115); cap((.06,.965),(-.03,.985),.041,.028,.115,.10) # the other across the belly
    cap((-.085,.84),(-.150,.47),.088,.062,.085,.085); cap((-.150,.47),(-.125,.06),.058,.044,.075,.03); cap((.09,.84),(.135,.46),.088,.062,.085,.10); cap((.135,.46),(.095,.06),.058,.044,.085,.03)
    E_=E_+.016*np.sin(v*11+u*7)+.010*np.sin(u*23-v*9); return .62*.115*ss(.02,-.115,E_)+.40*H*ss(.0,-.05,E_),E_ # a blanket of mud, not a cast
def dragged(u,v):
    """Four long fingers, three times, pressing it closed."""
    g=np.zeros(len(u))
    for x0,y0,x1,y1,b in((-.30,1.72,.02,.98,.10),(.27,1.52,.13,.70,-.07),(-.10,.92,-.26,.30,.05)):
        d=np.array([x1-x0,y1-y0]); L=np.hypot(*d); d/=L; s=(u-x0)*d[0]+(v-y0)*d[1]; w=(u-x0)*-d[1]+(v-y0)*d[0]-b*np.sin(np.clip(s/L,0,1)*np.pi)
        for k,(o0,l0) in enumerate(((-.048,.90),(-.016,1.0),(.017,.97),(.050,.80))): g=np.maximum(g,np.exp(-((w-o0*(1+.25*s/L))/.0085)**2)*ss(-.01,.03,s)*ss(L*l0,L*l0*.55,s))
    return g
def clumps(u,v):
    """Handfuls thrown on afterwards, wherever he thought it was thin: (height, shade, edge). Torn edges, no two alike, heavier at the bottom where they sagged."""
    R_=np.random.default_rng(77); P_=np.column_stack([u,v,np.zeros(len(u))]); H=np.zeros(len(u)); shade=np.ones(len(u)); rim=np.zeros(len(u))
    big=[(.13,1.50,.095,.050),(-.15,1.27,.120,.055),(.09,1.13,.100,.045),(-.03,.90,.125,.052),(.19,.70,.090,.045),(-.16,.55,.100,.048),(.05,.33,.120,.055),(-.27,.93,.070,.038),(.30,1.22,.075,.040),(-.20,1.62,.085,.040)]
    small=[(R_.uniform(-.38,.38),R_.uniform(.15,1.80),R_.uniform(.022,.055),R_.uniform(.014,.032)) for _ in range(34)]
    for i,(x,y,s,h) in enumerate(big+small):
        a=R_.uniform(0,3.14); e=R_.uniform(.62,1.); du,dv=u-x,v-y; p=du*np.cos(a)+dv*np.sin(a); q=(dv*np.cos(a)-du*np.sin(a))/e; k=np.nonzero(np.hypot(p,q)<s*2.1)[0]
        if not len(k): continue
        n1=fbm(P_[k]*(1.15/s)+i*7.3,3); d=np.hypot(p[k],q[k])/s+.75*n1; lump=ss(1.,.62,d)*(.72+.55*fbm(P_[k]*(2.6/s)+i*3.1+40,2)+.22*np.clip(-dv[k]/s,-1,1)); new=h*np.clip(lump,0,1.5); over=new>H[k]; H[k]=np.maximum(H[k],new)+.25*np.minimum(H[k],new)
        shade[k]=np.where(over&(d<1.),R_.uniform(.62,1.12),shade[k]); rim[k]=np.maximum(rim[k],np.exp(-((d-1.02)/.13)**2)*(.55+.45*np.clip(-dv[k]/s,0,1)))
    return H,shade,rim
def crevice(u,v):
    """Distance inside the crack in the rock: tall, leaning, closing to a point well above the head."""
    hw=.53*np.clip(ss(2.16,1.35,v),0,1)**.62*(1-.12*ss(.7,.0,v)); return hw-np.abs(u-.03-.05*np.sin(v*2.1+.4))+.045*np.sin(v*9.3+u*3)+.028*np.sin(v*21.+1.7+u*7)
def trapped(me):
    (x0,y0),a,z0=TRAP; n=np.array([math.cos(a),math.sin(a),0]); s=np.array([-n[1],n[0],0]); t_=BVHTree.FromPolygons([v.co for v in me.vertices],[list(p.vertices) for p in me.polygons]); hit=[t_.ray_cast(Vector((x0,y0,h)),Vector(n))[3] for h in(.6,1.,1.4)]; W0=float(np.mean(hit)); o=np.array([x0,y0,z0])+n*W0
    def loc(c): q=c-o; return -(q@s),q[:,2],q@n
    for lim,bu in((.030,.66),(.030,.66),(.020,.56),(.0135,.46)):
        bm=bmesh.new(); bm.from_mesh(me); c=np.array([v.co for v in bm.verts]); u,v,h=loc(c); inn=(np.abs(u)<bu)&(v>-.1)&(v<2.2)&(np.abs(h)<.6); bm.edges.ensure_lookup_table(); E1=[e for e in bm.edges if (inn[e.verts[0].index] and inn[e.verts[1].index]) and e.calc_length()>lim]; bmesh.ops.subdivide_edges(bm,edges=E1,cuts=1,use_grid_fill=True); bmesh.ops.triangulate(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    c=cos(me); u,v,h=loc(c); i=np.nonzero((np.abs(u)<.8)&(v>-.1)&(v<2.25)&(np.abs(h)<.6))[0]; u,v,h=u[i],v[i],h[i]; ed=crevice(u,v); ins=ed>0; A_=np.column_stack([np.ones(len(u)),u,v]); f_=np.linalg.lstsq(A_[ins],h[ins],rcond=None)[0]; flat_=A_@f_
    H,E_=figure(u,v); hand_=fbm(np.column_stack([u*22+v*6,v*3.2-u*2,np.full(len(u),3.)]),2) # dragged on with the hands
    mud=flat_+.055-.030*np.exp(-(u/.33)**2)-H*np.clip(.9+.35*fbm(c[i]*3.3+5,2),.6,1.1)+.005*hand_+.008*fbm(c[i]*4+2,2)+.011*np.exp(-((E_-.012)/.016)**2)*np.clip(.45+1.7*fbm(c[i]*3.2+8,2),0,1)*ss(.15,.5,v)+.0085*dragged(u,v); mud-=.16*ss(.30,-.05,v) # it slid, and lies thick at the foot
    mud-=clumps(u,v)[0]*ss(.0,.06,ed)
    m_=ss(-.012,.035,ed); lip=-.035*np.exp(-((ed+.035)/.035)**2)*ss(.05,.4,v); new=(h+lip)*(1-m_)+mud*m_; c[i]+=n*((new-h)*ss(-.05,.10,v))[:,None]
    global TRAPLOC; TRAPLOC=loc; me.vertices.foreach_set('co',c.ravel()); me.update(); print('TRAPPED wall at',round(W0,2),'verts',len(i),'in the crack',int(ins.sum()))
def bumps(pts,ns,hole):
    w=np.maximum(ss(.05,.55,pts[:,2]),ss(-.25,-.9,pts[:,2])*hole); bed=ns@np.array([.22,.10,1.0])+.12*fbm(ns*.9,2)
    n=w*(.15*facets(ns*np.array([1.4,1.2,2.0]))+.09*((bed*3.1)%1.0-.5)+.16*fbm(ns*.8,2))+(.35+.65*w)*.05*fbm(ns*3.1,3); return .30*np.tanh(n/.30)
def tint(kind,co,seed):
    nv=len(co); hole=kind in('gap','pit')
    cs=co+seed; low=fbm(cs*.55,3); lum=np.clip(.82+.34*low,.42,1)[:,None]; t=np.clip(.5+.9*fbm(cs*.35+9,2),0,1)[:,None]; base=lum*(np.array([.78,.85,.95])*(1-t)+np.array([1.,.90,.76])*t); col=base
    if kind and kind!='red': col=col*np.array(DOOR[kind])/.80
    if kind=='red':
        rz=np.ones((nv,1)); streak=np.clip(.55+1.1*fbm(cs*np.array([2.2,2.2,.35]),3),0,1)[:,None]; col=col*(1-rz)+np.array([1.,.34,.17])*(.55+.45*streak)*lum*rz
        gr=(np.clip(1.6*fbm(cs*np.array([3.,3.,.3])+31,2)-.35,0,1)*ss(.5,1.,co[:,2]))[:,None]*rz; col=col*(1-gr)+np.array([.42,.62,.36])*lum*gr
    if kind=='pit': crust=(np.exp(-((co[:,2]-WL-.12-.05*fbm(co*2,2))/.07)**2)*.7)[:,None]; col=col*(1-crust)+np.array([.86,.95,.88])*crust
    if kind=='larder': col=col*(1-.72*ss(2.15,2.6,co[:,1])*(np.abs(co[:,0]-HOL)<.7))[:,None] # nothing in there but dark
    if hole: col=col*(1-(1-ss(-3.5,-.3,co[:,2]))[:,None]*.75)
    return np.array(np.broadcast_to(col,(nv,3)))
SEAL=(1,3) # the slots whose way in can close: Random C and Random B on mine_map.png
def shut(kind,D,lo,seed,name,box,wall):
    """The same rock with the way in never cut: only the part that differs, to be laid over the opening."""
    dim=np.array(D.shape); a=np.maximum(((np.array(box[0])-lo)/VX).astype(int),0); b=np.minimum(((np.array(box[1])-lo)/VX).astype(int),dim); o_=lo+a*VX; dm=b-a
    pts=o_+np.stack(np.meshgrid(*[np.arange(k) for k in dm],indexing='ij'),-1).reshape(-1,3)*VX; A=D[a[0]:b[0],a[1]:b[1],a[2]:b[2]].copy(); E=wall(pts,A.ravel()).reshape(tuple(dm)).astype(np.float32)
    for q in range(3): E=(np.roll(E,1,q)+2.6*E+np.roll(E,-1,q))/4.6
    E=np.maximum(E,A)
    def at(F,p):
        u=np.clip((p-o_)/VX,0,dm-1.001); i=u.astype(int); w=u-i; s=0
        for c in range(8): k=[(c>>q)&1 for q in range(3)]; s=s+F[i[:,0]+k[0],i[:,1]+k[1],i[:,2]+k[2]]*np.prod([w[:,q] if k[q] else 1-w[:,q] for q in range(3)],axis=0)
        return s
    def grad(F,p): return np.column_stack([at(F,p+e)-at(F,p-e) for e in np.eye(3)*VX*.6])/(1.2*VX)
    g=openvdb.FloatGrid(background=1.); g.copyFromArray(E); v,q=g.convertToQuads(isovalue=0.); ob=mesh(name,np.asarray(v,float)*VX+o_,np.asarray(q)); me=ob.data
    c=cos(me); rim_=((c<o_+1.5*VX)|(c>o_+(dm-2.5)*VX)).any(1); clip(me,np.where(rim_,-1.,-.007-at(A,c)),0)
    md=ob.modifiers.new('d','DECIMATE'); md.ratio=.30; m2=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=me=m2; me.name=name
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); parts=[]; left=set(bm.verts)
    while left:
        st=[left.pop()]; k=[]
        while st:
            x=st.pop(); k.append(x)
            for e in x.link_edges:
                y=e.other_vert(x)
                if y in left: left.remove(y); st.append(y)
        parts.append(k)
    parts.sort(key=len); bmesh.ops.delete(bm,geom=[x for k in parts[:-1] for x in k],context='VERTS'); edge=[x for x in bm.verts if any(len(e.link_faces)==1 for e in x.link_edges)]
    p=np.array([x.co for x in edge])
    for _ in range(3): n=grad(A,p); p=p+n/np.maximum(1e-3,(n*n).sum(1))[:,None]*np.clip(.004-at(A,p),-.03,.03)[:,None] # its edge goes just into the rock that is already there
    for x,k in zip(edge,p): x.co=Vector(k)
    bm.to_mesh(me); bm.free(); me.update(); nf=len(me.polygons); fn=np.empty(nf*3); me.polygons.foreach_get('normal',fn); fn=fn.reshape(-1,3); fc=np.empty(nf*3); me.polygons.foreach_get('center',fc); fc=fc.reshape(-1,3)
    if (fn*grad(E,fc)).sum()>0: me.flip_normals(); me.update(); fn=-fn
    for k in('rock','mud','rockdark'): me.materials.append(M[k])
    hole=kind in('gap','pit'); isf=(fn[:,2]>.45)&(np.abs(fc[:,2])<.33)&~(hole&(np.abs(fc[:,0])<(2.85 if kind=='gap' else 3.0))); dark=(fc[:,2]<-.6)|(kind=='pit'); me.polygons.foreach_set('material_index',np.where(isf,1,np.where(dark,2,0)).astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(nf,bool))
    co=cos(me); lv=np.empty(nf*3,int); me.loops.foreach_get('vertex_index',lv); me.uv_layers.new(name='UVMap').data.foreach_set('uv',(co[lv][:,[0,2]]/2.4).ravel().astype(np.float32))
    ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.clip(tint(kind,co,seed),0,1),np.ones((len(co),1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
    print('SHUT',name,nf,'tris',co.min(0).round(2),co.max(0).round(2)); return ob
def smax(a,b,k): return -smin(-a,-b,k)
def carve_rock(kind,lo,hi,seed,ratio):
    """voxel field -> noisy, decimated rock with material slots and vertex colour. kind None is the passages."""
    global co,bvh
    dim=np.ceil((hi-lo)/VX).astype(int); D=np.empty(tuple(dim),np.float32); yy=lo[1]+np.arange(dim[1])*VX; zz=lo[2]+np.arange(dim[2])*VX; YZ=np.stack(np.meshgrid(yy,zz,indexing='ij'),-1).reshape(-1,2); y,z=YZ[:,0],YZ[:,1]
    for i in range(dim[0]):
        x=lo[0]+i*VX; p=np.column_stack([np.full(len(y),x),y,z]); d=np.full(len(y),9.,np.float32)
        for N in(SK if kind is None else END):
            if N[:,0].min()-2.2<x<N[:,0].max()+2.2:
                k=(y>N[:,1].min()-2.2)&(y<N[:,1].max()+2.2); d[k]=smin(d[k],tube(p[k],N)[0],.18)
        if kind: q,k=shape(kind,x,y,z); d=smin(d,q,k)
        D[i]=d.reshape(dim[1],dim[2])
    idx=np.argwhere(np.abs(D)<.5); pts=lo+idx*VX; ns=pts+seed; hole=kind in('gap','pit')
    n=bumps(pts,ns,hole)
    if kind: n*=1-ss(3.3,3.8,np.abs(pts[:,0]))
    else:
        for s in SLOTS: u,v=slotxy(pts,s); n*=1-ss(.75,.25,np.abs(np.abs(u)-4))*(np.abs(v)<1.6)
        n*=1-.85*ss(.45,.2,np.abs(pts[:,0]+17.6))*ss(1.35,1.1,np.abs(pts[:,1]-43.05)) # calmer behind the plaster
    for F in FACES[kind]: u,v,h=facecoord(pts,F); n*=1-.40*ss(.42,.22,np.hypot(u,v*.75))*ss(.5,.2,np.abs(h))
    D[tuple(idx.T)]+=n.astype(np.float32)
    for j,F in enumerate(FACES[kind]):
        s=F[2]; q=np.argwhere(np.ones((1,1,1))) ; c=np.array(F[0]); a=np.maximum(((c-1.0*s-lo)/VX).astype(int),0); b=np.minimum(((c+1.0*s-lo)/VX).astype(int),dim); g_=np.stack(np.meshgrid(*[np.arange(a[k],b[k]) for k in range(3)],indexing='ij'),-1).reshape(-1,3); q=lo+g_*VX; u,v,h=facecoord(q,F)
        el=lambda uu,vv,a_,b_,c_:(np.sqrt(((u-uu)/a_)**2+((v-vv)/b_)**2+(h/c_)**2)-1)*min(a_,b_)*s
        d=D[tuple(g_.T)]; bump=el(.02,.19,.26,.045,.09); d=np.maximum(d,-smin(bump,np.full_like(bump,9.),.05)) # nose and brow, rock pushed into the air
        for uu,vv,a_,b_ in((-.15+.01*j,.10,.095,.055),(.14,.065-.015*j,.075,.068),(.03,-.21,.15,.035+.01*(j%2))): d=smin(d,el(uu,vv,a_,b_,.15),.05)
        D[tuple(g_.T)]=d.astype(np.float32)
    if kind=='larder': # one place still empty, cut to fit
        idx=np.argwhere(np.ones((dim[0],1,dim[2]),bool)); px=lo[0]+idx[:,0]*VX; pz=lo[2]+idx[:,2]*VX; E2=(figure((px-HOL)/1.07,(pz-.06)/1.07)[1]*1.07).reshape(dim[0],dim[2]).astype(np.float32); py=lo[1]+np.arange(dim[1])*VX
        for j in np.nonzero(py>1.3)[0]: D[:,j,:]=smin(D[:,j,:],np.maximum(E2-.045,py[j]-2.84).astype(np.float32),.05)
    if kind is None: # a recess for the plaster
        a,b=[np.round((np.array(q)-lo)/VX).astype(int) for q in((-17.42,41.9,.04),(-16.5,44.1,2.08))]; k=D[a[0]:b[0],a[1]:b[1],a[2]:b[2]]; np.minimum(k,-.08,out=k)
    if kind: # thresholds to the common pattern
        idx=np.argwhere(D<.6); pts=lo+idx*VX; k=(np.abs(np.abs(pts[:,0])-4)<.7)&(np.abs(pts[:,1])<2.); idx,pts=idx[k],pts[k]; prof=tube(np.column_stack([np.full(len(pts),4.),pts[:,1:]]),END[1])[0]; D[tuple(idx.T)]=np.maximum(D[tuple(idx.T)],(prof-.02-.55*ss(.06,.65,np.abs(np.abs(pts[:,0])-4))).astype(np.float32))
    if kind is None: # solid ground between neighbours, and thresholds cut to the same pattern as the chambers
        for s in SLOTS:
            idx=np.argwhere(D<.6); pts=lo+idx*VX; u,v=slotxy(pts,s); near=(np.abs(np.abs(u)-4)<.7)&(np.abs(v)<2.); idx,u,v,pz=idx[near],u[near],v[near],pts[near,2]
            prof=tube(np.column_stack([np.full(len(v),4.),v,pz]),END[1])[0]; cap=prof-.02-.55*ss(.06,.65,np.abs(np.abs(u)-4)); D[tuple(idx.T)]=np.maximum(D[tuple(idx.T)],cap.astype(np.float32))
        WKT=BVHTree.FromObject(bpy.data.objects['Works'],bpy.context.evaluated_depsgraph_get())
        def wdist(pts,far):
            out=np.full(len(pts),far)
            for i,q in enumerate(pts):
                q=Vector(q); h=WKT.find_nearest(q,far)
                if h[0]: out[i]=math.copysign((q-h[0]).length,-(q-h[0]).dot(h[1]))
            return out
        gx=[np.arange(max(0,int((a-lo[k])/VX)),min(dim[k],int((b-lo[k])/VX))) for k,(a,b) in enumerate(((WB[0],WB[1]),(WB[2]-.3,WB[3]+.3),(-.4,3.2)))]; idx=np.stack(np.meshgrid(*gx,indexing='ij'),-1).reshape(-1,3); old=wdist(lo+idx*VX,1.6)
        k=tuple(idx.T); ply=lo[1]+idx[:,1]*VX; hem=np.minimum(ply-WB[2],WB[3]-ply); D[k]=np.maximum(smin(D[k],old.astype(np.float32),.16),(old-1.2*ss(.06,.40,hem)).astype(np.float32)) # nothing but the old passage at the joins themselves; the old passage and the new ways out of it are carved as one
        idx=np.argwhere(D<.15); pts=lo+idx*VX; k=(pts[:,0]>6.)&~((pts[:,0]>WB[0])&(pts[:,1]>WB[2]-.35)&(pts[:,1]<WB[3]+.35)); idx,pts=idx[k],pts[k]; away=.30-wdist(pts,1.3); D[tuple(idx.T)]=np.maximum(D[tuple(idx.T)],away.astype(np.float32)); print('KEPT APART',int((away>0).sum()),'of',len(pts))
    for a_ in range(3): D=(np.roll(D,1,a_)+2.6*D+np.roll(D,-1,a_))/4.6
    if kind:
        def wall(p,d): # the room as it would be with no way in at that end
            q=shape(kind,p[:,0],p[:,1],p[:,2])[0]; k=np.abs(q)<.6; q=np.array(q,float); q[k]+=bumps(p[k],p[k]+seed,hole); return np.maximum(d,smax(q,-3.70-p[:,0]+.16*fbm((p+seed)*1.1,3),.35))
        shut(kind,D,lo,seed,'Shut_'+kind,((-4.6,-2.3,-.5 if not hole else -1.6),(-1.75,2.3,3.0)),wall)
    else:
        for s_ in SEAL:
            (x_,y_),a_=SLOTS[s_]; a_=math.radians(a_); q_=np.array([x_-5.1*math.cos(a_),y_-5.1*math.sin(a_)])
            def wall(p,d): u,v=slotxy(p,SLOTS[s_]); w_=ss(0.,.5,p[:,2]); return smax(d,u+5.05+.45*v*v*.35+.30*fbm(p*np.array([.9,.9,1.3])+s_*7,3)+w_*bumps(p,p,False),.50)
            shut(None,D,lo,seed,f'Shut_{s_}',((q_[0]-2.0,q_[1]-2.0,-.5),(q_[0]+2.0,q_[1]+2.0,2.7)),wall)
    g=openvdb.FloatGrid(background=1.0); g.copyFromArray(D); V_,Q=g.convertToQuads(isovalue=0.0); V_=np.asarray(V_,float)*VX+lo; nm_='Wing' if kind is None else 'Rock_'+kind; ob=mesh(nm_,V_,np.asarray(Q))
    bm=bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table(); seen=np.zeros(len(bm.verts),bool); comps=[]
    for v0 in bm.verts:
        if seen[v0.index]: continue
        st=[v0]; seen[v0.index]=True; c=[]
        while st:
            v=st.pop(); c.append(v)
            for e in v.link_edges:
                o=e.other_vert(v)
                if not seen[o.index]: seen[o.index]=True; st.append(o)
        comps.append(c)
    comps.sort(key=len); print('PIECES',len(comps),[len(c) for c in comps[-3:]]); bmesh.ops.delete(bm,geom=[v for c in comps[:-1] if kind or len(c)<2500 for v in c],context='VERTS'); bm.to_mesh(ob.data); bm.free()
    md=ob.modifiers.new('d','DECIMATE'); md.ratio=ratio; me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=me; me.name=nm_
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    q0=Vector((-3.2,0,0) if kind else (-38.0,42.6,0))
    if min(me.polygons,key=lambda q:(q.center-q0).length).normal.z<0: me.flip_normals()
    me.update(); c=cos(me)
    if kind is None: trapped(me)
    if kind: clip(me,4.03-np.abs(c[:,0]),0)
    else:
        for s in SLOTS: c=cos(me); u,v=slotxy(c,s); clip(me,np.maximum(np.abs(u)-3.97,np.abs(v)-1.25),0)
        WK=bpy.data.objects['Works']; global wsrc; wm=WK.data; global WORKSV; WORKSV=[v.co.copy() for v in wm.vertices]; wsrc=(BVHTree.FromObject(WK,bpy.context.evaluated_depsgraph_get()),np.array([[*p.vertices][:3] for p in wm.polygons]),np.array([q.color[:3] for q in wm.color_attributes.active_color.data]),np.array([p.material_index for p in wm.polygons]))
        c=cos(me); inx=c[:,0]>WB[0]
        for pl in WB[2:]: # meet the old surface exactly where the two are joined
            for i in np.nonzero(inx&(np.abs(c[:,1]-pl)<.40))[0]:
                h=wsrc[0].find_nearest(Vector(c[i]),.3)
                if h[0]: c[i]+=(np.array(h[0])-c[i])*float(ss(.40,.16,abs(c[i,1]-pl)))
        me.vertices.foreach_set('co',c.ravel()); me.update()
        a_=clip(me,np.where(c[:,0]>WB[0],np.minimum(c[:,1]-WB[2],WB[3]-c[:,1]),1.),0); c=cos(wm); b_=clip(wm,np.where((c[:,0]>WB[0])&(c[:,0]<WB[1]),np.maximum(WB[2]-c[:,1],c[:,1]-WB[3]),1.),0); print('WELDED: wing faces cut',a_,'old faces replaced',b_,'STITCHED',stitch(me,wm,.10))
    for k in('rock','mud','rockdark'): me.materials.append(M[k])
    nv=len(me.vertices); co=cos(me); nf=len(me.polygons); fn=np.empty(nf*3); me.polygons.foreach_get('normal',fn); fn=fn.reshape(-1,3); fc=np.empty(nf*3); me.polygons.foreach_get('center',fc); fc=fc.reshape(-1,3); lv=np.empty(nf*3,int); me.loops.foreach_get('vertex_index',lv); lf=np.repeat(np.arange(nf),3); p=co[lv]
    isf=(fn[:,2]>.45)&(np.abs(fc[:,2])<.33)&~(hole&(np.abs(fc[:,0])<(2.85 if kind=='gap' else 3.0)))
    dark=(fc[:,2]<-.6)|(kind=='pit'); slot_=np.where(isf,1,np.where(dark,2,0))
    if kind is None:
        for i in np.nonzero((fc[:,0]>WB[0])&(fc[:,1]>WB[2]-.1)&(fc[:,1]<WB[3]+.1))[0]:
            h=wsrc[0].find_nearest(Vector(fc[i]),.12)
            if h[0]: slot_[i]=wsrc[3][h[2]]
        isf=slot_==1
        u,v,h=TRAPLOC(fc); slot_[(np.abs(u)<.8)&(v>-.05)&(v<2.25)&(np.abs(h)<.6)&(crevice(u,v)>.004)]=1
    me.polygons.foreach_set('material_index',slot_.astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(nf,bool))
    ax=np.argmax(np.abs(fn),axis=1); ax[isf]=2; al=ax[lf]; uv=np.where((al==0)[:,None],p[:,[1,2]],np.where((al==1)[:,None],p[:,[0,2]],p[:,[0,1]]))/np.where(isf[lf],1.5,2.4)[:,None]; me.uv_layers.new(name='UVMap').data.foreach_set('uv',uv.ravel().astype(np.float32))
    col=tint(kind,co,seed)
    if kind: k=ss(3.2,3.95,np.abs(co[:,0]))[:,None]; col=col*(1-k)+np.array(DOOR[kind])*k
    else:
        for s in SLOTS: u,v=slotxy(co,s); k=(ss(.8,.05,np.abs(np.abs(u)-4))*(np.abs(v)<1.6))[:,None]; col=col*(1-k)+.80*k
    for F in FACES[kind]:
        u,v,h=facecoord(co,F); k=np.maximum.reduce([ss(.10,.03,np.hypot(u+.135,v-.10)),ss(.10,.03,np.hypot(u-.14,v-.08)),ss(.12,.04,np.hypot(u,v+.20))])*ss(.5,.3,np.abs(h)); col=col*(1-.45*k)[:,None]
    if kind is None:
        col=np.array(np.broadcast_to(col,(nv,3)))
        u,v,h=TRAPLOC(co); i=np.nonzero((np.abs(u)<.8)&(v>-.1)&(v<2.25)&(np.abs(h)<.6))[0]; u,v=u[i],v[i]; _,E_=figure(u,v); ed=crevice(u,v); k=ss(-.01,.03,ed)[:,None]; wet=np.clip(.45+1.7*fbm(co[i]*3.2+8,2),0,1)*ss(.15,.5,v); mc=np.array([.74,.70,.64])*(.92+.30*fbm(co[i]*2.6+4,3))[:,None]*(1-.55*np.exp(-((E_-.010)/.020)**2)*wet)[:,None]*(1-.30*dragged(u,v))[:,None]; _,sh_,rim_=clumps(u,v); mc=mc*(sh_*(1-.50*rim_))[:,None]
        col[i]=(col[i]*(1-k)+mc*k)*(1-.55*np.exp(-((ed+.004)/.028)**2)*ss(-.02,.2,v))[:,None] # the outline stays damp; the crack is dark where the mud has shrunk from it
        for i in np.nonzero((co[:,0]>WB[0])&(co[:,1]>WB[2]-.1)&(co[:,1]<WB[3]+.1))[0]:
            h=wsrc[0].find_nearest(Vector(co[i]),.5)
            if h[0]:
                q_=[int(z) for z in wsrc[1][h[2]]]; w_=np.array([1/((h[0]-WORKSV[z]).length+.01) for z in q_]); col[i]+=((wsrc[2][q_]*w_[:,None]).sum(0)/w_.sum()-col[i])*float(ss(.5,.08,h[3]))
    ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.clip(col,0,1),np.ones((nv,1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
    bvh=BVHTree.FromObject(ob,bpy.context.evaluated_depsgraph_get()); print('ROCK',nm_,nf,'tris',round(time.time()-T0,1)); return ob
def cast(o,d): h=bvh.ray_cast(Vector(o),Vector(d)); return h[0]
def G(x,y): h=cast((x,y,1.),(0,0,-1)); return h.z if h and h.z>-.7 else 0.
def roof(x,y): h=cast((x,y,1.2),(0,0,1)); return h.z if h else 2.4
def rock(x,y,s,z=None,name='WRubble',tilt=.3):
    o=bpy.data.objects.new(name,random.choice(slabs)); scn.collection.objects.link(o); o.location=(x,y,(G(x,y) if z is None else z)+s*.2); o.scale=(s,s*random.uniform(.7,1.1),s*random.uniform(.6,1.)); o.rotation_euler=(random.gauss(0,tilt),random.gauss(0,tilt),random.uniform(0,6.3)); return o
def post(name,a,b,r,mat=None,k=9): return sweep(name,[(x*random.uniform(.9,1.08),z*random.uniform(.9,1.08)) for x,z in circ(r,9)],line(a,b,k,.010),mat or TI,.9,.035,random.uniform(-.3,.3),smooth=True)
def splinters(c,d,n=7,L=(.12,.34)):
    for k in range(n): e=Vector(c)+Vector([random.uniform(-.05,.05) for _ in range(3)]); sweep('WSplinter',[(-.012,-.006),(.012,-.006),(0,.01)],line(e,e+Vector(d)*random.uniform(*L)+Vector([random.uniform(-.06,.06) for _ in range(3)]),3,.004),TI,.9,taper=lambda t:1-.85*t)
def group(f): b=set(scn.objects); f(); return [o for o in scn.objects if o not in b]
# ---------- the hole you fell through: the boards on either side of the missing one went too. The random numbers are put back, so that nothing else moves
_st=random.getstate(); random.seed(8)
for n_,cut in(('CLid.005',-4.31),('CLid.007',-4.39)):
    o_=bpy.data.objects[n_]; bm=bmesh.new(); bm.from_mesh(o_.data); iv=o_.matrix_world.inverted(); co=iv@Vector((0,cut,0)); no=(iv.to_3x3()@Vector((random.uniform(-.25,.25),1,0))).normalized()
    r_=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=co,plane_no=no,clear_outer=True); ed=[e for e in r_['geom_cut'] if isinstance(e,bmesh.types.BMEdge)]
    if ed: bmesh.ops.holes_fill(bm,edges=ed)
    bm.to_mesh(o_.data); bm.free(); xs_=[(o_.matrix_world@v.co).x for v in o_.data.vertices]; splinters(((min(xs_)+max(xs_))/2,cut,13.09),(0,.7,-.25),6,(.08,.22)); print('LID broken',n_,len(o_.data.vertices))
random.setstate(_st)
# ---------- and here is what gave way: those boards, in pieces, where he came down among them
def snapped(a,b,ends=(1,1),w=.098,th=.02,roll=0.): # a board from a to b. ends: 1 where it broke, 0 where it was sawn and nailed
    a=Vector(a); b=Vector(b); d=b-a; L=d.length; d.normalize(); s=d.cross(Vector((0,0,1))).normalized(); u=s.cross(d); s,u=s*math.cos(roll)+u*math.sin(roll),u*math.cos(roll)-s*math.sin(roll)
    m_=9; xs_=[-w+2*w*(j+(random.uniform(-.3,.3) if 0<j<m_-1 else 0))/(m_-1) for j in range(m_)]; sag=random.uniform(-.012,.012); warp=random.uniform(-.10,.10)
    def edge(on): # wood parts along the grain: long teeth, uneven, and deeper to one side
        if not on: return [random.uniform(-.004,.004) for _ in range(m_)]
        g=random.uniform(-.10,.10); return [g*(x/w)+random.choice((-1,1))*random.uniform(.015,.075) for x in xs_]
    e0,e1=edge(ends[0]),edge(ends[1]); K=9; vs=[]; uv_=[]
    for i in range(K+1):
        t_=i/K; k0,k1=max(0,1-t_*4),max(0,1-(1-t_)*4)
        for j,x in enumerate(xs_):
            y_=t_*L-e0[j]*k0+e1[j]*k1; thin=1-.45*(ends[0]*(k0>.99)+ends[1]*(k1>.99))*random.random(); z_=sag*math.sin(math.pi*t_)+warp*x*(t_-.5); c_=a+d*y_+s*x*(1+.012*math.sin(t_*9+j)); worn=.003*random.random()+(.004 if j in(0,m_-1) else 0)
            for q in(1,-1): vs.append(c_+u*(z_+q*(th*thin-worn))); uv_.append((x,y_,q))
    I=lambda i,j,q:(i*m_+j)*2+q; fs=[]
    for i in range(K):
        for j in range(m_-1): fs+=[(I(i,j,0),I(i,j+1,0),I(i+1,j+1,0),I(i+1,j,0)),(I(i,j,1),I(i+1,j,1),I(i+1,j+1,1),I(i,j+1,1))]
        fs+=[(I(i,0,0),I(i+1,0,0),I(i+1,0,1),I(i,0,1)),(I(i,m_-1,0),I(i,m_-1,1),I(i+1,m_-1,1),I(i+1,m_-1,0))]
    for j in range(m_-1): fs+=[(I(0,j,0),I(0,j,1),I(0,j+1,1),I(0,j+1,0)),(I(K,j,0),I(K,j+1,0),I(K,j+1,1),I(K,j,1))]
    o=mesh('CBoard',vs,fs); m=o.data; ul=m.uv_layers.new(name='UVMap').data; ou,ov=random.random(),random.random()
    for po in m.polygons:
        for l in po.loop_indices: x,y_,q=uv_[m.loops[l].vertex_index]; g=(x+(.03 if q<0 else 0)+ou,y_+ov); ul[l].uv=(g[0]/.9,g[1]/.9)
    m.materials.append(TI)
    if m.polygons[0].normal.dot(u)<0: m.flip_normals()
    for on,c_,v_ in((ends[0],a,-d),(ends[1],b,d)):
        if on: splinters(c_+s*random.uniform(-.05,.05),v_+u*.12,4,(.05,.15))
        else: # the nails it hung by, bent over
            for k in(-.055,.05): n_=c_-v_*.05+s*k+u*th; sweep('CNail',circ(.0028,5),[n_-u*.01,n_+u*.022,n_+u*.034+s*.012],RU,.5)
    return o
def lie(x0,y0,x1,y1,**kw): # let go of it and it comes to rest on whatever stands highest
    bpy.context.view_layer.update(); dg_=bpy.context.evaluated_depsgraph_get(); n_=Vector((y1-y0,x0-x1)).normalized()*.08; S_=[]
    for t_ in np.linspace(.03,.97,16):
        for k in(-1,0,1):
            h=scn.ray_cast(dg_,Vector((x0+(x1-x0)*t_+n_.x*k,y0+(y1-y0)*t_+n_.y*k,.95)),Vector((0,0,-1)),distance=2.)
            if h[0]: S_.append((t_,h[1].z))
    best=min(((za+zb,za,zb) for za in np.linspace(-.1,.6,71) for zb in [max((h-za*(1-t_))/t_ for t_,h in S_)] if zb<.7 and zb>-.2),default=None)
    _,za,zb=best; print('BOARD',(x0,y0),(x1,y1),'rests %.2f %.2f'%(za,zb)); snapped((x0,y0,za+.012),(x1,y1,zb+.012),roll=random.uniform(-.05,.05),**kw)
def propped(x,y,s,top,out,dy,**kw): # one end on the ground, the other against the wall
    bpy.context.view_layer.update(); dg_=bpy.context.evaluated_depsgraph_get(); h=scn.ray_cast(dg_,Vector((x,y+dy,top)),Vector((s,0,0)),distance=3.); w_=h[1].x-s*.05; x0=w_-s*out; g=scn.ray_cast(dg_,Vector((x0,y,.9)),Vector((0,0,-1)),distance=2.)[1].z; print('PROPPED',round(w_,2),round(g,2)); snapped((x0,y,g),(w_,y+dy,top),roll=random.uniform(-.2,.2),**kw)
_st=random.getstate(); random.seed(21)
lie(-.78,-1.35,.52,-.72,ends=(0,1)); lie(.62,-2.75,.42,-1.72); lie(-.72,-2.05,-.42,-1.55); lie(-.80,-3.05,.12,-3.22,ends=(1,0)); lie(.12,-1.62,.02,-1.12); lie(-.30,.05,.16,.38); lie(.46,-3.05,-.10,-2.78)
propped(0.,-1.5,1,.86,.42,.35,ends=(1,0)); propped(0.,-2.6,-1,.62,.34,-.30)
for _ in range(34): # chips and slivers thrown out round it
    x,y_=random.gauss(-.1,.45),random.gauss(-2.,.85); h=scn.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((x,y_,.9)),Vector((0,0,-1)),distance=2.)
    if h[0] and h[1].z<.3: a_=random.uniform(0,6.3); splinters(h[1]+Vector((0,0,.012)),(math.cos(a_),math.sin(a_),.03),1,(.05,.20))
random.setstate(_st)
# ---------- pieces
def block(bx_,by_):
    # ---------- the block: the passage came down
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=6,radius=1); v=np.array([a.co for a in bm.verts]); k=1.02+.05*facets(v*2.1)+.16*fbm(v*1.6,3)+.07*fbm(v*5.,3)+.02*fbm(v*16.,2)
    for a,q in zip(bm.verts,k): a.co=Vector((bx_+a.co.x*1.25*q,by_+a.co.y*.50*q,1.0+a.co.z*1.45*q))
    plug=fin('WBlock',bm,M['rock'],True,0,2.4); c_=plug.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); c_.data.foreach_set('color',np.tile([.62,.6,.58,1],len(plug.data.vertices)).astype(np.float32))
    for _ in range(60):
        s=random.choice((-1,1)); zz_=random.random()**1.5*1.7; rock(bx_+random.uniform(-.9,.9),by_+s*(.50-.16*zz_+abs(random.gauss(0,.10))),random.uniform(.12,.34),zz_)
    for a,b in(((bx_-.65,by_-.62,1.75),(bx_+.45,by_-.52,.15)),((bx_+.65,by_+.58,1.6),(bx_-.55,by_+.53,.3))): post('WBeam',a,b,.09); splinters(b,(.4,-.2,-.05))
with bpy.data.libraries.load(f'{ROOT}/source/skull_parts.blend') as (a_,b_): b_.meshes=[n for n in a_.meshes if n.startswith('Sk')]
SKP={m.name.split('.')[0]:m for m in b_.meshes}
_m=bpy.data.materials['Bone'].copy(); _m.name='Skull'; _n=_m.node_tree; _b=next(n for n in _n.nodes if n.type=='BSDF_PRINCIPLED'); _c=_n.nodes.new('ShaderNodeVertexColor'); _c.layer_name='Col'; _n.links.new(_c.outputs[0],_b.inputs['Base Color']); _b.inputs['Roughness'].default_value=.72
for m in SKP.values(): m.materials.clear(); m.materials.append(_m)
def bones():
    B=M['bone']
    def longbone(a,b,r=.014): a,b=Vector(a),Vector(b); m=(a+b)/2+Vector((random.gauss(0,.01),random.gauss(0,.01),.006)); sweep('WBone',circ(1,8),curve([a,m,b],6),B,.3,.06,taper=lambda t:r*(1+1.25*(abs(2*t-1)**7)-.55*(abs(2*t-1)>.99)),smooth=True)
    def rib(x,y,a,L,up):
        d=Vector((math.cos(a),math.sin(a),0)); e=Vector((-d.y,d.x,0)); o=Vector((x,y,G(x,y)+.012)); sweep('WBone',rect(.007,.0045,.002),curve([o,o+d*L*.3+e*.05+Vector((0,0,up*.8+.008)),o+d*L*.7+e*.06+Vector((0,0,up+.008)),o+d*L+Vector((0,0,.004))],5),B,.3,.05,smooth=True)
    def skull(x,y,rot,s=1.,jaw=True,set_=0,sink=.012,parts=None):
        # face towards -y in its own space; rests on whatever part of it is lowest
        R=Euler(rot,'YXZ').to_matrix()@Matrix.Scale(s,3); names=parts or (['SkCran',f'SkTeethUp{set_}']+(['SkJaw',f'SkTeethLow{set_}'] if jaw else [])); V_=np.concatenate([cos(SKP[n]) for n in names])@np.array(R).T; near=V_[V_[:,2]<V_[:,2].min()+.02]
        z=max(G(x+float(q[0]),y+float(q[1]))-float(q[2]) for q in near[::7])-sink
        for n in names: o=bpy.data.objects.new('WSkull',SKP[n]); scn.collection.objects.link(o); o.matrix_world=Matrix.Translation((x,y,z))@R.to_4x4()
    bx,by=-.6,.62
    for i in range(9): rib(bx+.30+i*.052,by-.12+random.gauss(0,.02),1.35+random.gauss(0,.1),.30-.012*abs(i-4),.075+random.gauss(0,.015))
    for i in range(11): lathe('WBone',[(.004,-.012),(.020,-.013),(.017,0),(.020,.013),(.004,.012)],8,B,at=(bx+.26+i*.05,by-.15+random.gauss(0,.012),G(bx+.26+i*.05,by-.15)+.013))
    q_=math.pi
    skull(bx+.05,by-.05,(-.15,1.25,1.3),jaw=False); skull(bx+.10,by-.27,(.1,.25,.5),parts=['SkJaw','SkTeethLow0']) # on its side at the head of the spine, the jaw fallen away
    skull(1.15,.98,(-.30,.06,-.35),.97,jaw=False,set_=1) # looking at the way in
    skull(-1.25,-.92,(-1.15,.2,q_-.6),1.02) # on its back, mouth shut, looking at the roof
    skull(.62,-1.18,(-.28,-.18,q_+.35),.80,jaw=False,sink=.03) # smaller
    skull(1.72,-.62,(.9,.5,1.9),.99,jaw=False,set_=1,sink=.055) # nearly buried
    n=0
    while n<62:
        a=random.uniform(0,6.28); r=abs(random.gauss(0,.95)); x=-.1+math.cos(a)*r*1.15; y_=.2+math.sin(a)*r
        if math.hypot(x/2.1,y_/1.75)>.95 or abs(y_)<.28 and random.random()<.8: continue
        n+=1; L=random.uniform(.10,.24) if n%3 else random.uniform(.32,.45); b_=random.uniform(0,6.28); x2,y2=x+math.cos(b_)*L,y_+math.sin(b_)*L
        if n%5==0: rib(x,y_,b_,random.uniform(.16,.27),random.uniform(.01,.05))
        else: longbone((x,y_,G(x,y_)+.012),(x2,y2,G(x2,y2)+.013+random.choice((0,0,.04))),random.uniform(.007,.014))
RP=[(-.035,0),(.035,0),(.035,.012),(.009,.022),(.009,.06),(.022,.068),(.022,.09),(-.022,.09),(-.022,.068),(-.009,.06),(-.009,.022),(-.035,.012)]
def track(f,x0,x1,z0=.055,sag=0.):
    xs=np.arange(x0,x1+.01,.35)
    for s in(-1,1): sweep('WiRail',RP,[(x,float(f(x))+s*.31+.010*math.sin(x*3+s),z0+.010*math.sin(x*1.7+s)-sag*math.sin(math.pi*(x-x0)/(x1-x0))) for x in xs],RU,.8,smooth=True)
def strip(name,f,x0,x1,h,z=.02): # where feet may go; never drawn
    xs=np.linspace(x0,x1,18); o=mesh(name,[(x,float(f(x))+s*h,z) for x in xs for s in(-1,1)],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(17)]); boxuv(o.data); o.data.materials.append(M['mud']); return o
def footprint(name,c): 
    o=mesh(name,[(a*(c[2]+.12),b*(c[3]+.5),0) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,2,3)]); boxuv(o.data); o.data.materials.append(M['mud']); o.hide_render=True
def gapwood():
    xs=np.arange(0-2.95-.2,0+2.95+.3,.95)
    for x in xs: # bents: legs from the bottom to the roof, close set down both sides
        y0=float(gapy(x))
        for s in(-1,1):
            t=min(roof(x,y0+s*.98)-.1,2.45); post('GapPost',(x+random.uniform(-.05,.05),y0+s*(1.15+.10),-6.2),(x+random.uniform(-.05,.05),y0+s*.98,t),.085,k=12)
        bar('GapCap',(x,y0-1.25,2.32),(x,y0+1.25,2.32),rect(.075,.07,.012),TI,.008,6); bar('GapBeam',(x,y0-1.2,-.17),(x,y0+1.2,-.17),rect(.08,.085,.012),TI,.008,6)
        bar('GapBrace',(x,y0-1.2,-2.4),(x,y0+1.2,-.6),rect(.055,.025,.008),TI,.006,5)
    for s in(-1,1):
        pt=[(x,float(gapy(x))+s*.36,-.06) for x in np.arange(0-2.95-.3,0+2.95+.4,.5)]; sweep('GapString',rect(.06,.085,.012),pt,TI,.9,.03)
        if s>0: sweep('GapHand',rect(.045,.02,.006),[(x,float(gapy(x))+s*.90,1.02+.02*math.sin(x*4)) for x in np.arange(0-2.95-.2,0+2.95+.3,.5)],TI,.9,.03)
    for i,x in enumerate(np.arange(0-2.95-.15,0+2.95+.2,.36)):
        if i in(5,12): continue
        y0=float(gapy(x)); bar('GapTie',(x,y0-.62,-.005),(x+random.uniform(-.03,.03),y0+.62,-.005),rect(.075,.04,.012),TI,.006,4)
    for k,off in enumerate((-.13,.09)): # the walkway between the rails, boards end to end with gaps
        x=0-2.95-.2
        while x<0+2.95: L=random.uniform(1.1,1.7); e=min(x+L,0+2.95+.2); bar('GapWalk',(x,float(gapy(x))+off,.052),(e,float(gapy(e))+off+random.uniform(-.02,.02),.050),rect(.095,.014,.004),TI,.004,5); x=e+random.choice((.02,.03,.16))
def pitwood():
    for i,x in enumerate(np.arange(-3.6,3.7,.62)):
        if i in(4,9): continue
        y0=float(pity(x)); bar('PitTie',(x,y0-.60-random.random()*.05,-.005),(x+random.uniform(-.05,.05),y0+.60,-.005-(.05 if i==7 else 0)),rect(.085,.05,.015),TI,.006,4)
    for s in(-1,1): sweep('PitString',rect(.055,.07,.01),[(x,float(pity(x))+s*.33,-.10) for x in np.arange(-3.6,3.7,.6)],TI,.9,.03)
    for x in(-2.1,.1,2.1): y0=float(pity(x)); [post('PitPile',(x+random.uniform(-.1,.1),y0+s*.55,-3.2),(x,y0+s*.38,-.12),.085) for s in(-1,1)]; bar('PitBeam',(x,y0-.55,-.2),(x,y0+.55,-.2),rect(.07,.06,.01),TI)
    o=mesh('PitWater',[(a*3.2,b*2.5,WL) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,2,3)]); boxuv(o.data); o.data.materials.append(WM)
    # barred gate at the far end, standing open
    gx,gy=3.25,0.; h1,h2=(gx,gy+.78),(gx,gy-.74)
    for q in(h1,h2): bar('GateJamb',(*q,-.05),(*q,2.05),rect(.035,.035,.006))
    bar('GateTop',(*h1,2.03),(*h2,2.03),rect(.03,.03,.005)); a=math.radians(12); e=(h1[0]+math.cos(a)*.72,h1[1]-.10+math.sin(a)*.3-.05)
    for z_ in(.12,1.0,1.92): bar('GateBar',(*h1,z_),(*e,z_-.03),rect(.022,.012,.003))
    for t in np.linspace(.04,.98,10): x=h1[0]+(e[0]-h1[0])*t; y_=h1[1]+(e[1]-h1[1])*t; bar('GateRod',(x,y_,.08),(x+random.uniform(-.01,.01),y_,1.95),circ(.011,6))
def mound():
    BX,BY,BA=-.1,-.62,math.radians(8)
    def cap(u,v,a,b,r): a,b=np.array(a),np.array(b); d=b-a; t=np.clip(((u-a[0])*d[0]+(v-a[1])*d[1])/(d@d),0,1); return np.clip(1-(np.hypot(u-a[0]-d[0]*t,v-a[1]-d[1]*t)/r)**2,0,1)**.6
    def body(u,v): # lying on its side, knees drawn up, one arm out; everything softened by the mud over it
        k=[.115*cap(u,v,(.80,.04),(.84,.05),.125),.150*cap(u,v,(.10,.0),(.52,.02),.175),.125*cap(u,v,(.0,-.02),(-.02,.02),.18),.11*cap(u,v,(.0,.02),(-.10,.40),.11),.085*cap(u,v,(-.10,.40),(-.46,.26),.085),.09*cap(u,v,(-.02,-.06),(-.40,-.02),.10),.07*cap(u,v,(-.40,-.02),(-.72,.16),.075),.07*cap(u,v,(.50,.10),(.62,.40),.065),.055*cap(u,v,(.62,.40),(.92,.52),.05),.035*cap(u,v,(.95,.53),(1.02,.55),.045)]
        s=sum(q**4 for q in k)**.25; return 1.3*s
    nu,nv_=84,56; us=np.linspace(-1.05,1.35,nu); vs=np.linspace(-.62,.85,nv_); U,V=np.meshgrid(us,vs,indexing='ij'); q=np.column_stack([U.ravel(),V.ravel()]); wx=BX+q[:,0]*math.cos(BA)-q[:,1]*math.sin(BA); wy=BY+q[:,0]*math.sin(BA)+q[:,1]*math.cos(BA); gz_=np.array([G(a,b) for a,b in zip(wx,wy)]).reshape(nu,nv_)
    for _ in range(6): gz_[1:-1,1:-1]=(gz_[1:-1,1:-1]*2+gz_[:-2,1:-1]+gz_[2:,1:-1]+gz_[1:-1,:-2]+gz_[1:-1,2:])/6
    edge=np.minimum(np.minimum(U-us[0],us[-1]-U),np.minimum(V-vs[0],vs[-1]-V)); q3=np.column_stack([wx,wy,wx*0]); H=body(U,V); H=H*(1+.10*fbm(q3*9,2).reshape(nu,nv_))+.012*fbm(q3*7+3,3).reshape(nu,nv_); wz=gz_+.012+H-.09*(1-ss(0,.22,edge))
    mo=mesh('Mound',np.column_stack([wx,wy,wz.ravel()]),[(i*nv_+j,(i+1)*nv_+j,(i+1)*nv_+j+1,i*nv_+j+1) for i in range(nu-1) for j in range(nv_-1)])
    if mo.data.polygons[0].normal.z<0: mo.data.flip_normals()
    boxuv(mo.data,1.5); [setattr(l,'uv',(mo.data.vertices[mo.data.loops[i].vertex_index].co.x/1.5,mo.data.vertices[mo.data.loops[i].vertex_index].co.y/1.5)) for i,l in enumerate(mo.data.uv_layers[0].data)]; mo.data.materials.append(M['mud']); mo.data.polygons.foreach_set('use_smooth',np.ones(len(mo.data.polygons),bool))
    c_=mo.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); k=(.62+.30*np.clip(H/.13,0,1)).ravel()[:,None]; c_.data.foreach_set('color',np.hstack([np.array([[1.,.32,.16]])*k,np.ones((len(k),1))]).ravel().astype(np.float32))
def stope():
    def stull(a,b,r,capw=True):
        a,b=Vector(a),Vector(b); o=[post('Stull',a,b,r,k=10)]; d=(b-a).normalized()
        for k in range(3): # split along the grain
            an=random.uniform(0,6.28); e=d.orthogonal().normalized(); e.rotate(Matrix.Rotation(an,3,d)); t=random.uniform(.05,.5); s0=a.lerp(b,t)+e*r*.93; o.append(sweep('StullSplit',[(-.010,-.004),(.010,-.004),(0,.016)],line(s0,a.lerp(b,min(1,t+random.uniform(.25,.45)))+e*r*1.05,5,.006),TI,.9,taper=lambda t:.3+1.4*t*(1-t)))
        if capw:
            for k in range(2): o.append(sweep('StullCap',rect(.11,.018,.006),line(b+Vector((-.26,random.uniform(-.05,.05),-.02-k*.036)),b+Vector((.26,random.uniform(-.05,.05),.02-k*.036)),4,.01),TI,.9,.05))
            splinters(b,(random.uniform(-.5,.5),random.uniform(-.5,.5),-.35),5)
        return o
    for x,y_,dx,dy,r in((-1.7,-.9,.35,.10,.12),(-1.35,1.1,-.25,.3,.10),(-.15,1.35,.45,-.1,.13),(1.35,1.1,-.15,.25,.11),(1.5,-1.0,.5,.2,.12),(-1.85,.55,.15,-.35,.09),(.35,-1.4,.2,-.2,.10)):
        top=cast((x,y_,.6),(dx*.35,dy*.35,1)); z_=min(top.z if top else 3.4,4.6); b=(x+dx*.35*z_,y_+dy*.35*z_,z_-.05); stull((x,y_,G(x,y_)-.12),b,r)
    for a,b in(((-2.2,1.0,3.1),(1.9,1.4,3.35)),((-1.9,-1.2,3.6),(2.2,-.6,3.25))): post('Stull',a,b,.10) # wedged across, high up
    kb=sweep('KnotBoard',rect(.15,.016,.004),line((.95,1.42,G(.95,1.42)),(1.05,1.80,1.95),5,.004),TI,.9,.02) # three knots; make of them what you like
    dn=(Vector((1.05,1.80,1.95))-Vector((.95,1.42,0))).normalized(); rt=Vector((1,0,0)); nr=rt.cross(dn).normalized(); nr=nr if nr.y<0 else -nr; KM=flat('Knot',(.012,.008,.005),.9)
    for u_,t_,rx,rz_ in((-.055,1.52,.026,.017),(.060,1.505,.023,.020),(.006,1.37,.030,.024)): c0=Vector((.95,1.42,0))+dn*t_+rt*u_+nr*.022; o=mesh('Knot',[tuple(c0+rt*rx*math.cos(a)+dn*rz_*math.sin(a)) for a in np.linspace(0,6.283,13)[:-1]],[tuple(range(12))]); boxuv(o.data); o.data.materials.append(KM); (o.data.polygons[0].normal.dot(nr)<0) and o.data.flip_normals()
nF=0
def fall(P,d,obs,end,kind,r=.42,late=0,h=1.,local=True):
    global nF; d=Vector((d[0],d[1],0)).normalized(); X=Vector((0,0,1)).cross(d); m=Matrix((X,-d,Vector((0,0,1)))).transposed().to_4x4(); m.translation=Vector(P)
    e=bpy.data.objects.new(f'Fall_{nF}',None); nF+=1; scn.collection.objects.link(e); e.matrix_world=m; bpy.context.view_layer.update()
    for o in obs:
        if local: o.parent=e
        else: w=o.matrix_world.copy(); o.parent=e; o.matrix_parent_inverse=m.inverted(); o.matrix_world=w
    e['end']=float(end); e['kind']=kind; e['r']=float(r); e['late']=late; e['h']=float(h); print('FALL',e.name,kind,[round(v,2) for v in P])
wallhit=cast; ground2=G
def tilt(obs,back): # lean the thing back against its wall: `back` is the wall direction in the hinge's own axes
    R=Matrix.Rotation(1,4,Vector((0,0,1)).cross(back)) if back.length==0 else Matrix.Rotation(back.length,4,Vector((0,0,1)).cross(back).normalized())
    for o in obs: o.data=o.data.copy(); o.data.transform(R)
def stand(x,y,side,tang,make,end=1.50,kind='timber',off=.24,lean=.12,**k):
    s=Vector((*side,0)).normalized(); h=wallhit((x,y,1.1),s); t=Vector((*tang,0)).normalized()
    if h is None: print('NO WALL',x,y); return
    q=h-s*off; d=(t*.94-s*.34).normalized(); P=(q.x,q.y,ground2(q.x,q.y)); obs=group(make); X=Vector((0,0,1)).cross(d); back=Vector((s.dot(X),s.dot(-d),0))*lean; tilt(obs,back); fall(P,d,obs,end,kind,**k)
def mpost(L=2.0,r=.075): return lambda:(post('FPost',(0,0,-.02),(0,0,L),r),splinters((0,0,L),(0,0,.5),6))
def mpipe(L=1.9): return lambda:[sweep('FPipe',circ(.048,12),line((0,0,0),(0,0,L),6,.004),RU,.8,.01,smooth=True),sweep('FFlange',circ(.082,12),[(0,0,L-.05),(0,0,L-.015)],RU,.6,smooth=True)]
def tank():
    lathe('FTank',[(.0,.0),(.14,.0),(.15,.03),(.15,1.05),(.13,1.17),(.07,1.24),(.045,1.26),(.045,1.36),(.0,1.36)],20,dent=.012); o=[q for q in scn.objects if q.name.startswith('FTank')][-1]; o.data.transform(Matrix.Rotation(-math.pi/2,4,'Y')); o.data.transform(Matrix.Translation((0,0,0)))
    for z_ in(.25,.85): sweep('FBand',circ(.158,20),[(0,0,z_),(0,0,z_+.04)],RU,.6,smooth=True)
def drill(): # a rock drill clamped to its column
    sweep('FCol',circ(.045,12),line((0,0,.0),(0,0,1.75),5,.002),RU,.8,.01,smooth=True); sweep('FFoot',circ(.14,12),[(0,0,.0),(0,0,.035)],RU,.6); sweep('FClamp',rect(.09,.09,.02),[(0,0,1.0),(0,0,1.18)],RU,.6)
    sweep('FBody',circ(.075,14),[(.14,-.34,1.10),(.14,.18,1.10)],RU,.6,.01,smooth=True); sweep('FSteel',circ(.017,8),line((.14,.18,1.10),(.14,.80,1.09),3),RU,.6); sweep('FBack',circ(.05,12),[(.14,-.46,1.10),(.14,-.34,1.10)],RU,.6,smooth=True); sweep('FGrip',circ(.016,8),[(.02,-.42,1.13),(.28,-.42,1.13)],RU,.6); sweep('FHose',circ(.022,8),curve([(.14,-.44,1.05),(.17,-.55,.7),(.10,-.40,.25),(.2,-.25,.03)],6),M['rockdark'],.5,smooth=True)
def slung(x,y,side,tang,L,z=1.62):
    s=Vector((*side,0)).normalized(); t=Vector((*tang,0)).normalized(); a=wallhit((x,y,z-.1),s); b=wallhit((x+t.x*L,y+t.y*L,z-.1),s)
    if a is None or b is None: print('NO WALL slung'); return
    A=a-s*.17; B_=b-s*.17; A.z=B_.z=z; d=(A-B_); L_=d.length; d.normalize()
    def mk(): sweep('FPipe',circ(.055,12),line((0,0,0),(0,-L_,0),6,.004),RU,.8,.01,smooth=True); sweep('FFlange',circ(.09,12),[(0,-.06,0),(0,-.02,0)],RU,.6,smooth=True); sweep('FFlange',circ(.09,12),[(0,-L_+.02,0),(0,-L_+.06,0)],RU,.6,smooth=True)
    fall(B_,d,group(mk),math.asin(min(.98,(z-.07)/L_)),'pipe',h=0,r=.55)
    for q in(A,B_): r_=roof(q.x-s.x*.05,q.y-s.y*.05); bar('WStrap',(q.x,q.y,z+.05),(q.x,q.y,max(z+.2,r_+.03)),rect(.012,.003,.001))

# ==================== build
wallhit=lambda o,d:cast(o,d); ground2=lambda x,y:G(x,y)
def slotm(i): (x,y),a=SLOTS[i]; return Matrix.Translation((x,y,0))@Matrix.Rotation(math.radians(a),4,'Z')
def rubble(paths,dens,skip=lambda q:False):
    for N in paths:
        for a,b in zip(N,N[1:]):
            L=np.hypot(*(b-a)[:2]); d=(b-a)[:2]/L
            for _ in range(int(L*dens*.5)):
                t=random.random(); s=random.choice((-1,1)); c=a[:2]+(b-a)[:2]*t; nr_=np.array([-d[1],d[0]])*s; h=cast((*c,.35),(*nr_,0))
                if not h or (h-Vector((*c,.35))).length>3: continue
                q=h-Vector((*nr_,0))*abs(random.gauss(.02,.16)); z_=cast((q.x,q.y,.9),(0,0,-1))
                if z_ and -.3<z_.z<.4 and not skip(q): rock(q.x,q.y,min(.26,random.lognormvariate(-2.6,.6)),z_.z)
def drips(k,ps):
    for i,(x,y_) in enumerate(ps): m=bpy.data.objects.new(f'WDrip_{k}{i}',None); scn.collection.objects.link(m); h=cast((x,y_,.9),(0,0,1)); m.location=(x,y_,h.z if h else 2.2)
def module(kind,slot,f):
    b=set(scn.objects); carve_rock(kind,np.array([-4.7,-3.0,-7.0 if kind=='gap' else -4.0 if kind=='pit' else -.8]),np.array([4.7,3.0,6.8 if kind=='stope' else 3.5]),np.array([17.3*slot+5,3.1*slot,2.2*slot]),.17); f()
    parent('Mod_'+kind,[o for o in scn.objects if o not in b and not o.parent],slotm(slot)); print('MODULE',kind,round(time.time()-T0,1))
CL=[E((-3.9,0,.8),(3.9,0,.8))]
def m_bones():
    bones(); rubble(CL,34); drips(1,[(1.4,-.8)]); slung(-1.0,0,(0,1),(1,0),1.7) if False else None; stand(1.7,0,(0,-1),(1,0),mpipe(1.6),kind='pipe')
def m_gap():
    track(gapy,-3.75,3.75); strip('WalkDeck_gap',gapy,-3.2,3.2,.80); footprint('Hole_gap',(0,0,2.95,1.85)); gapwood(); rubble(CL,20,lambda q:abs(q.x)<3); drips(2,[(1.2,-.9)])
    fall((.9,float(gapy(.9))+.30,.03),(1,0),group(lambda:sweep('FBoard',rect(.085,.014,.004),line((0,-.55,0),(0,.55,0),4,.003),TI,.9,.02)),0,'drop',.35)
def m_pit():
    track(pity,-3.75,3.75,.055,.03); strip('WalkDeck_pit',pity,-3.35,3.35,.47); footprint('Hole_pit',(0,0,3.1,2.2)); pitwood(); rubble(CL,20,lambda q:abs(q.x)<3.1); drips(3,[(-.3,-.9),(1.6,1.1)])
    e=bpy.data.objects.new('ShoeSpot',None); scn.collection.objects.link(e); e.matrix_world=Matrix.Translation((-.7,-1.0,WL))@Euler((0,0,.8)).to_matrix().to_4x4()
def m_red():
    mound(); rubble(CL,26); drips(4,[(.6,.5),(-1.7,-.4)])
    for a,b in(((2.5,.95,.05),(2.75,1.2,2.2)),((1.9,1.15,1.9),(2.9,.8,.12)),((-2.6,-1.1,.0),(-2.5,-1.05,2.3))): post('RedProp',a,b,.075)
    stand(-1.2,0,(0,1),(1,0),mpost(1.9,.07))
def m_stope():
    stope(); rubble(CL,34); drips(5,[(.2,.2)])
    for _ in range(9): x=random.uniform(-2,2); y_=random.uniform(-1.5,1.6); a_=random.uniform(0,3.1); L=random.uniform(.3,.7); abs(y_)>.7 and bar('WPlank',(x,y_,G(x,y_)+.03),(x+math.cos(a_)*L,y_+math.sin(a_)*L,G(x+math.cos(a_)*L,y_+math.sin(a_)*L)+.05),rect(.08,.016,.005),TI,.005)
    stand(-2.7,0,(0,-1),(1,0),mpost(1.9,.085)); stand(2.75,0,(0,1),(-1,0),tank,kind='machine',off=.26,lean=.05,end=1.42)

# ---------- the side rooms
CLOTH=[M['mud'].copy() for _ in range(3)]; TIN=flat('Tin',(.060,.052,.042),.7) # stiff with years of it
for m_,n_ in zip(CLOTH,'ABC'): m_.name='Cloth'+n_
TINT={'ClothA':(.62,.60,.48),'ClothB':(.42,.47,.58),'ClothC':(.70,.50,.36)}
def worn(o):
    c=cos(o.data); s=random.uniform(0,40); k=np.clip(.62+.55*fbm(c*3.2+s,3),.25,1.)[:,None]; boxuv(o.data,.45); a=o.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.hstack([np.array([TINT[o.data.materials[0].name]])*k,np.ones((len(k),1))]).ravel().astype(np.float32)); o.data.color_attributes.active_color=a; return o
def boot(x,y,a):
    o=[sweep('Boot',circ(1,12),curve([(0,.05,.045),(0,.0,.05),(0,-.09,.05),(0,-.19,.04),(0,-.235,.035)],3),CLOTH[2],.3,.02,taper=lambda t:.050+.006*math.sin(t*6)-.028*(t>.93),smooth=True),sweep('Boot',circ(1,12),[(0,.02,.03),(0,.02,.10),(0,.025,.19),(0,.03,.27)],CLOTH[2],.3,.03,taper=lambda t:.052+.012*t,smooth=True)]
    for q in o: worn(q); q.matrix_world=Matrix.Translation((x,y,G(x,y)+.01))@Matrix.Rotation(a,4,'Z')
ROT=flat('Rot',(.020,.012,.007),.95)
def pick(x,y,dx,dy): # head down in the corner; damp has been at the handle
    L=.84; h=sweep('PickHaft',[(math.cos(a)*.024,math.sin(a)*.017) for a in np.linspace(0,6.283,15)[:-1]],line((0,0,-.03),(0,0,L),46),TI,.35,smooth=True); c=cos(h.data); an=np.arctan2(c[:,1],c[:,0]); z=c[:,2]
    n=fbm(np.column_stack([np.cos(an)*1.3,np.sin(an)*1.3,z*5.5])+7,4); soft=ss(.22,.50,z)*(1-.55*ss(.60,.74,z)); eat=np.clip(soft*(.42+.5*np.cos(an-1.0)+1.5*n),0,.90); pits=np.clip(1.3*fbm(np.column_stack([np.cos(an)*3,np.sin(an)*3,z*11])+3,2)-.05,0,.4)*ss(.1,.4,z); k=(1-np.maximum(eat,pits))[:,None]
    c[:,:2]*=k; c[:,0]+=.010*np.sin(z*5); c[:,2]=np.minimum(z,L-.17*np.clip(.5+1.6*np.sin(an*3+1)*.5+.5*np.sin(an*7),0,1)); h.data.vertices.foreach_set('co',c.ravel()); h.data.update(); h.data.materials.append(ROT); w_=np.maximum(eat,pits*.8)+.10*n; [setattr(p,'material_index',1) for p in h.data.polygons if w_[list(p.vertices)].mean()>.20]; o=[h]
    for q in range(7): a=random.uniform(0,6.28); z0=random.uniform(.34,.66); o.append(sweep('PickHaft',[(-.004,-.002),(.004,-.002),(0,.004)],line((.013*math.cos(a)+.010*math.sin(z0*5),.010*math.sin(a),z0),(.022*math.cos(a)+random.uniform(-.012,.012),.020*math.sin(a),z0+random.uniform(.08,.20)),4,.002),TI,.35,taper=lambda t:1.1-.95*t)) # strings of it still standing
    o.append(sweep('PickHead',rect(.017,.021,.004),curve([(0,-.30,.098),(0,-.20,.044),(0,-.09,.016),(0,0,.008),(0,.09,.016),(0,.20,.044),(0,.285,.092)],5),RU,.35,.03,taper=lambda t:max(.16,1-(abs(2*t-1)**1.6)*.86),smooth=True)); o.append(sweep('PickHead',[(math.cos(a)*.036,math.sin(a)*.031) for a in np.linspace(0,6.283,13)[:-1]],[(0,0,-.026),(0,0,-.018),(0,0,.040),(0,0,.050)],RU,.35,.03,smooth=True))
    d=Vector((dx,dy,0)).normalized(); w=cast((x,y,.7),d); run=min(.55,((w-Vector((x,y,.7))).length if w else .4)-.03); R=Matrix.Rotation(math.asin(min(.7,run/.80)),4,Vector((0,0,1)).cross(d))@Matrix.Rotation(math.atan2(d.y,d.x),4,'Z')
    for q in o: q.matrix_world=Matrix.Translation((x,y,G(x,y)+.034))@R
def ware(kind,v,at,turn): # enamelled tin from ware.py, set down so that its lowest point is on the boards
    if not WARE:
        n0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{ROOT}/props/ware.glb')
        for o in set(bpy.data.objects)-n0:
            if o.type=='MESH': o.data.transform(o.matrix_world); WARE[o.name.split('.')[0]]=o.data
            bpy.data.objects.remove(o)
    o=bpy.data.objects.new(kind,WARE[f'W{kind}_{v}']); scn.collection.objects.link(o); r=turn.to_matrix().to_4x4(); low=min((r@p.co).z for p in o.data.vertices); o.matrix_world=Matrix.Translation((at[0],at[1],at[2]-low))@r
TINS={}
def tinned(v,at,turn): # food tins from tins.py
    if not TINS:
        n0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{ROOT}/props/tins.glb')
        for o in set(bpy.data.objects)-n0:
            if o.type=='MESH': o.data.transform(o.matrix_world); TINS[o.name.split('.')[0]]=o.data
            bpy.data.objects.remove(o)
    o=bpy.data.objects.new('FoodTin',TINS[f'WTin_{v}']); scn.collection.objects.link(o); r=turn.to_matrix().to_4x4(); low=min((r@p.co).z for p in o.data.vertices); o.matrix_world=Matrix.Translation((at[0],at[1],at[2]-low))@r
WARE={}
def m_cabin():
    rubble(CL,16); drips(6,[(1.6,-.7)]); y0=-1.62 # pegs and coats down one side, a table down the other
    bar('PegBoard',(-1.95,y0,1.74),(1.75,y0,1.72),rect(.055,.014,.004),TI,.004,6)
    for x in(-1.9,-.1,1.7): post('CabPost',(x,y0-.08,-.05),(x,y0-.08,min(roof(x,y0+.2)-.02,2.4)),.07)
    for i,x in enumerate(np.linspace(-1.75,1.55,8)): bar('Peg',(x,y0,1.71),(x,y0+.10,1.745),circ(.010,6),RU,0)
    boot(.10,y0+.26,math.pi+.2); boot(.28,y0+.24,math.pi-.1); pick(2.02,-1.22,.72,-.70)
    boot(1.00,y0+.22,math.pi+.12); boot(1.17,y0+.24,math.pi-.1); boot(-1.75,y0+.25,math.pi+.5); boot(-.95,y0+.42,1.2) # they left in their socks
    tx,ty=-.35,1.22; tz=.74 # laid for four
    for k in range(4): bar('Table',(tx-.95,ty-.27+k*.18,tz+random.uniform(-.004,.004)),(tx+.95,ty-.27+k*.18+random.uniform(-.01,.01),tz),rect(.086,.018,.004),TI,.004,6)
    for x in(tx-.75,tx+.75):
        for e in(-1,1): bar('Table',(x,ty+e*.30,G(x,ty+e*.3)-.02),(x,ty+e*.16,tz-.02),rect(.035,.035,.006),TI,.004,3)
        bar('Table',(x,ty-.30,.40),(x,ty+.30,.40),rect(.03,.02,.004),TI,.003,3)
    bar('Bench',(tx-.8,ty-.62,.43),(tx+.7,ty-.60,.43),rect(.12,.018,.004),TI,.004,5); [bar('Bench',(tx+q,ty-.61,G(tx+q,ty-.6)-.02),(tx+q,ty-.61,.42),rect(.10,.018,.004),TI,.002,3) for q in(-.62,.52)]
    for i,x in enumerate((-.72,-.25,.22,.62)): # four plates; at three the mug stands, at the last it lies on its side
        for k_ in(60,28): [random.random() for _ in range(k_+1)] # (keeps the dice falling as they did for everything after)
        dx,dy,a_,b_=((.004,.010,.4,-.5),(-.012,-.014,2.3,2.2),(.010,.006,4.1,.9),(-.004,-.020,5.2,2.5))[i]
        ware('Plate',i%2,(tx+x+dx,ty-.12+dy,tz+.021),Euler((0,0,a_))); ware('Mug',(i+1)%2,(tx+x+.105-dx,ty+.105+dy,tz+.021),Euler((0,0,b_)) if i<3 else (Matrix.Rotation(b_,3,'Z')@Matrix.Rotation(math.radians(93),3,'Y')@Matrix.Rotation(2.0,3,'Z')).to_euler())
    for r,z,zz in((.055,0,.06),(.022,.06,.075),(.040,.075,.13),(.046,.13,.17),(.026,.17,.215)): sweep('Lamp',circ(r,14),[(tx+.02,ty+.12,tz+.02+z),(tx+.02,ty+.12,tz+.02+zz)],RU,.4,smooth=True)
    for _ in range(243): random.random() # (nor here)
    for v,x,y,lay,a_ in((0,1.80,1.455,0,2.45),(2,1.905,1.40,0,.6),(1,2.01,1.47,0,2.1),(2,2.105,1.405,0,3.9),(3,2.27,1.42,0,2.35),(1,1.865,1.435,1,2.75),(0,2.06,1.44,1,2.0)): tinned(v,(x,y,.051+lay*.1055),Euler((0,0,a_))) # what was left in the larder: some stacked, one opened
    for v,x,y,a_,r_ in((0,1.72,1.17,.5,2.2),(2,2.22,1.10,-.9,.7)): tinned(v,(x,y,G(x,y)-.004),(Matrix.Rotation(a_,3,'Z')@Matrix.Rotation(math.radians(90),3,'Y')@Matrix.Rotation(r_,3,'Z')).to_euler()) # and two that rolled off
    bar('Shelf',(1.72,1.42,.03),(2.4,1.42,.03),rect(.12,.02,.004),TI,.003,3); stand(-2.9,0,(0,1),(1,0),mpost(1.85,.07))
def cast_mud(name,caps,x,y,yaw,z,tall):
    """Somebody under a hand's depth of mud, set against the wall behind them (local +y)."""
    lo_=np.array([-.90,-.70,-.12]); h_=.030; dm=np.ceil((np.array([.90,.60,tall+.36])-lo_)/h_).astype(int); q=lo_+np.stack(np.meshgrid(*[np.arange(k) for k in dm],indexing='ij'),-1).reshape(-1,3)*h_; d=np.full(len(q),9.)
    for a,b,r0,r1 in caps: a=np.array(a);b=np.array(b); e=b-a; t=np.clip((q-a)@e/max(1e-9,e@e),0,1); d=smin(d,np.linalg.norm(q-a-t[:,None]*e,axis=1)-(r0+(r1-r0)*t)-.024,.092)
    s=random.uniform(0,50); FR=.155 if tall>1.4 else .06; foot=np.sqrt((q[:,0]/.50)**2+((q[:,1]-.12)/.46)**2+((q[:,2]+.02)/.16)**2)-1; d=smin(d,foot*.16,.10); rag=.075*fbm(q*np.array([2.6,0,2.6])+s+20,3); back=np.maximum((np.sqrt((q[:,0]/.49)**2+(np.maximum(0,q[:,2])/(tall*.97))**2)-1)*.42+rag,FR-.16*(1-q[:,2]/tall)-q[:,1]+.45*rag); d=smin(d,back,.16) # packed in behind, and smeared out up the rock
    for _ in range(5): # handfuls, thrown and left where they stuck
        a=random.uniform(-.42,.42); z_=random.uniform(.10,tall*.95); w=random.uniform(.07,.17); near=q[(np.abs(q[:,0]-a)<.03)&(np.abs(q[:,2]-z_)<.03)&(d<.02)]
        if len(near): e=(q-np.array([a,near[:,1].min(),z_]))/np.array([w,w*.42,w*random.uniform(.9,1.6)]); d=smin(d,((np.linalg.norm(e,axis=1)-1)*w*.42+.35*w*fbm(q*7+a*9,2)),.035)
    d+=.030*fbm(q*3.4+s,3)+.022*np.minimum(0,fbm(q*np.array([7.,7.,2.6])+s+9,2)); g=openvdb.FloatGrid(background=1.); g.copyFromArray(d.reshape(tuple(dm)).astype(np.float32)); v,f=g.convertToQuads(isovalue=0.); o=mesh(name,np.asarray(v,float)*h_+lo_,np.asarray(f)); md=o.modifiers.new('d','DECIMATE'); md.ratio=.42; me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data=me
    bm=bmesh.new(); bm.from_mesh(me); left=set(bm.verts); parts=[]
    while left:
        st=[left.pop()]; c=[]
        while st:
            v=st.pop(); c.append(v)
            for e in v.link_edges:
                w=e.other_vert(v)
                if w in left: left.remove(w); st.append(w)
        parts.append(c)
    parts.sort(key=len); bmesh.ops.delete(bm,geom=[v for c in parts[:-1] for v in c],context='VERTS'); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); boxuv(me,1.5); me.materials.clear(); me.materials.append(PACK); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); c=cos(me); k=np.clip(.50+.34*fbm(c*3.1+s,3)+.10*c[:,2],.24,.85)[:,None]; ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.array([[1.,.86,.72]])*k,np.ones((len(k),1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
    o.matrix_world=Matrix.Translation((x,y,z))@Matrix.Rotation(yaw,4,'Z')@Matrix.Scale(random.uniform(.94,1.03),4); return o
PACK=M['mud'].copy(); PACK.name='Packed' # mud nobody can walk up
def upright(l=0,hang=False):
    c=_upright(l); return c if not hang else c[:5]+[((-.23,.02,1.28),(-.27,.0,1.02),.056,.046),((-.27,.0,1.02),(-.22,-.05,.74),.044,.034),((.23,.02,1.27),(.28,.0,1.00),.056,.046),((.28,.0,1.00),(.23,-.06,.72),.044,.034)]+c[9:]
def _upright(l): return [((.05*l,-.03,1.50),(.10*l,-.10,1.60),.085,.098),((0,.02,1.36),(.04*l,-.02,1.48),.062,.060),((-.18,.03,1.33),(.18,.03,1.31),.078,.078),((0,.0,1.25),(0,.02,.92),.150,.135),((-.08,.02,.86),(.08,.02,.86),.10,.10),((-.23,.02,1.28),(-.27,-.02,1.02),.056,.046),((-.27,-.02,1.02),(-.04,-.16,1.06),.044,.036),((.23,.02,1.27),(.27,-.02,1.00),.056,.046),((.27,-.02,1.00),(.05,-.17,1.00),.044,.036),((-.085,.0,.84),(-.10,-.04,.46),.090,.064),((-.10,-.04,.46),(-.09,.02,.05),.060,.046),((.085,.0,.84),(.11,-.05,.46),.090,.064),((.11,-.05,.46),(.09,.02,.05),.060,.046)]
def seated(l=0): return [((.08*l,-.15,.80),(.13*l,-.23,.85),.086,.098),((0,.02,.72),(.05*l,-.08,.79),.064,.060),((-.18,.05,.68),(.18,.05,.67),.076,.076),((0,.04,.62),(0,.10,.24),.150,.150),((-.10,.05,.17),(-.13,-.36,.44),.092,.066),((-.13,-.36,.44),(-.12,-.40,.04),.060,.046),((.10,.05,.17),(.14,-.34,.46),.092,.066),((.14,-.34,.46),(.13,-.42,.04),.060,.046),((-.23,.03,.64),(-.25,-.16,.42),.054,.044),((-.25,-.16,.42),(-.06,-.40,.40),.042,.034),((.23,.03,.63),(.26,-.14,.42),.054,.044),((.26,-.14,.42),(.05,-.41,.37),.042,.034)]
def m_larder():
    def against(x,sg,off): h=cast((x,0,1.),(0,sg,0)); return (h.y if h else sg*2.05)-sg*off
    for x,l,z in((-1.45,1,1),(-.62,-.6,1),(.18,.9,1)): y=against(x,-1,.24); cast_mud('Cast',upright(l,l<0),x,y,math.pi+random.uniform(-.12,.12),G(x,y+.35)-.03,1.86)
    x=1.15; y=against(x,-1,.30); cast_mud('Cast',seated(.8),x,y,math.pi-.1,G(x,y+.4)-.02,1.08)
    x=-.75; y=against(x,1,.30); o=cast_mud('Cast',seated(-.6)[1:],x,y,.12,G(x,y-.4)-.02,1.02) # the oldest: the mud has dropped off his head
    R=Euler((-.42,.16,.12),'YXZ').to_matrix(); c_=o.matrix_world@Vector((-.075,-.165,.80)); V_=cos(SKP['SkCran'])@np.array(R).T; m_=(V_.min(0)+V_.max(0))/2
    for n in('SkCran','SkTeethUp0'): q=bpy.data.objects.new('WSkull',SKP[n]); scn.collection.objects.link(q); q.matrix_world=Matrix.Translation(c_-Vector(m_))@R.to_4x4()
    n=0; put=[]
    for _ in range(80): # and what they walked in on
        x,y=random.uniform(1.35,2.35),random.uniform(.75,1.6)
        if n<7 and G(x,y)<.12 and all(math.hypot(x-a,y-b)>.19 for a,b in put): boot(x,y,random.uniform(0,6.3)); put.append((x,y)); n+=1
    rubble(CL,22,lambda q:abs(q.x)<2.4 and q.y<-1. or abs(q.x-HOL)<.5 and q.y>.8); drips(7,[(-.2,.5),(1.9,-.6)])
def m_carts():
    dg=bpy.context.evaluated_depsgraph_get(); tub=[(bpy.data.meshes.new_from_object(q.evaluated_get(dg)),q.matrix_basis.copy()) for q in bpy.data.objects['TippingTub'].children]
    def cart(x,y,z,e,skip=0):
        for i,(m,b) in enumerate(tub):
            if skip and m.name.startswith('Wheel') and random.random()<.4: continue
            q=bpy.data.objects.new('OldCart',m); scn.collection.objects.link(q); q.matrix_world=Matrix.Translation((x,y,z))@Euler(e).to_matrix().to_4x4()@b
    h=math.pi/2
    cart(-1.75,1.30,G(-1.75,1.3)+.02,(.05,-.09,h+.12)); cart(.25,1.62,G(.25,1.5)+.40,(.10,1.72,h-.10),1); cart(1.85,-1.25,G(1.85,-1.2)+1.05,(math.pi-.10,.12,h+.28),1); cart(-.55,-1.72,G(-.55,-1.4)+.42,(.0,-1.62,h+.06),1)
    track(lambda x:.05*np.sin(np.asarray(x,float)*.9),-3.75,3.75)
    for i,x in enumerate(np.arange(-3.6,3.7,.62)): i in(3,8) or bar('CartTie',(x,-.55,G(x,-.5)*.5-.005),(x+random.uniform(-.06,.06),.55,.0),rect(.085,.04,.012),TI,.006,4)
    for bx_,by_,n in((-.75,-1.15,46),(.45,1.10,46),(2.3,1.45,24)): # what they were carrying
        for _ in range(n): x=bx_+random.gauss(0,.42); y=by_+random.gauss(0,.20); abs(y)>.62 and rock(x,y,random.uniform(.05,.17))
    rubble(CL,26,lambda q:abs(q.y)<.6); drips(8,[(.4,-.7)]); stand(2.3,0,(0,1),(-1,0),mpipe(1.8),kind='pipe',off=.5); stand(-2.4,0,(0,-1),(1,0),mpost(1.8,.08),off=.5)
carve_rock(None,np.array([-57.6,34.,-.8]),np.array([11.9,83.6,3.3]),np.array([0.,0,0]),.17)
for o in group(lambda:block(10.85,43.62)): bpy.data.objects.remove(o) # the rockfall that used to be here; still run, so that every room after it is dressed as before
def door(X,Y):
    """Iron, riveted, hung in a timber frame in a wall of packed stone, and rusted to it. It stopped a hand short of closing and has not moved since; mud has come up against both sides. You can see through, no more."""
    HW,HT=.54,1.72; AJ=math.radians(12.5); LY=Y+.17; face=lambda x:LY+(X+HW-x)*math.sin(AJ)
    # the wall it is set in, with the doorway left out
    lo_=np.array([9.70,Y-.36,-.35]); h_=.036; dm=np.ceil((np.array([12.15,Y+.30,2.55])-lo_)/h_).astype(int); q=lo_+np.stack(np.meshgrid(*[np.arange(k) for k in dm],indexing='ij'),-1).reshape(-1,3)*h_
    d=np.abs(q[:,1]-Y)-.17+.055*facets(q*np.array([3.2,1.2,4.6]))+.045*fbm(q*2.7+3,3)+.014*fbm(q*11.,2); hole=np.maximum(np.abs(q[:,0]-X+.025)-(HW+.155),q[:,2]-(HT+.17)); d=np.maximum(d,-hole)
    d=np.maximum(d,np.max(np.abs(q-(lo_+(dm-1)*h_/2))-(dm-1)*h_/2+h_*1.5,axis=1)); g=openvdb.FloatGrid(background=1.); g.copyFromArray(d.reshape(tuple(dm)).astype(np.float32)); v,fc=g.convertToQuads(isovalue=0.); o=mesh('WBulk',np.asarray(v,float)*h_+lo_,np.asarray(fc)); md=o.modifiers.new('d','DECIMATE'); md.ratio=.35; me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data=me
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); boxuv(me,1.6); me.materials.append(M['rock']); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); c=cos(me); k=(.50+.22*fbm(c*2.3+7,3))[:,None]; ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.array([[1.,.94,.86]])*k,np.ones((len(k),1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
    # the frame and the door, built with the hinges on the left and then turned over, so that the gap looks down the length of the chamber
    seen=set(scn.objects)
    J=[(-.075,-.19),(.075,-.19),(.085,-.18),(.085,.18),(.075,.19),(-.075,.19),(-.085,.18),(-.085,-.18)]
    for s in(-1,1): x=X+s*(HW+.095)+(.05 if s>0 else 0); plate('WJamb',[(x-.085,-.2),(x+.085,-.2),(x+.085,HT+.05),(x-.085,HT+.04)],.40,1,Y,TI,.012)
    plate('WLintel',[(X-HW-.27,HT+.03),(X+HW+.30,HT+.05),(X+HW+.29,HT+.22),(X-HW-.26,HT+.20)],.44,1,Y,TI,.014)
    def leaf():
        n,m=26,42; bm=bmesh.new(); sides=[]
        for s in(-1,1):
            u=np.stack(np.meshgrid(np.linspace(-HW,HW,n),np.linspace(-.05,HT,m),indexing='ij'),-1).reshape(-1,2); z=u[:,1]; p=np.column_stack([u[:,0],np.zeros(len(u)),z]); b=.012*fbm(p*2.3+4,3)+.004*fbm(p*9.,2)+.016*np.exp(-((u[:,0]+.1)/.25)**2-((z-.80)/.25)**2)+.007*(np.abs(u[:,0])<.03) # buckled, as if something had leaned on it
            sides.append([bm.verts.new((a[0],s*.007+float(e),a[1])) for a,e in zip(u,b)])
        for s,V_ in zip((-1,1),sides):
            for i in range(n-1):
                for j in range(m-1): w=[V_[i*m+j],V_[(i+1)*m+j],V_[(i+1)*m+j+1],V_[i*m+j+1]]; bm.faces.new(w if s<0 else w[::-1])
        me_=bpy.data.meshes.new('WLeaf'); bm.to_mesh(me_); bm.free(); boxuv(me_,.8); me_.materials.append(RU); me_.polygons.foreach_set('use_smooth',np.ones(len(me_.polygons),bool)); scn.collection.objects.link(bpy.data.objects.new('WLeaf',me_))
        for s in(-1,1): # -1 looks into the chain chamber's passage, +1 at the machines
            y=s*.022; e=s*.032
            for x in(-HW+.035,HW-.035): plate('WStile',[(x-.035,-.05),(x+.035,-.05),(x+.035,HT),(x-.035,HT)],.013,1,y)
            for z in(.035,.60,1.16,HT-.035): plate('WRail',[(-HW,z-.035),(HW,z-.035),(HW,z+.035),(-HW,z+.035)],.013,1,y+s*.004)
            for z in(.035,.60,1.16,HT-.035):
                for x in np.linspace(-HW+.035,HW-.035,8): bolt((x+random.gauss(0,.003),e+s*.002,z+random.gauss(0,.003)),(0,s,0),.0125,.010)
            for z in np.linspace(.16,1.58,11):
                for x in(-HW+.035,HW-.035): bolt((x,e-s*.003,z),(0,s,0),.0125,.010)
            sweep('WCrust',circ(.017,6),[(x,s*.012,z) for x,z in [(-HW,z) for z in np.linspace(0,HT,20)]+[(x,HT) for x in np.linspace(-HW+.05,HW-.05,12)]+[(HW,z) for z in np.linspace(HT,0,20)]],RU,.5,.55) # scale, thick along every edge
            sweep('WPull',circ(.011,8),curve([(HW-.15,e,.80),(HW-.15,e+s*.055,.82),(HW-.15,e+s*.062,.91),(HW-.15,e+s*.055,1.0),(HW-.15,e,1.02)],5),RU,.4,.05,smooth=True)
        plate('WBrace',[(-HW+.07,.64),(-HW+.15,.64),(HW-.07,1.12),(HW-.15,1.12)],.012,1,.022)
        for z in(.40,1.38): # strap hinges on the machine side
            plate('WStrap',[(-HW-.03,z-.038),(.10,z-.022),(.17,z),(.10,z+.022),(-HW-.03,z+.038)],.014,1,.042); sweep('WKnuckle',circ(.024,10),[(-HW-.035,.045,z-.07),(-HW-.035,.045,z+.07)],RU,.4,smooth=True)
            for x in(-.36,-.18,.0): bolt((x,.049,z),(0,1,0),.013,.011)
        sweep('WBolt',circ(.017,10),line((HW-.42,-.058,1.30),(HW-.05,-.060,1.297),5,.001),RU,.5,.06,smooth=True); sweep('WBoltK',circ(.010,7),[(HW-.24,-.06,1.30),(HW-.24,-.115,1.285)],RU,.4,smooth=True) # drawn back, and grown into its keepers
        for x in(HW-.30,HW-.13,HW-.02): plate('WKeep',[(x-.022,1.262),(x+.022,1.262),(x+.022,1.338),(x-.022,1.338)],.05,1,-.052)
    for z in(.43,1.41): plate('WLeafB',[(X-HW-.16,z-.05),(X-HW-.03,z-.05),(X-HW-.03,z+.05),(X-HW-.16,z+.05)],.014,1,Y+.206)
    T_=Matrix.Translation((X-HW,LY,.03))@Matrix.Rotation(AJ,4,'Z')@Matrix.Rotation(math.radians(1.1),4,'Y')@Matrix.Translation((HW,0,0)) # swung a little towards the machines, and dropped on its hinges
    for o in group(leaf): o.matrix_world=T_
    bpy.context.view_layer.update()
    for o in [o for o in scn.objects if o not in seen]: o.data=o.data.copy(); o.data.transform(Matrix.Translation((X,0,0))@Matrix.Scale(-1,4,(1,0,0))@Matrix.Translation((-X,0,0))@o.matrix_world); o.data.flip_normals(); o.matrix_world=Matrix.Identity(4)
    # the mud, dried where it stopped: one bank of it, running under the door and out on both sides
    nx,ny=84,78; xs=np.linspace(9.62,12.02,nx); ds=np.linspace(-1,1,ny); u,w=[a.ravel() for a in np.meshgrid(xs,ds,indexing='ij')]; aw=np.abs(w); k=np.clip((u-10.15)/1.45,0,1); rim=.44+.44*k*k*(3-2*k); p=np.column_stack([u*1.6,w*2.2,np.full(len(u),5.)])
    H=lambda x:.44+.44*np.clip((x-10.15)/1.45,0,1)**2*(3-2*np.clip((x-10.15)/1.45,0,1)); e=np.where(w<0,1.02,.62)*(.88+.26*fbm(np.column_stack([u*1.9,np.sign(w)*4,np.full(len(u),3.)]),2)); z=rim*(1-aw)**1.2*(1+.30*np.sin(aw*6+u*2)*aw)+.075*fbm(p*1.3,3)+.034*fbm(p*3.4,3)+.010*fbm(p*11.,2)-.13*aw**4-.03
    V_=np.column_stack([u,Y+.20+w*e,z]); F_=[(i*ny+j,(i+1)*ny+j,(i+1)*ny+j+1,i*ny+j+1) for i in range(nx-1) for j in range(ny-1)]; o=mesh('WDrift',V_,F_); me=o.data; boxuv(me,1.5); me.materials.append(PACK); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); c=cos(me); q_=np.clip(.46+.30*fbm(c*3.4+9,3),.20,.75)[:,None]; ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.hstack([np.array([[1.,.86,.72]])*q_,np.ones((len(q_),1))]).ravel().astype(np.float32)); me.color_attributes.active_color=ca
    for s in(-1,1):
        for _ in range(6): # splashes of it dried on the iron above the bank
            x=X+random.uniform(-.40,.46); z0=float(H(x))+abs(random.gauss(.03,.13)); r_=random.uniform(.045,.11); bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=4,radius=1); P_=np.array([a.co for a in bm.verts]); n_=perlin(P_*1.1+random.random()*30)+.35*perlin(P_*2.6+random.random()*30)
            for a,j in zip(bm.verts,n_): a.co=Vector((x+a.co.x*r_*(1+.8*j),face(x)+s*.020+a.co.y*.020-s*a.co.x*r_*math.sin(AJ)*s,z0+a.co.z*r_*1.4*(1+.8*j)))
            o=fin('WGob',bm,PACK,True,0,1.5); m_=o.data; m_.polygons.foreach_set('use_smooth',np.ones(len(m_.polygons),bool)); ca=m_.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.tile([.42,.36,.30,1],len(m_.vertices)).astype(np.float32)); m_.color_attributes.active_color=ca
        for _ in range(7): rock(random.uniform(10.1,11.6),Y+s*random.uniform(.35,.80),random.uniform(.05,.13),random.uniform(.0,.10))
_st=random.getstate(); door(10.85,43.52); random.setstate(_st)
# the old passage's loose stones: none left where a wall has been opened, the rest set down on the new floor
n_=[0,0]
for o in [o for o in old if o.name in scn.objects and o.name.startswith('WRubble')]:
    x,y,z=o.matrix_world.translation
    if WB[0]<x<WB[1] and WB[2]-.1<y<WB[3]+.1:
        h=cast((x,y,1.),(0,0,-1)); lane=x<10.35 and (abs(y-42.2)<.75 or abs(y-44.6)<.75)
        if lane or not h or not cast((x,y,1.),(0,0,1)): bpy.data.objects.remove(o); n_[0]+=1
        elif z-h.z>.12: o.location.z+=h.z+.03-z; n_[1]+=1
print('OLD STONES removed',n_[0],'set down',n_[1])
stand(5.3,43.0,(0,-1),(-1,0),mpost(1.75,.07)); stand(-11.0,66.7,(0,1),(1,-.1),mpipe(1.8),kind='pipe',late=1,r=1.4); stand(-37.7,41.6,(1,0),(0,1),tank,kind='machine',off=.26,lean=.05,end=1.42)
slung(-22.85,52.6,(1,0),(-.1,1),2.0); stand(1.8,47.65,(-.28,-.96),(.96,-.28),drill,kind='machine',off=.27,lean=.05,end=1.42); stand(-18.3,39.8,(1,.5),(-.5,-1),mpost(1.8,.07)); stand(-17.0,65.9,(0,1),(1,.2),mpost(1.9,.075)); stand(-13.8,48.2,(1,0),(.2,1),mpost(1.8,.07)); stand(-36.6,46.6,(-.77,.63),(.63,.77),mpipe(1.8),kind='pipe')
for x,y_,k in((-54.6,51.2,1.),(-19.0,82.4,.9),(-7.8,81.7,1.)): # dead ends: one fell in, one was never finished
    for _ in range(46): a=random.uniform(0,6.28); r=abs(random.gauss(0,.5)); q=(x+math.cos(a)*r,y_+math.sin(a)*r); rock(*q,random.uniform(.10,.34)*k,max(0,(1.1-r*1.3))*random.random())
post('WBeam',(-54.9,51.0,.05),(-55.3,50.1,1.68),.09); splinters((-55.3,50.1,1.68),(-.15,-.4,.2)); post('WBeam',(-19.4,81.6,.05),(-18.8,81.9,1.75),.08); post('WBeam',(-8.3,81.0,.05),(-7.5,81.2,1.7),.08)
sets=0
for (x,y_),(dx,dy) in(((3.1,42.95),(1,.14)),((-11.6,43.15),(1,-.37)),((-18.65,39.1),(.47,.88)),((-22.8,36.45),(1,-.22)),((-36.5,38.35),(.65,-.76)),((-37.7,44.1),(.2,-1)),((-23.3,50.55),(.43,-.9)),((-22.95,53.7),(.13,1)),((-22.7,57.5),(-.25,-1)),((-21.4,61.2),(-.4,-.9)),((-14.95,60.2),(.33,-.94)),((-7.9,65.6),(.88,-.47)),((-5.0,63.85),(.83,-.56)),((-.85,48.95),(.8,-.6)),((4.65,46.55),(.89,-.46)),((-43.9,44.65),(1,.05)),((-19.7,69.0),(.05,1)),((-8.5,69.6),(.08,1))): # timber sets down the long tunnels, set hard against whatever rock is there
    d=Vector((dx,dy,0)).normalized(); s=Vector((-d.y,d.x,0)); c=Vector((x,y_,0)); lo_=[(cast((*c.xy,.25),s*e),cast((*c.xy,1.5),s*e)) for e in(-1,1)]; up=min((cast((*(c+s*q).xy,1.2),(0,0,1)) or Vector((0,0,2.1))).z for q in(-.5,0,.5))
    if any(p is None or (p-c).xy.length>1.5 for l in lo_ for p in l) or up<1.80: print('NO SET',x,y_,round(up,2)); continue
    feet=[]
    for e,(a_,b_) in zip((-1,1),lo_): fa,fb=[max(.60,(p-c).xy.length-.03) for p in(a_,b_)]; feet.append(fb); post('WFrame',c+s*e*fa+Vector((0,0,-.05)),c+s*e*fb+Vector((0,0,up-.10)),.075)
    bar('WLintel',c-s*(feet[0]+.16)+Vector((0,0,up-.04)),c+s*(feet[1]+.16)+Vector((0,0,up-.05)),rect(.085,.075,.015),TI,.008,8); sets+=1
print('TIMBER SETS',sets)
for s in SLOTS: # a timber set at every threshold
    (sx,sy),a=s; a=math.radians(a); u=Vector((math.cos(a),math.sin(a),0)); v=Vector((-u.y,u.x,0))
    for e in(-1,1): was_=set(scn.objects); c=Vector((sx,sy,0))+u*4.0*e; [post('WFrame',c+v*.86*q+Vector((0,0,-.05)),c+v*.80*q+Vector((0,0,1.90)),.085) for q in(-1,1)]; bar('WLintel',c-v*1.02+Vector((0,0,1.97)),c+v*1.02+Vector((0,0,1.95)),rect(.10,.085,.015),TI,.008,8); e<0 and SLOTS.index(s) in SEAL and parent(f'Door_{SLOTS.index(s)}',[o for o in scn.objects if o not in was_]+[o for o in was_ if o.name.startswith(('WFrame','WLintel')) and not o.parent and -8<slotxy(np.array([cos(o.data).mean(0)]),s)[0][0]<-5 and abs(slotxy(np.array([cos(o.data).mean(0)]),s)[1][0])<1.6],Matrix()) # these two go when the way in does
o=mesh('GraffitiWall',[(-17.33,42.0,.10),(-17.33,44.0,.10),(-17.35,44.0,1.92),(-17.35,42.0,1.92)],[(0,1,2,3)]); o.data.uv_layers.new(name='UVMap'); [setattr(o.data.uv_layers[0].data[l.index],'uv',((o.data.vertices[l.vertex_index].co.y-42.)/2.,(o.data.vertices[l.vertex_index].co.z-.1)/1.82)) for l in o.data.loops]; print('WALL faces +x',o.data.polygons[0].normal.x>0); o.data.materials.append(flat('Plaster',(.35,.31,.27),.9))
for y_ in(41.97,44.03): bar('WallEdge',(-17.37,y_,-.02),(-17.37,y_,2.02),rect(.05,.07,.012),TI,.006,6)
bar('WallEdge',(-17.37,41.85,1.97),(-17.37,44.15,1.98),rect(.06,.06,.012),TI,.006,6)
rubble(SK,14,lambda q:-18.<q.x<-17.0 and 41.9<q.y<44.1); drips(0,[(5.,43.1),(-37.9,42.5),(-23.,54.2),(3.,47.35),(-16.4,42.9),(-15.6,36.4),(-7.,65.1)])
for i in range(len(SLOTS)): e=bpy.data.objects.new(f'Slot_{i}',None); scn.collection.objects.link(e); e.matrix_world=slotm(i)
for i,k in enumerate(ORDER): module(k,i,globals()['m_'+k])
# two more things to brush against near the start, on the old corridor's rock
bvh=BVHTree.FromObject(bpy.data.objects['Tunnel'],bpy.context.evaluated_depsgraph_get()); cxp=lambda y:float(cx(y)); stand(cxp(3.3),3.3,(-1,0),(0,1),mpipe(),kind='pipe'); stand(cxp(18.6),18.6,(1,0),(0,1),mpost(1.7,.07))
tr={}
for o in scn.objects:
    if o in old or o.type!='MESH': continue
    o.data.calc_loop_triangles(); k=o.name.split('.')[0]; tr[k]=tr.get(k,0)+len(o.data.loop_triangles)
print('TRIS new',sum(tr.values()),sorted(tr.items(),key=lambda q:-q[1])[:12],'seconds',round(time.time()-T0,1))
bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/wing.blend',compress=True); print('WING OK')
