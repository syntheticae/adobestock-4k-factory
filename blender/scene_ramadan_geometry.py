import math
import os
import sys
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import parse_args, reset_scene, add_camera, add_area_light, make_emissive_material, render_animation


def make_brass_mat():
    mat = bpy.data.materials.new('BrushedAntiqueGold')
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (0.86, 0.66, 0.28, 1.0)
    bsdf.inputs['Metallic'].default_value = 0.96
    bsdf.inputs['Roughness'].default_value = 0.22
    bsdf.inputs['Coat Weight'].default_value = 0.3
    bsdf.inputs['Coat Roughness'].default_value = 0.08
    return mat


def make_frosted_ring_mat():
    mat = bpy.data.materials.new('FrostedSapphireGlass')
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (0.35, 0.58, 0.95, 1.0)
    bsdf.inputs['Roughness'].default_value = 0.22
    bsdf.inputs['IOR'].default_value = 1.48
    bsdf.inputs['Transmission Weight'].default_value = 0.85
    return mat


def create_star_frame(name, radius, thickness, y_pos, mat):
    """Creates a true 8-pointed Rub el Hizb architectural brass star from two overlapping squares rotated 45 deg around Y."""
    parent = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(parent)
    parent.location = (0, y_pos, 0)
    for idx, rot_deg in enumerate((0.0, 45.0)):
        sq = bpy.data.objects.new(f'{name}_sq_{idx}', None)
        bpy.context.collection.objects.link(sq)
        sq.parent = parent
        sq.rotation_euler = (0.0, math.radians(rot_deg), 0.0)
        half = radius * 0.72
        bars = [
            ((0.0, 0.0, half), (half * 2.0 + thickness, thickness, thickness)),
            ((0.0, 0.0, -half), (half * 2.0 + thickness, thickness, thickness)),
            ((half, 0.0, 0.0), (thickness, thickness, half * 2.0 + thickness)),
            ((-half, 0.0, 0.0), (thickness, thickness, half * 2.0 + thickness)),
        ]
        for loc, scl in bars:
            bpy.ops.mesh.primitive_cube_add(size=1.0)
            bar = bpy.context.active_object
            bar.location = loc
            bar.scale = scl
            bar.parent = sq
            bar.data.materials.append(mat)
    return parent


def build_scene(args):
    scene = reset_scene(args, bg_color=(0.010, 0.018, 0.045, 1.0), bg_strength=0.45)
    add_camera(location=(0.0, -13.2, 0.0), target=(0.0, 0.0, 0.0), lens=50.0, fstop=2.0, use_dof=True)

    add_area_light('KeyGold', (3.5, -7.5, 4.5), (0, 0, 0), 1400, (1.0, 0.85, 0.54), 8.0, 8.0)
    add_area_light('FillLeft', (-4.5, -6.5, -2.5), (0, 0, 0), 520, (0.35, 0.62, 1.0), 8.0, 6.0)
    add_area_light('CoreBackGlow', (0.0, 5.2, 0.0), (0, 0, 0), 1600, (1.0, 0.72, 0.28), 4.5, 4.5)

    # Soft dark velvet backdrop catching warm golden radial halo behind star
    bpy.ops.mesh.primitive_plane_add(size=26.0, location=(0, 6.2, 0), rotation=(math.radians(90), 0, 0))
    back_plane = bpy.context.active_object
    bmat = bpy.data.materials.new('MidnightVelvet')
    bmat.use_nodes = True
    bsdf = bmat.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (0.015, 0.028, 0.068, 1.0)
    bsdf.inputs['Roughness'].default_value = 0.82
    back_plane.data.materials.append(bmat)

    brass = make_brass_mat()
    glass = make_frosted_ring_mat()
    orb_mat = make_emissive_material('GoldDustOrb', (1.0, 0.78, 0.34), strength=7.5)

    star_outer = create_star_frame('StarOuter', 2.05, 0.065, 0.35, brass)
    star_mid = create_star_frame('StarMid', 1.42, 0.055, -0.25, brass)
    star_inner = create_star_frame('StarInner', 0.82, 0.042, -0.75, brass)

    bpy.ops.mesh.primitive_torus_add(major_radius=2.65, minor_radius=0.048, major_segments=96, minor_segments=24, location=(0, 0.85, 0), rotation=(math.radians(90), 0, 0))
    ring_a = bpy.context.active_object
    for p in ring_a.data.polygons:
        p.use_smooth = True
    ring_a.data.materials.append(glass)

    # 84 seamlessly wrapping golden dust orbs drifting upward
    orbs = []
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.018, location=(0, 0, -20))
    orb_proto = bpy.context.active_object
    orb_proto.data.materials.append(orb_mat)
    for i in range(84):
        o = orb_proto if i == 0 else orb_proto.copy()
        if i > 0:
            bpy.context.collection.objects.link(o)
        ang0 = i * 2.399963
        rad = 1.1 + (i % 21) * 0.24
        x0 = math.cos(ang0) * rad * 1.55
        y0 = -3.8 + (i % 13) * 0.65
        z0 = -3.8 + (i / 84.0) * 7.6
        sc = 0.45 + (i % 5) * 0.24
        o.scale = (sc, sc, sc)
        orbs.append((o, x0, y0, z0, ang0))

    total = args.frames

    def update_lattice(scn):
        t = (scn.frame_current - 1) / total
        ang = 2.0 * math.pi * t
        # Exact 90-degree (pi/2) symmetry for 8-pointed star -> 100% seamless loop!
        star_outer.rotation_euler.y = (math.pi / 4.0) * t
        star_mid.rotation_euler.y = -(math.pi / 2.0) * t
        star_inner.rotation_euler.y = (math.pi / 2.0) * t
        star_mid.rotation_euler.x = math.sin(ang) * 0.10
        ring_a.rotation_euler.z = math.sin(ang) * 0.12

        span_z = 6.8
        for o, x0, y0, z0, a0 in orbs:
            z = ((z0 + t * span_z + span_z / 2.0) % span_z) - span_z / 2.0
            o.location = (x0 + math.sin(ang + a0) * 0.22, y0, z)

    bpy.app.handlers.frame_change_pre.clear()
    bpy.app.handlers.frame_change_pre.append(update_lattice)
    update_lattice(scene)
    return scene


if __name__ == '__main__':
    args = parse_args()
    scene = build_scene(args)
    render_animation(scene)
