"""Colour-match the scanned sets into textures/final. blender -b --python compose.py -- <texturesDir>"""
import bpy, sys, numpy as np
T=sys.argv[sys.argv.index('--')+1]
def load(f):
    im=bpy.data.images.load(f'{T}/scanned/{f}' if '_2k' in f else f'{T}/{f}'); im.colorspace_settings.name='Non-Color'; w,h=im.size; a=np.empty(w*h*4,np.float32); im.pixels.foreach_get(a); a=a.reshape(h,w,4)[...,:3]; bpy.data.images.remove(im)
    return a if w==2048 else np.repeat(np.repeat(a,2048//w,0),2048//w,1)
def save(n,a):
    im=bpy.data.images.new(n,2048,2048,alpha=False); im.colorspace_settings.name='Non-Color'; p=np.ones((2048,2048,4),np.float32); p[...,:3]=np.clip(a,0,1); im.pixels.foreach_set(p.ravel()); im.filepath_raw=f'{T}/final/{n}.jpg'; im.file_format='JPEG'; im.save(quality=92); bpy.data.images.remove(im)
def grade(a,sat,mean,con=1.,tint=(1,1,1)):
    l=a@np.array([.3,.59,.11],np.float32); m=l.mean(); a=l[...,None]+(a-l[...,None])*sat; return ((a-m)*con*mean/m+mean)*np.array(tint,np.float32)
def orm(a,lo,hi): a=a.copy(); r=a[...,1]; p,q=np.percentile(r,[2,98]); a[...,1]=lo+(hi-lo)*np.clip((r-p)/max(q-p,1e-4),0,1); a[...,2]=0; return a
for s,o,g,r in(('rock_face_03','rock',(.32,.56,1.2,(.99,1,1.01)),(.36,.92)),('dark_rock_02','rockdark',(.45,.46,1.15,(.98,1,1.03)),(.24,.75)),('rough_wood','timber',(.9,.36,1.1,(1.03,1,.94)),(.6,.95)),('brown_mud_03','mud',(.9,.37,1.1,(1.05,1,.93)),(.30,.92))):
    save(o+'_color',grade(load(s+'_diff_2k.jpg'),*g)); save(o+'_normal',load(s+'_nor_gl_2k.jpg')); save(o+'_orm',orm(load(s+'_arm_2k.jpg'),*r))
sc=load('rust_coarse_01_diff_2k.jpg'); my=load('rust_color.jpg'); mo=load('rust_orm.jpg'); so=load('rust_coarse_01_arm_2k.jpg')
l=my.mean(2); m=np.clip((.34-l)/.14,0,1)[...,None]; pale=np.clip((l-.46)/.1,0,1)[...,None]*.6
c=grade(sc,.8,.33,1.25)*(1-m)+(my*.75+grade(sc,.5,.2)*.35)*m; c=c*(1-pale)+my*pale; save('rust_color',c)
n1=load('rust_coarse_01_nor_gl_2k.jpg')*2-1; n2=load('rust_normal.jpg')*2-1; n=np.dstack([n1[...,0]+n2[...,0]*.8,n1[...,1]+n2[...,1]*.8,n1[...,2]*n2[...,2]]); n/=np.linalg.norm(n,axis=2,keepdims=True); save('rust_normal',n*.5+.5)
save('rust_orm',np.dstack([so[...,0]*(.6+.4*mo[...,0]),np.clip(.62+.33*(1-m[...,0])-.12*m[...,0]+.2*(so[...,1]-so[...,1].mean()),.3,.97),np.zeros((2048,2048))]))
print('COMPOSE OK')
