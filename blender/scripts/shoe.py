"""The floating sneaker: Shopify's shoe (CC BY 4.0), lightened, soaked and silted. blender -b --python shoe.py -- <blenderDir> <out.glb>"""
import bpy, sys, os, numpy as np
from mathutils import noise, Vector
R,OUT=sys.argv[sys.argv.index('--')+1:][:2]
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
bpy.ops.import_scene.gltf(filepath=R+'/source/MaterialsVariantsShoe.glb')
s=next(o for o in bpy.data.objects if o.type=='MESH'); M=s.matrix_world.copy(); s.parent=None; s.data.transform(M); s.matrix_world.identity()
for o in list(bpy.data.objects):
    if o!=s: bpy.data.objects.remove(o)
d=s.modifiers.new('d','DECIMATE'); d.ratio=.30; me=bpy.data.meshes.new_from_object(s.evaluated_get(bpy.context.evaluated_depsgraph_get())); s.modifiers.clear(); s.data=me
c=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',c); c=c.reshape(-1,3); lo,hi=c.min(0),c.max(0); c-=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]]; me.vertices.foreach_set('co',c.ravel())
n=np.array([noise.fractal(Vector(v*26),1.,2.,4) for v in c]); f=np.array([noise.fractal(Vector(v*90)+Vector((7,1,3)),1.,2.,3) for v in c])
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
z=c[:,2]; tide=ss(.075,.045,z+.012*n); col=np.array([.97,.93,.82])*np.ones((len(c),1)); mud=np.array([.20,.135,.075]); k=np.clip(tide*.34+ss(.0,.5,n)*.38+ss(.15,.5,f)*.25,0,.8)[:,None]; col=col*(1-k)+mud*k
a=me.color_attributes.new('Color','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.column_stack([col,np.ones(len(c))]).astype(np.float32).ravel()); me.color_attributes.active_color=a
s.name='Shoe'; me.update()
for i in bpy.data.images:
    if i.size[0]>1024: i.scale(1024,1024)
bpy.ops.object.select_all(action='DESELECT'); s.select_set(True); bpy.context.view_layer.objects.active=s
bpy.ops.export_scene.gltf(filepath=OUT,use_selection=True,export_format='GLB',export_yup=True,export_image_format='JPEG',export_image_quality=80,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_animations=False)
me.calc_loop_triangles(); print('SHOE',len(me.loop_triangles),'tris',(hi-lo).round(3),round(os.path.getsize(OUT)/1e3),'KB',[m.name for m in me.materials],[i.name for i in bpy.data.images])
