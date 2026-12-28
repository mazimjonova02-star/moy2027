"""Свет, камера, рендер."""
import bpy, math, numpy as np
from mathutils import Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.use_denoising=True; s.cycles.max_bounces=8; s.cycles.transparent_max_bounces=16; s.render.film_transparent=True; s.view_settings.view_transform='Khronos PBR Neutral'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(.16,.17,.36,1); b.inputs[1].default_value=.75; return s
def area(loc,to,size,power,col):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=power; l.color=col; o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def lights(c=(0,0,4.4),k=1.0):
    c=Vector(c)
    area(c+Vector((-5,-7,5.5)),c,3.4,1500*k,(1,.88,.72)); area(c+Vector((6,-6,1)),c,6,330*k,(.62,.66,1)); area(c+Vector((5.5,5.5,4)),c,2.5,1500*k,(1,.70,.38)); area(c+Vector((-6,5,3)),c,3,900*k,(.55,.65,1))
def shoot(path,frm,to,lens,w,h,samples=48,exposure=0.0):
    s=bpy.context.scene; c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=frm; o.rotation_euler=(Vector(to)-Vector(frm)).to_track_quat('-Z','Y').to_euler(); c.lens=lens; c.sensor_fit='AUTO'; s.camera=o
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.cycles.samples=samples; s.view_settings.exposure=exposure; s.render.filepath=path; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; bpy.ops.render.render(write_still=True)
