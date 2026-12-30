"""Spray paint. A hand moves a can along Blender curves; what leaves the nozzle is a dense soft core, a halo of droplets, and runs wherever it lingered.
blender -b --factory-startup --python graffiti.py -- <projectBlenderDir> <outDir> [first few only]"""
import bpy,sys,math,json,os,numpy as np
A=sys.argv[sys.argv.index('--')+1:]; ROOT,OUT=A[:2]; FEW=int(A[2]) if len(A)>2 else 999; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(1972)
L=lambda *p:('l',p); S=lambda *p:('s',p)
O_=S((.35,1),(.03,.72),(.05,.22),(.34,0),(.64,.25),(.64,.76),(.36,1.01),(.18,.93))
G={'a':(.70,L((0,0),(.35,1),(.70,0)),L((.10,.36),(.62,.34))),'b':(.56,L((0,1),(0,0)),S((0,1),(.42,.93),(.43,.62),(.04,.52),(.52,.42),(.53,.08),(0,0))),'c':(.58,S((.58,.84),(.35,1),(.05,.75),(0,.35),(.25,0),(.60,.13))),'d':(.60,L((0,1),(0,0)),S((0,1),(.45,.86),(.60,.45),(.40,.08),(0,0))),
'e':(.52,L((.54,1),(0,1),(0,0),(.55,0)),L((0,.50),(.42,.53))),'f':(.50,L((.55,1),(0,1),(0,0)),L((0,.50),(.40,.53))),'g':(.62,S((.58,.86),(.35,1),(.05,.75),(0,.35),(.25,0),(.56,.12),(.60,.42)),L((.62,.42),(.34,.42))),'h':(.58,L((0,1),(0,0)),L((.60,1),(.58,0)),L((0,.50),(.60,.53))),'i':(.08,L((.05,1),(.04,0))),'j':(.46,S((.45,1),(.45,.3),(.24,0),(0,.20))),
'k':(.56,L((0,1),(0,0)),L((.55,1),(.03,.46),(.60,0))),'l':(.46,L((0,1),(0,0),(.50,.01))),'m':(.80,L((0,0),(.06,1),(.40,.36),(.74,1),(.80,0))),'n':(.60,L((0,0),(0,1),(.60,0),(.60,1))),'o':(.66,O_),'p':(.50,L((0,1),(0,0)),S((0,1),(.48,.95),(.50,.60),(0,.48))),'q':(.68,O_,L((.40,.30),(.72,-.05))),'r':(.56,L((0,1),(0,0)),S((0,1),(.48,.95),(.50,.62),(.06,.48)),L((.10,.48),(.60,0))),
's':(.54,S((.54,.88),(.30,1),(.05,.80),(.20,.56),(.50,.40),(.52,.12),(.25,0),(0,.13))),'t':(.62,L((0,1),(.66,1.01)),L((.33,1),(.32,0))),'u':(.60,S((0,1),(0,.30),(.28,0),(.58,.28),(.60,1))),'v':(.62,L((0,1),(.31,0),(.65,1))),'w':(.86,L((0,1),(.21,0),(.42,.70),(.64,0),(.87,1))),'x':(.60,L((0,1),(.60,0)),L((.60,1),(0,0))),'y':(.60,L((0,1),(.30,.50)),L((.62,1),(.30,.50),(.27,0))),'z':(.58,L((0,1),(.60,1),(0,0),(.62,0))),
'0':(.54,S((.28,1),(.02,.70),(.04,.22),(.27,0),(.52,.25),(.52,.76),(.29,1.01))),'1':(.24,L((0,.80),(.20,1),(.20,0))),'2':(.54,S((0,.80),(.28,1),(.52,.76),(.30,.36),(0,0)),L((0,0),(.56,.01))),'3':(.50,S((.02,.90),(.35,1),(.47,.76),(.18,.54),(.52,.34),(.34,0),(0,.10))),'4':(.60,L((.42,1),(0,.34),(.62,.36)),L((.42,.74),(.41,0))),'5':(.52,L((.52,1),(.06,1),(.03,.58)),S((.03,.58),(.40,.61),(.52,.30),(.30,0),(0,.10))),'6':(.50,S((.48,.96),(.15,.70),(0,.30),(.25,0),(.50,.22),(.30,.50),(.03,.32))),'7':(.52,L((0,1),(.56,1),(.18,0))),'8':(.54,S((.30,.52),(.05,.75),(.28,1),(.50,.76),(.28,.52),(0,.25),(.28,0),(.55,.25),(.30,.53))),'9':(.50,S((.50,.72),(.25,.50),(.02,.75),(.25,1),(.50,.76),(.42,.30),(.28,0))),
"'":(.06,L((.05,1.03),(.02,.82))),'.':(.06,L((.03,.02),(.04,.0))),'/':(.44,L((.45,1.05),(0,-.08)))}
PH=['no way out', "it's here", 'nothing left', 'eyes in the dark', 'turn it off', 'it counts us', 'do not answer', 'little sister', None, 'we found', 'never never', '1972', 'under the under', 'eleven went', 'the other tuesday', 'mother is a door', 'soft', 'where are my hands']
RUNS=[]
def hand(kind,pts,size):
    """The path an arm would really take between those points: corners cut, lines bowed, never quite steady. mm."""
    P=np.array(pts,float)*size
    if kind=='s':
        Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); out=[]
        for i in range(1,len(Q)-2):
            t=np.linspace(0,1,24,endpoint=False)[:,None]; a,b,c,d=Q[i-1:i+3]; out.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t**2+(-a+3*b-3*c+d)*t**3))
        P=np.vstack(out+[P[-1:]])
    seg=np.hypot(*np.diff(P,axis=0).T); s=np.concatenate([[0],np.cumsum(seg)]); n=max(6,int(s[-1]/2)); u=np.linspace(0,s[-1],n); X=np.column_stack([np.interp(u,s,P[:,0]),np.interp(u,s,P[:,1])])
    k=max(1,int(size*.035)); 
    if n>4*k: # corners rounded off by the swing of the arm
        w=np.hanning(2*k+3)[1:-1]; w/=w.sum(); pad=np.vstack([2*X[0]-X[k:0:-1],X,2*X[-1]-X[-2:-k-2:-1]]); X=np.column_stack([np.convolve(pad[:,j],w,'valid') for j in(0,1)])
    t=np.linspace(0,1,len(X)); d=X[-1]-X[0]; m=np.array([-d[1],d[0]]); X=X+m*(rng.normal(0,.035)*np.sin(np.pi*t))[:,None]
    for f in(1.3,2.9,5.3): X=X+rng.normal(0,size*.010/f**.5,(1,2))*np.sin(t[:,None]*np.pi*2*f*max(.4,len(X)*2/size/2)+rng.uniform(0,6.3,(1,2)))
    return X
def spray(paths,W,H,cap,flow,runs):
    """paths in px (y down). Each point leaves a soft round burst; droplets fly wide of it; too much paint runs."""
    D=np.zeros((H,W),np.float32); drops=[]; heavy=[]
    for X,press in paths:
        n=len(X); t=np.arange(n); v=np.hypot(*np.gradient(X,axis=0).T); turn=np.zeros(n)
        if n>8: a=np.unwrap(np.arctan2(*np.gradient(X,axis=0).T)); turn=np.minimum(1,np.abs(np.convolve(np.gradient(a),np.ones(7),'same'))*.9)
        slow=1+.75*turn+rng.uniform(.3,1.1)*np.exp(-t/7)+rng.uniform(.1,.8)*np.exp(-(n-1-t)/6) # it lingers at the start, at corners and where it stops
        far=1+.16*np.sin(t/max(20,n)*rng.uniform(3,8)+rng.uniform(0,6)); r=cap*far; ink=flow*press*slow/far**1.3
        fade=np.ones(n)
        if rng.random()<.45: q=int(rng.integers(4,18)); fade[-q:]=np.linspace(1,rng.uniform(.0,.4),q)[:n] if n>=q else 1 # flicked off the wall
        for i in range(n):
            R=int(r[i]*2.5)+2; x,y=X[i]; x0,x1,y0,y1=max(0,int(x)-R),min(W,int(x)+R+1),max(0,int(y)-R),min(H,int(y)+R+1)
            if x1<=x0 or y1<=y0: continue
            yy,xx=np.ogrid[y0:y1,x0:x1]; q=((xx-x)**2+(yy-y)**2)/r[i]**2; D[y0:y1,x0:x1]+=(ink[i]*fade[i]*(np.exp(-(q*1.15)**1.35)+.035*np.exp(-q*.42)))*2/cap
        k=rng.poisson(ink*fade*1.15); idx=np.repeat(t,k); m=len(idx)
        if m: rad=np.abs(rng.standard_t(2.6,m))*cap*.85+cap*.45; an=rng.uniform(0,6.283,m); drops.append(np.column_stack([X[idx,0]+np.cos(an)*rad,X[idx,1]+np.sin(an)*rad,rng.lognormal(-.35,.55,m)]))
        for i in np.nonzero(slow*press>1.45)[0][::5]: heavy.append((X[i,0],X[i,1],slow[i]*press))
    core=D.copy(); g=rng.poisson(np.minimum(D,6)*7.)/7. # droplets, not a gradient
    g=.55*g+.1125*(np.roll(g,1,0)+np.roll(g,-1,0)+np.roll(g,1,1)+np.roll(g,-1,1)); a=1-np.exp(-1.75*np.maximum(0,.62*g+.38*D))
    dp=np.vstack(drops); 
    for x,y,s in dp:
        R=int(s+1.5); x0,x1,y0,y1=int(x)-R,int(x)+R+1,int(y)-R,int(y)+R+1
        if x0<0 or y0<0 or x1>W or y1>H: continue
        yy,xx=np.ogrid[y0:y1,x0:x1]; c=np.clip(s+.5-np.hypot(xx-x,yy-y),0,1)*min(1,.35+.45*s); a[y0:y1,x0:x1]=np.maximum(a[y0:y1,x0:x1],c)
    rng.shuffle(heavy); made=[]
    for x,y,s in heavy: # runs: narrow, straight down, hard-edged, a bead at the end
        if len(made)>=runs: break
        if any(abs(x-q)<cap*.7 for q in made): continue
        made.append(x); RUNS.append([round(float(x+rng.normal(0,cap*.3))),round(float(y)),round(float(min(420,rng.lognormal(4.35,.75)))),round(float(rng.uniform(2.2,4.4)*min(1.4,cap/14)),1)])
    return np.clip(a,0,1)
def write(text,size,cap,wild,joined=.2):
    """Lay the words out by hand and return the paths, in px."""
    x=0; y=0; out=[]; sl=rng.normal(.04,.10); drift=rng.normal(0,.05); s=size
    for ch in text:
        if ch==' ': x+=size*rng.uniform(.30,.62); y+=rng.normal(0,.07)*size*wild; continue
        w,*st=G[ch]; s=np.clip(s*(1+rng.normal(0,.13)*wild),size*.68,size*1.42); rot=rng.normal(0,.085)*wild+drift; c,q=math.cos(rot),math.sin(rot); sx=rng.uniform(.85,1.18); off=y+rng.normal(0,.055)*size*wild; prev=None
        for kind,p in st:
            X=hand(kind,[(a*sx+rng.normal(0,.022)*wild,b+rng.normal(0,.022)*wild) for a,b in p],s); X=np.column_stack([X[:,0]+sl*X[:,1],X[:,1]]); X=np.column_stack([X[:,0]*c-X[:,1]*q+x,X[:,0]*q+X[:,1]*c+off])
            if prev is not None and rng.random()<joined: d=np.hypot(*(X[0]-prev)); n=max(3,int(d/2)); k=np.linspace(0,1,n)[:,None]; out.append((prev+(X[0]-prev)*k,.22)) # the cap never quite let go
            out.append((X,rng.uniform(.8,1.15))); prev=X[-1]
        x+=(w*sx+rng.uniform(.17,.30))*s; y+=drift*s*.6
    return out
def save(name,a):
    h,w=a.shape[:2]; im=bpy.data.images.new(name,w,h,alpha=False,float_buffer=False); im.colorspace_settings.name='Non-Color'; px=np.ones((h,w,4),np.float32); px[...,:3]=(a if a.ndim==3 else a[...,None])[::-1]; im.pixels.foreach_set(px.ravel()); s=bpy.context.scene; s.render.image_settings.file_format='WEBP'; s.render.image_settings.color_mode='RGB'; s.render.image_settings.quality=82; s.view_settings.view_transform='Raw' if 'Raw' in [v.name for v in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items] else 'Standard'; im.filepath_raw=f'{OUT}/{name}.webp'; im.file_format='WEBP'; im.save(quality=82)
idx=[]
jobs=[(p,rng.uniform(150,215),rng.uniform(9.5,17),rng.uniform(.75,1.3)) for p in PH]+[(d,190,rng.uniform(11,14),.7) for d in '0123456789./0123456789']+[(k,200,c,1.) for k,c in(('#cross',17),('#cross',12),('#cross',21),('#tally',9),('#tally',11),('#arrow',14),('#mist',34),('#mist',44))]
MORE=len(jobs); jobs+=[('13 minutes',200,13.5,.95),('alex',205,14.5,1.1)] # later additions go last, so that nothing before them is painted differently
for n,(text,size,cap,wild) in enumerate(jobs[:FEW]):
    if n==MORE: was=rng.bit_generator.state
    if text is None: rng.bit_generator.state={'bit_generator':'PCG64','state':{'state':59731689647816467907743716825328978894,'inc':150372171268097763813131418185455791239},'has_uint32':1,'uinteger':726239127}; continue # a retired phrase; go on from where it left off, so the rest come out as they were
    long_=len(text)>9; size=size*(.72 if long_ else 1); cap*=.82 if long_ else 1
    if text[0]=='#': # not words
        if text=='#cross': k=int(rng.integers(5,9)); P=[(hand('s',[((q%2)*rng.uniform(2.6,3.6)+rng.normal(0,.12),rng.uniform(0,.9)) for q in range(k)],size),1.)]
        elif text=='#tally': P=[]; [P.extend([(hand('l',[(g_*1.05+q*.17+rng.normal(0,.02),rng.uniform(.5,.62)),(g_*1.05+q*.17+rng.normal(0,.03),rng.uniform(-.05,.05))],size),1.) for q in range(4)]+([(hand('l',[(g_*1.05-.12,.12),(g_*1.05+.68,.50)],size),1.)] if g_<3 else [])) for g_ in range(4)]
        elif text=='#arrow': P=[(hand('l',[(0,0),(2.4,.12)],size),1.),(hand('l',[(1.95,.50),(2.45,.12),(1.9,-.28)],size),1.)]
        else: P=[(hand('s',[(rng.uniform(0,2.5),rng.uniform(0,1)) for _ in range(5)],size),.22)] # just the can, held too far away
    elif len(text)==1: P=write(text,size,cap,wild,0)
    else:
        words=text.split(' '); rows=[text]
        if len(text)>12: k=len(words)//2 if len(words)>2 else 1; rows=[' '.join(words[:k]),' '.join(words[k:])]
        P=[]; yo=0
        for row in rows: xo=rng.uniform(0,size*.8) if yo else 0; P+=[(X+np.array([xo,yo]),p) for X,p in write(row,size,cap,wild)]; yo-=size*rng.uniform(1.12,1.38)
    al=np.vstack([X for X,_ in P]); mn=al.min(0); mx=al.max(0); m=int(cap*4.2); foot=0; RUNS.clear(); W_=int(mx[0]-mn[0])+2*m; H_=int(mx[1]-mn[1])+2*m+foot; pp=[(np.column_stack([X[:,0]-mn[0]+m,mx[1]-X[:,1]+m]),p) for X,p in P]
    if text=='.' : pp=[(np.repeat(X[:1],9,0)+rng.normal(0,1,(9,2)),1.3) for X,_ in pp]
    a=spray(pp,W_,H_,cap,rng.uniform(.62,.95),int(rng.integers(2,6)) if len(text)>1 else int(rng.random()<.35)); nm=f'g{n:02d}'
    if text=='1972': continue # painted but not kept, so that the ones after it come out as they were
    save(nm,a); idx.append({'f':nm,'t':text,'w':W_,'h':H_,'m':m,'runs':[list(q) for q in RUNS]})
    cu=bpy.data.curves.new(text,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=cap/1000
    for X,_ in P: sp=cu.splines.new('POLY'); sp.points.add(len(X)-1); sp.points.foreach_set('co',np.column_stack([X/1000,np.zeros(len(X)),np.ones(len(X))]).ravel())
    ob=bpy.data.objects.new(text,cu); bpy.context.scene.collection.objects.link(ob); ob.rotation_euler.x=math.pi/2; ob.location=((n%4)*1.8,0,-(n//4)*.7)
# ---------- the plaster it was sprayed on, 1 px = 1 mm: trowelled, cracked, coming away
if FEW>100:
    rng.bit_generator.state=was
    W,H=2048,1864
    def vnoise(f,o=4,sx=1.,sy=1.):
        out=np.zeros((H,W),np.float32); amp=1.; tot=0
        for k in range(o):
            nx,ny=int(W/f*sx*2**k)+3,int(H/f*sy*2**k)+3; g=rng.random((ny,nx)).astype(np.float32); X=np.linspace(0,nx-2.001,W); Y=np.linspace(0,ny-2.001,H); x0=X.astype(int); y0=Y.astype(int); u=X-x0; v=Y-y0; u=u*u*(3-2*u); v=(v*v*(3-2*v))[:,None]; out+=amp*((g[np.ix_(y0,x0)]*(1-u)+g[np.ix_(y0,x0+1)]*u)*(1-v)+(g[np.ix_(y0+1,x0)]*(1-u)+g[np.ix_(y0+1,x0+1)]*u)*v); tot+=amp; amp*=.5
        return out/tot
    ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); fine=vnoise(9,3); mid=vnoise(70,4); big=vnoise(520,3); trowel=vnoise(240,4,.35,2.6)
    wx=(vnoise(160,3)-.5)*150; wy=(vnoise(160,3)-.5)*150; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); pts=rng.uniform((0,0),(W,H),(15,2)); d1=np.full((H,W),1e9,np.float32); d2=d1.copy()
    for p in pts: d=np.hypot(xx+wx-p[0],yy+wy-p[1]); d2=np.where(d<d1,d1,np.minimum(d2,d)); d1=np.minimum(d1,d)
    crack=np.exp(-((d2-d1)/3.2)**2)*ss(.42,.60,vnoise(330,3)); edge=np.minimum.reduce([xx,yy,W-xx,H-yy]); lost=ss(.0,.035,vnoise(300,5)-.665+.16*np.exp(-edge/70)); lip=np.clip(lost*(1-lost)*4,0,1); pits=ss(.80,.88,vnoise(16,2))
    h=.9*trowel+.55*mid+.16*fine+.5*big-.9*crack-.35*pits-1.5*lost+lost*.8*vnoise(34,4); catch=np.clip((1-crack)*(1-.75*pits)*(1-.96*lost)*(.80+.30*ss(.30,.52,fine*.55+mid*.45)),0,1)
    damp=ss(.50,.74,big+.25*(yy/H)-.10); base=np.array([.43,.395,.345]); c=base*(.80+.36*mid+.10*fine)[...,None]; c=c*(1-.42*damp[...,None])*np.array([1,1,1]); rust=ss(.62,.85,vnoise(90,4,3.,.22))*ss(.45,.7,vnoise(400,2)); c=c*(1-.55*rust[...,None])+np.array([.24,.115,.05])*.55*rust[...,None]; mould=ss(.60,.75,vnoise(120,5)+.12*(yy/H)); c=c*(1-.38*mould[...,None])+np.array([.085,.082,.062])*.38*mould[...,None]; c=c*(1-.8*crack[...,None]); c=c*(1-lost[...,None])+np.array([.20,.17,.14])*(.55+.8*vnoise(34,4))[...,None]*lost[...,None]; c*=(1-.35*lip)[...,None]
    gy,gx=np.gradient(h*13.); N=np.dstack([-gx,gy,np.ones_like(gx)]); N/=np.linalg.norm(N,axis=2,keepdims=True); save('plaster_col',np.clip(c,0,1)); save('plaster_nor',N*.5+.5); save('plaster_catch',catch.astype(np.float32))
json.dump(idx,open(f'{OUT}/graffiti.json','w')); bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/graffiti.blend',compress=True); print('GRAFFITI OK',len(idx),sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT))//1024,'KB')
