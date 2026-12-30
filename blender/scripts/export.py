"""Browser export. blender -b corridor.blend --python export.py -- <out.glb>. Static parts are merged by material."""
import bpy, sys
OUT=sys.argv[sys.argv.index('--')+1]; s=bpy.context.scene; bpy.context.view_layer.update()
def join(obs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.data=o.data.copy(); o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=name; return o
# hanging chains become empties that carry their link count and size; the game draws and swings the links
for e in [o for o in s.objects if o.name.startswith('DChain_')]:
    e['links']=len(e.children); e['size']=round(e.children[0].matrix_world.to_scale().x,3)
    for c in list(e.children): bpy.data.objects.remove(c)
def wing(o): # the old workings, west of the machinery
    p=o.matrix_world@o.data.vertices[0].co; return p.y>33.9 and (p.x<6.9 and not(p.x>2.4 and p.y<39.6) or p.x<9.3 and 41.4<p.y<45.6)
for o in s.objects: o.hide_render=False
groups={}
for o in list(s.objects):
    if o.type=='MESH' and o.name not in('Tunnel','Water','Deep','DeepWater','Works','ShaftWater','CaveIn','Sky','Wing','PitWater','GraffitiWall') and not o.name.startswith(('Rock_','Shut_','WalkDeck_','Hole_')):
        k=(o.parent.name+'_'+o.data.materials[0].name if o.parent.name.startswith('Mod_') else o.parent.name) if o.parent else 'StaticWing_'+o.data.materials[0].name if wing(o) else ('StaticCave_' if o.name[0]=='C' and o.name[1].isupper() and (o.matrix_world@o.data.vertices[0].co).y<-2 else 'Static_' if (o.matrix_world@o.data.vertices[0].co).y<22.5 else 'StaticDeep_' if (o.matrix_world@o.data.vertices[0].co).y<40.2 else 'StaticWorks_')+o.data.materials[0].name
        if k in('Chain','StalkerEyes'): continue
        groups.setdefault(k,[]).append(o)
for k,v in groups.items(): join(v,k+'_Mesh' if not k.startswith(('Static','Mod_')) else k)
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6,export_vertex_color='MATERIAL',export_yup=True,export_apply=True,export_extras=True,export_cameras=False,export_lights=False)
print('EXPORT OK',len([o for o in s.objects if o.type=='MESH']),'meshes')
