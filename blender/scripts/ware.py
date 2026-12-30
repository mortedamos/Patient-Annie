"""The miners' plates and mugs. Shapes: "Mug, glass, plate, knife" by pasi (CC0, opengameart.org/content/mugglassplateknife); only the plate and mug meshes are taken.
Reshaped as enamelled tin and painted with a century of chips, rust, stains and dust, two versions of each.
blender -b --disable-autoexec --python ware.py -- <kitchenthings.blend> <blenderDir>  ->  props/ware.glb"""
import bpy, sys, ast, os, numpy as np
SRC,R=sys.argv[sys.argv.index('--')+1:][:2]; N=768
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
keep=[ast.unparse(n) for n in ast.parse(open(R+'/scripts/build.py',encoding='utf8').read()).body if (isinstance(n,ast.FunctionDef) and n.name in('ss','perlin','fbm','hsh')) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in('perm','grad','hsh')) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad')]
rng=np.random.default_rng(11); exec('\n'.join(keep))
with bpy.data.libraries.load(SRC) as (a,b): b.objects=['Cup2','Plate']
scn=bpy.context.scene; got={}
for name,o in zip(('Mug','Plate'),b.objects):
    scn.collection.objects.link(o); o.matrix_world.identity(); o.modifiers[0].levels=1 if name=='Mug' else 2

    d=o.modifiers.new('d','DECIMATE'); d.ratio={'Mug':.6,'Plate':.24}[name]
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data=me; me.materials.clear(); me.name=o.name='W'+name
    c=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',c); c=c.reshape(-1,3); lo,hi=c.min(0),c.max(0); low=c[c[:,2]<lo[2]+.12*(hi[2]-lo[2])]; mid=(low.min(0)+low.max(0))/2
    c-=[mid[0],mid[1],lo[2]]
    if name=='Mug':
        z=c[:,2]/(hi[2]-lo[2]); c[:,:2]*=(1+.16*(1-z))[:,None]; w=np.abs(c[:,1]).max(); c*=np.array([.047/w,.047/w,.078/(hi[2]-lo[2])]) # squat, nearly straight sided
    else: c*=.115/np.abs(c[:,1]).max()
    me.vertices.foreach_set('co',c.ravel()); me.update(); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); got[name]=o
    for u in list(me.uv_layers): me.uv_layers.remove(u)
    me.uv_layers.new(name='UVMap'); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.012); bpy.ops.object.mode_set(mode='OBJECT')
    me.calc_loop_triangles(); print('WARE',name,len(me.loop_triangles),'tris',(c.max(0)-c.min(0)).round(3))
# ---------- where every texel is, which way it faces, how sheltered it is
scn.render.engine='CYCLES'; scn.cycles.samples=1; scn.cycles.use_denoising=False
def bake(o,what,samples=1):
    m=bpy.data.materials.new('bk'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); out=t.nodes.new('ShaderNodeOutputMaterial'); em=t.nodes.new('ShaderNodeEmission'); t.links.new(em.outputs[0],out.inputs[0])
    if what=='ao': q=t.nodes.new('ShaderNodeAmbientOcclusion'); q.inputs['Distance'].default_value=.05; t.links.new(q.outputs['AO'],em.inputs[0])
    else: q=t.nodes.new('ShaderNodeNewGeometry'); t.links.new(q.outputs[what],em.inputs[0])
    im=bpy.data.images.new('bk',N,N,float_buffer=True,alpha=True); im.colorspace_settings.name='Non-Color'; n=t.nodes.new('ShaderNodeTexImage'); n.image=im; t.nodes.active=n
    o.data.materials.clear(); o.data.materials.append(m); scn.cycles.samples=samples; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.bake(type='EMIT',margin=10); a=np.empty(N*N*4,np.float32); im.pixels.foreach_get(a); return a.reshape(-1,4)[:,:3].astype(float)
def mix(c,to,k): return c*(1-k[:,None])+np.array(to)*k[:,None]
def paint(kind,p,n,ao,v):
    s=v*31.7+(5 if kind=='Mug' else 0); r=np.hypot(p[:,0],p[:,1]); an=np.arctan2(p[:,1],p[:,0]); f=lambda k,o=3,q=0: fbm(p*k+s+q,o)
    H=p[:,2].max(); body=r<.0475
    if kind=='Plate': rim=ss(.1085,.1115,r+.0012*f(60)); flat=ss(.080,.066,r)*(n[:,2]>.5); hit=ss(.100,.113,r)
    else: rim=ss(H-.0060,H-.0036,p[:,2]+.0008*f(70))*body; flat=ss(.012,.006,p[:,2])*(n[:,2]>.5); hit=np.maximum(ss(H-.012,H,p[:,2])*body,np.maximum(.75*~body,.55*ss(.010,.0,p[:,2])))
    col=np.array([.35,.32,.255])*(1+.10*f(18))[:,None]; col=mix(col,(.24,.19,.11),np.clip(.45+1.0*f(9,4,3),0,.75)) # gone yellow
    col=mix(col,(.022,.028,.045),rim); rough=.42+.12*f(30)
    q=f(46,4,9)+.35*f(150,2,4); th=.52-.34*hit-.07*v; chip=ss(th,th+.030,q); ring=ss(th-.13,th-.01,q)*(1-chip); bleed=ss(th-.30,th,q)
    col=mix(col,(.20,.085,.028),bleed*.42); col=mix(col,(.17,.060,.018),ring*.85); rust=np.array([.085,.034,.014])*(1+.6*f(120,3))[:,None]; rust=mix(rust,(.020,.014,.011),ss(-.05,.25,f(70,3,2))); col=col*(1-chip[:,None])+rust*chip[:,None]
    if kind=='Plate': e=.048+.012*f(14,3,20)+.006*np.sin(an*2+v); tide=np.exp(-((r-e)/.0028)**2)*(n[:,2]>.5); col=mix(col,(.055,.030,.014),np.clip(tide*.85+(r<e)*(n[:,2]>.5)*(.45+.45*ss(-.05,.3,f(22,4,30))),0,.92))
    else:
        inside=body&((p[:,:2]*n[:,:2]).sum(1)<0)|(flat>.5); e=.026+.006*f(12,3,20); tide=np.exp(-((p[:,2]-e)/.0022)**2); col=mix(col,(.050,.028,.013),np.clip(inside*(tide*.8+.55*(p[:,2]<e)+.18),0,.9)); run=ss(.10,.5,fbm(np.column_stack([np.cos(an)*5,np.sin(an)*5,p[:,2]*9])+s,3)); col=mix(col,(.13,.050,.018),run*.55*body*~inside)
    col=mix(col,(.045,.030,.018),np.clip((1-ao)*1.0+.55*ss(-.05,.35,f(24,4,50)),0,.80)) # grime in every corner
    up=ss(.35,.95,n[:,2]); dust=np.clip(up*(.60+.75*f(26,4,60)),0,.85); col=mix(col,(.125,.092,.058),dust); rough=rough*(1-np.maximum(chip,dust))+.93*np.maximum(chip,dust); rough=np.clip(rough+.25*bleed+.2*rim*0,.3,.97)
    return np.clip(col,.004,1),rough
A=np.zeros((2*N,2*N,4),np.float32); G=np.zeros((2*N,2*N,4),np.float32); A[...,3]=G[...,3]=1; srgb=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.power(np.maximum(x,1e-6),1/2.4)-.055)
maps={k:(bake(o,'Position'),bake(o,'Normal'),bake(o,'ao',64)[:,0]) for k,o in got.items()}
mat=bpy.data.materials.new('Enamel'); mat.use_nodes=True; t=mat.node_tree; bs=next(q for q in t.nodes if q.type=='BSDF_PRINCIPLED'); final=[]
for i,k in enumerate(('Plate','Mug')):
    for v in(0,1):
        p,n,ao=maps[k]; on=np.abs(n).sum(1)>.01; c=np.zeros((N*N,3)); ro=np.ones(N*N); c[on],ro[on]=paint(k,p[on],n[on],ao[on],v); A[i*N:(i+1)*N,v*N:(v+1)*N,:3]=srgb(c).reshape(N,N,3); G[i*N:(i+1)*N,v*N:(v+1)*N,1]=ro.reshape(N,N)
        me=got[k].data.copy(); me.materials.clear(); me.materials.append(mat); o=bpy.data.objects.new(f'W{k}_{v}',me); scn.collection.objects.link(o); final.append(o); u=np.empty(len(me.loops)*2,np.float32); d=me.uv_layers[0].data; d.foreach_get('uv',u); u=u.reshape(-1,2)*.5+np.array([v*.5,i*.5]); d.foreach_set('uv',u.astype(np.float32).ravel())
for nme,a,cs in(('ware_col',A,'sRGB'),('ware_orm',G,'Non-Color')):
    im=bpy.data.images.new(nme,2*N,2*N,alpha=False); im.colorspace_settings.name=cs; im.pixels.foreach_set(a.ravel()); im.update()
    if nme=='ware_orm': im.scale(1024,1024)
    im.pack(); n=t.nodes.new('ShaderNodeTexImage'); n.image=im
    if cs=='sRGB': t.links.new(n.outputs[0],bs.inputs['Base Color'])
    else: z=t.nodes.new('ShaderNodeSeparateColor'); t.links.new(n.outputs[0],z.inputs[0]); t.links.new(z.outputs['Green'],bs.inputs['Roughness'])
bpy.ops.object.select_all(action='DESELECT')
for o in final: o.select_set(True)
OUT=R+'/props/ware.glb'; bpy.ops.export_scene.gltf(filepath=OUT,use_selection=True,export_format='GLB',export_yup=True,export_image_format='WEBP',export_image_quality=88,export_animations=False); print('WARE OK',round(os.path.getsize(OUT)/1e3),'KB')
