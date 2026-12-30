"""Seamless textures made from noise (no downloads). blender -b --python textures.py -- <outdir>"""
import bpy, sys, numpy as np
OUT=sys.argv[sys.argv.index('--')+1]; N=1024; rng=np.random.default_rng(7)
fy,fx=np.meshgrid(np.fft.fftfreq(N)*N,np.fft.fftfreq(N)*N,indexing='ij')
def fbm(beta=1.6,lo=1,hi=512,sx=1.0,sy=1.0):
    f=np.hypot(fx*sx,fy*sy); a=np.where((f>=lo)&(f<=hi),1/np.maximum(f,1)**beta,0)
    n=np.fft.ifft2(np.fft.fft2(rng.standard_normal((N,N)))*a).real
    return (n-n.mean())/n.std()
def n01(a,lo=2,hi=98):
    p,q=np.percentile(a,[lo,hi]); return np.clip((a-p)/(q-p),0,1)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
V,U=np.meshgrid((np.arange(N)+.5)/N,(np.arange(N)+.5)/N,indexing='ij')
def voro(k,warp=0.0,asp=1.0):
    kx,ky=k,max(1,int(k*asp)); jx=rng.random((ky,kx)); jy=rng.random((ky,kx)); tilt=rng.standard_normal((ky,kx,3))
    x=(U+warp*fbm(2.2,1,24)*.01)*kx; y=(V+warp*fbm(2.2,1,24)*.01)*ky
    ix=np.floor(x).astype(int); iy=np.floor(y).astype(int); f1=np.full((N,N),9.); f2=f1.copy(); pl=np.zeros((N,N))
    for dy in(-1,0,1):
        for dx in(-1,0,1):
            cx=ix+dx; cy=iy+dy; a=cx%kx; b=cy%ky
            ox=x-(cx+jx[b,a]); oy=y-(cy+jy[b,a]); d=np.hypot(ox,oy)
            t=tilt[b,a]; p=t[...,0]*ox+t[...,1]*oy+t[...,2]*.5
            near=d<f1; f2=np.where(near,f1,np.minimum(f2,d)); pl=np.where(near,p,pl); f1=np.minimum(f1,d)
    return f1,f2-f1,pl
def normal(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s
    n=np.dstack([-dx,-dy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
def mix(a,b,t): return a+(b-a)*t[...,None]
C=lambda *c:np.broadcast_to(np.array(c,float),(N,N,3))
def save(name,a):
    im=bpy.data.images.new(name,N,N,alpha=False); im.colorspace_settings.name='Non-Color'
    px=np.ones((N,N,4),np.float32); px[...,:3]=np.clip(a,0,1); im.pixels.foreach_set(px.ravel())
    im.filepath_raw=f'{OUT}/{name}.jpg'; im.file_format='JPEG'; im.save(quality=93)
def out(name,alb,h,ns,rough,metal=None):
    save(name+'_color',alb); save(name+'_normal',normal(h,ns))
    save(name+'_orm',np.dstack([np.clip(.55+.45*n01(h),0,1),rough,np.zeros((N,N)) if metal is None else metal]))
# rock: broken facets, bedding, sparse natural cracks, grit
_,_,p1=voro(6,5,1.7); _,_,p2=voro(15,4,1.5); _,_,p3=voro(34,3,1.3); b=fbm(1.75); g=fbm(.9,40,400); bed=fbm(1.5,2,120,5,1)
mask=ss(.2,1.2,fbm(1.8,1,12)); crack=(1-ss(0,.045,np.abs(fbm(2.3,2,40))))*mask; hair=(1-ss(0,.03,np.abs(fbm(1.8,5,160))))*ss(.0,1.,fbm(1.8,1,16))
h=.17*p1+.13*p2+.06*p3+.15*b+.045*fbm(1.2,12,300)+.02*g-.13*crack-.02*hair
t=n01(fbm(1.9)); pale=ss(.66,.95,n01(fbm(1.4,3,260))); brown=ss(.5,.9,n01(fbm(1.8,1,60)))
a=mix(C(.42,.41,.41),C(.66,.64,.61),t); a=mix(a,C(.55,.46,.36),brown*.55); a=mix(a,C(.86,.85,.82),pale*.6); a=a*(.78+.34*n01(g))[...,None]*(.62+.48*n01(h))[...,None]*(1-.45*crack-.07*hair)[...,None]
out('rock',a,h,9,np.clip(.38+.45*n01(fbm(1.8))+.12*n01(g)-.1,.22,.95))
# mud floor: grit and half-buried stones
f,e,p=voro(26,1); s=ss(.36,.12,f)*(rng.random()+.2); f3,_,_=voro(70,1); s3=ss(.33,.1,f3)*ss(.4,.8,n01(fbm(1.5,2,30)))
h=.20*fbm(1.7)+.26*s+.13*s3+.03*g; a=mix(C(.30,.265,.225),C(.50,.45,.385),n01(fbm(1.5))); a=mix(a,C(.52,.50,.47),np.clip(s*.5+s3*.4,0,1)); a=a*(.8+.3*n01(g))[...,None]
out('mud',a,h,9,np.clip(.35+.55*n01(fbm(1.9)),.25,.95))
# old timber: grain along V, splits, grey weathering
gr=fbm(1.1,1,512,1,22); gl=fbm(1.6,1,200,1,9); sp=ss(1.9,3.0,fbm(1.2,3,200,1,34)); 
fine=fbm(.8,1,400,1,16); sp=np.maximum(sp,.7*ss(1.5,2.4,fbm(1.0,3,300,1,26))); h=.13*gr+.12*gl+.05*fine-.5*sp; a=mix(C(.17,.135,.105),C(.40,.345,.285),n01(gr*.6+fine*.6)); a=mix(a,C(.42,.41,.385),n01(gl)*.45); a=mix(a,C(.13,.115,.095),ss(.3,1.5,fbm(1.6,1,40))*.75); a=mix(a,C(.50,.49,.45),ss(1.2,2.2,fbm(1.2,3,120))*.5); a=a*(1-.7*sp)[...,None]
out('timber',a,h,6,np.clip(.68+.25*n01(gr),0,1))
# rust: dark scale flaking off orange bloom
m=fbm(1.5); bl=ss(-.15,.35,m+.25*fbm(.9,30,400)); pit=ss(.9,1.9,fbm(1.0,20,300)); 
h=.10*(1-bl)+.05*fbm(1.0,8,500)-.14*pit; a=mix(C(.17,.125,.11),C(.25,.18,.145),n01(fbm(1.4))); o=mix(C(.30,.185,.115),C(.46,.31,.19),n01(fbm(1.3))); a=mix(a,o,bl*.9); a=mix(a,C(.56,.29,.10),ss(1.0,2.2,fbm(1.6))*.75); a=mix(a,C(.52,.46,.38),ss(1.1,2.0,fbm(1.4))*.7)
out('rust',a*(.8+.3*n01(g))[...,None],h,8,np.clip(.55+.38*bl,0,1))
print('TEXTURES OK')
