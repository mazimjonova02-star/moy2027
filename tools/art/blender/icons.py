"""python icons.py <папка> [имя ...] — объёмные значки интерфейса: рендер PNG 256 и упаковка в assets/ui/<имя>.webp."""
import sys,os,math; H_=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H_)
import numpy as np, bpy, rig, extras
from sdf import *
from prince import mat,lin
pi=math.pi; sin,cos=np.sin,np.cos
gold=lambda:mat('gold','#f0ae2e',.22,Metallic=.75,Coat_Weight=.6)
def ball(c,r,m,scale=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=1,location=c); o=bpy.context.object; o.scale=[r*q for q in scale]; fin(o,m); return o
def box(c,s,m,b=.06,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=5; fin(o,m); return o
def cyl(c,r1,r2,h,m,b=.05):
    bpy.ops.mesh.primitive_cone_add(vertices=72,radius1=r1,radius2=r2,depth=h,location=c); o=bpy.context.object; q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=4; q.limit_method='ANGLE'; fin(o,m); return o
def ring(c,R,r,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=96,minor_segments=20,location=c,rotation=rot); o=bpy.context.object; fin(o,m); return o
def star(c,R,T,m,rot=0,k=.5):
    """пухлая звезда лицом к камере (-Y)"""
    a=np.linspace(0,2*pi,160,endpoint=False)[:,None]; f=np.linspace(-pi/2,pi/2,25)[None]; q=(np.abs((((a+rot)*5/(2*pi))%1)-.5)*2)**1.1; r=R*(k+(1-k)*q)*(cos(f)**.55)
    return grid_obj('star',np.stack(np.broadcast_arrays(c[0]+r*sin(a),c[1]+T*sin(f)*(1-.35*q),c[2]+r*cos(a)),-1),m,closed=True)
def lathe(P,m,n=72):
    a=np.linspace(0,2*pi,n,endpoint=False)[:,None]; P=A(P,float); return grid_obj('l',np.stack(np.broadcast_arrays(P[None,:,0]*cos(a),P[None,:,0]*sin(a),P[None,:,1]),-1),m,closed=True)
def glass(c='#cfe6ff'): return mat('glass',c,.03,Transmission_Weight=.95,IOR=1.12,Coat_Weight=.6)
def leaf(P0,P1,w,m,bend=.2):
    P0,P1=A(P0,float),A(P1,float); d=P1-P0; s=np.cross(d,A([0,1,0])); s/=np.linalg.norm(s); u=np.linspace(-1,1,15)[:,None]; v=np.linspace(0,1,24)[None]
    q=w*np.sin(pi*np.clip(v*.96+.02,0,1))**.8; return grid_obj('leaf',P0+d*v[...,None]+s*(u*q)[...,None]+A([0,-1,0])*(bend*np.sin(pi*v)-.35*w*(1-u*u)*0+.3*np.abs(u)*q)[...,None],m,.03,1)
def face(kind):
    dk=mat('d','#2a1c2e',.25); e=mat('w','#ffffff',.2)
    for s in(-1,1):
        x=s*.38
        if kind==5: tube('eye',[(x+.17*cos(t),-.97+.02*abs(cos(t)),.20+.16*sin(t)) for t in np.linspace(0,pi,16)],.045,dk)
        else:
            ball((x,-.93,.20),.13,dk,(1,.5,1.25 if kind>1 else .9)); ball((x+.04,-1.0,.27),.04,e)
        if kind<=2: tube('br',[(x-.16,-.93,.45+(-s if kind==1 else -s)*-.05),(x,-.95,.47),(x+.16,-.93,.45+(-s)*.07)],.032,dk)
    A0={1:(-.62,.20),2:(-.52,.10),3:(-.36,0),4:(-.30,-.14),5:(-.26,-.24)}[kind]
    t=np.linspace(-1,1,20); X=t*(.30 if kind<5 else .36); Z=A0[0]*.9+A0[1]*(1-t*t)
    tube('m',np.c_[X,-np.sqrt(np.maximum(.05,1.02-X**2-Z**2)),Z],.05,dk)
    if kind>=4:
        ck=mat('ck','#f08a7a',.6)
        for s in(-1,1): ball((s*.60,-.78,-.10),.12,ck,(1,.35,.7))
def planet(c,r,col,seed=1,n=9,cr='#000'):
    m=mat('pl',col,.7); g=G((-1.15,)*3,(1.15,)*3,.028); f=g.ell((0,0,0),1.0); R=np.random.default_rng(seed)
    for i in range(n):
        d=R.normal(0,1,3); d[1]=-abs(d[1]); d/=np.linalg.norm(d); q=.13+R.random()*.17
        if len(sys.argv)<0: pass
        f=cut(f,g.ell(tuple(d*1.06),q),.10)
    o=to_obj('planet',g,f,None,m,2); o.scale=(r,)*3; o.location=c; return o
def daisy(c,r,pm,cm,n=12,k=1.0):
    for j in range(2):
        for i in range(n):
            a=(i+j*.5)*2*pi/n; q=r*(1-.12*j); d=A([sin(a),0,cos(a)]); leaf(A(c)+d*r*.18+A([0,-.06*j,0]),A(c)+d*q+A([0,-.10*j,0]),r*.17*k,pm,-.12*r)
    ball((c[0],c[1]-.13*r-.04,c[2]),r*.30,cm,(1,.6,1))
VIEW={}  # имя: (камера, куда, объектив)
def make(n):
    cam=((1.3,-9,2.4),(0,0,0),92)
    if n=='home':
        planet((0,0,-.28),1.0,'#7a6bc4',4); g=mat('g','#58a03e',.8)
        gg=G((-1.2,)*3,(1.2,)*3,.03); f=np.maximum(gg.ell((0,0,0),1.03),-(gg.Z-.42-.07*np.sin(5*np.arctan2(gg.Y,gg.X)))); o=to_obj('cap',gg,f,None,g,2); o.location=(0,0,-.28)
        st=mat('st','#3f7d2c',.6); tube('s',[(0,-.1,.72),(.03,-.12,1.0),(0,-.12,1.18)],.03,st); r=mat('r','#d3203f',.35,Coat_Weight=.4); ball((0,-.12,1.27),.15,r,(1,1,1.2)); leaf((.02,-.12,.9),(.28,-.16,1.08),.08,g); ring((0,0,-.28),1.42,.05,gold(),(1.25,.32,0)); cam=((1.3,-9,2.4),(0,0,.08),78)
    elif n=='goal': extras.rose((0,0,-1.62),1.35,B=.62,dome=False); cam=((1.6,-8.2,4.6),(0,0,.30),84)
    elif n=='habit': extras.fox(.035,1.0); cam=((1.9,-10,4.6),(0,-.35,3.28),112)
    elif n=='year':
        g=G((-1.2,-.5,-1.2),(1.2,.5,1.2),.025); f=g.ell((0,0,0),(1.0,.42,1.0)); f=cut(f,g.cap((.46,-1,.18),(.46,1,.18),.80),.10); to_obj('moon',g,f,None,mat('mo','#ffd877',.35,Coat_Weight=.5),3); star((.45,-.1,.25),.44,.17,gold(),.1); cam=((1.3,-9,1.6),(-.05,0,0),92)
    elif n=='stats':
        for i,(h,c) in enumerate(((.8,'#5b7fe0'),(1.35,'#d3486a'),(1.95,'#f0ae2e'))): box((-.72+i*.72,0,-1+h/2),(.52,.52,h),mat('c%d'%i,c,.25,Coat_Weight=.6),.09)
        cam=((3.4,-9,3.6),(0,0,-.02),88)
    elif n in('wins','flower'):
        p=mat('pet','#fff4ee' if n=='flower' else '#f59ab5',.5,Subsurface_Weight=.2); g=mat('g','#4c9a3a',.5); daisy((0,0,.42),.72,p,gold()); tube('s',[(0,.06,.3),(.05,.08,-.4),(0,.05,-1.15)],.055,g); leaf((.03,.05,-.75),(.72,-.1,-.30),.17,g); leaf((.02,.05,-.95),(-.68,-.1,-.60),.16,g); cam=((1.6,-9,1.4),(0,0,-.05),88)
    elif n=='star': star((0,0,0),1.12,.42,gold(),0,.52); cam=((1.9,-9,2.0),(0,0,-.02),88)
    elif n=='mem':
        c=mat('cv','#8f2a3a',.45,Coat_Weight=.3); p=mat('pg','#fbf0d8',.8); R=(0,0,0); box((0,-.20,0),(1.5,.09,1.95),c); box((0,.20,0),(1.5,.09,1.95),c); box((.03,0,0),(1.38,.32,1.8),p,.02); box((-.74,0,0),(.09,.49,1.95),c,.04); star((.05,-.27,.18),.40,.08,gold()); ring((.05,-.26,.18),.55,.025,gold(),(pi/2,0,0)); box((.35,.0,-1.02),(.16,.03,.4),mat('rb','#f0ae2e',.5),.01); cam=((3.2,-9,2.6),(0,0,-.05),88)
    elif n=='cap':
        P=[(.02,0)]; z=np.linspace(-.82,.82,41); r=.10+.60*np.abs(np.sin(z/.82*pi/2))**1.4*(1-.0*z); lathe(np.c_[r,z],glass()); g=gold(); cyl((0,0,.93),.80,.80,.16,g); cyl((0,0,-.93),.80,.80,.16,g); s=mat('sand','#f6b84a',.7); z=np.linspace(-.82,-.36,14); lathe(np.r_[[[.001,-.82]],np.c_[(.10+.60*np.abs(np.sin(z/.82*pi/2))**1.4)*.9*np.linspace(1,.25,14)**.5,z],[[.001,-.34]]],s); z=np.linspace(.12,.45,10); lathe(np.r_[[[.001,.1]],np.c_[(.10+.60*np.sin(z/.82*pi/2)**1.4)*.88,z],[[.001,.45]]],s); tube('fl',[(0,0,.15),(0,0,-.5)],.022,s)
        for a in(.5,2.6,4.7): tube('p',[(.70*cos(a),.70*sin(a),-.9),(.70*cos(a),.70*sin(a),.9)],.045,g)
        cam=((1.6,-9,2.2),(0,0,0),88)
    elif n=='let':
        p=mat('p','#fbeed2',.7); q=mat('q','#f1dcb2',.7); box((0,0,0),(2.1,.16,1.4),p,.07); Z=lambda y,s:[(-1.0,y,.66*s),(0,y-.04,-.06*s),(1.0,y,.66*s)]
        for s in(1,): grid_obj('fl',A([[(-1.02,-.10,.68),(-1.02,-.10,.68)],[(0,-.12,.68),(0,-.17,-.16)],[(1.02,-.10,.68),(1.02,-.10,.68)]],float),q,.05)
        ball((0,-.22,-.10),.27,mat('wax','#b3202f',.3,Coat_Weight=.5),(1,.34,1)); star((0,-.33,-.10),.15,.05,gold()); cam=((2.4,-9,2.2),(0,0,0),88)
    elif n=='can':
        c=mat('c','#3f9aa8',.3,Coat_Weight=.6); g=gold(); cyl((.1,0,-.25),.72,.60,1.15,c,.08); tube('sp',[(-.45,0,-.45),(-.85,0,-.05),(-1.15,0,.50)],[.15,.11,.09],c); o=cyl((-1.22,0,.60),.24,.12,.16,g,.03); o.rotation_euler=(0,2.6,0); t=np.linspace(-.15,pi*.98,30); tube('h',np.c_[.28+.80*np.sin(t)*.9,0*t,.05+.62*np.cos(t)],.075,g); ring((.1,0,.32),.60,.05,g); cam=((1.4,-9,3.2),(-.06,0,.0),82)
    elif n=='drop':
        z=np.linspace(0,1,40); lathe(np.c_[.78*np.sin(pi*z)**.9*(1-z)**.55*1.35,-1+2.2*z],mat('dr','#4aa6e8',.08,Coat_Weight=1,Transmission_Weight=.35)); cam=((1.2,-9,1.6),(0,0,-.05),88)
    elif n=='lantern':
        g=gold(); k=mat('gl','#ffd98a',.3); b=k.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value=lin('#ffb347'); b.inputs['Emission Strength'].default_value=1.6; cyl((0,0,-.1),.42,.42,1.15,k,.1); cyl((0,0,-.80),.66,.58,.20,g); cyl((0,0,.62),.70,.20,.36,g); ring((0,0,1.0),.20,.05,g,(pi/2,0,0))
        for a in(.4,.4+pi/2,.4+pi,.4+1.5*pi): tube('p',[(.52*cos(a),.52*sin(a),-.75),(.52*cos(a),.52*sin(a),.5)],.05,g)
        cam=((1.6,-9,2.0),(0,0,.08),88)
    elif n=='feather':
        w=mat('w','#ffe9cf',.7,Subsurface_Weight=.2); w2=mat('w2','#f2a35e',.7); t=np.linspace(0,1,60); C=np.c_[-.55+1.15*t+.18*np.sin(t*3),0*t,-1.15+2.25*t]; tube('q',C,.05*(1-.75*t)+.008,mat('q','#b9793a',.5)); T=np.gradient(C,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]
        for s in(-1,1):
            for i in range(12,59,1):
                n_=A([T[i][2],0,-T[i][0]])*s; L=.42*math.sin(pi*min(1,(i-8)/52*.93+.05))**.7; leaf(C[i],C[i]+(n_*.75+T[i]*.75)*L+A([0,-.05,0]),.035,w if i<46 else w2,.05)
        cam=((1.0,-9,1.0),(.05,0,0),84)
    elif n=='jar':  # баночка гаданий: свитки с лентами, пробка, золотое горлышко. Крупно — jar.py
        R=np.random.default_rng(5); pp=mat('pp','#fbeccb',.75,Subsurface_Weight=.15); pe=mat('pe','#c99a55',.8); rb=[mat('r%d'%i,c,.35,Coat_Weight=.4) for i,c in enumerate(('#c8283c','#3f62c9','#f0ae2e','#8b4fc0'))]
        z=np.linspace(0,1,46); r=np.where(z<.07,.72+.16*np.sin(z/.07*pi/2),np.where(z<.74,.88,.88-.26*(.5-.5*np.cos(pi*np.clip((z-.74)/.16,0,1))))); y=-1.15+2.05*z
        lathe(np.r_[[[.001,-1.15]],np.c_[r,y],np.c_[r[::-1]-.045,np.maximum(y[::-1],-1.08)],[[.001,-1.08]]],glass('#e4f0ff'),96)
        ring((0,0,.80),.645,.05,gold()); ck=mat('ck','#c08a52',.85); cyl((0,0,1.06),.54,.62,.46,ck,.06)
        def scroll(c,ax,az,i,L=1.18,q=.165):
            e=(ax,0,az); o=[]; a=np.linspace(0,2*pi*3.2,110); k=q*(.34+.66*a/a[-1]); u=np.linspace(-L/2,L/2,2)
            m=grid_obj('roll',np.stack([np.stack([k*cos(a),k*sin(a),0*a+w],-1) for w in u],1),pp,.014); o.append(m)
            bpy.ops.mesh.primitive_torus_add(major_radius=q+.006,minor_radius=.03,major_segments=48,minor_segments=12); b=bpy.context.object; b.scale=(1,1,2.1); fin(b,rb[i%4]); o.append(b)
            for s_ in(-1,1):
                bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=1,location=(s_*.085,-q-.045,.02)); b=bpy.context.object; b.scale=(.085,.035,.055); b.rotation_euler=(0,s_*.35,0); fin(b,rb[i%4]); o.append(b)
            E=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(E)
            for b in o: b.parent=E
            E.location=c; E.rotation_euler=(ax,az,R.random()*.5-.25)
        scroll((-.36,-.30,-.42),.10,-.16,0); scroll((.06,-.42,-.50),-.02,.05,1,1.02); scroll((.44,-.22,-.40),.06,.20,2); scroll((-.16,.12,-.26),-.06,-.10,3,1.34); scroll((.24,.20,-.22),-.10,.12,0,1.36); scroll((-.50,.20,-.40),-.1,-.08,2)
        for i in range(9): a=i*2.4; star((.62*cos(a)*(.5+.5*R.random()),.55*sin(a),-.99+.06*R.random()),.10,.04,gold(),a)
        l=bpy.data.lights.new('in','POINT'); l.energy=34; l.color=(1,.72,.34); l.shadow_soft_size=.3; o=bpy.data.objects.new('in',l); bpy.context.collection.objects.link(o); o.location=(0,-.1,.45); o.visible_camera=False; o.visible_transmission=False; o.visible_glossy=False
        tube('tw',[(.655*cos(t),.655*sin(t),.70+.012*sin(9*t)) for t in np.linspace(0,2*pi,80)],.022,rb[0]); tube('tg',[(.10,-.66,.70),(.24,-.80,.50),(.30,-.93,.36)],.014,rb[0]); star((.34,-.97,.16),.25,.07,gold(),.15)
        cam=((1.5,-9,3.0),(0,0,.05),108)
    elif n[:4]=='mood':
        k=int(n[4]); planet((0,0,0),1.0,('#6d7fb8','#8f8fcb','#e8b04a','#f4a63c','#f7c33a')[k-1],k,0); face(k); cam=((.9,-9,1.2),(0,0,0),96)
    elif n=='set':
        g=gold(); t=np.linspace(0,2*pi,240,endpoint=False)[:,None]; f=np.linspace(0,2*pi,24,endpoint=False)[None]; q=.86+.16*np.tanh(4*np.cos(8*t)); r=np.where(np.cos(f)>0,q+.06*np.cos(f),.40-.06*np.abs(np.cos(f))); grid_obj('gear',np.stack(np.broadcast_arrays(r*sin(t),.26*np.sign(sin(f))*np.abs(sin(f))**.4,r*cos(t)),-1)[:, list(range(24))+[0]],g,closed=True); cam=((2.2,-9,1.8),(0,0,0),92)
    return cam
ALL='home goal habit year stats wins mem cap let star flower can drop lantern feather jar mood1 mood2 mood3 mood4 mood5 set'.split()
if __name__=='__main__':
    from PIL import Image
    out=os.path.abspath(sys.argv[1]); os.makedirs(out,exist_ok=True); U=os.path.join(H_,'../../../assets/ui')
    for n in sys.argv[2:] or ALL:
        rig.reset(); c=make(n); t=c[1]; rig.lights(t,.62); f=os.path.join(out,n+'.png'); rig.shoot(f,c[0],t,c[2],256,256,40,.15)
        im=Image.open(f).convert('RGBA'); a=np.array(im)[...,3]>12; y=np.where(a.any(1))[0]; x=np.where(a.any(0))[0]; im=im.crop((x[0],y[0],x[-1]+1,y[-1]+1)); k=max(im.size); q=Image.new('RGBA',(k,k)); q.alpha_composite(im,((k-im.width)//2,(k-im.height)//2)); p=os.path.join(U,n+'.webp'); q.resize((136,136),Image.LANCZOS).save(p,quality=86,method=6); print(n,k,os.path.getsize(p),flush=True)
