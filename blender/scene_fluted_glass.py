import math
import os
import sys
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import parse_args, reset_scene, add_camera, add_area_light, make_emissive_material, render_animation

PRESETS = {
    'cobalt_cyan': {
        'bg': (0.008, 0.015, 0.04, 1.0),
        'ribbons': [
            ((0.04, 0.45, 1.0), 4.8, 0.95, 0.0),
            ((0.0, 0.85, 0.80), 4.0, -0.45, 2.1),
            ((0.36, 0.18, 0.95), 3.6, 0.20, 4.2),
            ((0.75, 0.88, 1.0), 2.8, -1.10, 1.05),
        ],
        'glass_tint': (0.86, 0.94, 1.0, 1.0),
    },
    'champagne_amber': {
        'bg': (0.025, 0.015, 0.008, 1.0),
        'ribbons': [
            ((1.0, 0.68, 0.25), 14.0, 1.1, 0.0),
            ((0.98, 0.86, 0.65), 11.0, -0.5, 2.0),
            ((0.95, 0.42, 0.16), 10.0, 0.4, 4.1),
            ((1.0, 0.95, 0.85), 8.0, -1.2, 1.1),
        ],
        'glass_tint': (1.0, 0.96, 0.90, 1.0),
    },
}


def make_fluted_glass_mat(tint):
    mat = bpy.data.materials.new('FlutedGlass')
    mat.use_nodes = True
    mat.use_raytrace_refraction = True
    mat.surface_render_method = 'DITHERED'
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = tint
    bsdf.inputs['Roughness'].default_value = 0.09
    bsdf.inputs['IOR'].default_value = 1.52
    bsdf.inputs['Transmission Weight'].default_value = 0.96
    bsdf.inputs['Coat Weight'].default_value = 0.5
    bsdf.inputs['Coat Roughness'].default_value = 0.03
    if 'Thin Wall' in bsdf.inputs:
        bsdf.inputs['Thin Wall'].default_value = False
    if 'Transmission Dispersion Scale' in bsdf.inputs:
        bsdf.inputs['Transmission Dispersion Scale'].default_value = 0.35

    tex = nt.nodes.new('ShaderNodeTexNoise')
    tex.inputs['Scale'].default_value = 140.0
    tex.inputs['Detail'].default_value = 3.0
    mr = nt.nodes.new('ShaderNodeMapRange')
    mr.inputs['To Min'].default_value = 0.06
    mr.inputs['To Max'].default_value = 0.14
    nt.links.new(tex.outputs['Fac'], mr.inputs['Value'])
    nt.links.new(mr.outputs['Result'], bsdf.inputs['Roughness'])
    return mat


def build_scene(args):
    preset = PRESETS.get(args.preset, PRESETS['cobalt_cyan'])
    scene = reset_scene(args, bg_color=preset['bg'], bg_strength=0.4)
    add_camera(location=(0.0, -7.2, 0.0), target=(0.0, 0.0, 0.0), lens=55.0)

    # Subtle metallic edge highlight on glass ribs
    add_area_light('TopRim', (0.0, -3.5, 5.5), (0.0, 0.0, 0.0), 180, (0.9, 0.95, 1.0), 10.0, 1.5)
    add_area_light('SideRim', (-6.0, -3.0, 0.0), (0.0, 0.0, 0.0), 120, (0.8, 0.9, 1.0), 2.0, 6.0)

    # 44 vertical half-cylinder architectural glass flutes
    glass_mat = make_fluted_glass_mat(preset['glass_tint'])
    flute_count = 44
    span_x = 9.4
    step = span_x / flute_count
    radius = step * 0.52

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=radius, depth=6.2, location=(0, 0, 0))
    proto = bpy.context.active_object
    proto.data.materials.append(glass_mat)
    for poly in proto.data.polygons:
        poly.use_smooth = True

    for i in range(flute_count):
        x = -span_x / 2 + (i + 0.5) * step
        if i == 0:
            obj = proto
        else:
            obj = proto.copy()
            bpy.context.collection.objects.link(obj)
        obj.location = (x, 0.0, 0.0)
        obj.scale = (1.0, 0.65, 1.0)

    # Curved glowing light ribbons drifting periodically behind glass
    ribbon_objs = []
    for idx, (col, strength, z_base, phase0) in enumerate(preset['ribbons']):
        bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, 2.2 + idx * 0.45, z_base))
        r = bpy.context.active_object
        r.name = f'Ribbon_{idx}'
        r.scale = (14.0, 0.62 + (idx % 2) * 0.25, 1.0)
        r.rotation_euler = (math.radians(90), 0.0, 0.0)
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.subdivide(number_cuts=32)
        bpy.ops.object.mode_set(mode='OBJECT')
        for poly in r.data.polygons:
            poly.use_smooth = True
        r.data.materials.append(make_emissive_material(f'RibMat_{idx}', col, strength))
        ribbon_objs.append((r, z_base, phase0, idx))

    total = args.frames

    def update_ribbons(scn):
        t = (scn.frame_current - 1) / total
        ang = 2.0 * math.pi * t
        for r, z_base, phase0, idx in ribbon_objs:
            r.location.x = math.sin(ang + phase0) * 2.2
            r.location.z = z_base + math.cos(ang * (1 if idx % 2 == 0 else 2) + phase0) * 0.85
            r.rotation_euler.y = math.sin(ang + phase0 * 0.7) * 0.28
            for v in r.data.vertices:
                v.co.z = 0.22 * math.sin(v.co.x * 5.0 + ang * 2.0 + phase0)
            r.data.update()

    bpy.app.handlers.frame_change_pre.clear()
    bpy.app.handlers.frame_change_pre.append(update_ribbons)
    update_ribbons(scene)
    return scene


if __name__ == '__main__':
    args = parse_args()
    scene = build_scene(args)
    render_animation(scene)
