"""What the stalker wears and stands on: a bony bodice, two sleeves and a pair of starved legs. blender -b --python gown.py -- <projectBlenderDir> <out.glb> <preview.png>
They are separate pieces, so no cloth is stretched between an arm and her side. The skirt is not here: the game hangs it from the ring round her ribs (game/src/gown.js).
Built in the same pose and place as StalkerCage in stalker.py. She faces -Y with her feet at the origin."""
import bpy,sys,ast,math,numpy as np
ROOT,OUT,PNG=sys.argv[sys.argv.index('--')+1:][:3]; bpy.ops.wm.read_factory_settings(use_empty=True); scn=bpy.context.scene; keep=[]
import bmesh,random,openvdb
from mathutils import Vector,Matrix,Euler
for n in ast.parse(open(f'{ROOT}/scripts/build.py',encoding='utf8').read()).body:
    if isinstance(n,ast.FunctionDef) or (isinstance(n,ast.Assign) and ast.unparse(n.targets[0]) in('perm','grad','jit','til','circ','rect')) or (isinstance(n,ast.AugAssign) and ast.unparse(n.target)=='grad'): keep.append(ast.unparse(n))
rng=np.random.default_rng(4); exec('\n'.join(keep)); random.seed(5)
for n in ast.parse(open(f'{ROOT}/scripts/stalker.py',encoding='utf8').read()).body:
    if isinstance(n,ast.FunctionDef) and n.name in('flat','cap','ell','sm','cut','vox'): exec(ast.unparse(n))
CLOTH=flat('Shroud',(.10,.095,.088),.95); SKIN=flat('Skin',(.30,.25,.20),.6); CY=-.0165
def bodice(p):
    z=p[:,2]; d=ell(p,(0,CY+.012,1.40),(.128,.094,.200)) # ribs
    d=sm(d,cap(p,(-.168,CY,1.592),(.168,CY,1.592),.044),.075); d=sm(d,cap(p,(0,CY+.01,1.28),(0,.0,1.04),.082,.092),.07)
    for s in(-1,1):
        d=sm(d,cap(p,(s*.02,CY-.058,1.570),(s*.165,CY-.012,1.612),.015),.022)        # collarbones
        d=sm(d,cap(p,(s*.060,CY+.084,1.53),(s*.082,CY+.090,1.40),.026,.013),.030)     # shoulder blades
        d=sm(d,ell(p,(s*.098,-.022,1.015),(.046,.060,.058)),.05)                      # the points of her hips
    for s in(-1,1): d=sm(d,cap(p,(s*.055,0,.97),(s*.066,0,.86),.070,.074),.05)     # and a little way down, so she is covered however she bends
    for k in range(9): d=sm(d,np.linalg.norm(p-np.array([0,CY+.098-.0011*(k-4)**2,1.60-.052*k]),axis=1)-.013,.020) # spine
    d=sm(d,cap(p,(0,CY,1.60),(0,-.030,1.665),.052,.044),.04)
    front=p[:,1]<CY; rib=np.where((z<1.52)&(z>1.24),np.sin((z+.35*abs(p[:,0]))*2*math.pi/.046),0)*ss(.02,.07,abs(p[:,0])); d-=.0016*rib # the cloth has settled between them
    a=np.arctan2(p[:,1]-CY,p[:,0]); d+=.0050*fbm(p*np.array([14,14,4.]),3)+.0030*np.sin(a*15+6*z+4*fbm(p*5,2))*ss(1.42,1.26,z)
    return np.maximum(d,.875+.03*np.sin(a*7)+.015*np.sin(a*17)-z)
o=[vox('Bodice',bodice,(-.26,-.20,.80),(.26,.20,1.74),.0085,CLOTH,.45)]
def sleeve(sh,el,wr,end,seed):
    sh,el,wr=[np.array((q[0],-q[2],q[1])) for q in(sh,el,wr)]; ax=(wr-el)/np.linalg.norm(wr-el); e=el+(wr-el)*end; u=np.cross(ax,(0,0,1.)); u/=np.linalg.norm(u); v=np.cross(ax,u)
    def f(p):
        d=sm(cap(p,sh,el,.0425,.032),cap(p,el,e+ax*.05,.032,.047),.018); d=sm(d,np.linalg.norm(p-el,axis=1)-.034,.012)
        q=p-el; b=np.arctan2(q@v,q@u); s=q@ax; d+=.0060*fbm(p*np.array([13,13,13.])+seed,3)+.0016*np.sin(s*95+3*np.sin(b)) # it rucks up along the arm
        rag=.055*np.sin(b*3+seed)+.030*np.sin(b*7+seed*2)+.018*np.sin(b*13+seed); return np.maximum(d,s-np.linalg.norm(wr-el)*end-rag*.6)
    P=np.array([sh,el,e+ax*.10]); return f,P.min(0)-.09,P.max(0)+.09
ARM={'L':((-.185,1.6,.0065),(-.3457,1.2307,-.1442),(-.27,.86,.06),.60),'R':((.185,1.6,.0065),(.4359,1.2769,.1391),(.5134,1.4437,.5277),.56)}
for k,(a,b,c,e) in ARM.items(): f,lo,hi=sleeve(a,b,c,e,1.7 if k=='L' else 4.1); o.append(vox('Sleeve'+k,f,lo,hi,.0075,CLOTH,.42))
for k,s in(('L',-1),('R',1)):
    def leg(p):
        d=cap(p,(s*.085,0,.86),(s*.088,-.016,.53),.050,.033); kn=ell(p,(s*.088,-.030,.512),(.034,.034,.040)); d=sm(d,kn,.022)            # nothing on the thigh, so the knee is the widest thing
        d=sm(d,cap(p,(s*.088,-.012,.50),(s*.090,.018,.10),.030,.0195),.022); d=sm(d,ell(p,(s*.088,.026,.375),(.024,.026,.085)),.030)     # what is left of the calf
        d=sm(d,cap(p,(s*.087,-.036,.45),(s*.090,-.006,.13),.0085,.0075),.010)                                                            # shin bone
        for q in(-1,1): d=sm(d,np.linalg.norm(p-np.array([s*.090+q*.024,.016,.080]),axis=1)-.0125,.012)                                   # ankles
        d=sm(d,cap(p,(s*.090,.020,.085),(s*.090,.048,.030),.019,.024),.018); d=sm(d,cap(p,(s*.091,.010,.060),(s*.100,-.095,.026),.023,.019),.022)
        for i in range(5):
            b=np.array([s*(.078+.0125*i),-.108+.006*abs(i-1),.020]); m=b+np.array([s*(.002+.003*i),-.034+.004*i,.004]); t=m+np.array([s*.002,-.026+.003*i,-.012])
            d=sm(d,cap(p,(s*(.084+.006*i),-.02,.052),b,.0055,.0065),.009); d=np.minimum(d,sm(cap(p,b,m,.0078,.0062),cap(p,m,t,.0062,.0050),.004)); d=np.minimum(d,cap(p,t,t+np.array([0,-.016,-.004]),.0040,.0010))
        return d+.0022*fbm(p*np.array([32,32,14.]),3)
    o.append(vox('Leg'+k,leg,(s*.088-.09,-.21,-.02),(s*.088+.09,.10,.93),.0058,SKIN,.42))
# where the skirt is sewn on, one point for each column: x,y,z in the game's axes
N=48; Z=1.235; R=[]
for i in range(N):
    a=i/N*2*math.pi; r=np.linspace(.03,.2,1200); P=np.stack([np.cos(a)*r,CY+.008-np.sin(a)*r,0*r+Z],1); q=r[np.argmax(bodice(P)>0)]+.005; R+=[float(math.cos(a)*q),Z,float(math.sin(a)*q-CY-.008)]
o[0]['ring']=R
for q in o: q.data.calc_loop_triangles(); print('PART',q.name,len(q.data.loop_triangles),[round(v,2) for v in q.dimensions])
bpy.ops.object.select_all(action='DESELECT')
for q in o: q.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT,use_selection=True,export_format='GLB',export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6,export_yup=True,export_apply=True,export_extras=True,export_texcoords=False,export_animations=False); print('GOWN OK')
s=scn; w=bpy.data.worlds.new('w'); s.world=w; s.render.engine='BLENDER_WORKBENCH'; s.display.shading.light='STUDIO'; s.display.shading.show_cavity=True; s.display.shading.color_type='MATERIAL'
CLOTH.diffuse_color=(.45,.43,.40,1); SKIN.diffuse_color=(.6,.5,.42,1); s.render.resolution_x=700; s.render.resolution_y=900; c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); s.collection.objects.link(c); s.camera=c; c.data.type='ORTHO'; c.data.ortho_scale=2.0
for i,l in enumerate(((1.2,-4,1.6),(-2.2,3.4,1.6))): c.location=l; c.rotation_euler=(Vector((0,0,.86))-c.location).to_track_quat('-Z','Y').to_euler(); s.render.filepath=PNG.replace('.png',f'{i}.png'); bpy.ops.render.render(write_still=True)
