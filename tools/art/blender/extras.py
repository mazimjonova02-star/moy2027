"""Роза под колпаком и лис той же лепкой, что принц."""
import numpy as np, bpy, math
from sdf import *
from prince import mat,bump,srgb,lin,hairmat,strand
rng=np.random.default_rng(5)
def rose(at=(0,0,0),k=1.0,B=.37,dome=True):
    """та же формула лепестка, что в m/intro.js; k — масштаб, B — раскрытие"""
    at=A(at,float); O=[]; NP,HEAD=42,1.5; S1=lambda a,b,x:ss(a,b,x)
    m=bpy.data.materials.new('petal'); m.use_nodes=True; N=m.node_tree; b=N.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.5; b.inputs['Sheen Weight'].default_value=.5; b.inputs['Sheen Tint'].default_value=lin('#ff8fa0'); b.inputs['Subsurface Weight'].default_value=.25; b.inputs['Subsurface Radius'].default_value=(.3,.03,.03); b.inputs['Subsurface Scale'].default_value=.3*k
    uv=N.nodes.new('ShaderNodeUVMap'); sp=N.nodes.new('ShaderNodeSeparateXYZ'); r=N.nodes.new('ShaderNodeValToRGB'); N.links.new(uv.outputs[0],sp.inputs[0]); N.links.new(sp.outputs[1],r.inputs[0]); N.links.new(r.outputs[0],b.inputs['Base Color'])
    e=r.color_ramp.elements; e[0].color=lin('#5a0612'); e[1].color=lin('#e8405a'); x=e.new(.7); x.color=lin('#b8142c')
    place=lambda P:np.stack([at[0]+k*P[...,0],at[1]-k*P[...,2],at[2]+k*P[...,1]],-1)
    for i in range(NP):
        kk=i/(NP-1); o=float(S1(0,1,B*1.75-(1-kk)*.75-(i*.618%1)*.08)); mx=lambda a,b,t:a+(b-a)*t
        u=np.linspace(-1,1,25)[:,None]; v=(.02+.965*(1-(1-np.linspace(0,1,20))**1.6))[None]
        a=mx(.62,mx(.06,.98,kk**1.15),o); bb=mx(-1.5,mx(-.55,.62,kk**1.3),o); l=mx(mx(.34,.47,kk),mx(.40,1.0,kk**1.05),o); bb=.03 if abs(bb)<.03 else bb
        R=mx(.012,.085,kk)+l/bb*(np.cos(a)-np.cos(a+bb*v)); y=l/bb*(np.sin(a+bb*v)-np.sin(a))-kk*.13*o; q=S1(.66,1,v); R=R+q*q*(.05+.10*kk)*o; y=y-q*q*.13*kk*o
        w=mx(.30,.84,kk**.8)*mx(.55,1,o)*v**.55*np.maximum(0,1-v**9)**.42; g=i*2.39996+u*w/(R+.05+.10*o)
        y=y+(np.sin(u*4.6+i*1.7)*.032*v*v-np.abs(u)**3*.07*v*kk)*o; R=R+np.cos(u*3.3+i*2.1)*.022*v*v*o
        O.append(grid_obj('petal',place(np.stack([np.sin(g)*R,y+HEAD-.04,np.cos(g)*R],-1)),m,.012*k,1))
    gr=mat('stem','#3f7d3c',.5,Subsurface_Weight=.1); t=np.linspace(0,1,30); y=t*HEAD; sx=lambda y:np.stack([.05*np.sin(y*2.6),y,.04*np.sin(y*3.4+1)-.034],-1); e_=sx(A([HEAD]))[0]
    P=sx(y); P[:,0]-=e_[0]*t; P[:,2]-=e_[2]*t; O.append(tube('stem',place(P),k*(.03-.006*t),gr))
    lf=mat('leaf','#4d9440',.42,Subsurface_Weight=.15)
    for (y0,az,L,wd,dr) in((.52,1.15,.52,.15,.5),(.8,-1.75,.46,.13,.55),(.34,-.1,.36,.1,.6),(1.04,2.9,.34,.09,.6)):
        u=np.linspace(-1,1,13)[:,None]; v=np.linspace(0,1,24)[None]; kw=wd*np.sin(np.pi*np.minimum(1,v*.97+.015))**.8*(1-v*.35); kw=kw*(1+.10*np.abs(np.sin(v*28)))
        f=(math.sin(az),math.cos(az)); s=(math.cos(az),-math.sin(az)); yy=y0+L*(.75*v-dr*v*v)+np.abs(u)*.05*kw/wd-.02*np.sin(v*22)*np.abs(u)*.3
        O.append(grid_obj('leaf',place(np.stack([f[0]*L*v+s[0]*u*kw,yy,f[1]*L*v+s[1]*u*kw],-1)),lf,.008*k,1))
    for i in range(5):
        a_=i*1.2566+.3; u=np.linspace(-1,1,9)[:,None]; v=np.linspace(0,1,12)[None]; kw=.055*(1-v)*(.5+v*1.5); R=.02+.17*np.sin(v*1.7); an=a_+u*kw/(R+.03)
        O.append(grid_obj('sepal',place(np.stack(np.broadcast_arrays(np.sin(an)*R,HEAD-.05+.02*v-.1*v*v,np.cos(an)*R),-1)),lf,.008*k,1))
    if dome:
        H,r=1.72,.74; a_=np.linspace(0,2*np.pi,72,endpoint=False); T=np.linspace(0,1,40); pr=[(r,H*q/.6) if q<.6 else (r*math.cos((q-.6)/.4*math.pi/2*.999),H+r*math.sin((q-.6)/.4*math.pi/2)) for q in T]
        P=np.stack([np.stack([np.sin(a_)*x,np.full(72,z),np.cos(a_)*x],-1) for x,z in pr],1)
        gl=bpy.data.materials.new('glass'); gl.use_nodes=True; n=gl.node_tree; n.nodes.remove(n.nodes['Principled BSDF']); gs=n.nodes.new('ShaderNodeBsdfGlossy'); gs.inputs['Roughness'].default_value=.03; gs.inputs['Color'].default_value=(.85,.93,1,1); tr=n.nodes.new('ShaderNodeBsdfTransparent'); mx_=n.nodes.new('ShaderNodeMixShader'); lw=n.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.22
        cr=n.nodes.new('ShaderNodeMath'); cr.operation='MULTIPLY_ADD'; cr.inputs[1].default_value=.75; cr.inputs[2].default_value=.05; n.links.new(lw.outputs['Facing'],cr.inputs[0]); n.links.new(cr.outputs[0],mx_.inputs[0]); n.links.new(tr.outputs[0],mx_.inputs[1]); n.links.new(gs.outputs[0],mx_.inputs[2]); n.links.new(mx_.outputs[0],n.nodes['Material Output'].inputs['Surface'])
        O.append(grid_obj('dome',place(P),gl,0,0,True)); gold=mat('gold2','#e8b04a',.25,Metallic=1.0)
        q=np.linspace(0,2*np.pi,97); O.append(tube('rim',place(np.c_[np.sin(q)*r,np.full(97,.03),np.cos(q)*r]),.034*k,gold,12))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=.075*k,location=tuple(place(A([0,H+r+.06,0])))); fin(bpy.context.object,gold); O.append(bpy.context.object)
    return O
# ---- бегущий лис: стоит на четырёх лапах, мордой к -Y, суставы гнёт m/world.js (JN) ----
HD=np.array([0,-1.02,-.50])
TR=np.array([(0,1.05,1.70),(0,1.45,1.76),(0,1.90,1.72),(0,2.40,1.62),(0,2.90,1.55),(0,3.35,1.60),(0,3.62,1.70)])
def foxrun(h=.03):
    g=G((-1.1,-2.6,-.1),(1.1,4.0,4.0),h); sy=lambda c,r:np.minimum(g.ell(c,r),g.ell((-c[0],c[1],c[2]),r))
    f=g.ell((0,-.50,1.58),(.47,.62,.54)); f=un(f,g.ell((0,.15,1.62),(.41,.85,.44)),.25); f=un(f,g.ell((0,.82,1.62),(.46,.55,.50)),.25)
    f=un(f,sy((.24,.86,1.42),(.23,.40,.48)),.18); f=un(f,sy((.24,-.62,1.42),(.20,.30,.42)),.18)          # бёдра и плечи
    for s in(-1,1):
        f=un(f,g.chain([(s*.27,-.64,1.35),(s*.27,-.72,.70),(s*.27,-.70,.14)],[.21,.135,.125],.08),.12); f=un(f,g.ell((s*.27,-.80,.11),(.15,.22,.12)),.07)
        f=un(f,g.chain([(s*.28,.78,1.30),(s*.29,.70,.96),(s*.30,1.12,.60),(s*.30,1.00,.14)],[.27,.19,.125,.12],.08),.14); f=un(f,g.ell((s*.30,.90,.11),(.15,.23,.12)),.07)
    f=un(f,g.cap((0,-.70,1.82),(0,-1.18,2.42),.40,.34),.25)
    o=HD; e3=lambda c,r:g.ell(tuple(np.array(c)+o),r); s3=lambda c,r:np.minimum(e3(c,r),e3((-c[0],c[1],c[2]),r)); c3=lambda a,b,*q:g.cap(tuple(np.array(a)+o),tuple(np.array(b)+o),*q)
    f=un(f,e3((0,-.28,3.18),(.60,.55,.50)),.2); f=un(f,c3((0,-.60,3.06),(0,-1.18,2.96),.27,.10),.22); f=un(f,s3((.36,-.42,3.02),(.28,.30,.25)),.2)
    for s in(-1,1):
        e=c3((s*.34,-.18,3.45),(s*.50,-.10,4.18),.27,.035,.55); e=np.maximum(e,-(c3((s*.35,-.36,3.52),(s*.49,-.24,4.05),.18,.02,.6))); f=un(f,e,.10)
    f=np.maximum(f,.0-g.Z); f=un(f,g.chain(TR,[.13,.24,.33,.38,.34,.20,.05],.14),.10)
    def tint(v):
        x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]; c=np.tile(srgb('#d9621c'),(len(v),1)); mx=lambda k,h_:(c*(1-k[:,None])+k[:,None]*srgb(h_)); W='#fff0dc'
        X,Y,Z=x,y-HD[1],z-HD[2]; hd=(z>1.9)&(y<-.75)
        c=mx(ss(1.35,1.12,z)*(z>.8)*(y>-.6)*(y<.75)*(x<.30)*.9,W)                                            # живот
        c=mx(ss(.34,.20,x)*(y<-.72)*ss(1.05,1.35,z)*ss(2.62,2.40,z+.35*(y+1.)),W)                                # грудка
        c=mx(ss(.03,-.05,Z-(3.03-.22*np.abs(Y+.9)+.10*ss(.2,.5,X)))*(Y<-.40)*(Z>2.6)*hd,W)
        c=mx(ss(3.02,3.14,y+.05*np.sin(z*14)),W)                                                              # кончик хвоста
        c=mx(ss(.84,.58,z)*(y<1.6),'#2c1a16'); c=mx(ss(3.86,4.02,Z)*hd,'#2c1a16'); q=(Z>3.45)&(Y<-.24)&(Z<3.95)&(np.abs(X-(.35+.2*(Z-3.5)))<.12)&hd; c=mx(q*.85,'#5a2f24')
        return c
    ob=to_obj('fox',g,f,tint,mat('foxskin',None,.8,True),3); O=[ob]
    def ball(l,r,m_): bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1,location=tuple(np.array(l)+HD)); q=bpy.context.object; q.scale=r; fin(q,m_); O.append(q)
    ball((0,-1.27,3.01),(.095,.075,.075),mat('nose','#120c0d',.22)); ey=mat('foxeye','#2a1206',.05,Coat_Weight=1.0)
    for s in(-1,1): ball((s*.265,-.745,3.25),(.108,.07,.122),ey)
    return O
def fox(h=.03,per=1.0):
    """сидит, мордой к -Y; рост ~4.2"""
    g=G((-1.5,-1.9,-.1),(1.5,1.7,4.7),h); ax=np.abs(g.X); sy=lambda c,r:np.minimum(g.ell(c,r),g.ell((-c[0],c[1],c[2]),r))
    f=g.ell((0,.30,.95),(.74,.80,.92)); f=un(f,g.ell((0,-.12,1.75),(.50,.50,.85)),.4); f=un(f,g.cap((0,-.18,2.2),(0,-.22,2.85),.36,.34),.3)
    f=un(f,sy((.52,.02,.55),(.34,.62,.52)),.2)
    for s in(-1,1):
        f=un(f,g.chain([(s*.25,-.42,1.6),(s*.25,-.62,.8),(s*.25,-.66,.16)],[.22,.155,.15],.08),.12); f=un(f,g.ell((s*.25,-.78,.12),(.17,.25,.13)),.08); f=un(f,g.ell((s*.52,-.50,.12),(.17,.32,.13)),.1)
    f=un(f,g.ell((0,-.28,3.18),(.60,.55,.50)),.2); f=un(f,g.cap((0,-.60,3.06),(0,-1.18,2.96),.27,.10),.22); f=un(f,sy((.36,-.42,3.02),(.28,.30,.25)),.2)
    for s in(-1,1):
        e=g.cap((s*.34,-.18,3.45),(s*.50,-.10,4.18),.27,.035,.55); e=np.maximum(e,-(g.cap((s*.35,-.36,3.52),(s*.49,-.24,4.05),.18,.02,.6))); f=un(f,e,.10)
    f=np.maximum(f,.0-g.Z)
    # хвост обнимает лапы
    a=np.linspace(0,1,14); T=np.c_[.15+1.05*np.sin(a*2.7),.95-1.75*a+.35*np.sin(a*3.1),.34+.10*np.sin(a*3.1)]; Rr=[.16+.27*np.sin(min(1,t*1.12)*np.pi)**.75 for t in a]; Rr[-1]=.05
    f=un(f,g.chain(T,Rr,.12),.08)
    def tint(v):
        x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]; c=np.tile(srgb('#d9621c'),(len(v),1)); mx=lambda k,h_:(c*(1-k[:,None])+k[:,None]*srgb(h_))
        c=mx(ss(.9,.2,z)*.35,'#a8420f'); W='#fff0dc'
        c=mx(ss(.36,.22,x+.12*np.maximum(0,1.3-z))*(y<-.2)*ss(1.0,1.5,z)*ss(2.98,2.75,z),W)              # грудка
        c=mx(ss(.03,-.05,z-(3.03-.22*np.abs(y+.9)+.10*ss(.2,.5,x)))*(y<-.40)*(z>2.6),W)                       # щёки и низ морды
        d=np.min(np.linalg.norm(v[:,None]-T[None],axis=2),1); i=np.argmin(np.linalg.norm(v[:,None]-T[None],axis=2),1); k=(d<.5)*(v[:,0]>.55)*(z<.95); c=mx(k*ss(9.2,11,i.astype(float)),W)
        c=mx(ss(.62,.40,z)*(x<.46)*(y<-.42)*(1-(k>0)),'#2c1a16'); c=mx(ss(3.86,4.02,z),'#2c1a16'); q=(z>3.45)&(y<-.24)&(z<3.95)&(np.abs(x-(.35+.2*(z-3.5)))<.12); c=mx(q*.85,'#5a2f24')
        return c
    sk=mat('foxskin',None,.8,True); ob=to_obj('fox',g,f,tint,sk,3); O=[ob]
    # шерсть: корни на поверхности, наклон по телу вниз и назад
    dep=bpy.context.evaluated_depsgraph_get(); me=ob.evaluated_get(dep).to_mesh(); n=len(me.vertices); V=np.zeros(n*3,np.float32); Nn=V.copy(); me.vertices.foreach_get('co',V); me.vertices.foreach_get('normal',Nn); V=V.reshape(-1,3); Nn=Nn.reshape(-1,3)
    cnt=int(90000*per); i=rng.integers(0,n,cnt); p=V[i]+rng.normal(0,h*.45,(cnt,3)); nn=Nn[i]; keep=(p[:,2]>.05)&~((p[:,1]<-1.12)&(p[:,2]>2.8)); p,nn=p[keep],nn[keep]; cnt=len(p)
    fl=np.tile(A([0,.25,-1.]),(cnt,1)); hd=p[:,2]>2.65; fl[hd]=A([0,1.,.12]); fl[hd]+=np.c_[p[hd,0]*.9,np.zeros((hd.sum(),2))]; er=p[:,2]>3.6; fl[er]=A([0,.1,1.])
    j=np.argmin(np.linalg.norm(p[:,None]-T[None],axis=2),1); dT=np.linalg.norm(p-T[j],axis=1); tl=(dT<.5)&((p[:,0]>.62)|(p[:,1]>.95))&(p[:,2]<1.0); Tg=np.gradient(T,axis=0); Tg/=np.linalg.norm(Tg,axis=1)[:,None]; fl[tl]=Tg[j[tl]]
    fl-=nn*np.sum(fl*nn,1)[:,None]; fl/=np.linalg.norm(fl,axis=1)[:,None]+1e-6; L=.15+.05*rng.random(cnt); L[hd]=.10; L[er]=.07; L[tl]=.26; L[(p[:,2]<.8)&(p[:,1]<-.4)&~tl]=.05; ch=(p[:,1]<-.3)&(p[:,2]>1.3)&(p[:,2]<2.7); L[ch]=.24; L[(p[:,1]<-.75)&hd]=.05
    k=np.linspace(0,1,5); S=p[:,None]+L[:,None,None]*(fl[:,None]*(k[None,:,None])+nn[:,None]*(.42*np.sin(k*2.0))[None,:,None])+rng.normal(0,.008,(cnt,5,3))*k[None,:,None]
    c=tint(p); m=bpy.data.materials.new('fur'); m.use_nodes=True; N=m.node_tree; b=N.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.55; b.inputs['Sheen Weight'].default_value=.3
    at=N.nodes.new('ShaderNodeAttribute'); at.attribute_name='tint'; N.links.new(at.outputs['Color'],b.inputs['Base Color'])
    o=strand('fur',S,.0072*(1-.8*k),m); a_=o.data.attributes.new('tint','FLOAT_COLOR','CURVE'); c=c*rng.uniform(.78,1.18,(cnt,1)); a_.data.foreach_set('color',np.c_[c,np.ones(cnt)].astype(np.float32).ravel()); O.append(o)
    dk=mat('nose','#120c0d',.22); 
    def ball(l,r,m_): bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1,location=l); q=bpy.context.object; q.scale=r; fin(q,m_); O.append(q); return q
    ball((0,-1.27,3.01),(.095,.075,.075),dk); ey=mat('foxeye','#2a1206',.05,Coat_Weight=1.0)
    for s in(-1,1): ball((s*.265,-.745,3.25),(.108,.07,.122),ey)
    return O
