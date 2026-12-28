"""python render.py prince|fox|rose|icon|scene [вых.папка] [масштаб] — итоговые картинки сайта."""
import sys,os,math; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, bpy, rig, prince, extras
from mathutils import Matrix
from sdf import *
from prince import mat,bump,srgb,lin,strand
def move(objs,M):
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
    for o in objs:
        if o.parent is None: o.parent=e
    e.matrix_world=M
def new(fn):
    a=set(bpy.data.objects); fn(); return [o for o in bpy.data.objects if o not in a]
def planet(R=9.0,n=150000):
    rng=np.random.default_rng(3); bpy.ops.mesh.primitive_uv_sphere_add(segments=160,ring_count=120,radius=R,location=(0,0,-R)); g=mat('ground','#2c4a1f',.95); bump(g,'ShaderNodeTexNoise',3,.6,.1); fin(bpy.context.object,g)
    # трава: кустиками, травинки гнутся под своим весом и по ветру
    tu=int(n/16); c=np.repeat(rng.random(tu)**.75*1.05,16); ph=np.repeat(rng.random(tu)*6.283,16); d=np.stack([np.sin(c)*np.cos(ph),np.sin(c)*np.sin(ph),np.cos(c)],1)+rng.normal(0,.011,(tu*16,3)); d/=np.linalg.norm(d,axis=1)[:,None]
    keep=d[:,1]<.35; d=d[keep]; m=len(d); L=(.26+.34*rng.random(m)**2)*np.repeat(.7+.6*rng.random(tu),16)[keep]; s=rng.normal(0,1,(m,3))+A([.7,0,0]); s-=d*np.sum(s*d,1)[:,None]; s/=np.linalg.norm(s,axis=1)[:,None]; k=np.linspace(0,1,7); b=.25+.6*rng.random(m)
    S=(d*(R-.02))[:,None]+A([0,0,-R])+L[:,None,None]*(d[:,None]*(k-.45*b[:,None]*k**2.2)[...,None]+s[:,None]*(b[:,None]*k**1.8)[...,None])
    q=bpy.data.materials.new('grass'); q.use_nodes=True; N=q.node_tree; B=N.nodes['Principled BSDF']; B.inputs['Roughness'].default_value=.42; B.inputs['Transmission Weight'].default_value=0; i=N.nodes.new('ShaderNodeHairInfo'); r=N.nodes.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].color=lin('#1f4a1c'); e[1].color=lin('#a9c95a'); x=e.new(.55); x.color=lin('#4f8c33')
    h=N.nodes.new('ShaderNodeHueSaturation'); v=N.nodes.new('ShaderNodeMath'); v.operation='MULTIPLY_ADD'; v.inputs[1].default_value=.6; v.inputs[2].default_value=.7; N.links.new(i.outputs['Random'],v.inputs[0]); N.links.new(v.outputs[0],h.inputs['Value']); N.links.new(i.outputs['Intercept'],r.inputs[0]); N.links.new(r.outputs[0],h.inputs['Color']); N.links.new(h.outputs[0],B.inputs['Base Color'])
    strand('grass',S,.0135*(1-k**1.6*.92),q)
    # мелкие цветы
    cs=[mat('f%d'%j,h_,.6,Subsurface_Weight=.2) for j,h_ in enumerate(('#f7a9bd','#fff2dc','#f3c14d'))]; yc=mat('fc','#f0b52e',.6)
    for j in range(34):
        c_=.12+rng.random()*.75; p_=-math.pi/2+rng.normal(0,1.0); d_=A([math.sin(c_)*math.cos(p_),math.sin(c_)*math.sin(p_),math.cos(c_)]); s_=np.cross(d_,A([.2,1,.1])); s_/=np.linalg.norm(s_); l_=np.cross(d_,s_); o=d_*(R+.34+.15*rng.random())+A([0,0,-R]); z=.11+.05*rng.random()
        for a in range(5):
            t=a*1.2566+j; f=s_*math.cos(t)+l_*math.sin(t); w=-s_*math.sin(t)+l_*math.cos(t); u=np.linspace(0,1,8)[:,None]; v_=np.linspace(-1,1,7)[None]; wd=np.sin(np.pi*np.clip(u*.9+.05,0,1))**.7*.52*z
            grid_obj('pt',o+f*(u*z*1.25)[...,None]+w*(v_*wd)[...,None]+d_*((.35*u*u-.12*v_*v_)*z)[...,None],cs[j%3],.004,1)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=z*.3,location=tuple(o+d_*z*.08)); fin(bpy.context.object,yc)
def on(a,R=9.0,y=0.0,turn=0.0,k=1.0):
    """поставить на планету: наклон a вправо, y — ближе к камере (радианы)"""
    T=Matrix.Translation((0,0,-R)); return T@Matrix.Rotation(a,4,'Y')@Matrix.Rotation(y,4,'X')@Matrix.Translation((0,0,R+.0))@Matrix.Rotation(turn,4,'Z')@Matrix.Scale(k,4)
def go(what,out,k=1.0,sm=64):
    S=lambda v:int(v*k); rig.reset(); f=os.path.join(os.path.abspath(out),what+'.png')
    if what=='prince': prince.build(); rig.lights(); rig.shoot(f,(3.6,-17,5.0),(1.05,0,3.85),66,S(900),S(1100),sm)
    if what=='fox': o=new(extras.fox); move(o,Matrix.Rotation(.75,4,'Z')); rig.lights((0,0,2.2),.6); rig.shoot(f,(1.6,-13,3.4),(.05,0,2.1),78,S(700),S(700),sm)
    if what=='rose': extras.rose((0,0,0),1.7); rig.lights((0,0,2.2),.6); rig.shoot(f,(3.0,-14,4.4),(0,0,2.15),84,S(560),S(740),sm)
    if what=='icon': prince.build(look=(.06,.02),flow=((1,.10),(1,.25))); rig.lights((0,0,6)); rig.shoot(f,(1.9,-11,6.5),(.12,0,5.98),88,S(1024),S(1024),sm,.1)
    if what=='scene':
        planet(n=int(150000*min(1,k*1.4))); p=new(lambda:prince.build(look=(-.12,-.10))); move(p,on(.17,y=.06,turn=-.45)); x=new(extras.fox); move(x,on(-.17,y=.10,turn=.75,k=.98)); r_=new(lambda:extras.rose((0,0,0),1.75)); move(r_,on(-.44,y=.02))
        rig.lights((0,0,3.5),1.25); rig.shoot(f,(.4,-23,6.2),(-.35,0,2.9),50,S(1200),S(900),sm)
if __name__=='__main__': go(sys.argv[1],sys.argv[2] if len(sys.argv)>2 else '.',float(sys.argv[3]) if len(sys.argv)>3 else 1.0,int(sys.argv[4]) if len(sys.argv)>4 else 64)
