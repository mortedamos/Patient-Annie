"""The things she leaves for you, laid out the way a small child would. blender -b --python gifts.py -- <projectBlenderDir> <out.glb>
Every piece is its own object, so the game can set each one down on the ground where it happens to be. Origin of a piece = where it touches the floor."""
import bpy,sys,math,random,numpy as np
from mathutils import Vector,Matrix,Euler,noise
ROOT,OUT=sys.argv[sys.argv.index('--')+1:][:2]; bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/wing.blend'); scn=bpy.context.scene; random.seed(8); old=set(bpy.data.objects)
def cos(me): a=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',a); return a.reshape(-1,3)
mats={n:bpy.data.materials.get(n) or bpy.data.materials.new(n) for n in('Bone','Timber','ClothC','Hair_','Skull')}
bones=[m for m in bpy.data.meshes if m.name.startswith('Bone') and len(m.vertices)>40 and m.users]; L=lambda m:np.ptp(cos(m),0); bones=sorted(bones,key=lambda m:-L(m).max()/sorted(L(m))[1]); print('bones',len(bones),[L(m).round(2).tolist() for m in bones[:4]])
def group(n): e=bpy.data.objects.new(n,None); scn.collection.objects.link(e); return e
def put(g,me,mat,M,name='p'):
    me=me.copy(); me.transform(M); c=cos(me); at=Vector(((c[:,0].min()+c[:,0].max())/2,(c[:,1].min()+c[:,1].max())/2,c[:,2].min())); me.transform(Matrix.Translation(-at)); me.materials.clear(); me.materials.append(mats[mat])
    if not me.uv_layers: uv(me)
    o=bpy.data.objects.new(f'{g.name}_{name}',me); scn.collection.objects.link(o); o.parent=g; o.location=at; return o
def uv(me):
    l=me.uv_layers.new(name='UVMap'); c=cos(me)
    for p in me.polygons:
        a=max(range(3),key=lambda i:abs(p.normal[i])); i,k=[q for q in range(3) if q!=a]
        for li in p.loop_indices: v=c[me.loops[li].vertex_index]; l.data[li].uv=(v[i]*3,v[k]*3)
def flat(me): # longest side along x, thinnest up
    d=L(me); o=np.argsort(-d); R=Matrix.Identity(3)
    for r,i in enumerate(o): R[r]=[1. if q==i else 0. for q in range(3)]
    if R.determinant()<0: R[2]=[-v for v in R[2]]
    c=cos(me); m=Vector(((c.min(0)+c.max(0))/2).tolist()); return R.to_4x4()@Matrix.Translation(-m),d.max()
def bone(g,k,x,y,a,ln,fat=1.):
    me=bones[k%min(12,len(bones))]; F,d=flat(me); s=ln/d; return put(g,me,'Bone',Matrix.Translation((x,y,0))@Matrix.Rotation(a,4,'Z')@Matrix.Diagonal((s,s*fat,s*fat,1))@F)
def tube(pts,r,sides=7,jit=.0):
    V=[];F=[]; pts=[Vector(p) for p in pts]
    for i,p in enumerate(pts):
        t=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized(); u=t.orthogonal().normalized(); w=t.cross(u); rr=r[i] if hasattr(r,'__len__') else r
        for k in range(sides): a=2*math.pi*k/sides; V.append(p+(u*math.cos(a)+w*math.sin(a))*rr*(1+random.uniform(-jit,jit)))
        if i: F+=[(( i-1)*sides+k,(i-1)*sides+(k+1)%sides,i*sides+(k+1)%sides,i*sides+k) for k in range(sides)]
    n=len(pts); F+=[tuple(range(sides))[::-1],tuple((n-1)*sides+k for k in range(sides))]; me=bpy.data.meshes.new('t'); me.from_pydata(V,[],F); me.update(); me.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); return me
def twig(a,b,r): a,b=Vector(a),Vector(b); n=6; e=(b-a).length; pts=[a.lerp(b,i/n)+Vector([random.gauss(0,.012*e) if 0<i<n else 0 for _ in range(3)]) for i in range(n+1)]; return tube(pts,[r*(1.1-.35*i/n)*random.uniform(.85,1.15) for i in range(n+1)],7,.10)
def ball(c,r,sq=(1,1,1),lump=.12):
    import bmesh; b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=3,radius=1); s=random.uniform(0,40)
    for v in b.verts: v.co=Vector([v.co[i]*sq[i] for i in range(3)])*r*(1+lump*noise.noise(v.co*1.7+Vector((s,0,0))))+Vector(c)
    me=bpy.data.meshes.new('b'); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); return me
def skirt(c,r0,r1,z0,z1,n=26,m=7):
    V=[];F=[]; s=random.uniform(0,30)
    for j in range(m+1):
        t=j/m
        for i in range(n):
            a=2*math.pi*i/n; w=1+.16*t*math.sin(a*5+s)+.10*t*noise.noise(Vector((math.cos(a)*2,math.sin(a)*2,s))); r=(r0+(r1-r0)*t**.8)*w; z=z0+(z1-z0)*t+(.028*noise.noise(Vector((math.cos(a)*4,math.sin(a)*4,s+3))) if j==m else 0); V.append((c[0]+r*math.cos(a),c[1]+r*math.sin(a),z))
        if j: F+=[((j-1)*n+i,(j-1)*n+(i+1)%n,j*n+(i+1)%n,j*n+i) for i in range(n) if not(j>m-3 and noise.noise(Vector((i*.9,j*.8,s)))>.33)]
    me=bpy.data.meshes.new('s'); me.from_pydata(V,[],F); me.update(); me.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); return me
def join(g,parts,name):
    """One doll, one object per material, all sharing the doll's footing."""
    by={}
    for me,mat in parts: by.setdefault(mat,[]).append(me)
    for mat,ms in by.items():
        import bmesh; b=bmesh.new()
        for m in ms: b.from_mesh(m)
        me=bpy.data.meshes.new(name); b.to_mesh(me); b.free(); me.materials.append(mats[mat]); uv(me); o=bpy.data.objects.new(f'{g.name}_{name}_{mat}',me); scn.collection.objects.link(o); o.parent=g
def doll(H,x=0.,hands=((-.30,.52),(.30,.52)),dress=False,hair=0,claws=False,eyes=True,tilt=0.):
    """H tall. Two crossed sticks, a knuckle of bone for a head, whatever cloth there was."""
    P=[]; q=lambda a,b,c=0.:(x+a*H,c*H,b*H); nk=q(tilt*.2,.72)
    P+=[(twig(q(0,.38),nk,.028*H),'Timber'),(twig(q(0,.42),q(-.10,-.05),.022*H),'Timber'),(twig(q(0,.42),q(.11,-.05),.022*H),'Timber')]
    for s,(hx,hz) in zip((-1,1),hands):
        el=q(s*.17+hx*.18,(.64+hz)/2-.03,-.02); P+=[(twig(q(0,.645),el,.019*H),'Timber'),(twig(el,q(hx,hz),.016*H),'Timber')]
        if claws: P+=[(tube([q(hx,hz),q(hx+s*.05+(k-1.5)*.030,hz-.09,-.01),q(hx+s*.045+(k-1.5)*.045,hz-.19-.02*(k%2),-.035)],[.0085*H,.006*H,.0015*H],5),'Timber') for k in range(4)]
    for z in(.66,.64,.62,.43,.41): a=random.uniform(0,3); P.append((tube([q(.034*math.cos(a+t),z+.006*math.sin(3*t),.034*math.sin(a+t)) for t in np.linspace(0,5.9,12)],.0055*H,5),'ClothC')) # tied on
    hc=q(tilt*.32,.85); r=.105*H; P.append((ball(hc,r,(.88,.86,1.12),.16),'Bone'))
    if eyes: P+=[(ball((hc[0]+s*.38*r,hc[1]-.80*r,hc[2]+.10*r),.17*r,(.85,.5,1.6),.25),'Hair_') for s in(-1,1)]+[(tube([(hc[0]-.42*r,hc[1]-.80*r,hc[2]-.40*r),(hc[0],hc[1]-.90*r,hc[2]-.58*r),(hc[0]+.45*r,hc[1]-.78*r,hc[2]-.34*r)],.055*r,5),'Hair_')] # scratched in: it is smiling
    if dress: P.append((skirt((x,0,0),.045*H,.17*H,.66*H,.13*H),'ClothC'))
    for k in range(hair): a=random.uniform(-2.9,2.9)+math.pi/2; d=Vector((math.cos(a),math.sin(a),0)); l=random.uniform(.32,.52)*H; h=Vector(hc)+Vector((0,0,r*.95)); P.append((tube([h,h+d*r*.95-Vector((0,0,r*.5)),h+d*r*1.20-Vector((0,0,l*.6)),h+d*r*random.uniform(.9,1.4)-Vector((0,0,l))],[.012*H,.012*H,.009*H,.002*H],4),'Hair_'))
    return P
# 1. bones, in order of size, all facing the same way
g=group('Gift_row'); x=-.36
for i in range(9): ln=.055+.024*i+random.uniform(-.004,.004); w=.050+.0045*i; bone(g,i*5+1,x,random.uniform(-.008,.008),math.pi/2+random.gauss(0,.05),ln,1.5); x+=w+.022
# 2. a face
g=group('Gift_face')
for i in range(17):
    a=2*math.pi*i/17+random.gauss(0,.03); r=.235*(1+random.gauss(0,.03)); bone(g,i,r*math.cos(a),r*math.sin(a)*1.06,a+math.pi/2+random.gauss(0,.18),random.uniform(.066,.088),1.9)
for s in(-1,1): put(g,ball((0,0,0),.030,(1,1,.7),.22),'Bone',Matrix.Translation((s*.085,.075,0)))
for i in range(9): t=(i-4)/4; put(g,ball((0,0,0),.0125,(.8,1.25,.8),.15),'Bone',Matrix.Translation((.135*t,-.115+.060*t*t+random.gauss(0,.004),0)))
# 3. a doll
g=group('Gift_doll'); join(g,doll(.30,dress=True,tilt=.5),'doll')
# 4. two dolls, holding hands. The tall one has long arms. The small one has something square in its other hand, held up to its face.
g=group('Gift_pair'); a=doll(.40,-.10,hands=((-.24,.17),(.27,.33)),dress=True,hair=46,claws=True,tilt=.35)
b_=doll(.27,.125,hands=((-.30,.42),(.20,.80)),tilt=-.2); cx=.125+.20*.27; cz=.86*.27; bm=bpy.data.meshes.new('c'); h=(.017,.026,.014); bm.from_pydata([(cx+i*h[0],-.030+k*h[1],cz+l*h[2]) for i in(-1,1) for k in(-1,1) for l in(-1,1)],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); bm.update()
join(g,a+b_+[(bm,'Timber'),(tube([(cx,-.054,cz),(cx,-.068,cz)],.0085,9),'Hair_')],'pair')
new=[o for o in bpy.data.objects if o not in old]; bpy.ops.object.select_all(action='DESELECT')
for o in new: o.select_set(True)
for e in(o for o in new if o.type=='EMPTY'): print('GIFT',e.name,len(e.children),sum(len(c.data.polygons) for c in e.children))
bpy.ops.export_scene.gltf(filepath=OUT,use_selection=True,export_format='GLB',export_yup=True,export_materials='PLACEHOLDER',export_draco_mesh_compression_enable=True,export_draco_position_quantization=14,export_animations=False)
# a look at them
for o in scn.objects: o.hide_render=o not in new
for i,e in enumerate(o for o in new if o.type=='EMPTY'): e.location=(i*.8,0,0)
for n,c in(('Bone',(.42,.37,.27,1)),('Timber',(.12,.08,.05,1)),('ClothC',(.16,.13,.10,1)),('Hair_',(.012,.010,.009,1))):
    m=mats[n]; m.use_nodes=True; m.node_tree.nodes.clear(); s=m.node_tree.nodes.new('ShaderNodeBsdfDiffuse'); s.inputs[0].default_value=c; m.node_tree.links.new(s.outputs[0],m.node_tree.nodes.new('ShaderNodeOutputMaterial').inputs[0])
p=bpy.data.meshes.new('f'); p.from_pydata([(-2,-2,0),(5,-2,0),(5,3,0),(-2,3,0)],[],[(0,1,2,3)]); fm=bpy.data.materials.new('fl'); fm.diffuse_color=(.1,.08,.06,1); fm.use_nodes=True; next(n for n in fm.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs[0].default_value=(.05,.035,.025,1); p.materials.append(fm); fo=bpy.data.objects.new('f',p); scn.collection.objects.link(fo)
l=bpy.data.lights.new('l','SPOT'); l.energy=60; l.spot_size=1.6; lo=bpy.data.objects.new('l',l); lo.location=(.6,-1.8,1.5); lo.rotation_euler=(Vector((1.2,0,.1))-lo.location).to_track_quat('-Z','Y').to_euler(); scn.collection.objects.link(lo)
c=bpy.data.cameras.new('c'); c.lens=42; co=bpy.data.objects.new('c',c); co.location=(1.2,-2.0,1.25); co.rotation_euler=(Vector((1.2,.0,.1))-co.location).to_track_quat('-Z','Y').to_euler(); scn.collection.objects.link(co); scn.camera=co; scn.render.engine='CYCLES'; scn.cycles.samples=32; scn.cycles.use_denoising=True; scn.render.resolution_x=1500; scn.render.resolution_y=560; scn.view_settings.exposure=.3; scn.world=None; scn.render.filepath=OUT.replace('.glb','.png'); scn.render.image_settings.file_format='PNG'; bpy.ops.render.render(write_still=True); print('GIFTS OK')
