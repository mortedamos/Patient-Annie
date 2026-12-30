"""Game version of the face: the light mesh with baked maps and a jaw that closes. blender -b --python face_game.py -- <projectBlenderDir>
Reads face.blend; writes export/face.glb and renders/face/bite_*.png. Morph 'Shut' closes the jaw."""
import bpy, sys, math, os, time, numpy as np
from mathutils import Vector
ROOT=sys.argv[sys.argv.index('--')+1]; T0=time.time(); bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/face.blend'); S=bpy.context.scene; RES=2048
HY,HZ,JAW,SHUT=-.055,.742,math.radians(32),math.radians(30)
def arr(me): a=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',a); return a.reshape(-1,3).astype(float)
def val(me,n): a=me.attributes[n]; k=1 if a.data_type=='FLOAT' else 3; b=np.empty(len(a.data)*k,np.float32); a.data.foreach_get('value' if k==1 else 'vector',b); return b.astype(float).reshape(-1,k).squeeze()
def shut(q,w): a=-SHUT*w; y,z=q[:,1]-HY,q[:,2]-HZ; o=q.copy(); o[:,1]=HY+y*np.cos(a)-z*np.sin(a); o[:,2]=HZ+y*np.sin(a)+z*np.cos(a); o[:,0]-=.0030*w; return o
def key(o,w): o.shape_key_add(name='Basis'); k=o.shape_key_add(name='Shut'); k.data.foreach_set('co',shut(arr(o.data),w).astype(np.float32).ravel())
high=S.objects['Face']; low=bpy.data.objects.new('FaceSkin',bpy.data.meshes['FaceLow']); S.collection.objects.link(low); me=low.data; v=arr(me); jw=val(me,'jw')
import bmesh
bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm,geom=[f for f in bm.faces if all(q.co.z<.592 for q in f.verts)],context='FACES'); bm.to_mesh(me); bm.free(); jw=val(me,'jw'); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
# ---------- bake
S.render.engine='CYCLES'; S.cycles.samples=8; pf=bpy.context.preferences.addons['cycles'].preferences
try: pf.compute_device_type='OPTIX'; pf.get_devices(); [setattr(d,'use',True) for d in pf.devices]; S.cycles.device='GPU'
except Exception: pass
m=bpy.data.materials.new('FaceBaked'); m.use_nodes=True; T=m.node_tree; me.materials.clear(); me.materials.append(m); me.polygons.foreach_set('material_index',np.zeros(len(me.polygons),np.int32)); b=next(q for q in T.nodes if q.type=='BSDF_PRINCIPLED'); im={}
for o in S.objects: o.select_set(False); o.hide_render=o not in(high,low)
high.select_set(True); low.select_set(True); bpy.context.view_layer.objects.active=low; S.render.bake.use_selected_to_active=True; S.render.bake.cage_extrusion=.0025; S.render.bake.max_ray_distance=.006; S.render.bake.margin=12
for n,ty in(('color','DIFFUSE'),('rough','ROUGHNESS'),('normal','NORMAL')):
    i=im[n]=bpy.data.images.new('face_'+n,RES,RES); i.colorspace_settings.name='sRGB' if n=='color' else 'Non-Color'; nd=T.nodes.new('ShaderNodeTexImage'); nd.image=i; nd.name=n; T.nodes.active=nd
    if n=='normal': # with the jaw nearly shut, so the throat is not folded away under the chin
        S.render.bake.use_selected_to_active=True; high.select_set(True); low.select_set(True); bpy.context.view_layer.objects.active=low; keepc=arr(me).copy(); SHUT*=.75; me.vertices.foreach_set('co',shut(keepc,jw).astype(np.float32).ravel()); high.data.vertices.foreach_set('co',shut(arr(high.data),val(high.data,'jw')).astype(np.float32).ravel()); SHUT/=.75; me.update(); high.data.update(); bpy.ops.object.bake(type=ty); me.vertices.foreach_set('co',keepc.astype(np.float32).ravel()); me.update()
    else: # colour and wetness straight across: both meshes share one set of texture coordinates
        S.render.bake.use_selected_to_active=False; low.select_set(False); high.select_set(True); bpy.context.view_layer.objects.active=high; hn=high.data.materials[0].node_tree.nodes.new('ShaderNodeTexImage'); hn.image=i; high.data.materials[0].node_tree.nodes.active=hn; bpy.ops.object.bake(type=ty,pass_filter={'COLOR'}) if ty=='DIFFUSE' else bpy.ops.object.bake(type=ty)
    a=np.empty(RES*RES*4,np.float32); i.pixels.foreach_get(a); print('baked',n,'mean',a.reshape(-1,4).mean(0).round(3))
L=T.links.new; L(T.nodes['color'].outputs[0],b.inputs['Base Color']); L(T.nodes['rough'].outputs[0],b.inputs['Roughness']); nm=T.nodes.new('ShaderNodeNormalMap'); L(T.nodes['normal'].outputs[0],nm.inputs['Color']); L(nm.outputs[0],b.inputs['Normal'])
for i in im.values(): i.pack()
key(low,jw)
# ---------- terror in the eyes, relief everywhere else. Offsets are laid out on the resting face, so they ignore the open jaw
r=val(me,'rest'); rx,ry,rz=r.T; ra=np.abs(rx); sg=np.sign(rx); sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); fr=sm(-.085,-.112,ry); hill=lambda x0,z0,wx,wz:np.exp(-((ra-x0)/wx)**2-((rz-z0)/wz)**2)*fr
def pose(n,d): k=low.shape_key_add(name=n); k.data.foreach_set('co',(arr(me)+d).astype(np.float32).ravel()); print('POSE',n,'moves up to %.1f mm'%(1e3*np.linalg.norm(d,axis=1).max()))
lidu,lidl=hill(.0325,.7775,.015,.0060),hill(.0325,.7570,.014,.0050); inner=hill(.015,.797,.012,.012); outer=hill(.052,.792,.013,.011)
pose('Dread',np.column_stack([-sg*.0030*inner,.0012*lidu+.0008*lidl-.0015*inner,.0052*lidu-.0030*lidl+.0085*inner-.0022*outer+.0028*hill(.022,.822,.020,.012)]))
corner,cheek=hill(.029,.692,.011,.011),hill(.047,.727,.017,.017)
pose('Relief',np.column_stack([sg*.0042*corner,.0022*corner+.0015*cheek,.0024*corner-.0036*cheek-.0020*hill(.0325,.7570,.016,.006)]))
# ---------- teeth and eyes carry their colour in the vertices
def coloured(o):
    d=o.data; c=val(d,'Shade'); a=d.color_attributes.new('Color','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.column_stack([c,np.ones(len(c))]).astype(np.float32).ravel()); d.color_attributes.active_color=a; T=d.materials[0].node_tree
    for n in T.nodes:
        if n.type=='ATTRIBUTE': n.attribute_name='Color'
teeth=S.objects['Teeth']; coloured(teeth); key(teeth,val(teeth.data,'tw')); eyes=[o for o in S.objects if o.name.startswith('Eye')]
for o in eyes: o.data=o.data.copy(); md=o.modifiers.new('d','DECIMATE'); md.decimate_type='UNSUBDIV'; md.iterations=2; coloured(o)
# ---------- fewer, wider hairs
h=S.objects['Hair']; q=arr(h.data); K=23; q=q.reshape(-1,K,2,3)[::3]; q=q[:,[0,2,4,6,8,10,13,16,19,22]]; mid=q.mean(2,keepdims=True); q=mid+(q-mid)*1.8; ns,nk=q.shape[:2]; base=(np.arange(ns)[:,None]*nk+np.arange(nk-1)).ravel()*2; F=np.column_stack([base,base+1,base+3,base+2]); hm=bpy.data.meshes.new('HairLow'); hm.from_pydata(q.reshape(-1,3).tolist(),[],F.tolist()); hm.materials.append(h.data.materials[0]); hm.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); hair=bpy.data.objects.new('FaceHair',hm); S.collection.objects.link(hair)
out=[low,teeth,hair,*eyes]
for o in S.objects: o.select_set(o in out); o.hide_render=o not in out
bpy.context.view_layer.objects.active=low
bpy.ops.export_scene.gltf(filepath=f'{ROOT}/export/face.glb',use_selection=True,export_format='GLB',export_yup=True,export_apply=False,export_morph=True,export_morph_normal=True,export_image_format='JPEG',export_image_quality=88,export_cameras=False,export_lights=False,export_animations=False,export_vertex_color='ACTIVE',export_attributes=False)
for o in out: o.data.calc_loop_triangles(); print('OUT',o.name,len(o.data.loop_triangles),'tris')
print('GLB',round(os.path.getsize(f'{ROOT}/export/face.glb')/1e6,2),'MB',round(time.time()-T0,1),'s')
# ---------- the bite
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=next(q for q in w.node_tree.nodes if q.type=='BACKGROUND'); bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=.0015
l=bpy.data.lights.new('torch','SPOT'); l.energy=9; l.color=(1,.83,.60); l.shadow_soft_size=.012; l.spot_size=.9; l.spot_blend=.8; lo=bpy.data.objects.new('torch',l); S.collection.objects.link(lo); lo.location=(.14,-.62,.64); lo.rotation_euler=(Vector((0,-.11,.735))-lo.location).to_track_quat('-Z','Y').to_euler(); S.view_settings.view_transform='AgX'
S.camera=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(S.camera); cam=S.camera; loc=Vector((.05,-.44,.75)); cam.location=loc; cam.rotation_euler=(Vector((.003,-.12,.725))-loc).to_track_quat('-Z','Y').to_euler(); cam.data.lens=55; S.cycles.samples=48; S.cycles.use_denoising=True; S.render.resolution_x=S.render.resolution_y=640
for n,k,dr,re_ in(('a',.25,0,0),('b',.25,1,.15),('c',.70,1,1.)):
    for o in(low,teeth): o.data.shape_keys.key_blocks['Shut'].value=k
    low.data.shape_keys.key_blocks['Dread'].value=dr; low.data.shape_keys.key_blocks['Relief'].value=re_
    S.render.filepath=f'{ROOT}/renders/face/bite_{n}.png'; bpy.ops.render.render(write_still=True)
print('DONE',round(time.time()-T0,1))
