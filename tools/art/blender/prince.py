"""Маленький принц в 3D. Лицом к -Y, рост ~7.6, ступни в z=0. build(pose) собирает его в сцене Blender."""
import numpy as np, bpy
from sdf import *
rng=np.random.default_rng(27)
def srgb(h): c=A([int(h[i:i+2],16)/255 for i in (1,3,5)]); return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
def lin(h): return (*srgb(h),1)
def mat(name,color=None,rough=.6,vcol=False,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; N=m.node_tree; b=N.nodes['Principled BSDF']
    if color: b.inputs['Base Color'].default_value=lin(color)
    b.inputs['Roughness'].default_value=rough
    for q,v in k.items(): b.inputs[q.replace('_',' ')].default_value=v
    if vcol:
        a=N.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'; N.links.new(a.outputs[0],b.inputs['Base Color'])
    return m
def bump(m,kind,scale,strength,dist=.02,coord='Object'):
    N=m.node_tree; t=N.nodes.new('ShaderNodeTexCoord'); x=N.nodes.new(kind)
    if 'Scale' in x.inputs: x.inputs['Scale'].default_value=scale
    if 'Detail' in x.inputs: x.inputs['Detail'].default_value=6
    N.links.new(t.outputs[coord],x.inputs['Vector']); b=N.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=strength; b.inputs['Distance'].default_value=dist
    N.links.new(x.outputs[0],b.inputs['Height']); N.links.new(b.outputs[0],N.nodes['Principled BSDF'].inputs['Normal']); return x
EYE=A([.365,-.60,6.13]); ER=.285
def head(h=.02):
    g=G((-1.25,-1.4,4.4),(1.25,1.3,7.5),h); X,Y,Z=g.X,g.Y,g.Z; ax=np.abs(X); s=np.sign(X)
    f=g.ell((0,.12,6.38),(.96,1.0,.96)); f=un(f,g.ell((0,-.14,5.92),(.77,.77,.75)),.45)
    sym=lambda c,r:np.minimum(g.ell(c,r),g.ell((-c[0],c[1],c[2]),r))
    f=un(f,sym((.42,-.55,5.80),(.34,.34,.31)),.35)
    f=un(f,g.ell((0,-.66,5.36),(.25,.21,.18)),.35)
    f=cut(f,sym((.36,-1.09,6.16),(.27,.22,.21)),.28)
    f=un(f,g.cap((0,-.84,6.18),(0,-.97,5.98),.03,.06),.22); f=un(f,g.ell((0,-1.0,5.945),(.085,.085,.075)),.10); f=un(f,sym((.066,-.94,5.92),(.045,.05,.042)),.06)
    # веки: оболочка вокруг глаза с миндалевидным разрезом
    dx=ax-EYE[0]; dz=Z-EYE[2]; q=np.clip(1-(dx/.262)**2,0,1)
    top=.178*q**.6; bot=-.158*q**.75
    op=np.maximum(dz-top,bot-dz); op=np.maximum(op,np.abs(dx)-.262)
    lid=ln(dx,Y-EYE[1],dz)-(ER+.034); lid=np.maximum(lid,-op*.9); f=un(f,lid,.07)
    f=np.maximum(f,-np.maximum(np.maximum(op,ln(dx,Y-EYE[1],dz)-(ER+.05)),Y-EYE[1]))
    # рот: мягкая улыбка
    mz=5.60+1.15*X*X; dm=Z-mz; w=ss(.25,.17,ax)*(Y<-.4)
    f=f-w*(.036*np.exp(-((dm-.045)/.036)**2)*(1-.35*np.exp(-(X/.035)**2))+.048*np.exp(-((dm+.055)/.045)**2)*ss(.2,.05,ax))
    f=f+w*.040*np.exp(-(dm/.014)**2)
    f=f+.03*np.exp(-((ax-.245)**2+(Z-5.665)**2)/.0012)*(Y<-.4)   # ямочки в уголках
    f=f+.022*np.exp(-(X/.035)**2)*np.exp(-((Z-5.77)/.06)**2)*(Y<-.5)
    ear=sym((.97,.10,6.02),(.10,.20,.27)); ear=cut(ear,sym((1.07,.02,6.04),(.07,.11,.17)),.06); f=un(f,ear,.08)
    f=un(f,g.cap((0,.12,5.5),(0,.16,4.4),.33,.36),.18)
    def col(v):
        x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]; n=len(v); fr=y<-.35
        c=np.tile(srgb('#f3c6a5'),(n,1)); mixc=lambda k,h:(c*(1-k[:,None])+k[:,None]*srgb(h))
        c=mixc(.62*np.exp(-(((x-.50)/.23)**2+((z-5.80)/.17)**2))*fr,'#e8705f'); c=mixc(.40*np.exp(-((v[:,0]/.13)**2+((z-5.94)/.11)**2))*fr,'#e8705f')
        c=mixc(.45*(x>.93),'#e07a63')
        mz=5.60+1.15*x*x; d=z-mz; k=ss(.235,.15,x)*np.maximum(np.exp(-((d-.03)/.04)**2),np.exp(-((d+.05)/.055)**2))*fr
        c=mixc(.72*k,'#c9525a'); c=mixc(.7*ss(.25,.2,x)*np.exp(-(d/.013)**2)*fr,'#7a2630')
        e=ln(x-EYE[0],(z-EYE[2])*1.25); c=mixc(.30*np.exp(-((e-.27)/.05)**2)*fr,'#b8604f')
        return c
    sk=mat('skin',None,.46,True,Subsurface_Weight=.28,Subsurface_Radius=(.30,.11,.06),Subsurface_Scale=.55,Coat_Weight=.06); bump(sk,'ShaderNodeTexNoise',55,.05)
    return to_obj('head',g,f,col,sk,3)
def eyes(look=(0,-.04)):
    m=bpy.data.materials.new('eye'); m.use_nodes=True; N=m.node_tree; b=N.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.06; b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.02
    a=N.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'; N.links.new(a.outputs[0],b.inputs['Base Color'])
    O=[]
    for s in(-1,1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=256,ring_count=128,radius=ER,location=(s*EYE[0],EYE[1],EYE[2])); o=bpy.context.object
        v=np.zeros(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',v); v=v.reshape(-1,3)/ER
        d=A([look[0]-s*.03,-1,look[1]]); d/=np.linalg.norm(d); an=np.arccos(np.clip(v@d,-1,1)); th=np.arctan2(v[:,2]-d[2],v[:,0]-d[0])
        c=np.tile(srgb('#f6efe8'),(len(v),1)); I=.68; P=.34
        rays=.5+.5*np.sin(th*37+3*np.sin(th*7)); r=np.clip(an/I,0,1); ir=(srgb('#2f6f9c')*(1-r[:,None])+r[:,None]*srgb('#164063'))*(.8+.6*rays[:,None]*(1-r[:,None]))
        ir+= srgb('#6fc3d8')*(.65*np.clip(-(v[:,2]-d[2])*2.0,0,1)*ss(.3,.42,an)*ss(I,.5,an))[:,None]
        ir*=(1-.75*ss(I-.10,I,an))[:,None]; k=ss(I+.025,I-.01,an)[:,None]; c=c*(1-k)+k*ir; k=ss(P+.03,P-.01,an)[:,None]; c=c*(1-k)+k*srgb('#0b0a10')
        paint(o,c); fin(o,m); o.name='eye'; O.append(o)
        # верхняя линия ресниц и брови
        t=np.linspace(-1,1,26); x=t*.262; z=.178*np.clip(1-t*t,0,1)**.6; R=ER+.045; y=-np.sqrt(np.maximum(R*R-x*x-z*z,.01))
        O.append(tube('lash',np.c_[s*(EYE[0]+x),EYE[1]+y-.004,EYE[2]+z],.006+.014*np.clip(1-np.abs(t-.25)**2.2*.75,.1,1),mat('lash','#4a2a14',.7),8))
        x=np.linspace(.15,.62,22); z=6.475+.085*np.sin((x-.13)/.5*2.5); O.append((s,x,z))
    return O
def strand(name,S,R,m):
    """S: (n,k,3) пряди-волоски"""
    n,k=S.shape[:2]; c=bpy.data.hair_curves.new(name); c.add_curves([k]*n)
    c.attributes['position'].data.foreach_set('vector',S.astype(np.float32).ravel())
    a=c.attributes.get('radius') or c.attributes.new('radius','FLOAT','POINT'); a.data.foreach_set('value',np.broadcast_to(R,(n,k)).astype(np.float32).ravel())
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def hairmat(name,col,col2):
    m=bpy.data.materials.new(name); m.use_nodes=True; N=m.node_tree; N.nodes.remove(N.nodes['Principled BSDF']); h=N.nodes.new('ShaderNodeBsdfHairPrincipled')
    h.parametrization='COLOR'; h.inputs['Roughness'].default_value=.34; h.inputs['Radial Roughness'].default_value=.45; h.inputs['Random Roughness'].default_value=.2; h.inputs['Coat'].default_value=.15
    i=N.nodes.new('ShaderNodeHairInfo'); r=N.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=lin(col); r.color_ramp.elements[1].color=lin(col2)
    N.links.new(i.outputs['Random'],r.inputs[0]); N.links.new(r.outputs[0],h.inputs['Color']); N.links.new(h.outputs[0],N.nodes['Material Output'].inputs['Surface']); return m
HC,HR=A([0,.12,6.38]),A([.96,1.0,.96])
def guides(n=330,wind=(.45,.12,.05),k=22):
    """направляющие прядей: растут от макушки, лежат на голове, кончики отлетают"""
    crown=A([-.18,.42,.90]); crown/=np.linalg.norm(crown); Gd=[]; i=0
    while len(Gd)<n:
        i+=1; z=1-(i*.7548776662%1)*1.62; a=i*2.399963; q=np.sqrt(max(0,1-z*z)); d=A([q*np.cos(a),q*np.sin(a),z])
        face=d[1]<-.05
        if face and d[2]<.50+.10*np.cos(d[0]*3): continue
        if abs(d[0])>.75 and d[1]<.12 and d[2]<.12: continue
        if d[2]<-.52: continue
        fringe=d[1]<-.35; L=(1.0 if fringe else 1.16)*(.82+.4*rng.random())*(1-.18*max(0,-d[2])); lay=.05+.17*rng.random()+.06*max(0,d[2])
        p=HC+HR*d*1.0; fl=d-crown*(d@crown); fl/=np.linalg.norm(fl)+1e-6
        ph=rng.random()*6.28; cu=.5+rng.random()*.9; P=[p]; tw=rng.normal(0,.30,3); side=.75 if rng.random()<.8 else -.5
        for j in range(1,k):
            t=j/(k-1); e=(P[-1]-HC)/HR; m=np.linalg.norm(e); e/=m
            v=fl*(1.1-.35*t)+A([0,0,-.62-.35*t])+tw*.8+A(wind)*(.35+1.1*t)
            if fringe or face: v=v+A([side*(.9+.5*t),-.12,.38])
            v=v-e*(v@e)*(1-.35*t*t); v/=np.linalg.norm(v)+1e-6
            sd=np.cross(e,v); v=v+sd*np.sin(ph+t*5.2)*1.05*cu+e*(.34*t*t*t*cu)
            v/=np.linalg.norm(v); P.append(P[-1]+v*L/(k-1)); e=(P[-1]-HC)/HR; m=np.linalg.norm(e); want=1.0+lay*min(1,t*3.2)*(1+.25*np.sin(t*3))
            if m<want: P[-1]=HC+HR*e/m*want
        Gd.append(P)
    return A(Gd)
def hair(Gd,per=260,m=None):
    n,k=Gd.shape[:2]; m=m or hairmat('hair','#d79022','#f7cf62'); t=np.linspace(0,1,k); T=np.gradient(Gd,axis=1); T/=np.linalg.norm(T,axis=2)[...,None]
    e=(Gd-HC)/HR; e/=np.linalg.norm(e,axis=2)[...,None]; B=np.cross(T,e); B/=np.linalg.norm(B,axis=2)[...,None]+1e-6; U=np.cross(B,T)
    r=np.sqrt(rng.random((n,per,1))); a=rng.random((n,per,1))*6.283; w=(.150*(1-t**1.25)*(.75+.5*np.sin(np.pi*np.clip(t*1.1,0,1))))[None,None]
    wob=1+.25*np.sin(t[None,None]*9+a*3); S=Gd[:,None]+(np.cos(a)*r*w*wob)[...,None]*B[:,None]+(np.sin(a)*r*w*.62)[...,None]*U[:,None]
    S=S+(rng.normal(0,.03,(n,per,1,3))*(2.4*t*(1-t)+.16*t)[None,None,:,None]*np.where(rng.random((n,per,1,1))<.03,3.2,1)); ln_=rng.random((n,per,1,1))**.4*.12+.88
    # укоротить часть волосков, чтобы кончик пряди был рваным
    idx=t[None,None]*ln_[...,0]*(k-1); i0=np.minimum(idx.astype(int),k-2); fr=(idx-i0)[...,None]
    ii=np.arange(n)[:,None,None]; jj=np.arange(per)[None,:,None]; S=S[ii,jj,i0]*(1-fr)+S[ii,jj,i0+1]*fr
    return strand('hair',S.reshape(-1,k,3),.0085*(1-.75*t),m)
def brows(E,m):
    S=[]
    for q in E:
        if not isinstance(q,tuple): continue
        s,x,z=q
        for _ in range(170):
            u=rng.random(); i=int(u*(len(x)-1)); x0=x[i]; z0=z[i]+rng.normal(0,.020)*(1-.5*u); y=-.94+.30*x0*x0*1.2
            d=A([s*.9,0.06,.42-.75*u]); d/=np.linalg.norm(d); S.append([[s*x0+d[0]*.12*t,y+.12*t*x0*1.0-.012*np.sin(t*3),z0+d[2]*.12*t] for t in np.linspace(0,1,6)])
    return strand('brow',A(S),np.linspace(.0085,.003,6),m)
def snap_to(ob,S,eps=.004):
    return S
def coat(arm=None,h=.022):
    g=G((-2.0,-1.7,1.2),(2.0,1.6,5.2),h); X,Y,Z=g.X,g.Y,g.Z; ax=np.abs(X)
    arm=arm or dict(L=[(.66,.05,4.40),(1.10,.16,3.55),(1.24,-.22,2.86)],R=[(-.66,.05,4.40),(-1.10,.16,3.55),(-1.24,-.22,2.86)])
    th=np.arctan2(X,-Y); dn=ss(3.5,1.7,Z)
    r=.60-.03*ss(4.2,3.5,Z)+.62*dn**1.15; r=np.where(Z>4.2,.60*np.sqrt(np.clip(1-((Z-4.2)/.62)**2,0,1)),r)
    fold=(.085*np.sin(th*7+1.0+.6*np.sin(Z*2))+.045*np.sin(th*13+Z*1.5))*dn
    rr=ln(X/1.06,(Y-.04)/.90); body=(rr-(r+fold))*.75
    f=np.maximum(body,1.72+.05*np.sin(th*5)-Z)
    f=np.maximum(f,-np.maximum((rr-(r+fold-.075))*.75,Z-3.0))        # полый подол
    f=np.maximum(f,-np.maximum(np.maximum(ax-.02-.26*ss(3.2,1.7,Z),Z-3.15),Y+.1)) # разрез спереди
    f=un(f,g.ell((0,.05,4.42),(.86,.40,.30)),.25)
    # запах с лацканом и складки ткани
    f=f-.022*ss(.10,.13,X+.02*np.sin(Z*4))*(Y<0)*ss(1.8,2.2,Z)
    for P in arm.values():
        a=g.chain([P[0],P[1],P[2]],[.29,.255,.265],.12); w=ln(X-P[1][0],Y-P[1][1],Z-P[1][2]); a=a+.022*np.sin((Z*1.0+X*.5)*17)*np.exp(-(w/.38)**2)
        f=un(f,a,.10); d=A(P[2],float)-A(P[1]); d/=np.linalg.norm(d); e=A(P[2])
        cu=np.maximum(g.cap(e-d*.20,e+d*.10,.315,.325),-g.cap(e+d*.02,e+d*.6,.24)); cu=np.maximum(cu,(X-e[0])*d[0]+(Y-e[1])*d[1]+(Z-e[2])*d[2]-.10); cu=np.maximum(cu,-((X-e[0])*d[0]+(Y-e[1])*d[1]+(Z-e[2])*d[2])-.22); f=un(f,cu,.015)
    f=f+.012*np.sin(Z*9+X*3)*np.sin(X*7+Z*3)*ss(4.4,3.9,Z)*ss(3.0,3.4,Z)
    def col(v):
        c=np.tile(srgb('#2f7f86'),(len(v),1)); thv=np.arctan2(v[:,0],-v[:,1]); d=ss(3.5,1.7,v[:,2]); r=.57+.62*d**1.15; rv=ln(v[:,0]/1.06,(v[:,1]-.04)/.9); fo=(.085*np.sin(thv*7+1+.6*np.sin(v[:,2]*2))+.045*np.sin(thv*13+v[:,2]*1.5))*d
        k=(v[:,2]<2.98)&(rv<r+fo-.035)&(np.abs(v[:,0])<1.15); c[k]=srgb('#9c2540')
        for P in arm.values():
            a,e=A(P[1],float),A(P[2],float); d_=(e-a)/np.linalg.norm(e-a); q=(v-e)@d_; rad=np.linalg.norm((v-e)-q[:,None]*d_,axis=1); k=(q>-.235)&(q<.13)&(rad<.42)&(rad>.2); c[k]=srgb('#9c2540')
        return c
    m=mat('wool',None,.88,True,Sheen_Weight=.55,Sheen_Roughness=.4,Sheen_Tint=lin('#a9e0dc')); bump(m,'ShaderNodeTexNoise',26,.22,.03)
    ob=to_obj('coat',g,f,col,m,7); gold=mat('gold','#e8b04a',.26,Metallic=1.0)
    # пуговицы и ремень
    for z in(4.12,3.72,2.95):
        r=.60 if z>3.5 else .66; y=.04-.9*r-.035-(.03 if z<3.3 else 0)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=.075,location=(.02,y,z)); o=bpy.context.object; o.scale=(1,.45,1); fin(o,gold)
    a=np.linspace(0,2*np.pi,90,endpoint=False); P=[]
    for t in np.linspace(0,1,7): R=.595+.03*np.sin(t*np.pi)+.015; P.append(np.c_[1.06*R*np.sin(a),.04-.9*R*np.cos(a),np.full(90,3.33+.20*t)])
    lea=mat('belt','#5b2f1c',.42); bump(lea,'ShaderNodeTexNoise',30,.15); grid_obj('belt',np.transpose(A(P),(1,0,2)),lea,.045,1,True)
    q=np.linspace(0,2*np.pi,33); bx=np.sign(np.cos(q))*np.abs(np.cos(q))**.4*.15; bz=np.sign(np.sin(q))*np.abs(np.sin(q))**.4*.14; tube('buckle',np.c_[bx+.02,-.60-.0*bx+.25*bx*bx,3.43+bz],.024,gold,10)
    return ob,arm
def hands(arm,sk,curl=.35,h=.0125):
    O=[]
    for n,P in arm.items():
        s=1 if n=='L' else -1; a,e=A(P[1],float),A(P[2],float); d=(e-a)/np.linalg.norm(e-a); inn=A([-s*1.,-.15,0]); inn-=d*(inn@d); inn/=np.linalg.norm(inn); fw=np.cross(d,inn); fw*=np.sign(fw@A([0,-1,0]))
        g=G(e-.75,e+.75,h); pt=lambda u,v,w:e+d*u+fw*v+inn*w
        f=g.cap(pt(-.05,0,0),pt(.22,0,0),.135,.13); f=un(f,g.cap(pt(.22,-.09,.0),pt(.24,.10,0),.105),.1)
        for i,(v,l) in enumerate(((.125,.19),(.042,.225),(-.042,.21),(-.12,.16))):
            c=curl*(1+.25*i); q=[pt(.30,v,0),pt(.30+l*.5,v*1.12,.035+l*.25*c),pt(.30+l*(1-.35*c),v*1.15,.06+l*.95*c)]; f=un(f,g.chain(q,[.058,.053,.044],.03),.035)
        f=un(f,g.chain([pt(.10,.12,.03),pt(.22,.21,.08),pt(.33,.22,.13)],[.062,.056,.047],.03),.06)
        col=lambda v:np.tile(srgb('#f1bf9d'),(len(v),1)); O.append(to_obj('hand',g,f,col,sk,2))
    return O
def legs(step=0,h=.03):
    g=G((-1.0,-1.1,-.1),(1.0,.8,3.0),h); f=None; b=None
    for s in(-1,1):
        x=s*.30; dy=s*step; f0=g.chain([(x,.04,2.9),(x*1.04,.02+dy*.4,1.8),(x*1.08,.05+dy,.9)],[.27,.235,.21],.1); f=f0 if f is None else np.minimum(f,f0)
        t=x*1.08; c=(t,.05+dy); q=g.chain([(c[0],c[1],1.32),(c[0],c[1]+.02,.55),(c[0],c[1],.24)],[.295,.245,.25],.1); q=un(q,g.cap((c[0],c[1]-.02,.2),(c[0]+s*.05,c[1]-.52,.17),.23,.215),.2)
        q=np.maximum(q,g.Z-1.32); q=np.maximum(q,.02-g.Z); top=np.abs(g.Z-1.22)-.12; cu=np.maximum(ln(g.X-c[0],g.Y-c[1])-.335,top); q=un(q,cu,.05); q=np.maximum(q,-np.maximum(ln(g.X-c[0],g.Y-c[1])-.25,1.1-g.Z))
        q=un(q,np.maximum(un(g.cap((c[0],c[1]-.02,.05),(c[0]+s*.05,c[1]-.52,.05),.265,.25),g.cap((c[0],c[1]-.02,.05),(c[0],c[1]+.05,.05),.265),.05),np.abs(g.Z-.05)-.045),.01); b=q if b is None else np.minimum(b,q)
    f=f+.012*np.sin(g.Z*14+g.X*6)*ss(2.2,1.2,g.Z)
    cr=mat('cream','#f6ead2',.85,Sheen_Weight=.3); bump(cr,'ShaderNodeTexNoise',40,.15); br=mat('boot','#6d3a20',.38,Coat_Weight=.25,Coat_Roughness=.25); bump(br,'ShaderNodeTexNoise',14,.25,.02)
    return to_obj('trousers',g,f,None,cr,2),to_obj('boots',g,b,None,br,2)
def scarf(wind=1.0,flow=((1,.25),(1,.55))):
    m=mat('scarf','#f2a515',.8,Sheen_Weight=.6,Sheen_Roughness=.35,Sheen_Tint=lin('#ffe7a0')); w=bump(m,'ShaderNodeTexWave',1,.55,.03,'UV'); N=m.node_tree
    mp=N.nodes.new('ShaderNodeMapping'); t=[n for n in N.nodes if n.type=='TEX_COORD'][0]; N.links.new(t.outputs['UV'],mp.inputs[0]); N.links.new(mp.outputs[0],w.inputs['Vector']); mp.inputs['Scale'].default_value=(1,26,1); w.bands_direction='Y'; w.inputs['Distortion'].default_value=.6
    O=[]; a=np.linspace(0,2*np.pi,160,endpoint=False)
    for q,(z,R,rr,til) in enumerate(((4.70,.56,.20,.10),(4.93,.53,.185,-.12))):
        P=[]
        for b in np.linspace(0,2*np.pi,28,endpoint=True):
            k=1+.13*np.sin(a*5+b*2+q)+.09*np.sin(a*9-b*3+q*2); cr=rr*k*(1+.12*np.sin(b*3+a*2)); r=R+cr*np.cos(b)*.95; P.append(np.c_[r*np.sin(a)*1.05,.10-r*np.cos(a)*.98,z+cr*np.sin(b)*1.05+til*np.sin(a)*.6-.10*np.cos(a)])
        O.append(grid_obj('scarf',np.transpose(A(P),(1,0,2)),m,0,1,True))
    # два конца на ветру
    for q,(L,W,sx,sy,sz,ph) in enumerate(((3.5,.52,.42,.62,4.78,0.),(2.7,.46,.50,.52,4.62,1.9))):
        u=np.linspace(0,1,90); v=np.linspace(-1,1,20); dx,dy=flow[q]; dl=L/89; cx=[A([sx,sy,sz])]
        for t in u[1:]:
            d=A([dx,dy,.10+.50*np.sin(t*5.6+ph)*(.35+t)+(.20 if q==0 else -.18)]); d/=np.linalg.norm(d); cx.append(cx[-1]+d*dl)
        cx=A(cx); P=np.zeros((90,20,3))
        for i,t in enumerate(u):
            wd=W*(.45+.65*ss(0,.35,t)); tw=.55*np.sin(t*4+ph)+.35; ac=A([-.25*np.sin(tw),.95*np.sin(tw),np.cos(tw)]); T=cx[min(i+1,89)]-cx[max(i-1,0)]; T/=np.linalg.norm(T); ac-=T*(ac@T); ac/=np.linalg.norm(ac); nn=np.cross(T,ac)
            P[i]=cx[i]+np.outer(v*wd*.5,ac)+np.outer(.075*np.sin(v*4.5+t*6+ph)*(1-.4*t)+.10*(1-ss(0,.3,t))*np.cos(v*7),nn)
        O.append(grid_obj('tail',P,m,.05,1))
        # бахрома
        S=[]; T=(P[-1]-P[-4])[10]; T/=np.linalg.norm(T)
        for j in np.linspace(0,18.99,15):
            i=int(j); p=P[-1,i]*(1-j%1)+P[-1,i+1]*(j%1)
            for _ in range(26):
                o=rng.normal(0,.016,3); g_=A([0,0,-.10]); S.append([p+o*(1-.3*s)+T*.5*s*(1+.0*s)+g_*s*s+rng.normal(0,.012,3)*s for s in np.linspace(0,1,7)])
        O.append(strand('fringe',A(S),.0075,m))
    return O
def build(arm=None,look=(0,-.04),per=210,flow=((1,.25),(1,.55)),step=.10):
    H=head(); E=eyes(look); hm=hairmat('hair','#c2620c','#f2a13a'); bm=hairmat('browm','#5e300c','#8a4e18'); Gd=guides(); h_=hair(Gd,per,hm)
    # брови садим на кожу лучом
    dep=bpy.context.evaluated_depsgraph_get(); HE=H.evaluated_get(dep); b=brows(E,bm); P=b.data.attributes['position'].data; v=np.zeros(len(P)*3,np.float32); P.foreach_get('vector',v); v=v.reshape(-1,3)
    for i in range(len(v)):
        ok,q,n,_=HE.ray_cast((v[i,0],-2.5,v[i,2]),(0,1,0))
        if ok: v[i]=A(q)+A(n)*(.012+.012*(i%6)/5)
    P.foreach_set('vector',v.ravel()); print('brow',v.min(0),v.max(0)); b.data.update_tag()
    C,arm=coat(arm); hn=hands(arm,H.data.materials[0]); L=legs(step); S=scarf(flow=flow)
    he=[H,h_,b]+[e for e in E if not isinstance(e,tuple)]
    return dict(head=he,guides=Gd,arm=arm)
