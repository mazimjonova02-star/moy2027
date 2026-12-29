"""Правая рука принца для мира от первого лица (m/world.js): кисть, рукав, манжета. Вперёд +y, вверх +z, большой палец к -x."""
import numpy as np
from sdf import *
from prince import srgb
def build(h=.03):
    g=G((-1.0,-3.2,-.9),(1.0,1.6,.8),h); X,Y,Z=g.X,g.Y,g.Z
    # ладонь: две сплюснутые капсулы, к пальцам шире
    f=g.cap((.0,-.75,0),(0,-.15,0),.25,.27); f=un(f,g.ell((.03,.12,-.01),(.43,.50,.19)),.16)
    f=un(f,g.ell((-.25,-.02,-.10),(.22,.36,.17)),.12)
    #        x у основания, длина, радиус, разворот
    for x,l,r,a in((-.29,.74,.112,-.10),(-.075,.84,.116,-.02),(.14,.78,.111,.05),(.335,.60,.097,.13)):
        y0=.42-abs(x+.05)*.22; d=lambda s,z:(x+a*s,y0+s,z)
        f=un(f,g.chain([d(-.12,.0),d(l*.42,.045),d(l*.76,-.03),d(l*.98,-.17)],[r*1.05,r,r*.93,r*.80],.05),.055)
        f=un(f,g.ell(d(l*.42,.06),(r*.98,r*1.0,r*.96)),.06)          # сустав
        f=un(f,g.ell(d(-.03,.075),(r*1.05,r*1.2,r*.85)),.09)          # костяшка
    f=un(f,g.chain([(-.24,-.16,-.06),(-.50,.10,-.13),(-.60,.38,-.15),(-.58,.60,-.19)],[.17,.145,.122,.10],.05),.13)
    tips=[(-.29-.074*.95,.42-.24*.22+.74*.95),(-.075-.0168,.42-.025*.22+.84*.95),(.14+.039,.42-.19*.22+.78*.95),(.335+.078,.42-.385*.22+.6*.95),(-.58,.60)]
    def skin(v):
        c=np.tile(srgb('#f3c3a0'),(len(v),1)); k=np.zeros(len(v))
        for x,y in tips: k=np.maximum(k,np.exp(-((v[:,0]-x)**2+(v[:,1]-y)**2)/.022))
        kn=np.exp(-((v[:,1]-.40)**2)/.012)*(v[:,2]>.05)*.45
        k=np.maximum(k*.75,kn); c=c*(1-k)[:,None]+srgb('#ea9a84')*k[:,None]
        n=np.zeros(len(v))                                              # ногти: светлые овалы сверху
        for x,y in tips[:4]: n=np.maximum(n,ss(1,.7,np.sqrt(((v[:,0]-x)/.066)**2+((v[:,1]-y+.02)/.085)**2))*(v[:,2]>-.12))
        return c*(1-n*.8)[:,None]+srgb('#ffe3d6')*(n*.8)[:,None]
    hand=to_obj('hnd',g,np.maximum(f,-(Y+1.0)),skin,None,2)
    # рукав: мягкие складки, манжета отворотом, золотой кант
    th=np.arctan2(Z,X); r=np.sqrt((X/1.03)**2+(Z/.95)**2); t=np.clip((-.62-Y)/2.6,0,1)
    fold=.028*np.sin(Y*7+np.sin(th*2)*1.4)*ss(-1.1,-1.8,Y)+.018*np.sin(Y*13+th*3)*ss(-1.0,-1.6,Y)
    sl=np.maximum(np.abs(r-(.40+.20*t+fold))-.035,np.maximum(Y+1.0,-(Y+3.1)))
    col=lambda v:np.where((v[:,1]>-1.02)[:,None],srgb('#8f2f3c'),srgb('#1f8287'))
    s1=to_obj('slv',g,sl,lambda v:np.tile(srgb('#1f8287'),(len(v),1)),None,2)
    cf=np.maximum(np.abs(r-(.455+.03*ss(-.62,-1.12,Y)*0+.02*ss(-1.1,-.62,Y)))-.055,np.abs(Y+.87)-.25)-.012
    s2=to_obj('cuf',g,cf,lambda v:np.tile(srgb('#93303e'),(len(v),1)),None,1)
    tr=np.maximum(np.abs(r-.535)-.03,np.abs(Y+.70)-.035)-.012
    s3=to_obj('trm',g,tr,lambda v:np.tile(srgb('#f3c14d'),(len(v),1)),None,1)
    return hand,s1,s2,s3
