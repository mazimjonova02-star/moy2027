"""python pack.py <папка с рендерами> — обрезает, сжимает и раскладывает картинки сайта."""
import sys,os
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np
src=sys.argv[1]; R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'); O=lambda n:Image.open(os.path.join(src,n+'.png')).convert('RGBA'); W=os.path.join(R,'assets/worlds/prince')
def crop(im):
    a=np.array(im)[...,3]>10; y=np.where(a.any(1))[0]; x=np.where(a.any(0))[0]; return im.crop((x[0],y[0],x[-1]+1,y[-1]+1))
def cut(n,to,h):
    im=crop(O(n)); im=ImageEnhance.Brightness(im).enhance(1.3 if n=='rose' else 1.06); im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS); p=os.path.join(W,to); im.save(p,quality=84,method=6,alpha_quality=88); print(to,im.size,os.path.getsize(p))
def night(w,h,top=(14,20,52),bot=(74,60,120)):
    t=np.linspace(0,1,h)[:,None,None]**1.3; a=np.array(top)*(1-t)+np.array(bot)*t; return Image.fromarray(np.broadcast_to(a,(h,w,3)).round().astype(np.uint8)).convert('RGBA')
def stars(im,n,seed,ymax=1.0,big=3):
    r=np.random.default_rng(seed); w,h=im.size; k=4; L=Image.new('RGBA',(w*2,h*2)); d=ImageDraw.Draw(L)
    for i in range(n):
        x,y=r.random()*w*2,r.random()*h*2*ymax; q=(.5+r.random()**4*2.2)*w/500; d.ellipse((x-q,y-q,x+q,y+q),fill=(255,236 if i%3 else 214,200 if i%3 else 130,int(110+r.random()*145)))
    im.alpha_composite(L.resize((w,h),Image.LANCZOS)); return im
def glow(im,x,y,rad,col,a):
    w,h=im.size; yy,xx=np.mgrid[0:h:4,0:w:4]; g=np.clip(1-np.hypot(xx-x,yy-y)/rad,0,1)**2*a; G=Image.fromarray((g*255).astype(np.uint8)).resize((w,h),Image.BICUBIC); L=Image.new('RGBA',(w,h),col+(0,)); L.putalpha(G); im.alpha_composite(L); return im
if os.path.exists(os.path.join(src,'prince.png')): cut('prince','characters/prince.webp',560)
if os.path.exists(os.path.join(src,'fox.png')): cut('fox','characters/fox.webp',400)
if os.path.exists(os.path.join(src,'rose.png')): cut('rose','decorations/rose-dome.webp',360)
if os.path.exists(os.path.join(src,'scene.png')):
    s=O('scene'); w,h=s.size; b=glow(stars(night(w,h),150,4,.8),w*.27,h*.24,h*.5,(255,226,160),.35); d=ImageDraw.Draw(b)
    m=Image.new('RGBA',(400,400)); q=ImageDraw.Draw(m); q.ellipse((8,8,392,392),fill=(250,230,184,255)); [q.ellipse((x-r,y-r,x+r,y+r),fill=(232,206,152,255)) for x,y,r in((130,140,44),(250,100,26),(270,250,56),(130,280,30),(200,200,16))]; r=int(h*.13); m=m.filter(ImageFilter.GaussianBlur(5)).resize((r,r),Image.LANCZOS); b.alpha_composite(m,(int(w*.27-r/2),int(h*.24-r/2)))
    b.alpha_composite(s); p=os.path.join(W,'stickers/scene.webp'); b.convert('RGB').save(p,quality=80,method=6); print('scene',b.size,os.path.getsize(p))
if os.path.exists(os.path.join(src,'icon.png')):
    s=O('icon'); n=s.width; b=glow(stars(night(n,n,(16,24,66),(66,56,128)),46,9,.75,4),n*.5,n*.42,n*.62,(255,214,130),.38); b.alpha_composite(s); b=b.convert('RGB')
    for f,k in(('icon-512.png',512),('icon-192.png',192),('apple-touch-icon.png',180)): b.resize((k,k),Image.LANCZOS).save(os.path.join(R,f),optimize=True); print(f,os.path.getsize(os.path.join(R,f)))
    # на вкладке видно только лицо: берём крупнее, скругляем углы
    x0,y0,x1,y1=[int(v*n) for v in (.10,.05,.86,.81)]; c=b.crop((x0,y0,x1,y1))
    for f,k in(('favicon-32.png',32),('favicon-96.png',96)):
        i=c.resize((k*4,k*4),Image.LANCZOS).convert('RGBA'); m=Image.new('L',i.size); ImageDraw.Draw(m).rounded_rectangle((0,0,k*4-1,k*4-1),k*.9,fill=255); i.putalpha(m); i=i.resize((k,k),Image.LANCZOS)
        if k==32: i=i.filter(ImageFilter.UnsharpMask(.8,70,0))
        i.save(os.path.join(R,f)); print(f,os.path.getsize(os.path.join(R,f)))
    i.resize((48,48),Image.LANCZOS).save(os.path.join(R,'favicon.ico'),sizes=[(16,16),(32,32),(48,48)])
