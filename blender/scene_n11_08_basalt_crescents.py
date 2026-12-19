"""
NonAI_011 Concept 8 (Wave 2 Blender 5.3.1 Cycles Hero — 16:9 Native 4K, 120f @ 24fps):
Luxury 3D Dark Volcanic Basalt Sculpted Concave Crescent Shells & 24k Gold Rim 4K Loop (Cat 8)
==============================================================================================
- Inspired by Bang & Olufsen / Polestar / Architectural Pavilion minimalist gallery sculpture
- 8 nested beveled concave parabolic architectural crescent arcs emerging from a velvety matte
  dark volcanic slate gallery backdrop, with precision 45-deg satin brushed 24k champagne-gold
  leading rims catching grazing warm studio light & Blender 5.3 Cinema Fog Glow bloom
- Single merged ShaderNodeBump (ZERO chained bumps) + TEX_NOISE Detail <= 4.5 for rapid Cycles convergence
- Calm shadowed volcanic dark graphite left ~36% copy-space for flagship keynote & luxury titles
- Exact cyclic baked keyframes 1..(frames+1) with Blender 5.x slotted Action API fallback
"""

import argparse
import math
import os
import sys
import bmesh
import bpy
from mathutils import Vector


def parse_args():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument('--out-dir', required=True)
    p.add_argument('--engine', choices=['CYCLES', 'EEVEE'], default='CYCLES')
    p.add_argument('--width', type=int, default=3840)
    p.add_argument('--height', type=int, default=2160)
    p.add_argument('--fps', type=int, default=24)
    p.add_argument('--frames', type=int, default=120)
    p.add_argument('--samples', type=int, default=18)
    p.add_argument('--still', type=int, default=0)
    return p.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_bezier_handles(obj):
    if not (obj.animation_data and obj.animation_data.action):
        return
    action = obj.animation_data.action
    fcurves = getattr(action, 'fcurves', None)
    if fcurves is None and hasattr(action, 'layers'):
        fcurves = []
        for layer in action.layers:
            for strip in layer.strips:
                for bag in getattr(strip, 'channelbags', []):
                    fcurves.extend(bag.fcurves)
    for fc in (fcurves or []):
        for kp in fc.keyframe_points:
            kp.interpolation = 'BEZIER'
            kp.handle_left_type = 'AUTO_CLAMPED'
            kp.handle_right_type = 'AUTO_CLAMPED'


def make_honed_basalt_material(name, col_a=(0.024, 0.027, 0.033), col_b=(0.048, 0.052, 0.062), roughness=0.36):
    """Tactile dark matte honed volcanic basalt stone with single merged Bump node."""
    mat = bpy.data.materials.new(name)
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord')

    n_macro = nt.nodes.new('ShaderNodeTexNoise')
    n_macro.inputs['Scale'].default_value = 3.2
    n_macro.inputs['Detail'].default_value = 4.2
    n_macro.inputs['Roughness'].default_value = 0.56

    n_micro = nt.nodes.new('ShaderNodeTexNoise')
    n_micro.inputs['Scale'].default_value = 210.0
    n_micro.inputs['Detail'].default_value = 4.0
    n_micro.inputs['Roughness'].default_value = 0.64

    mix_col = nt.nodes.new('ShaderNodeMix')
    mix_col.data_type = 'RGBA'
    mix_col.inputs['A'].default_value = (*col_a, 1.0)
    mix_col.inputs['B'].default_value = (*col_b, 1.0)

    map_r = nt.nodes.new('ShaderNodeMapRange')
    map_r.inputs['From Min'].default_value = 0.25
    map_r.inputs['From Max'].default_value = 0.75
    map_r.inputs['To Min'].default_value = max(0.20, roughness - 0.07)
    map_r.inputs['To Max'].default_value = min(0.62, roughness + 0.09)

    math_m = nt.nodes.new('ShaderNodeMath')
    math_m.operation = 'MULTIPLY_ADD'
    math_m.inputs[1].default_value = 0.55

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.026
    bump.inputs['Distance'].default_value = 0.003

    bsdf.inputs['Metallic'].default_value = 0.08
    if 'Specular IOR Level' in bsdf.inputs:
        bsdf.inputs['Specular IOR Level'].default_value = 0.58
    if 'Coat Weight' in bsdf.inputs:
        bsdf.inputs['Coat Weight'].default_value = 0.10
        bsdf.inputs['Coat Roughness'].default_value = 0.24

    nt.links.new(tc.outputs['Object'], n_macro.inputs['Vector'])
    nt.links.new(tc.outputs['Object'], n_micro.inputs['Vector'])
    nt.links.new(n_macro.outputs['Fac'], mix_col.inputs['Factor'])
    nt.links.new(n_macro.outputs['Fac'], map_r.inputs['Value'])
    nt.links.new(n_macro.outputs['Fac'], math_m.inputs[0])
    nt.links.new(n_micro.outputs['Fac'], math_m.inputs[2])
    nt.links.new(math_m.outputs['Value'], bump.inputs['Height'])
    nt.links.new(mix_col.outputs['Result'], bsdf.inputs['Base Color'])
    nt.links.new(map_r.outputs['Result'], bsdf.inputs['Roughness'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def make_brushed_24k_gold_material():
    """High-contrast satin brushed 24k champagne-gold rim metal for Cycles Fog Glow glints."""
    mat = bpy.data.materials.new('Brushed24kGoldRim')
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (180.0, 5.0, 5.0)

    noise = nt.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 18.0
    noise.inputs['Detail'].default_value = 4.0

    map_r = nt.nodes.new('ShaderNodeMapRange')
    map_r.inputs['From Min'].default_value = 0.28
    map_r.inputs['From Max'].default_value = 0.72
    map_r.inputs['To Min'].default_value = 0.14
    map_r.inputs['To Max'].default_value = 0.23

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.012
    bump.inputs['Distance'].default_value = 0.001

    bsdf.inputs['Base Color'].default_value = (0.96, 0.78, 0.42, 1.0)
    bsdf.inputs['Metallic'].default_value = 0.98
    if 'Coat Weight' in bsdf.inputs:
        bsdf.inputs['Coat Weight'].default_value = 0.16
        bsdf.inputs['Coat Roughness'].default_value = 0.14

    nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
    nt.links.new(mp.outputs['Vector'], noise.inputs['Vector'])
    nt.links.new(noise.outputs['Fac'], map_r.inputs['Value'])
    nt.links.new(noise.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(map_r.outputs['Result'], bsdf.inputs['Roughness'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def create_crescent_shell_mesh(name, radius, depth, wall_thick, arc_start_deg, arc_end_deg, segs=96, has_gold_rim=True):
    """
    Create a monumental sculpted architectural curved crescent shell extending out of the wall:
    - Smooth concave inner shadow bowl + convex outer architectural flank
    - Precision 45-degree chamfered front-inner and front-outer lip catching warm 24k gold rim highlights!
    - Clean closed ends buried softly behind the gallery wall plane (zero awkward floating cut edges)
    """
    bm = bmesh.new()
    a0 = math.radians(arc_start_deg)
    a1 = math.radians(arc_end_deg)

    # Profile sits in (radial r, forward y) plane; shell curves in (X, Z) plane facing camera (-Y)!
    # Front face is at -depth (toward camera), rear face is embedded at +0.6 inside gallery wall.
    r_in = radius - wall_thick * 0.5
    r_out = radius + wall_thick * 0.5
    cham = 0.055 if has_gold_rim else 0.028

    rings = []
    for i in range(segs + 1):
        u = i / float(segs)
        ang = a0 + u * (a1 - a0)
        # Graceful architectural depth taper (deepest near arc center, sweeping smoothly back near ends!)
        taper = 0.58 + 0.42 * math.sin(u * math.pi)
        y_front = -depth * taper
        y_back = 0.75

        ca, sa = math.cos(ang), math.sin(ang)
        # 6-point architectural cross section around the crescent wall thickness
        profile = [
            (r_in, y_back),                    # 0: inner rear
            (r_in, y_front + cham),            # 1: inner front chamfer start
            (r_in + cham, y_front),            # 2: inner front chamfer crest (GOLD RIM!)
            (r_out - cham, y_front),           # 3: outer front crest (GOLD RIM!)
            (r_out, y_front + cham),           # 4: outer front chamfer end
            (r_out, y_back),                   # 5: outer rear
        ]
        ring = [bm.verts.new((r * ca, y, r * sa)) for (r, y) in profile]
        rings.append(ring)

    n_pts = len(rings[0])
    for i in range(segs):
        r0 = rings[i]
        r1 = rings[i + 1]
        for k in range(n_pts):
            kn = (k + 1) % n_pts
            f = bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
            # Faces k==1 (inner bevel), k==2 (front flat crest), k==3 (outer bevel) -> satin brushed 24k gold rim!
            if has_gold_rim and k in (1, 2, 3):
                f.material_index = 1
            else:
                f.material_index = 0

    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True
    return mesh


def build_scene(args):
    clear_scene()
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.render.resolution_x = args.width
    scene.render.resolution_y = args.height
    scene.render.resolution_percentage = 100
    scene.render.fps = args.fps
    scene.frame_start = 1
    scene.frame_end = args.frames
    scene.cycles.samples = args.samples

    scene.view_settings.view_transform = 'AgX'
    try:
        scene.view_settings.look = 'AgX - Medium High Contrast'
    except Exception:
        pass
    scene.view_settings.exposure = -0.05

    # Deep dark architectural studio world (keeps basalt rich museum obsidian while 24k gold rims sing!)
    world = bpy.data.worlds.new('BasaltGalleryWorld')
    scene.world = world
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    bg.inputs['Color'].default_value = (0.016, 0.020, 0.028, 1.0)
    bg.inputs['Strength'].default_value = 0.14
    nt.links.new(bg.outputs['Background'], out.inputs['Surface'])

    mat_basalt_a = make_honed_basalt_material('HonedBasaltDeep', (0.008, 0.010, 0.014), (0.018, 0.021, 0.028), roughness=0.36)
    mat_basalt_b = make_honed_basalt_material('HonedBasaltWarm', (0.014, 0.016, 0.020), (0.028, 0.031, 0.038), roughness=0.42)
    mat_wall = make_honed_basalt_material('VolcanicGalleryWall', (0.007, 0.009, 0.012), (0.015, 0.017, 0.023), roughness=0.52)
    mat_gold = make_brushed_24k_gold_material()

    # Vertical seamless volcanic basalt gallery wall (left 38% remains calm velvety dark copy space!)
    bm_w = bmesh.new()
    bmesh.ops.create_grid(bm_w, x_segments=1, y_segments=1, size=42.0)
    mesh_w = bpy.data.meshes.new('BasaltWall')
    bm_w.to_mesh(mesh_w)
    bm_w.free()
    wall_obj = bpy.data.objects.new('BasaltWall', mesh_w)
    bpy.context.collection.objects.link(wall_obj)
    wall_obj.rotation_euler = (math.radians(90.0), 0.0, 0.0)
    wall_obj.location = (0.0, 0.35, 0.0)
    wall_obj.data.materials.append(mat_wall)

    # 8 monumental nested concave basalt crescent architectural arcs anchored off right side (+6.45, 0, -0.10)
    # Every arc sweeps cleanly out of the right/top/bottom margins (ZERO blunt cut ends visible!) leaving 36% dark left copy space!
    rig = bpy.data.objects.new('CrescentPavilionRig', None)
    bpy.context.collection.objects.link(rig)
    rig.location = (6.45, 0.0, -0.10)

    shell_specs = [
        # (radius, depth, thick, a0_deg, a1_deg, gold_rim, phase_deg, rot_amp_deg, depth_amp)
        (1.85, 0.88, 0.20,  65, 295, True,    0.0, 5.2, 0.10),
        (2.58, 1.12, 0.22,  72, 288, False,  45.0, 4.6, 0.12),
        (3.34, 1.32, 0.24,  78, 282, True,   90.0, 4.2, 0.14),
        (4.14, 1.50, 0.25,  84, 276, True,  135.0, 3.8, 0.15),
        (4.96, 1.64, 0.26,  90, 270, False, 180.0, 3.4, 0.14),
        (5.82, 1.76, 0.28,  94, 266, True,  225.0, 3.0, 0.13),
        (6.70, 1.68, 0.29,  98, 262, False, 270.0, 2.6, 0.11),
        (7.62, 1.56, 0.30, 102, 258, True,  315.0, 2.2, 0.10),
    ]

    total_frames = args.frames
    for idx, (rad, dep, thick, a0, a1, has_gold, ph_deg, rot_amp, d_amp) in enumerate(shell_specs):
        mesh = create_crescent_shell_mesh(
            f'CrescentShell_{idx:02d}_Mesh',
            radius=rad,
            depth=dep,
            wall_thick=thick,
            arc_start_deg=a0,
            arc_end_deg=a1,
            segs=96,
            has_gold_rim=has_gold,
        )
        mesh.materials.append(mat_basalt_a if idx % 2 == 0 else mat_basalt_b)
        mesh.materials.append(mat_gold)

        obj = bpy.data.objects.new(f'CrescentShell_{idx:02d}', mesh)
        bpy.context.collection.objects.link(obj)
        obj.parent = rig

        bev = obj.modifiers.new('MicroBevel', 'BEVEL')
        bev.width = 0.008
        bev.segments = 3
        bev.limit_method = 'ANGLE'
        bev.angle_limit = math.radians(30.0)

        wn = obj.modifiers.new('WeightedNormal', 'WEIGHTED_NORMAL')
        wn.weight = 100
        wn.keep_sharp = False

        ph = math.radians(ph_deg)
        sign = 1.0 if idx % 2 == 0 else -1.0
        for f in range(1, total_frames + 2, 6):
            u_t = (f - 1) / float(total_frames)
            th = 2.0 * math.pi * u_t - ph
            obj.location = (0.0, -d_amp * math.sin(th), 0.0)
            obj.rotation_euler = (0.0, math.radians(rot_amp) * sign * math.sin(th), 0.0)
            obj.keyframe_insert(data_path='location', frame=f)
            obj.keyframe_insert(data_path='rotation_euler', frame=f)
        set_bezier_handles(obj)

    # Oblique luxury gallery telephoto camera framing nested basalt crescents on right 62%, calm dark obsidian copy-space left 38%!
    cam_data = bpy.data.cameras.new('MainCam')
    cam_data.lens = 54.0
    cam_data.clip_end = 150.0
    cam_data.dof.use_dof = False
    cam_obj = bpy.data.objects.new('MainCam', cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_loc = Vector((-2.6, -15.4, -0.35))
    cam_target = Vector((0.35, 0.0, -0.10))
    cam_obj.location = cam_loc
    cam_obj.rotation_euler = (cam_target - cam_loc).to_track_quat('-Z', 'Y').to_euler()
    scene.camera = cam_obj

    def add_area(name, loc, target, energy, color, sx, sy, spread_deg=65.0):
        ld = bpy.data.lights.new(name, type='AREA')
        ld.energy = energy
        ld.color = color
        ld.shape = 'RECTANGLE'
        ld.size = sx
        ld.size_y = sy
        if hasattr(ld, 'spread'):
            ld.spread = math.radians(spread_deg)
        lo = bpy.data.objects.new(name, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = Vector(loc)
        lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        return lo

    # 1. Grazing Warm Amber-Gold Architectural Studio Strip Light (carves deep dark shadow bowls + lights up 24k gold rims!)
    key_strip = add_area(
        'WarmAmberRimKey',
        loc=(10.5, -4.6, 6.2),
        target=(3.2, -0.6, -0.1),
        energy=1450.0,
        color=(1.0, 0.84, 0.58),
        sx=3.0,
        sy=11.0,
        spread_deg=38.0,
    )
    # Gentle cyclic orbital grazing light sweep (f1 == f121 exact!)
    for f in range(1, total_frames + 2, 12):
        u_t = (f - 1) / float(total_frames)
        ang = 2.0 * math.pi * u_t
        loc = Vector((10.5 + 1.4 * math.sin(ang), -4.6 + 1.0 * math.cos(ang), 6.2 + 1.2 * math.cos(ang)))
        key_strip.location = loc
        key_strip.rotation_euler = (Vector((3.2, -0.6, -0.1)) - loc).to_track_quat('-Z', 'Y').to_euler()
        key_strip.keyframe_insert(data_path='location', frame=f)
        key_strip.keyframe_insert(data_path='rotation_euler', frame=f)
    set_bezier_handles(key_strip)

    # 2. Restrained Cool Obsidian-Sapphire Rim Fill from upper-left (subtle separation without washing out dark basalt!)
    add_area(
        'CoolSlateFill',
        loc=(-9.5, -7.8, 5.5),
        target=(1.5, 0.0, 0.0),
        energy=145.0,
        color=(0.62, 0.78, 1.0),
        sx=7.5,
        sy=7.5,
        spread_deg=85.0,
    )

    # 3. Low Warm Champagne Specular Bounce Strip (catches lower undersides of brushed gold rims for subtle Fog Glow!)
    add_area(
        'ChampagneLowerBounce',
        loc=(3.4, -8.2, -7.4),
        target=(3.2, -0.5, 0.2),
        energy=780.0,
        color=(1.0, 0.84, 0.58),
        sx=10.5,
        sy=2.8,
        spread_deg=60.0,
    )

    os.makedirs(args.out_dir, exist_ok=True)
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.filepath = os.path.join(args.out_dir, 'frame_')
    scene.frame_set(1)
    return scene


if __name__ == '__main__':
    a = parse_args()
    sc = build_scene(a)
    if a.still > 0:
        sc.frame_set(a.still)
        out_png = os.path.join(a.out_dir, f'still_f{a.still:04d}.png')
        sc.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print(f'[STILL] {out_png}')
