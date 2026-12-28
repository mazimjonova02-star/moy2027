"""python export.py — лёгкая сетка принца для заставки: m/prince3d.js (вершины, цвет с запечённой тенью, пряди волос)."""
import sys,os,base64; H_=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H_)
import numpy as np, bpy, rig, prince
from sdf import *
from prince import srgb
rig.reset(); s=bpy.context.scene
head=prince.head(.045); E=prince.eyes((0,.05)); coat,arm=prince.coat(h=.055); hands=prince.hands(arm,head.data.materials[0],h=.03); tr,bo=prince.legs(.10,.05); sc=prince.scarf(flow=((1,.35),(1,.7))); G_=prince.guides(170,k=8); per=prince.hair(prince.guides(150),30)
S=lambda h:lambda n:np.tile(srgb(h),(n,1))
def reals(pref): return [o for o in bpy.data.objects if o.name.split('.')[0]==pref]
#      объект, доля граней, цвет (None = свой), группа 0 тело / 1 голова / 2 концы шарфа
J=[(head,1900,None,1),(coat,2300,None,0),(tr,260,S('#e8d8ba'),0),(bo,900,S('#6d3a20'),0)]
J+=[(o,230,S('#f1bf9d'),0) for o in hands]+[(o,560,S('#f0a322'),0) for o in reals('scarf')]+[(o,420,S('#f0a322'),2) for o in reals('tail')]
J+=[(o,90,S('#5b2f1c'),0) for o in reals('belt')]+[(o,420,None,1) for o in reals('eye')]
J+=[(o,60,S('#4a2a14'),1) for o in reals('lash')]+[(o,70,S('#ffcf6a'),0) for o in reals('buckle')]+[(o,24,S('#ffcf6a'),0) for o in reals('Sphere')]
V,C,F,Gp=[],[],[],[]; n0=0
s.cycles.samples=24; s.world.light_settings.distance=1.6
for o,want,colf,g in J:
    for x in bpy.data.objects: x.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active=o
    m=o.modifiers.new('tri','TRIANGULATE')
    dep=bpy.context.evaluated_depsgraph_get(); nf=len(o.evaluated_get(dep).data.polygons)
    m=o.modifiers.new('dec','DECIMATE'); m.ratio=min(1,want/nf)
    bpy.ops.object.convert(target='MESH'); me=o.data
    a=me.color_attributes.new('AO','FLOAT_COLOR','POINT'); me.color_attributes.active_color=a
    bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
    n=len(me.vertices); v=np.zeros(n*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3)
    v=v@np.array(o.matrix_world)[:3,:3].T+np.array(o.matrix_world)[:3,3]
    ao=np.zeros(n*4,np.float32); me.color_attributes['AO'].data.foreach_get('color',ao); ao=ao.reshape(-1,4)[:,0]
    if o.name.startswith('tail'): v[:,0]*=-1   # в заставке ветер дует ему в правое плечо
    if colf is None: c=np.zeros(n*4,np.float32); me.color_attributes['Col'].data.foreach_get('color',c); c=c.reshape(-1,4)[:,:3]
    else: c=colf(n)
    if o.name.startswith('eye'): ao=np.maximum(ao,.8)
    c=np.clip(c,0,1)*(.30+.70*np.clip(ao,0,1))[:,None]
    t=np.zeros(len(me.polygons)*3,int); me.polygons.foreach_get('vertices',t); t=t.reshape(-1,3)
    if o.name.startswith('tail'): t=t[:,::-1]
    # порядок вершин как в треугольниках: разности индексов маленькие, сжимается лучше
    _,fi=np.unique(t.ravel(),return_index=True); od=t.ravel()[np.sort(fi)]; inv=np.zeros(n,int)-1; inv[od]=np.arange(len(od)); v,c,t=v[od],c[od],inv[t]; n=len(od)
    V.append(v); C.append(c); F.append(t+n0); Gp+=[g]*n; n0+=n; print(o.name,n,len(t),round(float(ao.mean()),2))
V,C,F,Gp=np.concatenate(V),np.concatenate(C),np.concatenate(F),A(Gp)
q=lambda v:np.clip(np.round((v+A([4,4,.5]))/9*4095),0,4095).astype(int)   # 12 бит на координату
def enc(I,cols):
    d=np.diff(I,axis=0,prepend=np.zeros((1,cols),int)); z=(d<<1)^(d>>63); z=z.ravel(); lo,hi=(z&255).astype(np.uint8),(z>>8).astype(np.uint8); return lo.tobytes()+hi.tobytes()
b64=lambda b:base64.b64encode(b).decode()
c8=np.round(np.sqrt(C)*255).astype(np.uint8)
cd=np.diff(c8.astype(int),axis=0,prepend=np.zeros((1,3),int)).astype(np.uint8)
rl=[]; 
for g in Gp:
    if rl and rl[-1][0]==g: rl[-1][1]+=1
    else: rl.append([int(g),1])
# пряди волос: осевые точки, толщину и цвет достраивает заставка
H=q(G_.reshape(-1,3))
js='/* Собран tools/art/blender/export.py, руками не править. Принц для заставки: v вершины, c цвет с тенью, f грани, g группы (0 тело, 1 голова, 2 шарф), h пряди. */\n'
js+="(A=>A.reg('prince3d',{n:%d,t:%d,k:%d,g:%s,\nv:'%s',\nc:'%s',\nf:'%s',\nh:'%s'}))(self.M27);\n"%(len(V),len(F),G_.shape[1],str(rl).replace(' ',''),b64(enc(q(V),3)),b64(cd.tobytes()),b64(enc(F,3)),b64(enc(H,3)))
open(os.path.join(H_,'../../../m/prince3d.js'),'w').write(js); import gzip; print(len(V),len(F),len(js),len(gzip.compress(js.encode())))
