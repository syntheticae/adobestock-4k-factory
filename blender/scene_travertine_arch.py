import math
import os
import sys
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import parse_args, reset_scene, add_camera, add_area_light, render_animation


def make_travertine_mat(name, col_a=(0.84, 0.78, 0.70, 1.0), col_b=(0.72, 0.65, 0.56, 1.0)):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Roughness'].default_value = 0.68

    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1.5, 1.5, 8.5)
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])

    noise = nt.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 4.5
    noise.inputs['Detail'].default_value = 9.0
    noise.inputs['Roughness'].default_value = 0.62
    noise.inputs['Distortion'].default_value = 0.8
    nt.links.new(mp.outputs['Vector'], noise.inputs['Vector'])

    mix = nt.nodes.new('ShaderNodeMix')
    mix.data_type = 'RGBA'
    mix.inputs['A'].default_value = col_a
    mix.inputs['B'].default_value = col_b
    nt.links.new(noise.outputs['Fac'], mix.inputs['Factor'])
    nt.links.new(mix.outputs['Result'], bsdf.inputs['Base Color'])

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.22
    bump.inputs['Distance'].default_value = 0.04
    nt.links.new(noise.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    return mat


def build_scene(args):
    scene = reset_scene(args, bg_color=(0.88, 0.82, 0.74, 1.0), bg_strength=0.45)
    add_camera(location=(0.0, -7.2, 1.65), target=(0.0, 0.0, 1.35), lens=50.0, fstop=3.2, use_dof=True)

    stone = make_travertine_mat('TravertineMain')
    plaster = make_travertine_mat('WarmLimewash', (0.90, 0.85, 0.78, 1.0), (0.81, 0.75, 0.67, 1.0))

    # Floor & Back Architectural Wall
    bpy.ops.mesh.primitive_plane_add(size=24.0, location=(0, 0, 0))
    bpy.context.active_object.data.materials.append(stone)

    bpy.ops.mesh.primitive_plane_add(size=22.0, location=(0, 3.2, 6.0), rotation=(math.radians(90), 0, 0))
    bpy.context.active_object.data.materials.append(plaster)

    # Twin minimalist architectural columns framing negative space
    for sx in (-3.6, 3.6):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.58, depth=9.0, location=(sx, 2.1, 4.5))
        c = bpy.context.active_object
        for p in c.data.polygons:
            p.use_smooth = True
        c.data.materials.append(stone)

    # Sculpted circular product showcase podium (blank commercial stage)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.25, depth=0.95, location=(0.0, 0.0, 0.475))
    pod = bpy.context.active_object
    for p in pod.data.polygons:
        p.use_smooth = True
    pod.data.materials.append(stone)

    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.42, depth=0.14, location=(0.0, 0.0, 0.07))
    base = bpy.context.active_object
    for p in base.data.polygons:
        p.use_smooth = True
    base.data.materials.append(stone)

    # Warm Golden Afternoon Sun + soft ivory fill bounce
    from mathutils import Vector
    sun_data = bpy.data.lights.new('GoldenSun', type='SUN')
    sun_data.energy = 6.2
    sun_data.color = (1.0, 0.85, 0.64)
    sun_data.angle = math.radians(2.8)
    sun_obj = bpy.data.objects.new('GoldenSun', sun_data)
    bpy.context.collection.objects.link(sun_obj)
    sun_obj.rotation_euler = (math.radians(58), math.radians(10), math.radians(-32))

    add_area_light('WarmBounce', (-4.5, -4.0, 3.2), (0, 0, 1.0), 110, (1.0, 0.94, 0.86), 5.0, 4.0)

    # Place 3D botanical frond gobo far along the sun ray (100% off-camera, soft natural botanical shadows!)
    sun_to_sky = sun_obj.rotation_euler.to_quaternion() @ Vector((0.0, 0.0, 1.0))
    target_pt = Vector((0.25, 2.2, 1.85))
    gobo_pos = target_pt + sun_to_sky * 7.8
    gobo_root = bpy.data.objects.new('LeafGoboRoot', None)
    bpy.context.collection.objects.link(gobo_root)
    gobo_root.location = gobo_pos
    gobo_root.rotation_euler = sun_obj.rotation_euler

    gobo_mat = bpy.data.materials.new('ShadowCaster')
    gobo_mat.use_nodes = True
    gobo_mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.08, 0.1, 0.06, 1.0)

    fronds = []
    for k in range(20):
        bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, 0, 0))
        leaf = bpy.context.active_object
        a = (k - 9.5) * 0.19
        side = -1.0 if k % 2 == 0 else 1.0
        leaf.scale = (2.8 + (k % 3) * 0.4, 0.14 + (k % 2) * 0.05, 1.0)
        leaf.location = (side * 1.35, (k - 9.5) * 0.28, 0.0)
        leaf.rotation_euler = (0.12, 0.08 * side, a * 0.45)
        leaf.parent = gobo_root
        leaf.data.materials.append(gobo_mat)
        fronds.append((leaf, a * 0.45, k))

    total = args.frames
    base_rot = sun_obj.rotation_euler.copy()

    def update_breeze(scn):
        t = (scn.frame_current - 1) / total
        ang = 2.0 * math.pi * t
        gobo_root.rotation_euler.x = base_rot.x + math.sin(ang) * 0.09
        gobo_root.rotation_euler.y = base_rot.y + math.cos(ang) * 0.07
        gobo_root.rotation_euler.z = base_rot.z + math.sin(ang * 2.0) * 0.05
        for leaf, a0, k in fronds:
            leaf.rotation_euler.z = a0 + math.sin(ang * 2.0 + k * 0.4) * 0.09

    bpy.app.handlers.frame_change_pre.clear()
    bpy.app.handlers.frame_change_pre.append(update_breeze)
    update_breeze(scene)
    return scene


if __name__ == '__main__':
    args = parse_args()
    scene = build_scene(args)
    render_animation(scene)
