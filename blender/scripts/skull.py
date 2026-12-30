"""Blender Studio's CC0 realistic skull, thinned out, its jaw and teeth loose, stained with dirt. blender -b --factory-startup --python skull.py -- <projectBlenderDir>"""
import bpy,bmesh,sys,math,numpy as np
from mathutils import Vector,noise
from mathutils.bvhtree import BVHTree
ROOT=sys.argv[sys.argv.index('--')+1]
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/source/human_base_parts.blend')
o=bpy.data.objects['Skull - Realistic']; o.modifiers[0].levels=2; o.modifiers[0].render_levels=2
me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
bm=bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); seen=[False]*len(bm.verts); isl=[]
for v0 in bm.verts:
    if seen[v0.index]: continue
    st=[v0]; seen[v0.index]=True; c=[]
    while st:
        v=st.pop(); c.append(v.index)
        for e in v.link_edges:
            w=e.other_vert(v)
            if not seen[w.index]: seen[w.index]=True; st.append(w)
    isl.append(c)
bm.free(); isl.sort(key=len,reverse=True); P=np.array([v.co for v in me.vertices]); F=np.array([(p.vertices[0],p.vertices[1],p.vertices[2],p.vertices[3]) if len(p.vertices)==4 else (*p.vertices,p.vertices[0]) for p in me.polygons]); lab=np.zeros(len(P),int)
for i,c in enumerate(isl): lab[c]=i
tree=BVHTree.FromPolygons([Vector(p) for p in P],[list(p.vertices) for p in me.polygons])
g=math.pi*(3-math.sqrt(5)); D=[Vector((math.cos(k*g)*math.sqrt(1-z*z),math.sin(k*g)*math.sqrt(1-z*z),z)) for k in range(72) for z in[1-(2*k+1)/72]]
S=bpy.data.scenes.new('S'); bpy.context.window.scene=S
def part(name,ids,tris):
    keep=np.isin(lab,ids); f=[tuple(dict.fromkeys(q)) for q in F[keep[F[:,0]]].tolist()]; m=bpy.data.meshes.new(name); ix=-np.ones(len(P),int); ix[keep]=np.arange(keep.sum()); m.from_pydata(P[keep].tolist(),[],[[int(ix[k]) for k in q] for q in f]); ob=bpy.data.objects.new(name,m); S.collection.objects.link(ob); bpy.context.view_layer.update()
    n=sum(len(q)-2 for q in f); d=ob.modifiers.new('d','DECIMATE'); d.ratio=min(1,tris/n); m2=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=m2; m2.name=name; m2.polygons.foreach_set('use_smooth',np.ones(len(m2.polygons),bool))
    col=np.empty((len(m2.vertices),4),np.float32); tooth=name.startswith('SkTeeth')
    for i,v in enumerate(m2.vertices): # dirt lies wherever the open air does not reach
        p,nn=v.co,v.normal; r=[d_ for d_ in D if d_.dot(nn)>.05]; open_=sum(tree.ray_cast(p+nn*.0012,d_,.07)[0] is None for d_ in r)/max(1,len(r))
        a=noise.fractal(p*22,1,2,4)*.5+.5; b=noise.fractal(p*75+Vector((9,2,4)),1,2,3)*.5+.5; base=np.array([.50,.41,.27])*(.72+.5*a); stain=np.array([.17,.105,.052]); k=min(1,max(0,(b-.42)*1.5)+.35*max(0,.55-a)); c=base*(1-k)+stain*k
        if tooth: c=np.array([.46,.37,.22])*(.7+.5*b)
        c=c*(.10+.90*open_**1.35)+np.array([.035,.022,.012])*(1-open_); col[i]=(*np.clip(c,0,1),1)
    ca=m2.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',col.ravel()); m2.color_attributes.active_color=ca; print('PART',name,len(m2.polygons)); return ob
z=lambda i:P[isl[i]][:,2].mean(); y=lambda i:P[isl[i]][:,1].mean(); T=[i for i in range(2,len(isl)) if len(isl[i])>200]; mid=float(np.median([z(i) for i in T])); up=[i for i in T if z(i)>mid]; low=[i for i in T if z(i)<=mid]; print('TEETH',len(up),len(low),'islands',len(isl))
rng=np.random.default_rng(11); lose=lambda t,n:[i for i in t if i not in set(rng.choice(t,n,replace=False).tolist())]
part('SkCran',[0],7000); part('SkJaw',[1],2200)
for k,n in enumerate((3,7)): part(f'SkTeethUp{k}',lose(up,n),1500); part(f'SkTeethLow{k}',lose(low,n),1300)
for ob in [q for q in bpy.data.objects if not q.name.startswith('Sk') or q.name.startswith('Skull')]: bpy.data.objects.remove(ob)
bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/source/skull_parts.blend',compress=True); print('SKULL OK')
