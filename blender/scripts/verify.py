"""Re-import the GLB into an empty scene and report what survived."""
import bpy, sys
a=sys.argv[sys.argv.index('--')+1:]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=a[0]); t=0
for o in bpy.context.scene.objects:
    if o.type=='MESH': o.data.calc_loop_triangles(); t+=len(o.data.loop_triangles)
print('VERIFY tris',t,'meshes',sum(o.type=='MESH' for o in bpy.context.scene.objects),'images',[(i.name,i.size[0]) for i in bpy.data.images if i.size[0]],'markers',[o.name for o in bpy.context.scene.objects if o.type=='EMPTY'],'vcol',[(m.name,len(m.color_attributes)) for m in bpy.data.meshes if m.color_attributes][:4])
bpy.ops.wm.save_as_mainfile(filepath=a[1])
