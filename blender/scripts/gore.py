"""She has been eating. Paints blood round her mouth straight into the finished face: blender -b --factory-startup --python gore.py -- <projectBlenderDir> <out.glb>
Reads export/face.glb (kept clean). Laid out on the resting face, with the jaw shut, so it stays put when the jaw moves."""
import bpy,sys,json,struct,os,tempfile,numpy as np
ROOT,OUT=sys.argv[sys.argv.index('--')+1:][:2]; b=open(f'{ROOT}/export/face.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=bytearray(b[28+n:]); BV=j['bufferViews']
TY={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=j['accessors'][i]; t=np.dtype(TY[a['componentType']]); c=NC[a['type']]; N=a['count']
    if 'bufferView' in a:
        v=BV[a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride') or t.itemsize*c; r=np.ndarray((N,c),t,B,o,(st,t.itemsize))
    else: r=np.zeros((N,c),t)
    if 'sparse' in a:
        s=a['sparse']; r=r.copy(); f=lambda q,d,k:np.frombuffer(bytes(B),d,s['count']*k,BV[q['bufferView']].get('byteOffset',0)+q.get('byteOffset',0)); r[f(s['indices'],TY[s['indices']['componentType']],1)]=f(s['values'],t,c).reshape(-1,c)
    return r
R=np.random.default_rng(11); G=R.random((64,64,64))
def vn(p):
    i=np.floor(p).astype(int); f=p-i; f=f*f*(3-2*f); r=0
    for a in(0,1):
        for c in(0,1):
            for d in(0,1): r=r+G[(i[:,0]+a)&63,(i[:,1]+c)&63,(i[:,2]+d)&63]*np.where(a,f[:,0],1-f[:,0])*np.where(c,f[:,1],1-f[:,1])*np.where(d,f[:,2],1-f[:,2])
    return r
def fb(p,o=4): return sum(vn(p*2.03**k+k*7.7)*.5**k for k in range(o))/sum(.5**k for k in range(o))
ss=lambda a,c,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(c-a),0,1))
def blood(q):
    """How much, how thick, at points on the resting face (x right, y up, z out)."""
    x,y,z=q.T; fr=ss(.055,.085,z); s=np.sqrt((x/.031)**2+((y-.692)/.0125)**2); g=fb(q*70); h=fb(q*230+9,3)
    lips=ss(2.05,.95,s+(g-.5)*3.4+(h-.5)*1.5) # soaked, ragged at the edge
    dn=.690-y; col=np.column_stack([x*165,0*x+3,0*x]); L=.018+.105*ss(.42,.80,vn(col))*ss(.044,.012,np.abs(x)); w=fb(np.column_stack([x*420,y*24,0*x]),2)
    run=ss(L+.006,L-.004,dn+(w-.5)*.010)*ss(-.004,.004,dn)*ss(.050,.030,np.abs(x)+(g-.5)*.02) # and has run down the chin and neck
    chin=ss(.052,.012,dn+(g-.5)*.05)*ss(-.004,.006,dn)*ss(.046,.022,np.abs(x)+(g-.5)*.022)
    c=y-(.693+.16*(x-.03)); along=np.clip((x-.024)/.062,0,1); st=fb(np.column_stack([x*34,c*620,0*x+5]),3); wipe=ss(.42,.60,st)*ss(.021,.009,np.abs(c+(g-.5)*.012))*ss(.0,.10,along)*ss(1.,.35,along+(g-.5)*.4) # wiped once, across one cheek
    fl=np.zeros(len(x))
    for a,e,r,l,t in SPOTS: u=(x-a)*np.cos(t)+(y-e)*np.sin(t); w_=-(x-a)*np.sin(t)+(y-e)*np.cos(t); fl=np.maximum(fl,ss(1.3,.7,np.sqrt((u/(r*l))**2+(w_/r)**2)+(h-.5)*1.3)) # flecks, thrown outward from the mouth
    k=np.clip(np.maximum.reduce([lips,run*.95,chin*(.25+.75*ss(.38,.60,fb(np.column_stack([x*300,y*60,0*x+8]),3)))*.9,wipe*.72,fl*.9]),0,1)*fr; clot=ss(.60,.72,h*.6+g*.5)*ss(2.0,1.,s)*fr
    return k,clot,np.maximum(run,lips)*fr
SPOTS=[]
for _ in range(46): t=R.uniform(-.5,3.6); d=.030+abs(R.normal(0,.020)); SPOTS.append((d*np.cos(t)*1.05,.692+d*np.sin(t)*.8,.00035+abs(R.normal(0,.00045)),R.uniform(1.,2.6),t))
mesh=next(m for m in j['meshes'] if m['name']=='FaceLow'); P=mesh['primitives'][0]; names=mesh['extras']['targetNames']; pos=acc(P['attributes']['POSITION']).astype(float); rest=pos+acc(P['targets'][names.index('Shut')]['POSITION']).astype(float); uv=acc(P['attributes']['TEXCOORD_0']).astype(float); T=acc(P['indices']).reshape(-1,3).astype(int)
f=(np.abs(rest[:,0])<.04)&(np.abs(rest[:,1]-.692)<.03); print('front of the mouth z %.3f..%.3f'%(rest[f,2].min(),rest[f,2].max()),'tris',len(T))
tmp=tempfile.mkdtemp(); new={}
def view(i): v=BV[j['images'][i]['bufferView']]; return v,bytes(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])
img={}
for i,m in enumerate(j['images']):
    if m['name'] in('face_color','face_rough'):
        p=f'{tmp}/{i}.jpg'; open(p,'wb').write(view(i)[1]); q=bpy.data.images.load(p); S=q.size[0]; a=np.empty(S*S*4,np.float32); q.pixels.foreach_get(a); img[m['name']]=(i,a.reshape(S,S,4)[::-1].copy())
S=img['face_color'][1].shape[0]; X=np.zeros((S,S,3),np.float32); hit=np.zeros((S,S),bool); UV=uv*S-.5
for t in T[(rest[T][:,:,1].max(1)>.55)&(rest[T][:,:,2].max(1)>.05)]:
    a,c,d=UV[t]; lo=np.maximum(np.floor(np.minimum(np.minimum(a,c),d)-1.5),0).astype(int); hi=np.minimum(np.ceil(np.maximum(np.maximum(a,c),d)+1.5),S-1).astype(int); D=(c[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(c[1]-a[1])
    if abs(D)<1e-9: continue
    gx,gy=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1)); u=((gx-a[0])*(d[1]-a[1])-(d[0]-a[0])*(gy-a[1]))/D; v=((c[0]-a[0])*(gy-a[1])-(gx-a[0])*(c[1]-a[1]))/D; e=.04+1.2/np.sqrt(abs(D)); ok=(u>-e)&(v>-e)&(u+v<1+e); ins=(u>=0)&(v>=0)&(u+v<=1); ok&=ins|~hit[gy,gx]
    X[gy[ok],gx[ok]]=(rest[t[0]]*(1-u-v)[ok][:,None]+rest[t[1]]*u[ok][:,None]+rest[t[2]]*v[ok][:,None]); hit[gy[ok],gx[ok]]=True
k,clot,wet=blood(X[hit].astype(float)); lin=lambda c:np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4); enc=lambda c:np.where(c<.0031308,c*12.92,1.055*np.clip(c,0,1)**(1/2.4)-.055)
C=img['face_color'][1]; c0=lin(C[hit][:,:3]); fresh=np.array([.052,.0022,.0017]); dry=np.array([.020,.0045,.0032]); t=ss(.35,.85,fb(X[hit]*120+3))[:,None]; ink=fresh*t+dry*(1-t); ink=ink*(1-.72*clot[:,None]); a=(k*.97)[:,None]; stain=c0*np.array([.50,.17,.14]); thin=ss(.0,.45,k)[:,None]; c1=c0*(1-thin)+stain*thin; c1=c1*(1-ss(.35,.8,k)[:,None])+ink*ss(.35,.8,k)[:,None]; C[hit,:3]=enc(c1)
Q=img['face_rough'][1]; r=Q[hit][:,:3]; w_=(ss(.3,.8,k)*(.35+.65*wet))[:,None]; r[:,1:2]=r[:,1:2]*(1-w_)+.30*w_; Q[hit,:3]=r
print('painted',int((k>.3).sum()),'of',int(hit.sum()))
for nme,(i,a) in img.items():
    q=bpy.data.images.new(nme+'_g',S,S); q.pixels.foreach_set(a[::-1].astype(np.float32).ravel()); q.file_format='JPEG'; sc=bpy.context.scene; q.filepath_raw=f'{tmp}/o{i}.jpg'; q.save(quality=88); new[j['images'][i]['bufferView']]=open(f'{tmp}/o{i}.jpg','rb').read()
# the teeth carry their colour in their corners
tm=next(m for m in j['meshes'] if m['name'].startswith('Jaw')); tp=tm['primitives'][0]; ai=tp['attributes']['COLOR_0']; a=j['accessors'][ai]; col=acc(ai); one=1. if a['componentType']==5126 else float(np.iinfo(TY[a['componentType']]).max); tq=acc(tp['attributes']['POSITION']).astype(float); g=ss(.40,.62,fb(tq*150+2)); mul=1-(1-np.array([.50,.050,.040]))*(.25+.75*g)[:,None]; col[:,:3]=(col[:,:3]/one*mul*one).astype(col.dtype)
out=bytearray()
for i,v in enumerate(BV):
    d=new.get(i) or bytes(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]); out+=b'\0'*(-len(out)%4); v['byteOffset']=len(out); v['byteLength']=len(d); out+=d
out+=b'\0'*(-len(out)%4); j['buffers'][0]['byteLength']=len(out); s=json.dumps(j,separators=(',',':')).encode(); s+=b' '*(-len(s)%4)
open(OUT,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(s)+len(out))+struct.pack('<I4s',len(s),b'JSON')+s+struct.pack('<I4s',len(out),b'BIN\0')+out); print('GORE',os.path.getsize(OUT))
