"""Theo, the man at the top of the shaft. blender -b <human_base_meshes_bundle.blend> --python theo.py -- <out.glb> <preview.png>
Takes the realistic male body from Blender's Human Base Meshes, dresses it by growing the skin into a coat, hat, gloves and trousers, and gives it a skeleton."""
import bpy,sys,numpy as np
from mathutils import Vector,noise
OUT,PNG=sys.argv[sys.argv.index('--')+1:][:2]; o=bpy.data.objects['GEO-body_male_realistic']
for k in list(bpy.data.objects):
    if k is not o: bpy.data.objects.remove(k,do_unlink=True)
s=bpy.context.scene
if o.name not in s.collection.all_objects: s.collection.objects.link(o)
for m in list(o.modifiers): o.modifiers.remove(m)
o.parent=None; o.location=(0,0,0); o.hide_set(False); o.hide_viewport=o.hide_render=False; me=o.data
if me.shape_keys: o.shape_key_clear()
n=len(me.vertices); v=np.empty(n*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); E=np.empty(len(me.edges)*2,int); me.edges.foreach_get('vertices',E); E=E.reshape(-1,2)
deg=np.bincount(E.ravel(),minlength=n)[:,None]
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
x,y,z=v.T; ax=abs(x)
SH,EL,WR,TIP=[np.array(p) for p in((.175,.015,1.335),(.300,.010,1.075),(.383,-.065,.865),(.425,-.115,.755))]
def along(a,b): # how far each point is down the arm
    p=np.stack([ax,y,z],1)-a; d=b-a; return p@d/(d@d)
arm=(ax>.17)&(z>.70)&(ax>.17+.35*np.clip(1.30-z,0,1)*.5); hand=arm&(along(WR,TIP)>-.06); coat=((z>.80)&(z<1.415)&~arm)|(arm&~hand); hat=(z>1.565+.18*(y+.05))&(z>1.4); trousers=(z<=.80)&(z>.09)&~arm; boots=(z<=.09)
# cloth does not follow muscle: smooth it, then let it stand off
cloth=(coat|trousers)[:,None]; w=v.copy()
for _ in range(26): t=np.zeros_like(w); np.add.at(t,E[:,0],w[E[:,1]]); np.add.at(t,E[:,1],w[E[:,0]]); w=np.where(cloth,.45*w+.55*t/deg,w)
me.vertices.foreach_set('co',w.ravel()); me.update(); N=np.empty(n*3); me.vertices.foreach_get('normal',N) if False else None
N=np.array([q.normal[:] for q in me.vertices])
g=np.zeros(n); g[coat]=.036; g[arm&coat]=.027; g[trousers]=.020; g[boots]=.016; g[hand]=.007; g[hat]=.016
g+=np.where(coat&~arm,.022*(1-ss(.80,1.02,z)),0) # the hem hangs away from him
f=np.array([noise.noise(Vector((a*7,b*7,c*11))) for a,b,c in w]); f2=np.array([noise.noise(Vector((a*17+3,b*17,c*30))) for a,b,c in w]); g+=np.where(cloth[:,0],.012*f+.006*f2,0)
bend=along(SH,EL); fold=np.exp(-((bend-1)/.22)**2)*arm; g+=.007*fold*np.sin(z*150)
w=w+N*g[:,None]; me.vertices.foreach_set('co',w.ravel()); me.update()
col=np.zeros((n,4)); col[:]=(.42,.27,.20,1); col[coat]=(.085,.095,.075,1); col[trousers]=(.05,.055,.07,1); col[boots]=(.035,.03,.025,1); col[hand]=(.11,.08,.05,1); col[hat]=(.12,.045,.035,1)
col[(z>1.44)&~hat&(y>.0)]=(.05,.035,.025,1); col[(z>1.44)&(z<1.505)&(y<-.075)&~hat]=(.17,.11,.08,1) # hair at the back, and two days of beard
col[:,:3]*=(1+.25*f)[:,None]
for a in list(me.color_attributes): me.color_attributes.remove(a)
c=me.color_attributes.new('Color','FLOAT_COLOR','POINT'); c.data.foreach_set('color',col.ravel()); me.color_attributes.active_color=c
me.materials.clear(); mt=bpy.data.materials.new('Theo'); me.materials.append(mt); mt.use_nodes=True; nt=mt.node_tree; bs=nt.nodes['Principled BSDF']; va=nt.nodes.new('ShaderNodeVertexColor'); va.layer_name='Color'; nt.links.new(va.outputs[0],bs.inputs[0]); bs.inputs['Roughness'].default_value=.9
for p in me.polygons: p.use_smooth=True; p.material_index=0
# collar, brim of the hat, and a hood lying on his back
def ring(cx,cy,cz,rx,ry,r,h,tilt,color,back=0):
    P=[];F=[];n1,n2=28,8
    for i in range(n1):
        a=i/n1*2*np.pi; k=max(0,np.sin(a))**1.5*back; q=noise.noise(Vector((np.cos(a)*2,np.sin(a)*2,cz*5)))*.006
        for j in range(n2):
            b=j/n2*2*np.pi; rr=(r+k*.03+q); P.append((cx+np.cos(a)*(rx+rr*np.cos(b)),cy+np.sin(a)*(ry+k*.035+rr*np.cos(b)),cz+tilt*np.sin(a)+(h+k*.02)*np.sin(b)-k*.035)); F.append((i*n2+j,((i+1)%n1)*n2+j,((i+1)%n1)*n2+(j+1)%n2,i*n2+(j+1)%n2))
    m=bpy.data.meshes.new('r'); m.from_pydata(P,[],F); m.materials.append(mt); a_=m.color_attributes.new('Color','FLOAT_COLOR','POINT'); a_.data.foreach_set('color',np.tile((*color,1),len(P)))
    for p in m.polygons: p.use_smooth=True
    q=bpy.data.objects.new('r',m); s.collection.objects.link(q); return q
collar=ring(0,.000,1.425,.078,.082,.020,.040,.020,(.075,.085,.065),1.0); brim=ring(0,-.048,1.585,.083,.100,.010,.020,.020,(.10,.038,.03))
# the skeleton
ad=bpy.data.armatures.new('Rig'); rig=bpy.data.objects.new('Rig',ad); s.collection.objects.link(rig); bpy.context.view_layer.objects.active=rig; rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT')
def bone(name,a,b,parent=None): q=ad.edit_bones.new(name); q.head,q.tail=a,b; q.parent=ad.edit_bones[parent] if parent else None; return q
bone('Pelvis',(0,.0,.90),(0,.0,1.02)); bone('Spine',(0,.0,1.02),(0,.015,1.20),'Pelvis'); bone('Chest',(0,.015,1.20),(0,.015,1.40),'Spine'); bone('Neck',(0,.010,1.40),(0,-.025,1.49),'Chest'); bone('Head',(0,-.025,1.49),(0,-.05,1.68),'Neck')
for S,k in(('L',1),('R',-1)):
    P=lambda p:(p[0]*k,p[1],p[2]); bone('Up'+S,P(SH),P(EL),'Chest'); bone('Fore'+S,P(EL),P(WR),'Up'+S); bone('Hand'+S,P(WR),P(TIP),'Fore'+S)
    bone('Thigh'+S,(.095*k,.0,.87),(.115*k,-.012,.47),'Pelvis'); bone('Shin'+S,(.115*k,-.012,.47),(.135*k,.045,.08),'Thigh'+S); bone('Foot'+S,(.135*k,.045,.08),(.16*k,-.09,.02),'Shin'+S)
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active=rig; bpy.ops.object.parent_set(type='ARMATURE')
# weights, worked out from where each point is on him (measured before the clothes went on)
X,Y,Z=v.T; AX=abs(X); Wt={}
def put(name,q): Wt[name]=Wt.get(name,0)+q
sh=np.stack([AX,Z],1)-SH[[0,2]]; ad_=(EL-SH)[[0,2]]; ad_=ad_/np.linalg.norm(ad_); inn=np.array([-ad_[1],ad_[0]]) # over the shoulder joint, from trunk to arm
A=ss(-.055,.055,sh@ad_)*ss(.115,.185,AX)*(Z>.68); A=np.where(arm,np.maximum(A,ss(-.055,.055,sh@ad_)),A*(Z>1.12))
e=ss(-.055,.055,(np.stack([AX,Y,Z],1)-EL)@((WR-EL)/np.linalg.norm(WR-EL))); h_=ss(-.02,.03,(np.stack([AX,Y,Z],1)-WR)@((TIP-WR)/np.linalg.norm(TIP-WR)))*e
T=1-A; hd=ss(1.455,1.515,Z+.35*np.clip(-Y-.03,0,.1)); nk=ss(1.385,1.44,Z)*(1-hd); ch=ss(1.10,1.24,Z)*(1-hd-nk); sp=ss(.93,1.06,Z)*(1-hd-nk-ch); lg=(1-ss(.76,.92,Z)); lg=np.where(arm,0,lg); pl=1-hd-nk-ch-sp-lg
for k_,q in(('Head',hd),('Neck',nk),('Chest',ch),('Spine',sp),('Pelvis',pl)): put(k_,T*q)
kn=1-ss(.42,.52,Z); ft=1-ss(.06,.11,Z)
for S,k in(('L',1),('R',-1)):
    side=(X*k>0)*1.; ls=ss(-.02,.02,X*k); put('Up'+S,A*(1-e)*side); put('Fore'+S,A*(e-h_)*side); put('Hand'+S,A*h_*side); put('Thigh'+S,T*lg*(1-kn)*ls); put('Shin'+S,T*lg*(kn-ft)*ls); put('Foot'+S,T*lg*ft*ls)
o.vertex_groups.clear()
for k_,q in Wt.items():
    gr=o.vertex_groups.new(name=k_); q=np.broadcast_to(q,(n,))
    for i in np.nonzero(q>.004)[0]: gr.add([int(i)],float(q[i]),'REPLACE')
un=sum(1 for q in me.vertices if not q.groups); print('UNWEIGHTED',un,'of',n)
for r,b in((collar,'Chest'),(brim,'Head')): r.vertex_groups.new(name=b).add(range(len(r.data.vertices)),1,'REPLACE')
bpy.ops.object.select_all(action='DESELECT'); collar.select_set(True); brim.select_set(True); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.join(); o.name='Theo'
bpy.ops.object.vertex_group_limit_total(limit=4); bpy.ops.object.vertex_group_normalize_all()
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); rig.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT,use_selection=True,export_animations=False,export_yup=True,export_texcoords=False,export_materials='EXPORT',export_vertex_color='ACTIVE',export_skins=True,export_morph=False)
print('THEO OK',len(o.data.vertices),sum(len(p.vertices)-2 for p in o.data.polygons))
import math
pb=rig.pose.bones
def turn(b,ax_,d): q=pb[b]; bpy.context.view_layer.update(); M=q.matrix.copy(); from mathutils import Matrix; L=Matrix.Translation(M.translation); q.matrix=L@Matrix.Rotation(math.radians(d),4,ax_)@L.inverted()@M
turn('Pelvis','X',30); turn('Chest','X',25); turn('Neck','X',-15); turn('ThighL','X',-60); turn('ThighR','X',-60); turn('ShinL','X',95); turn('ShinR','X',95); turn('UpL','X',-50); turn('UpR','X',-50); turn('ForeL','X',-40); turn('ForeR','X',-70)
s.render.engine='BLENDER_WORKBENCH'; s.display.shading.light='STUDIO'; s.display.shading.color_type='VERTEX'; s.render.resolution_x=1000; s.render.resolution_y=700; cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera=cam; cam.data.type='ORTHO'; cam.data.ortho_scale=2.6; cam.location=(2.2,-4,1.5); cam.rotation_euler=(Vector((0,0,.85))-cam.location).to_track_quat('-Z','Y').to_euler(); s.render.filepath=PNG; bpy.ops.render.render(write_still=True)
