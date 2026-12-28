"""Лепка: поле расстояний на сетке numpy -> сетка треугольников -> объект Blender."""
import numpy as np, bpy
from skimage.measure import marching_cubes
A=np.asarray
def ln(*v): return np.sqrt(sum(x*x for x in v))
class G:
    """узлы сетки X,Y,Z; фигуры возвращают поле того же размера"""
    def __init__(s,lo,hi,h):
        s.lo,s.h=A(lo,float),h
        ax=[np.arange(a,b+h,h,dtype=np.float32) for a,b in zip(lo,hi)]
        s.X,s.Y,s.Z=np.meshgrid(*ax,indexing='ij')
    def ell(s,c,r):
        r=(r,)*3 if np.isscalar(r) else r
        x,y,z=s.X-c[0],s.Y-c[1],s.Z-c[2]
        a=ln(x/r[0],y/r[1],z/r[2]); b=ln(x/r[0]**2,y/r[1]**2,z/r[2]**2)
        return a*(a-1)/np.maximum(b,1e-6)
    def cap(s,a,b,r0,r1=None,sy=1):
        r1=r0 if r1 is None else r1; a,b=A(a,float),A(b,float); d=b-a
        px,py,pz=s.X-a[0],s.Y-a[1],s.Z-a[2]
        t=np.clip((px*d[0]+py*d[1]+pz*d[2])/d.dot(d),0,1)
        return ln(px-t*d[0],(py-t*d[1])/sy,pz-t*d[2])-(r0+(r1-r0)*t)
    def chain(s,P,R,k=.08):
        f=None
        for i in range(len(P)-1):
            g=s.cap(P[i],P[i+1],R[i],R[i+1]); f=g if f is None else un(f,g,k)
        return f
def un(a,b,k=0):
    if k<=0: return np.minimum(a,b)
    h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*h*k/6
def cut(a,b,k=0): return -un(-a,b,k)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def to_obj(name,g,f,col=None,mat=None,smooth=2):
    v,fc,_,_=marching_cubes(f,0); v=v*g.h+g.lo
    me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],fc.tolist()); me.update()
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob)
    if smooth:
        m=ob.modifiers.new('s','LAPLACIANSMOOTH'); m.iterations=smooth; m.lambda_factor=.25
    if col is not None: paint(ob,col(v))
    fin(ob,mat); return ob
def paint(ob,c):
    a=ob.data.color_attributes.new('Col','FLOAT_COLOR','POINT')
    c=np.c_[c,np.ones(len(c))].astype(np.float32); a.data.foreach_set('color',c.ravel())
def fin(ob,mat):
    ob.data.polygons.foreach_set('use_smooth',[True]*len(ob.data.polygons))
    if mat: ob.data.materials.append(mat)
def grid_obj(name,P,mat=None,thick=0,sub=0,closed=False):
    """P: массив (nu,nv,3)"""
    nu,nv=P.shape[:2]; F=[]
    for i in range(nu if closed else nu-1):
        for j in range(nv-1):
            a=i*nv+j; b=((i+1)%nu)*nv+j; F.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new(name); me.from_pydata(P.reshape(-1,3).tolist(),[],F); me.update()
    uv=me.uv_layers.new(name='UV'); L=np.zeros(len(me.loops),int); me.loops.foreach_get('vertex_index',L)
    uv.data.foreach_set('uv',np.c_[(L//nv)/max(1,nu-1),(L%nv)/(nv-1)].astype(np.float32).ravel())
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob)
    if thick: m=ob.modifiers.new('t','SOLIDIFY'); m.thickness=thick; m.offset=0
    if sub: m=ob.modifiers.new('d','SUBSURF'); m.levels=m.render_levels=sub
    fin(ob,mat); return ob
def tube(name,P,R,mat=None,n=14):
    P=A(P,float); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; o=[]
    up=A([.13,.31,.94])
    for p,t,r in zip(P,T,np.broadcast_to(R,len(P))):
        a=np.cross(t,up); a/=np.linalg.norm(a); b=np.cross(t,a); q=np.linspace(0,2*np.pi,n,endpoint=False)
        o.append(p+r*(np.outer(np.cos(q),a)+np.outer(np.sin(q),b)))
    return grid_obj(name,np.transpose(A(o),(1,0,2)),mat,closed=True)
