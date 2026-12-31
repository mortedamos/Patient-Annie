"""Her hands, pressed on a wall the way a small child stamps with paint: a flower, a row counted out until the paint is gone, some just for the feel of it.
Run with the Python that comes with Blender: python -I handprints.py <out.webp>    Finger lengths come from hand() in stalker.py. 1 px = 1.1 mm; what is painted is the alpha."""
import numpy as np, subprocess, sys, math
K=.9; W,H=int(1880*K),int(1300*K); rng=np.random.default_rng(1879)
def lattice(shape,cell):
    h,w=shape; gy,gx=int(h/cell)+3,int(w/cell)+3; g=rng.random((gy,gx)); y=np.arange(h)/cell; x=np.arange(w)/cell; i=y.astype(int); j=x.astype(int); u=y-i; v=x-j; u=(u*u*(3-2*u))[:,None]; v=(v*v*(3-2*v))[None]
    return (g[i][:,j]*(1-u)+g[i+1][:,j]*u)*(1-v)+(g[i][:,j+1]*(1-u)+g[i+1][:,j+1]*u)*v
def noise(shape,cell): return .6*lattice(shape,cell)+.4*lattice(shape,cell/2.3)
S=2; N=int(420*K*S); yy,xx=np.mgrid[0:N,0:N]; PX0=(xx-N/2)/(K*S); PY0=(N*.80-yy)/(K*S); PX,PY=PX0,PY0 # mm, wrist at the origin, fingers up
def cap(a,b,ra,rb): # how deep inside a tapering stroke, 0 at its edge
    a=np.array(a,float); d=np.array(b,float)-a; t=np.clip(((PX-a[0])*d[0]+(PY-a[1])*d[1])/max(d@d,1e-6),0,1); return (ra+(rb-ra)*t)-np.hypot(PX-a[0]-d[0]*t,PY-a[1]-d[1]*t)
def ell(c,r): return (1-np.hypot((PX-c[0])/r[0],(PY-c[1])/r[1]))*min(r)
def press(d,soft): return np.clip(d/soft+.5,0,1)
def stamp(side,wet,spread=1.,drag=0.):
    """One hand. side: -1 left, 1 right. wet: 1 fresh from the bucket, 0 nearly dry. Returns coverage on a K px/mm grid."""
    global PX,PY; PX=PX0+7*(lattice(PX0.shape,22*S)-.5)+2.6*(lattice(PX0.shape,6*S)-.5); PY=PY0+7*(lattice(PX0.shape,24*S)-.5)+2.6*(lattice(PX0.shape,5*S)-.5) # skin gives, and the wall is not flat
    palm=np.maximum.reduce([ell((0,38),(36,37)),ell((-14,57),(22,17)),ell((15,56),(21,16)),ell((20,26),(18,30)),ell((-19,24),(18,27))]); a=press(palm,6); a*=1-.80*press(ell((3,33),(13,20)),13)*(1.25-wet) # the hollow of it
    claws=np.zeros_like(a); LEN=(131,151,143,111)
    for i in range(4): # three pads and a point; the creases between them hardly touch
        x=-30+20*i; th=math.radians((-13+8.6*i)*spread+rng.normal(0,2.2)); p=np.array([x*1.05,62.]); r=9.4
        for k in range(3):
            L=LEN[i]*(.40,.33,.27)[k]; th+=math.radians(rng.normal(0,2.6)); q=p+np.array([math.sin(th),math.cos(th)])*L; f=np.array([math.sin(th),math.cos(th)]); m=p+f*L*.52; c_=1-np.hypot(*(np.array([((PX-m[0])*f[1]-(PY-m[1])*f[0])/(r*1.10),((PX-m[0])*f[0]+(PY-m[1])*f[1])/(L*.56)]))); a=np.maximum(a,press(c_*r,4)*rng.uniform(.82,1)); a=np.maximum(a,press(cap(p,q,r*.70,r*.62),4)*(.25+.6*wet)); p=q; r*=.84
        a=np.maximum(a,press(ell(p-f*3,(r*1.12,r*1.5)),3)); n=p+f*rng.uniform(20,31)+np.array([rng.normal(0,2),0]); claws=np.maximum(claws,press(cap(p+f*4,n,2.5,.5),1.3)*rng.uniform(.55,1))
    p=np.array([-29.,16.]); r=10.
    for L,t in((48,-52),(44,-34),(33,-22)): t=math.radians(t+rng.normal(0,3)); f=np.array([math.sin(t),math.cos(t)]); q=p+f*L; a=np.maximum(a,press(cap(p,q,r,r*.85),4)*.92); p=q; r*=.84
    claws=np.maximum(claws,press(cap(p,p+f*24,2.4,.5),1.3)*.85); a=np.maximum(a,claws)
    grain=noise(a.shape,7*S); blot=noise(a.shape,34*S); a=a*np.clip((wet*.95+.30-.62*grain-.50*blot)*4.2,0,1)
    if drag: # pulled down the wall a little before it was lifted: five streaks
        st=np.zeros_like(a); src=a*(PY>95); n=int(drag*K*S); long=.35+.65*lattice((1,a.shape[1]),9*S)[0]; thin=np.clip(1.7*lattice((1,a.shape[1]),2.2*S)[0]-.35,0,1)
        for s in range(3*S,n,2*S): st[s:]=np.maximum(st[s:],src[:-s]*(np.clip(1-s/(n*long),0,1)**.8*thin*.75))
        a=np.maximum(a,st*np.clip(1.35-.9*lattice(a.shape,9*S),0,1))
    if side<0: a=a[:,::-1]
    return a
A=np.zeros((H,W)); 
def put(a,x,y,deg,size=1.):
    """x, y: the middle of the palm, mm from the top left. deg: which way the fingers point, clockwise from straight up."""
    c,s=math.cos(math.radians(deg)),math.sin(math.radians(deg)); X,Y=x*K,y*K; R=int(330*K*size); x0,x1,y0,y1=max(0,int(X)-R),min(W,int(X)+R),max(0,int(Y)-R),min(H,int(Y)+R); v,u=np.mgrid[y0:y1,x0:x1]; u=(u-X)/size; v=(v-Y)/size
    sx=(u*c+v*s)*S+N/2; sy=(-u*s+v*c)*S+N*.80-40*K*S; i=np.clip(sy,0,N-2); j=np.clip(sx,0,N-2); ok=(sx>0)&(sx<N-2)&(sy>0)&(sy<N-2); i0=i.astype(int); j0=j.astype(int); fy=i-i0; fx=j-j0
    b=(a[i0,j0]*(1-fx)+a[i0,j0+1]*fx)*(1-fy)+(a[i0+1,j0]*(1-fx)+a[i0+1,j0+1]*fx)*fy; b=b*ok; A[y0:y1,x0:x1]=1-(1-A[y0:y1,x0:x1])*(1-b*.93)
# a flower: she has found out that they make one
fx,fy=560,520
for k in range(7): d=k*360/7+rng.normal(0,6); r=112+rng.normal(0,9); put(stamp(1 if k%2 else -1,1.0-.06*k,rng.uniform(.8,1.1)),fx+math.sin(math.radians(d))*r,fy-math.cos(math.radians(d))*r,d+rng.normal(0,5))
yy2,xx2=np.mgrid[0:H,0:W]; X2,Y2=xx2/K,yy2/K
def dab(x,y,r,k=1.):
    R=int(r*K*1.6)+3; x0,x1,y0,y1=max(0,int(x*K)-R),min(W,int(x*K)+R),max(0,int(y*K)-R),min(H,int(y*K)+R); w=(slice(y0,y1),slice(x0,x1)); q=np.hypot(X2[w]-x,(Y2[w]-y)*rng.uniform(.75,1)); A[w]=np.maximum(A[w],np.clip((r-q)/3+.5,0,1)*k*np.clip(1.5-1.0*GR[w],0,1))
GR=noise((H,W),6*K)
for _ in range(22): dab(fx+rng.normal(0,20),fy+rng.normal(0,20),rng.uniform(8,11))
for t in np.linspace(0,1,170): dab(fx+18*math.sin(t*3)+rng.normal(0,1.5),fy+255+t*380,9*(1-.35*t)*rng.uniform(.93,1.07),.9-.45*t) # its stem, one finger
# a row, the same hand over and over until there is nothing left on it
for k in range(5): put(stamp(1,1.0-.19*k,rng.uniform(.75,1.)),1030+k*172+rng.normal(0,10),900+rng.normal(0,20)-10*k,rng.normal(4,5))
# and because it felt nice
put(stamp(-1,.95,1.15,190),1180,430,-9); put(stamp(1,.9,1.15,230),1400,405,12); put(stamp(-1,.55),1650,600,24); put(stamp(1,.5),180,1010,-28)
for i in range(6): dab(1500+i*52+rng.normal(0,6),190+rng.normal(0,9),rng.uniform(7,9),.85-.07*i)
m=60*K; e=np.minimum.reduce([xx2,W-1-xx2,yy2,H-1-yy2]); A*=np.clip(e/m,0,1)
tone=noise((H,W),60*K)[...,None]; thick=np.clip(A,0,1)[...,None]; C=np.array([92,30,17.])*(1-tone)+np.array([52,17,12.])*tone; C=C*(1.12-.42*thick)
img=np.dstack([C,np.clip(A,0,1)*255*.94]).clip(0,255).astype(np.uint8)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',f'{W}x{H}','-i','-','-c:v','libwebp','-quality','82',sys.argv[1]],input=img.tobytes(),check=True); print('size',W,H)
