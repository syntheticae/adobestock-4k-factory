import argparse
import math
import os
import sys
import bpy


def parse_args():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument('--out-dir', required=True, help='Directory for rendered PNG frames')
    p.add_argument('--preset', default='default')
    p.add_argument('--width', type=int, default=3840)
    p.add_argument('--height', type=int, default=2160)
    p.add_argument('--fps', type=int, default=30)
    p.add_argument('--frames', type=int, default=300)
    p.add_argument('--samples', type=int, default=24)
    p.add_argument('--preview', action='store_true')
    args = p.parse_args(argv)
    if args.preview:
        args.width = 1280
        args.height = 720
        args.frames = min(args.frames, 16)
        args.samples = 12
    return args


def reset_scene(args, bg_color=(0.012, 0.018, 0.035, 1.0), bg_strength=0.25):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE'
    scene.render.resolution_x = args.width
    scene.render.resolution_y = args.height
    scene.render.resolution_percentage = 100
    scene.render.fps = args.fps
    scene.frame_start = 1
    scene.frame_end = args.frames

    scene.eevee.taa_render_samples = args.samples
    scene.eevee.use_shadows = True
    try:
        scene.eevee.use_raytracing = True
    except Exception:
        pass

    try:
        scene.view_settings.view_transform = 'AgX'
        scene.view_settings.look = 'AgX - Medium High Contrast'
    except Exception:
        pass
    scene.view_settings.exposure = 0.0

    world = bpy.data.worlds.new('StudioWorld')
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    bg.inputs['Color'].default_value = bg_color
    bg.inputs['Strength'].default_value = bg_strength
    nt.links.new(bg.outputs['Background'], out.inputs['Surface'])

    os.makedirs(args.out_dir, exist_ok=True)
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.image_settings.compression = 15
    scene.render.filepath = os.path.join(args.out_dir, 'frame_')
    return scene


def add_camera(location, target=(0, 0, 0), lens=50.0, fstop=2.8, use_dof=False):
    cam_data = bpy.data.cameras.new('MainCam')
    cam_data.lens = lens
    cam_data.clip_end = 200.0
    cam_obj = bpy.data.objects.new('MainCam', cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = location
    direction = (
        target[0] - location[0],
        target[1] - location[1],
        target[2] - location[2],
    )
    from mathutils import Vector
    cam_obj.rotation_euler = Vector(direction).to_track_quat('-Z', 'Y').to_euler()
    if use_dof:
        cam_data.dof.use_dof = True
        cam_data.dof.focus_distance = Vector(direction).length
        cam_data.dof.aperture_fstop = fstop
    bpy.context.scene.camera = cam_obj
    return cam_obj


def add_area_light(name, location, target, energy, color, size_x, size_y=None):
    from mathutils import Vector
    ldata = bpy.data.lights.new(name, type='AREA')
    ldata.energy = energy
    ldata.color = color
    if size_y is not None:
        ldata.shape = 'RECTANGLE'
        ldata.size = size_x
        ldata.size_y = size_y
    else:
        ldata.shape = 'SQUARE'
        ldata.size = size_x
    lobj = bpy.data.objects.new(name, ldata)
    bpy.context.collection.objects.link(lobj)
    lobj.location = location
    d = Vector(target) - Vector(location)
    lobj.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    return lobj


def make_emissive_material(name, color, strength=5.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    em = nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = (*color, 1.0)
    em.inputs['Strength'].default_value = strength
    nt.links.new(em.outputs['Emission'], out.inputs['Surface'])
    return mat


def render_animation(scene):
    bpy.ops.render.render(animation=True)
