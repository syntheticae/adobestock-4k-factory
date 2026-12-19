"""
NonAI_011 Concept 7 (Wave 2 Blender 5.3.1 Cycles Hero — 16:9 Native 4K, 120f @ 24fps):
Minimalist Sunlit Terracotta & Desert Sandstone Architectural Relief 4K Loop (Cat 2)
======================================================================================
- Inspired by Luis Barragan / Ricardo Bofill desert modernist architectural minimalism
- 16 stepped curved cantilever sculptural terraces in alternating honed desert sandstone
  and artisanal sun-baked terracotta clay, with 4 restrained satin brushed bronze reveals
- Single combined ShaderNodeBump (ZERO chained bump bottlenecks!) + TEX_NOISE Detail <= 4.5
- Exact cyclic baked keyframes 1..(frames+1) with Blender 5.x slotted Action API fallback
- Calm upper-left sunlit desert stucco copy-space (~36%) for luxury architecture/real-estate titles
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


def make_mineral_plaster_material(name, col_a, col_b, roughness=0.46, bump_strength=0.045, coat=0.04):
    """Single-bump honed desert sandstone / terracotta clay PBR material (zero chained Bump!)."""
    mat = bpy.data.materials.new(name)
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord')

    # Broad sedimentary mineral clouding (Detail <= 4.5 for fast CPU Cycles!)
    n_macro = nt.nodes.new('ShaderNodeTexNoise')
    n_macro.inputs['Scale'].default_value = 2.4
    n_macro.inputs['Detail'].default_value = 4.2
    n_macro.inputs['Roughness'].default_value = 0.58

    # Fine tactile clay/limestone sand grain (Detail <= 4.5!)
    n_micro = nt.nodes.new('ShaderNodeTexNoise')
    n_micro.inputs['Scale'].default_value = 185.0
    n_micro.inputs['Detail'].default_value = 4.0
    n_micro.inputs['Roughness'].default_value = 0.65

    mix_col = nt.nodes.new('ShaderNodeMix')
    mix_col.data_type = 'RGBA'
    mix_col.inputs['A'].default_value = (*col_a, 1.0)
    mix_col.inputs['B'].default_value = (*col_b, 1.0)

    map_r = nt.nodes.new('ShaderNodeMapRange')
    map_r.inputs['From Min'].default_value = 0.25
    map_r.inputs['From Max'].default_value = 0.78
    map_r.inputs['To Min'].default_value = max(0.24, roughness - 0.08)
    map_r.inputs['To Max'].default_value = min(0.76, roughness + 0.10)

    # Combine macro + micro heights into ONE single ShaderNodeBump (1.5x faster Cycles!)
    math_m = nt.nodes.new('ShaderNodeMath')
    math_m.operation = 'MULTIPLY_ADD'
    math_m.inputs[1].default_value = 0.65

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = bump_strength
    bump.inputs['Distance'].default_value = 0.004

    bsdf.inputs['Metallic'].default_value = 0.0
    if 'Specular IOR Level' in bsdf.inputs:
        bsdf.inputs['Specular IOR Level'].default_value = 0.48
    if 'Coat Weight' in bsdf.inputs:
        bsdf.inputs['Coat Weight'].default_value = coat
        bsdf.inputs['Coat Roughness'].default_value = 0.28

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


def make_satin_bronze_material():
    """Warm brushed architectural champagne-bronze for restrained chamfered terrace reveals."""
    mat = bpy.data.materials.new('SatinWarmBronze')
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (160.0, 4.0, 4.0)

    noise = nt.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 16.0
    noise.inputs['Detail'].default_value = 4.0

    map_r = nt.nodes.new('ShaderNodeMapRange')
    map_r.inputs['From Min'].default_value = 0.30
    map_r.inputs['From Max'].default_value = 0.70
    map_r.inputs['To Min'].default_value = 0.19
    map_r.inputs['To Max'].default_value = 0.28

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.014
    bump.inputs['Distance'].default_value = 0.0012

    bsdf.inputs['Base Color'].default_value = (0.90, 0.72, 0.46, 1.0)
    bsdf.inputs['Metallic'].default_value = 0.94

    nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
    nt.links.new(mp.outputs['Vector'], noise.inputs['Vector'])
    nt.links.new(noise.outputs['Fac'], map_r.inputs['Value'])
    nt.links.new(noise.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(map_r.outputs['Result'], bsdf.inputs['Roughness'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def create_amphitheater_terrace_mesh(name, idx, total, segs=120, has_bronze=False):
    """
    Create one sweeping architectural curved cantilever terrace slab:
    - Monumental curved amphitheater arc geometry (boldly distinct from soft sine waves!)
    - Crisp architectural overhang lip casting deep velvet golden-hour crescent shadows
    - 45-degree precision chamfered leading rim carrying brushed warm bronze on hero tiers
    """
    bm = bmesh.new()
    t = idx / float(max(1, total - 1))

    # Bold architectural riser heights stepping up smoothly toward rear-right
    z_top = 0.24 + idx * 0.285
    slab_thick = 0.255
    overhang = 0.145

    # Concentric sweeping desert-amphitheater elliptical arcs centered off lower-right (+7.8, -8.5)
    cx, cy = 7.4, -7.8
    r_base = 12.6 - idx * 0.56
    r_back = 0.9

    ang_start = math.radians(88.0)
    ang_end = math.radians(218.0)

    rings = []
    for i in range(segs + 1):
        u = i / float(segs)
        ang = ang_start + u * (ang_end - ang_start)
        # Subtle sculpted architectural inflection along the sweeping circular terrace edge
        rad_mod = 0.28 * math.sin(u * math.pi * 2.0 + idx * 0.28)
        r_front = max(2.2, r_base + rad_mod)

        ca, sa = math.cos(ang), math.sin(ang)
        xf, yf = cx + ca * r_front, cy + sa * r_front
        x_in, y_in = cx + ca * (r_front - overhang), cy + sa * (r_front - overhang)
        xb, yb = cx + ca * r_back, cy + sa * r_back

        z_bot = z_top - slab_thick
        cw = 0.042 if has_bronze else 0.022
        ch = 0.036 if has_bronze else 0.018
        xc, yc = cx + ca * (r_front - cw), cy + sa * (r_front - cw)

        pts = [
            (xb, yb, z_bot),
            (x_in, y_in, z_bot),
            (xf, yf, z_top - ch - 0.03),
            (xf, yf, z_top - ch),
            (xc, yc, z_top),
            (xb, yb, z_top),
        ]
        rings.append([bm.verts.new(p) for p in pts])

    n_pts = len(rings[0])
    for i in range(segs):
        r0 = rings[i]
        r1 = rings[i + 1]
        for k in range(n_pts):
            kn = (k + 1) % n_pts
            face = bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
            face.material_index = 1 if (has_bronze and k == 3) else 0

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
    scene.view_settings.exposure = 0.08

    # Warm sunlit desert-sky gallery dome (soft dusty azure zenith -> warm apricot horizon!)
    world = bpy.data.worlds.new('DesertGalleryDome')
    scene.world = world
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (0.76, 0.64, 0.54, 1.0)
    ramp.color_ramp.elements[1].position = 0.68
    ramp.color_ramp.elements[1].color = (0.98, 0.94, 0.89, 1.0)
    bg.inputs['Strength'].default_value = 0.30

    nt.links.new(tc.outputs['Generated'], sep.inputs['Vector'])
    nt.links.new(sep.outputs['Z'], ramp.inputs['Fac'])
    nt.links.new(ramp.outputs['Color'], bg.inputs['Color'])
    nt.links.new(bg.outputs['Background'], out.inputs['Surface'])

    # Tactile desert architectural materials
    mat_sandstone = make_mineral_plaster_material(
        'HonedDesertSandstone',
        col_a=(0.76, 0.66, 0.54),
        col_b=(0.86, 0.78, 0.67),
        roughness=0.46,
        bump_strength=0.042,
        coat=0.05,
    )
    mat_terracotta = make_mineral_plaster_material(
        'ArtisanalTerracottaClay',
        col_a=(0.50, 0.21, 0.13),
        col_b=(0.64, 0.30, 0.19),
        roughness=0.52,
        bump_strength=0.052,
        coat=0.04,
    )
    mat_travertine_pale = make_mineral_plaster_material(
        'PaleSunlitTravertine',
        col_a=(0.83, 0.75, 0.65),
        col_b=(0.91, 0.85, 0.77),
        roughness=0.42,
        bump_strength=0.036,
        coat=0.06,
    )
    mat_plinth = make_mineral_plaster_material(
        'DesertStuccoPlinth',
        col_a=(0.84, 0.76, 0.67),
        col_b=(0.91, 0.85, 0.77),
        roughness=0.56,
        bump_strength=0.030,
        coat=0.02,
    )
    mat_bronze = make_satin_bronze_material()

    # Seamless desert-sand limewash plinth floor (forms calm sunlit left/upper-left copy space!)
    bm_f = bmesh.new()
    bmesh.ops.create_grid(bm_f, x_segments=1, y_segments=1, size=45.0)
    mesh_f = bpy.data.meshes.new('DesertPlinth')
    bm_f.to_mesh(mesh_f)
    bm_f.free()
    floor_obj = bpy.data.objects.new('DesertPlinth', mesh_f)
    bpy.context.collection.objects.link(floor_obj)
    floor_obj.data.materials.append(mat_plinth)

    # 14 sweeping concentric desert amphitheater terraces centered toward lower-right so upper-left ~36% is calm sunlit stucco copy space!
    num_tiers = 14
    terracotta_tiers = {1, 4, 7, 10, 13}
    bronze_tiers = {2, 6, 9, 12}
    total_frames = args.frames

    rig = bpy.data.objects.new('TerraceRig', None)
    bpy.context.collection.objects.link(rig)
    rig.location = (1.65, -0.95, 0.0)

    for k in range(num_tiers):
        has_bronze = k in bronze_tiers
        mesh = create_amphitheater_terrace_mesh(
            f'Terrace_{k:02d}_Mesh',
            idx=k,
            total=num_tiers,
            segs=110,
            has_bronze=has_bronze,
        )
        if k in terracotta_tiers:
            primary = mat_terracotta
        elif k % 2 == 0:
            primary = mat_travertine_pale
        else:
            primary = mat_sandstone
        mesh.materials.append(primary)
        mesh.materials.append(mat_bronze)

        obj = bpy.data.objects.new(f'Terrace_{k:02d}', mesh)
        bpy.context.collection.objects.link(obj)
        obj.parent = rig

        bev = obj.modifiers.new('MicroBevel', 'BEVEL')
        bev.width = 0.010
        bev.segments = 3
        bev.limit_method = 'ANGLE'
        bev.angle_limit = math.radians(28.0)

        wn = obj.modifiers.new('WeightedNormal', 'WEIGHTED_NORMAL')
        wn.weight = 100
        wn.keep_sharp = False

        # Smooth majestic architectural cantilever breathing baked cleanly 1..(N+1)
        phase_k = k * 0.34
        for f in range(1, total_frames + 2, 6):
            u_t = (f - 1) / float(total_frames)
            th = 2.0 * math.pi * u_t - phase_k
            dx = 0.14 * math.sin(th)
            dy = 0.14 * math.cos(th)
            dz = 0.055 * math.sin(th + 0.6)
            obj.location = (dx, dy, dz)
            obj.keyframe_insert(data_path='location', frame=f)
        set_bezier_handles(obj)

    # Oblique telephoto architectural camera framing curved terraces across lower-right 64% + serene sunlit stucco upper-left 36%!
    cam_data = bpy.data.cameras.new('MainCam')
    cam_data.lens = 54.0
    cam_data.clip_end = 150.0
    cam_data.dof.use_dof = False
    cam_obj = bpy.data.objects.new('MainCam', cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_loc = Vector((-5.6, 9.8, 11.4))
    cam_target = Vector((0.75, -0.45, 1.30))
    cam_obj.location = cam_loc
    cam_obj.rotation_euler = (cam_target - cam_loc).to_track_quat('-Z', 'Y').to_euler()
    scene.camera = cam_obj

    # 1. Warm Golden-Hour Mediterranean Architectural Sun Key (low raking angle -> long sculptural crescent shadows onto stucco!)
    sun_data = bpy.data.lights.new('GoldenHourSun', type='SUN')
    sun_data.energy = 5.2
    sun_data.color = (1.0, 0.88, 0.72)
    sun_data.angle = math.radians(3.4)
    sun_obj = bpy.data.objects.new('GoldenHourSun', sun_data)
    bpy.context.collection.objects.link(sun_obj)
    sun_obj.location = (9.0, -9.0, 8.0)

    # Subtle cyclic golden-hour sun breathing (f1 == f121 exact!)
    for f in range(1, total_frames + 2, 12):
        u_t = (f - 1) / float(total_frames)
        d = Vector((
            -0.70 + 0.08 * math.sin(2.0 * math.pi * u_t),
            0.60 + 0.07 * math.cos(2.0 * math.pi * u_t),
            -0.36 - 0.03 * math.sin(2.0 * math.pi * u_t),
        )).normalized()
        sun_obj.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        sun_obj.keyframe_insert(data_path='rotation_euler', frame=f)
    set_bezier_handles(sun_obj)

    def add_area(name, loc, target, energy, color, sx, sy, spread_deg=95.0):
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

    # 2. Cool Desert-Twilight Sky Fill (rich velvety dusty-blue shadow bounce contrasting warm terracotta!)
    add_area(
        'CoolAzureSkyFill',
        loc=(-9.5, 8.0, 8.5),
        target=(1.5, -1.5, 1.5),
        energy=420.0,
        color=(0.76, 0.87, 1.0),
        sx=10.0,
        sy=10.0,
        spread_deg=115.0,
    )

    # 3. Warm Studio Softbox Reflector (keeps brushed champagne-bronze chamfer bevels gleaming!)
    add_area(
        'WarmBronzeReflector',
        loc=(1.5, 10.5, 7.2),
        target=(1.8, -1.5, 1.8),
        energy=540.0,
        color=(1.0, 0.92, 0.80),
        sx=12.0,
        sy=4.8,
        spread_deg=90.0,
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
