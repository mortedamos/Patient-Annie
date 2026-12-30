"""His face, sculpted from Blender Studio's CC0 realistic head, skull and teeth. blender -b --factory-startup --python face.py -- <projectBlenderDir> [quick]
Working space: metres, face towards -Y, x=0 on the midline. Writes face.blend and renders/face/*.png."""
import bpy, bmesh, sys, math, random, ast, time, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
A=sys.argv[sys.argv.index('--')+1:]; ROOT=A[0]; QUICK='quick' in A; T0=time.time()
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/source/human_base_parts.blend'); S=bpy.context.scene
keep=[ast.unparse(n) for n in ast.parse(open(f'{ROOT}/scripts/build.py',encoding='utf8').read()).body if (isinstance(n,ast.FunctionDef) and n.name in('perlin','fbm','ss','hsh')) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in('perm','grad')) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad')]
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(11); rng=np.random.default_rng(11)
def sst(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def ridged(p,o=3): return 1-np.abs(fbm(p,o))*2
def arr(me,what='co'): a=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get(what,a); return a.reshape(-1,3).astype(float)
def setco(me,c): me.vertices.foreach_set('co',np.asarray(c,np.float32).ravel()); me.update()
def edges(me): e=np.empty(len(me.edges)*2,np.int32); me.edges.foreach_get('vertices',e); return e.reshape(-1,2)
def smooth(v,E,n,it,fix=None,k=.6):
    deg=np.maximum(np.bincount(E.ravel(),minlength=n),1); v=v.copy(); f0=None if fix is None else v[fix].copy(); one=v.ndim==1; v=v[:,None] if one else v
    for _ in range(it):
        s=np.stack([np.bincount(E[:,0],v[E[:,1],j],n)+np.bincount(E[:,1],v[E[:,0],j],n) for j in range(v.shape[1])],1)/deg[:,None]; v=v*(1-k)+s*k
        if fix is not None: v[fix]=f0[:,None] if one else f0
    return v[:,0] if one else v
def attr(me,n,v): a=me.attributes.new(n,'FLOAT' if v.ndim==1 else 'FLOAT_VECTOR','POINT'); a.data.foreach_set('value' if v.ndim==1 else 'vector',np.asarray(v,np.float32).ravel())
def getattr_(me,n): a=me.attributes[n]; k=1 if a.data_type=='FLOAT' else 3; b=np.empty(len(a.data)*k,np.float32); a.data.foreach_get('value' if k==1 else 'vector',b); return b.astype(float) if k==1 else b.reshape(-1,3).astype(float)
def obj(n,me): o=bpy.data.objects.new(n,me); S.collection.objects.link(o); return o
def evalmesh(o): return bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
X0=1.4625; EYE=np.array([.0325,-.126,.767]); HINGE=np.array([0,-.055,.742]); JAW=math.radians(32); BACK=.0075; UP=.0
# ---------- parts
src=S.objects['GEO-head_animation_realistic']; hm=evalmesh(src); hm.transform(src.matrix_world); hm.transform(Matrix.Translation((-X0,0,0)))
sk=S.objects['Skull - Realistic']; b=arr(sk.data)@np.array(sk.matrix_world)[:3,:3].T+np.array(sk.matrix_world)[:3,3]; b=np.column_stack([(b[:,0]-2.337)*.97,b[:,1]*.93-.0175,(b[:,2]-.353)*.93+.767]); bone=BVHTree.FromPolygons([Vector(q) for q in b],[list(p.vertices) for p in sk.data.polygons])
js=S.objects['Jaw - Realistic']; jm=js.data.copy(); jm.transform(js.matrix_world)
for o in list(S.objects): bpy.data.objects.remove(o)
# ---------- level 1: large forms
p=arr(hm); N=len(p); E=edges(hm); hm.calc_loop_triangles(); nr=arr(hm,'normal'); nr=smooth(nr,E,N,6); nr/=np.linalg.norm(nr,axis=1)[:,None]; ax=np.abs(p[:,0]); x,y,z=p.T
skin=BVHTree.FromPolygons([Vector(q) for q in p],[list(f.vertices) for f in hm.polygons])
bag=np.zeros(N,bool)
for i in np.nonzero((ax<.040)&(z>.665)&(z<.735)&(y>-.149)&(y<-.040))[0]: bag[i]=skin.ray_cast(Vector(p[i])+Vector((0,-.0006,0)),Vector((0,-1,0)))[0] is not None and nr[i,1]>-.75
def g(cx,cy,cz,r): return np.exp(-(((ax-cx)**2+(y-cy)**2+(z-cz)**2)/r**2))
near=np.array([bone.find_nearest(Vector(q))[3] or 0 for q in p])
w=sst(.640,.660,z)*sst(.03,-.02,y); eyeD=np.sqrt((ax-EYE[0])**2+((z-EYE[2])*1.15)**2); front=sst(-.095,-.112,y)
w*=1-front*sst(.021,.015,eyeD); w*=1-sst(.019,.013,ax)*sst(.704,.712,z)*sst(.775,.760,z)*sst(-.140,-.146,y); lipm=sst(.034,.024,ax)*sst(.676,.683,z)*sst(.712,.705,z)*sst(-.128,-.138,y); w*=1-.75*lipm; w*=1-sst(.066,.071,ax)*sst(-.075,-.060,y); w[bag]=0
d=np.clip(near-(.0018+.22*np.maximum(near-.0018,0)),0,.013)*w + .0125*g(.049,-.100,.709,.018)+.0075*g(.067,-.090,.800,.020)+.0035*g(.038,-.122,.728,.010)-.0022*g(.056,-.105,.746,.010); d*=1-sst(.034,.024,ax)*sst(.700,.708,z)*sst(.750,.738,z)*sst(-.100,-.120,y); d[bag]=0
d=smooth(d,E,N,10); d*=1-sst(.027,.021,ax)*sst(.704,.710,z)*sst(.745,.735,z)*sst(-.105,-.125,y); q=p-nr*d[:,None]
se=front*sst(.027,.014,eyeD); q[:,1]+=BACK*se                                   # eyes sink back with their lids
up=front*sst(.0185,.0125,eyeD); a=np.where(z>EYE[2]+.0005,1,-.55)*sst(0,.004,np.abs(z-EYE[2]))*up*math.radians(6); cy,cz=EYE[1]+BACK,EYE[2]; dy,dz=q[:,1]-cy,q[:,2]-cz; q[:,1]=np.where(up>0,cy+dy*np.cos(a)+dz*np.sin(a),q[:,1]); q[:,2]=np.where(up>0,cz-dy*np.sin(a)+dz*np.cos(a),q[:,2])  # and stand open
# jaw: a harmonic weight between what is fixed to the skull and what is fixed to the mandible
rawn=arr(hm,'normal'); jw=np.full(N,.0); fix=np.zeros(N,bool)
def pin(m,v): jw[m]=v; fix[m]=True
pin((z>.722)|(y>-.030)|(z<.628),0.); pin((z<.672)&(z>.648)&(y<-.085)&(~bag),1.)
mz=.6935; lips=(ax<.0245)&(z>.674)&(z<.716)&(y<-.125)&~bag; amb=np.abs(z-mz)<.0012; pin(lips&(z>mz)&~amb,0.); pin(lips&(z<mz)&~amb,1.); pin(lips&amb&(rawn[:,2]<0),0.); pin(lips&amb&(rawn[:,2]>=0),1.); pin(bag&(rawn[:,2]<-.55),0.); pin(bag&(rawn[:,2]>.55),1.)
jw=smooth(jw,E,N,900,fix,1.)
for _ in range(4): # a lip vertex pinned to the wrong side shows up as a jump between neighbours: let those go and solve again
    dj=np.abs(jw[E[:,0]]-jw[E[:,1]]); bad_=E[dj>.30].ravel(); cnt=np.bincount(bad_,minlength=N); deg=np.bincount(E.ravel(),minlength=N); u=(cnt>=np.maximum(2,.5*deg))&fix
    if not u.any(): break
    fix[u]=False; jw=smooth(jw,E,N,700,fix,1.)
print('jaw: worst jump between neighbours',round(float(np.abs(jw[E[:,0]]-jw[E[:,1]]).max()),2),'left',int((np.abs(jw[E[:,0]]-jw[E[:,1]])>.3).sum()))
# lips dragged back off the teeth
q[:,2]+=.0050*lipm*sst(.030,.0,ax)*(jw<.5)*sst(.712,.700,z)-.0030*lipm*sst(.030,.0,ax)*(jw>.5); q[:,1]+=.0028*lipm
# she is a woman: a finer nose, a lighter brow, a narrow jaw and chin, fuller lips, a thinner neck. The eyes and the bite stay where the teeth and eyeballs are
def hers(q):
    q=q.copy(); keep=1-front*sst(.026,.016,eyeD); sx=np.sign(q[:,0]); a_=np.abs(q[:,0])
    nose=sst(.026,.013,ax)*sst(.709,.716,z)*sst(.782,.752,z)*sst(-.124,-.136,y); q[:,0]*=1-.24*nose*sst(.782,.735,z); tip=nose*sst(.760,.732,z); q[:,1]+=.0050*tip+.0022*nose; q[:,2]+=.0022*tip
    jaw=sst(.742,.690,z)*sst(-.015,-.045,y)*sst(.030,.052,ax); q[:,0]*=1-.150*jaw
    chin=sst(.677,.655,z)*sst(-.075,-.100,y)*(1-bag); q[:,0]*=1-.24*chin; q[:,2]+=.0045*chin*sst(.672,.648,z)
    brow=np.exp(-((z-.7935)/.0105)**2)*sst(.060,.040,ax)*front*keep; q[:,1]+=.0042*brow; glab=np.exp(-((z-.787)/.012)**2)*sst(.016,.004,ax)*front; q[:,1]+=.0026*glab
    cheekb=np.exp(-((ax-.053)/.013)**2-((z-.742)/.011)**2)*sst(-.06,-.085,y); q[:,0]+=sx*.0022*cheekb; q[:,1]-=.0022*cheekb
    q+=nr*(.0019*lipm*sst(.030,.010,ax)*(1-bag))[:,None]; q[:,0]*=1-.15*sst(.655,.625,z); q[:,0]*=1-.035*sst(.735,.76,z)*sst(.055,.068,ax)
    return q
q=hers(q)
def swing(q,w):
    a=JAW*w; y,z=q[:,1]-HINGE[1],q[:,2]-HINGE[2]; o=q.copy(); o[:,1]=HINGE[1]+y*np.cos(a)-z*np.sin(a); o[:,2]=HINGE[2]+y*np.sin(a)+z*np.cos(a); o[:,0]+=.0045*w; return o
q=swing(q,jw); corner=np.exp(-((ax-.027)**2+(z-mz)**2)/.012**2)*sst(-.115,-.13,y); q=np.where((corner>.02)[:,None],q+(smooth(q,E,N,6)-q)*np.clip(corner,0,.8)[:,None],q)
for n,v in(('rest',p),('jw',jw),('bag',bag.astype(float)),('lip',lipm),('hollow',np.clip(d/.010,0,1)),('sock',se)): attr(hm,n,v)
setco(hm,q); low=hm.copy(); head=obj('Face',hm); m=head.modifiers.new('s','SUBSURF'); m.levels=m.render_levels=2; me=evalmesh(head); bpy.data.objects.remove(head)
# ---------- level 3: folds, cracks and colour
n=len(me.vertices); c=arr(me); nn=arr(me,'normal'); r=getattr_(me,'rest'); jw,bag,lip,hol,sock=(getattr_(me,k) for k in('jw','bag','lip','hollow','sock')); E=edges(me); x,y,z=r.T; ax=np.abs(x); ed=np.sqrt((ax-.0325)**2+((z-.767)*1.15)**2); sd=np.sign(x); fr=sst(-.085,-.115,y); out=1-np.clip(bag*1.5,0,1)
def seg(x1,z1,x2,z2,bow=0): # signed-free distance to a slightly bowed line in the front view
    t=np.clip(((ax-x1)*(x2-x1)+(z-z1)*(z2-z1))/((x2-x1)**2+(z2-z1)**2),0,1); return np.hypot(ax-(x1+(x2-x1)*t+bow*np.sin(np.pi*t)),z-(z1+(z2-z1)*t)),np.sin(np.pi*np.clip(t,.04,.96))
wob=fbm(r*60,3); h=.0011*fbm(r*42,3)+.0005*fbm(r*130,3)
def crease(dst,wd,amp,mask): return -amp*np.exp(-(dst/wd)**2)*mask+amp*.45*np.exp(-((dst-wd*2)/(wd*1.4))**2)*mask
k,t=seg(.0245,.7165,.0370,.684,.003); h+=crease(k+wob*.0015,.0016,.0024,t*fr); k,t=seg(.0400,.744,.0520,.690,.003); h+=crease(k+wob*.003,.0022,.0016,t*fr); k,t=seg(.016,.756,.041,.746,-.001); h+=crease(np.abs(k)+wob*.001,.0011,.0013,t*fr); k,t=seg(.0045,.778,.0065,.792); h+=crease(k+wob*.0008,.0010,.0017,t*fr)
fl=z+.004*np.cos(x*38)+.0022*fbm(r*np.array([35,35,8.]),2); h+=-.00035*np.clip(np.cos(fl*2*np.pi/.0085)*1.6-.7,0,1)*sst(.790,.800,z)*sst(.842,.826,z)*sst(.058,.035,ax)*fr*(.5+fbm(r*30,2))
ring=np.cos((ed+.0012*wob)*2*np.pi/.0026); h+=.00022*ring*sst(.0145,.017,ed)*sst(.030,.022,ed)*fr*sst(.772,.762,z); ang=np.arctan2(z-.767,ax-.0325); h+=.00028*np.cos(ang*26+6*wob)*sst(.019,.024,ed)*sst(.040,.030,ed)*sst(.045,.052,ax)*fr
st=ridged(r*np.array([230,170,42.]),3); h+=.00065*(st-.6)*hol*sst(.76,.735,z); h+=-.0011*np.clip(ridged(r*np.array([210,150,70.])+.6*wob[:,None],3)-.55,0,1)*1.9*np.clip(lip*1.3,0,1)
h+=.0016*np.clip(fbm(r*24+7,2)-.18,0,1)*sst(.80,.84,z); pits=np.clip(perlin(r*210+3)-.42,0,1); h-=.0016*pits*sst(.5,.1,sock)*(1-lip)
c+=nn*(h*out*(1-np.clip(lip*0+sst(.0145,.012,ed)*fr,0,1)))[:,None]; c[:,0]+=.0016*fbm(r*9+4,2)*1.5; c[:,2]+=.0018*np.sign(x)*sock*.5; setco(me,c); setco(low,c[:N]); low.name='FaceLow'; low.use_fake_user=True
nn=arr(me,'normal'); lap=np.einsum('ij,ij->i',smooth(c,E,n,14)-c,nn); cav=np.clip(lap/.0006,-1,1) # + in creases
def mix(a,b,t): return a+(np.array(b)-a)*np.clip(t,0,1)[:,None]
col=np.tile(np.array([.300,.246,.190]),(n,1)); mot=fbm(r*28+2,4); col=mix(col,[.205,.128,.108],sst(.02,.42,mot)*.75); col=mix(col,[.245,.232,.196],sst(.05,.4,fbm(r*17+9,3))*.7)
bone_=sst(.10,-.02,hol)*fr*(1-lip); col=mix(col,[.40,.335,.255],bone_*.35); col=mix(col,[.150,.098,.085],hol*.62)
v1=np.abs(fbm(r*30+11,2)+.25*fbm(r*90,2)); vein=sst(.035,.0,v1)*(sst(.775,.80,z)+hol*.6+sock)*.62; col=mix(col,[.105,.098,.112],vein)
col=mix(col,[.050,.031,.028],sock*.95*sst(.031,.016,ed)+.0); rim=sst(.0150,.0125,ed)*fr; col=mix(col,[.085,.032,.026],rim*.8)
col=mix(col,[.060,.036,.031],np.clip(lip*1.2,0,1)*.88); col=mix(col,[.020,.010,.009],np.clip(ridged(r*np.array([210,150,70.])+.6*wob[:,None],3)-.55,0,1)*2.4*lip)
dirt=np.clip(cav*.9,0,1)*.85+sst(.02,.40,fbm(r*13+20,4))*.68+sst(.35,.6,perlin(r*150))*.35; col=mix(col,[.026,.018,.012],dirt*(1-.6*rim)); col=mix(col,[.44,.37,.29],np.clip(-cav-.25,0,1)*.22)
mouthb=np.exp(-(((ax)/.040)**2+((z-.684)/.030)**2))*fr; col=mix(col,[.040,.010,.008],sst(.28,.70,mouthb+.35*fbm(r*np.array([120,120,26.]),3))*sst(.703,.690,z)*.80)  # old blood down the chin
col=mix(col,[.022,.007,.006],np.clip(bag*1.4,0,1)); deep=sst(-.140,-.112,y)*bag; col=mix(col,[.004,.001,.001],deep); col=mix(col,[.004,.0035,.003],sst(.668,.634,z))
attr(me,'Shade',np.clip(col,0,1)); attr(me,'Wet',np.clip(.50+.10*sock+.06*lip-.26*bag+.14*mot+.15*np.clip(dirt,0,1),.10,.8)); attr(me,'Pore',(1-bag)*(1-.7*lip)*(1-rim))
me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); face=obj('Face',me)
# ---------- materials
def mat(name,build):
    m=bpy.data.materials.new(name); m.use_nodes=True; T=m.node_tree; b=next(q for q in T.nodes if q.type=='BSDF_PRINCIPLED'); build(T,b,lambda t,**k:(lambda nd:[nd.inputs[i].__setattr__('default_value',v) for i,v in k.pop('ins',{}).items()] and nd or nd)(T.nodes.new(t))); return m
def attrn(T,n): a=T.nodes.new('ShaderNodeAttribute'); a.attribute_name=n; return a
def skinmat(T,b,N_):
    L=T.links.new; s=attrn(T,'Shade'); rr=attrn(T,'rest'); po=attrn(T,'Pore'); we=attrn(T,'Wet'); v=N_('ShaderNodeTexVoronoi',ins={'Scale':1700.}); f=N_('ShaderNodeTexNoise',ins={'Scale':800.,'Detail':5.}); L(rr.outputs['Vector'],v.inputs['Vector']); L(rr.outputs['Vector'],f.inputs['Vector'])
    ad=T.nodes.new('ShaderNodeMath'); ad.operation='ADD'; L(v.outputs['Distance'],ad.inputs[0]); L(f.outputs['Fac'],ad.inputs[1]); bu=N_('ShaderNodeBump',ins={'Distance':.00022}); L(ad.outputs[0],bu.inputs['Height']); mu=T.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=.8; L(po.outputs['Fac'],mu.inputs[0]); L(mu.outputs[0],bu.inputs['Strength']); L(bu.outputs['Normal'],b.inputs['Normal'])
    hs=N_('ShaderNodeHueSaturation'); mr=N_('ShaderNodeMapRange',ins={'To Min':.62,'To Max':1.38}); L(f.outputs['Fac'],mr.inputs['Value']); L(mr.outputs['Result'],hs.inputs['Value']); L(s.outputs['Color'],hs.inputs['Color']); L(hs.outputs['Color'],b.inputs['Base Color']); L(we.outputs['Fac'],b.inputs['Roughness']); b.inputs['Specular IOR Level'].default_value=.42
def plain(shade=True,rough=.3,spec=.5,colr=None):
    def f(T,b,N_):
        if shade: T.links.new(attrn(T,'Shade').outputs['Color'],b.inputs['Base Color'])
        else: b.inputs['Base Color'].default_value=(*colr,1)
        b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=spec
    return f
face.data.materials.append(mat('FaceSkin',skinmat)); TEETH=mat('Teeth',plain(rough=.28)); EYEM=mat('Eye',plain(rough=.07,spec=.6)); HAIR=mat('FaceHair',plain(False,.52,.14,(.007,.0055,.0045)))
# ---------- teeth: long, tilted, stained, some gone
bm=bmesh.new(); bm.from_mesh(jm); bm.verts.ensure_lookup_table(); isl=[]; seen=set()
for v in bm.verts:
    if v in seen: continue
    st=[v]; seen.add(v); c=[]
    while st:
        u=st.pop(); c.append(u.index)
        for e in u.link_edges:
            o=e.other_vert(u)
            if o not in seen: seen.add(o); st.append(o)
    isl.append(np.array(c))
t=arr(jm); t[:,0]-=X0; tc=np.zeros_like(t); tw=np.zeros(len(t)); kill=[]; line=.9535; GE=edges(jm); gf=np.abs(t[:,2]-line)>.0075; gw=np.where(t[:,2]<line,1.,0.); gf&=t[:,1]<-.030; gw=smooth(np.where(gf,gw,.5),GE,len(t),500,gf,1.); nz=fbm(t*260,3)
for c in isl:
    q=t[c].copy(); ce=q.mean(0)
    if len(c)>1000: tw[c]=gw[c]; tc[c]=mix(np.tile([.085,.026,.022],(len(c),1)),[.016,.007,.006],sst(-.1,.5,nz[c])*.8); q[:,2]+=np.where(gw[c]<.5,1,-1)*.0022; t[c]=q; continue
    low=ce[2]<line; tw[c]=1.*low
    if random.random()<.16 and abs(ce[0])>.004: kill.append(c); continue
    s=1 if not low else -1; root=q[:,2].max() if s>0 else q[:,2].min(); u=np.abs(q[:,2]-root); L=u.max(); k=u/L; q[:,2]=root-s*u*random.uniform(1.10,1.45)+s*.0010; taper=1-random.uniform(.12,.45)*k**1.6; q[:,0]=ce[0]+(q[:,0]-ce[0])*taper*.93; q[:,1]=ce[1]+(q[:,1]-ce[1])*taper
    R=np.array(Matrix.Rotation(random.gauss(0,.13),3,'Y')@Matrix.Rotation(random.gauss(0,.10),3,'X')@Matrix.Rotation(random.gauss(0,.22),3,'Z')); pv=np.array([ce[0],ce[1],root]); q=pv+(q-pv)@R.T; q+=(nz[c]*.0005)[:,None]
    if random.random()<.22: cutz=root-s*L*random.uniform(.55,.85); q[:,2]=np.where((q[:,2]-cutz)*s<0,cutz+(q[:,2]-cutz)*.12+nz[c]*.0008,q[:,2])   # snapped off
    t[c]=q; y0=random.uniform(.55,1.1); base=np.tile(np.array([.300,.215,.105])*y0,(len(c),1)); base=mix(base,[.060,.028,.012],sst(.45,.0,k)*.85+sst(.0,.5,nz[c])*.7); tc[c]=base
t[:,0]*=.98; t=np.column_stack([t[:,0],t[:,1]-.0535,(t[:,2]-line)+.6935]); t=swing(t,tw); setco(jm,t); attr(jm,'tw',tw); attr(jm,'Shade',tc*(sst(-.075,-.130,t[:,1])*.94+.06)[:,None]); jm.materials.clear(); jm.materials.append(TEETH); jm.polygons.foreach_set('use_smooth',np.ones(len(jm.polygons),bool)); jm.polygons.foreach_set('material_index',np.zeros(len(jm.polygons),np.int32))
bad=set(np.concatenate(kill).tolist()) if kill else set(); bm=bmesh.new(); bm.from_mesh(jm); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.index in bad],context='VERTS'); bm.to_mesh(jm); bm.free(); teeth=obj('Teeth',jm)
# ---------- eyes: clouded, bloodshot, a pinprick of pupil
eyes=[]
for s in(-1,1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=64,radius=.01235,rotation=(math.pi/2,0,0)); o=bpy.context.object; bpy.ops.object.transform_apply(rotation=True); e=arr(o.data); a=np.hypot(e[:,0]-s*-.0004,e[:,2]-.0003); fw=e[:,1]<0; a=np.where(fw,a,.02); an=np.arctan2(e[:,2],e[:,0]); f=fbm(e*330+s*5,4)
    cc=np.tile(np.array([.29,.225,.150]),(len(e),1)); ve=sst(.05,.0,np.abs(fbm(np.column_stack([np.cos(an)*4,np.sin(an)*4,a*260+s*9]),3)))*sst(.0055,.010,a); cc=mix(cc,[.20,.040,.028],ve*.6+sst(.0075,.012,a)*.35); cc=mix(cc,[.075,.082,.078],sst(.0062,.0052,a)*.9); cc=mix(cc,[.33,.335,.30],sst(.0056,.0030,a+.0016*f)*.92); cc=mix(cc,[.06,.06,.055],sst(.0017,.0009,a)*.9); attr(o.data,'Shade',cc)
    o.data.polygons.foreach_set('use_smooth',np.ones(len(o.data.polygons),bool)); o.data.materials.append(EYEM); o.name='Eye'; o.location=(s*.0325,-.126+BACK,.767); o.rotation_euler=(math.radians(3),0,math.radians(-s*2)); eyes.append(o)
# ---------- wet, thinning hair
hb=BVHTree.FromPolygons([Vector(v) for v in arr(me)],[list(f.vertices) for f in me.polygons]); cc=arr(me); no=arr(me,'normal'); dens=sst(.805,.845,z+.030*sst(-.06,.02,y)+.006*wob)*sst(.35,-.05,fbm(r*22+31,2)); dens=np.maximum(dens,sst(-.045,-.02,y)*sst(.725,.75,z)*(ax>.0)); dens*=(ax<.080)&~((ax>.066)&(z<.80)&(y<-.02)); pr=dens/dens.sum(); V=[];F=[]
def walk(i,stray): # one lock, falling over the skull and away from the face
    pt=Vector(cc[i]); nv=Vector(no[i]); side=1 if pt.x>random.gauss(0,.010) else -1; cl=random.uniform(-1,1); dr=(nv*.35+Vector((side*1.0,.10+3*max(0,pt.y+.05),-.15))).normalized(); L=random.uniform(.24,.44); pts=[pt-nv*.001]
    for j in range(K):
        away=.55 if (pts[-1].y<-.070 and abs(pts[-1].x)<.060 and not stray) else .03; gr=Vector((side*away,.10 if away>.1 else 0,-1)); wv=Vector((math.sin(j*.9+cl*9)*.10,math.cos(j*.7+cl*7)*.10,0))
        dr=(dr*.66+gr*.38+wv).normalized(); nx=pts[-1]+dr*L/K; hit=hb.find_nearest(nx)
        if (nx-hit[0]).dot(hit[1])<.0022 and (nx-hit[0]).length<.05: nx=hit[0]+hit[1]*.0022
        pts.append(nx)
    return np.array(pts)
K=22; NG=230; G=[walk(i,k%23==0) for k,i in enumerate(rng.choice(n,NG,p=pr))]; GR=np.array([q[0] for q in G]); tt=np.linspace(0,1,K+1)[:,None]
for i in rng.choice(n,3000 if QUICK else 5200,p=pr):
    d2=((GR-cc[i])**2).sum(1); gi=int(np.argmin(d2*rng.uniform(.7,1.3,NG))); off=cc[i]-GR[gi]; f=rng.uniform(.55,1); ph=rng.uniform(0,6.3,3); src_=G[gi]; u=np.linspace(0,f,K+1)*K; lo=np.minimum(u.astype(int),K-1); pts=src_[lo]+(src_[lo+1]-src_[lo])*(u-lo)[:,None]
    pts=pts+off*(1-.93*sst(0,.55,tt))+.0035*np.sin(tt*rng.uniform(4,11)+ph)*tt+rng.normal(0,.0028,3)*tt; pts=[Vector(q) for q in pts]
    for j,q in enumerate(pts):
        if j: hit=hb.find_nearest(q); lift=(q-hit[0]).dot(hit[1]); pts[j]=hit[0]+hit[1]*(.0012+.002*random.random()) if lift<.0012 and (q-hit[0]).length<.04 else q
    wd=random.uniform(.00011,.00030)
    for j,pp in enumerate(pts):
        tn=(pts[min(j+1,K)]-pts[max(j-1,0)]).normalized(); sdv=tn.cross(Vector((0,-1,.2))).normalized()*wd*(1-(j/K)**3*.85); V+=[pp-sdv,pp+sdv]
        if j: k=len(V)-4; F.append((k,k+1,k+3,k+2))
hme=bpy.data.meshes.new('Hair'); hme.from_pydata(V,[],F); hme.materials.append(HAIR); hme.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); hair=obj('Hair',hme)
print('FACE',n,'verts; hair',len(F),'quads; jaw gap mm',round((swing(np.array([[0,-.15,.6935]]),np.ones(1))[0,2]-.6935)*-1000),round(time.time()-T0,1),'s')
bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/face.blend',compress=True)
if 'norender' in A: sys.exit(0)
# ---------- renders
S.render.engine='CYCLES'; S.cycles.samples=48 if QUICK else 110; S.cycles.use_denoising=True
pf=bpy.context.preferences.addons['cycles'].preferences
for ty in('OPTIX','CUDA'):
    try: pf.compute_device_type=ty; pf.get_devices(); [setattr(dv,'use',True) for dv in pf.devices]; S.cycles.device='GPU'; break
    except Exception: pass
wd=bpy.data.worlds.new('w'); S.world=wd; wd.use_nodes=True; bg=next(q for q in wd.node_tree.nodes if q.type=='BACKGROUND'); bg.inputs[0].default_value=(1,1,1,1); S.view_settings.view_transform='AgX'
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera=cam
def light(n,loc,tgt,kind,pw,size,colr): l=bpy.data.lights.new(n,kind); l.energy=pw; l.color=colr; (setattr(l,'shadow_soft_size',size) if kind=='SPOT' else setattr(l,'size',size)); o=bpy.data.objects.new(n,l); S.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
C=Vector((0,-.11,.735)); torch=light('torch',(.16,-.75,.62),C,'SPOT',13.,.012,(1,.83,.60)); torch.data.spot_size=.9; torch.data.spot_blend=.8; key=light('key',(-.5,-.75,1.15),C,'AREA',16.,.30,(1,.97,.93)); fill=light('fill',(.6,-.5,.7),C,'AREA',3.5,.5,(.8,.9,1))
def shot(name,loc,tgt,lens,mine,res=(900,900)):
    cam.location=loc; cam.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cam.data.lens=lens; torch.hide_render=not mine; key.hide_render=fill.hide_render=mine; bg.inputs[1].default_value=.0015 if mine else .10; S.render.resolution_x,S.render.resolution_y=res; S.render.filepath=f'{ROOT}/renders/face/{name}.png'; bpy.ops.render.render(write_still=True)
hair.hide_render=True; shot('0_bald',(0,-.85,.745),(0,-.1,.735),75,False); shot('0_bald_side',(.50,-.66,.76),(0,-.09,.735),75,False); hair.hide_render=False
shot('1_front',(0,-.85,.745),(0,-.1,.735),75,False); shot('2_three_quarter',(.50,-.66,.76),(0,-.09,.735),75,False); shot('3_torch',(0,-.62,.73),(0,-.1,.73),50,True); shot('4_close',(.10,-.42,.76),(.005,-.12,.735),60,True)
print('DONE',round(time.time()-T0,1),'s')
