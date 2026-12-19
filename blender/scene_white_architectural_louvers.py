"""
Sculptural Layered Alabaster Architectural Waves (v3) — Non-AI Native 4K 3D Loop
================================================================================
Museum-grade elevated white minimalist architectural motion background:
  - 22 sweeping parametric curved alabaster-porcelain contour shells (Zaha Hadid /
    Calatrava / Apple Gallery aesthetic — fluid organic S-curves, zero stiff bars
    or generic flat low-poly triangles)
  - Balanced Golden-Ratio framing: ~65% cascading sculptural alabaster relief
    sweeping from lower-left across center to upper-right + ~35% calm sunlit
    alabaster copy-space in the upper-left for corporate titles/logos
  - Deep overhanging curved terraces with velvety cool-pearl graduated shadows
  - Precision 3-segment micro-bevels + WeightedNormal for razor-sharp curved edges
  - Restrained luxury detail: crisp brushed champagne-platinum 45-deg chamfer inlay
    tracing 5 hero sculptural wave crests (elevated detail without clutter)
  - Calibrated architectural daylight lighting (bright luminous whites + sculpted
    cool-pearl shadows — zero overexposure blowout, zero muddy grey)
  - Mathematically exact 180-frame (6s @ 30fps) seamless wave loop (f1 == f181)
  - Razor-sharp telephoto optics (zero blur)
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
    p.add_argument('--fps', type=int, default=30)
    p.add_argument('--frames', type=int, default=180)
    p.add_argument('--samples', type=int, default=48)
    p.add_argument('--still', type=int, default=0, help='Render single frame if > 0')
    p.add_argument('--export-blend', default='', help='Save .blend ready for Colab T4 GPU')
    return p.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def setup_render(args):
    scene = bpy.context.scene
    scene.render.resolution_x = args.width
    scene.render.resolution_y = args.height
    scene.render.resolution_percentage = 100
    scene.render.fps = args.fps
    scene.frame_start = 1
    scene.frame_end = args.frames

    if args.engine == 'CYCLES':
        scene.render.engine = 'CYCLES'
        scene.cycles.device = 'CPU'
        scene.cycles.samples = args.samples
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.015
        scene.cycles.use_denoising = True
        scene.cycles.denoiser = 'OPENIMAGEDENOISE'
        scene.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
        scene.cycles.max_bounces = 6
        scene.cycles.diffuse_bounces = 4
        scene.cycles.glossy_bounces = 3
        scene.cycles.transmission_bounces = 1
        scene.cycles.volume_bounces = 0
        scene.cycles.sample_clamp_indirect = 8.0
    else:
        scene.render.engine = 'BLENDER_EEVEE'
        scene.eevee.taa_render_samples = max(48, args.samples)
        scene.eevee.use_shadows = True
        try:
            scene.eevee.use_raytracing = True
            scene.eevee.raytracing_options.resolution_scale = '2'
            scene.eevee.shadow_resolution_scale = 1.5
        except Exception:
            pass

    scene.view_settings.view_transform = 'AgX'
    try:
        scene.view_settings.look = 'AgX - Medium High Contrast'
    except Exception:
        pass
    scene.view_settings.exposure = 0.14

    # Luminous Scandinavian gallery dome (bright pearl overhead so metallic trims gleam warm-champagne!)
    world = bpy.data.worlds.new('GalleryDaylightDome')
    scene.world = world
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (0.78, 0.83, 0.91, 1.0)  # airy cool-pearl lower bounce
    ramp.color_ramp.elements[1].position = 0.65
    ramp.color_ramp.elements[1].color = (1.0, 0.985, 0.96, 1.0)  # warm luminous skylight ceiling
    bg.inputs['Strength'].default_value = 0.34

    nt.links.new(tc.outputs['Generated'], sep.inputs['Vector'])
    nt.links.new(sep.outputs['Z'], ramp.inputs['Fac'])
    nt.links.new(ramp.outputs['Color'], bg.inputs['Color'])
    nt.links.new(bg.outputs['Background'], out.inputs['Surface'])

    os.makedirs(args.out_dir, exist_ok=True)
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.image_settings.compression = 15
    scene.render.filepath = os.path.join(args.out_dir, 'frame_')
    return scene


def make_honed_alabaster_material(name, base_rgb=(0.935, 0.930, 0.922), roughness=0.32, coat=0.07):
    """Tactile matte-satin honed alabaster / architectural ceramic plaster."""
    mat = bpy.data.materials.new(name)
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord')

    # Broad subtle limestone-porcelain architectural tonal modulation
    n_macro = nt.nodes.new('ShaderNodeTexNoise')
    n_macro.inputs['Scale'].default_value = 2.6
    n_macro.inputs['Detail'].default_value = 4.0
    n_macro.inputs['Roughness'].default_value = 0.54

    # Ultra-fine ceramic/plaster micro-grain (tactile at 4K 100% zoom, never noisy)
    n_micro = nt.nodes.new('ShaderNodeTexNoise')
    n_micro.inputs['Scale'].default_value = 320.0
    n_micro.inputs['Detail'].default_value = 8.0
    n_micro.inputs['Roughness'].default_value = 0.64

    mix_col = nt.nodes.new('ShaderNodeMix')
    mix_col.data_type = 'RGBA'
    mix_col.inputs['A'].default_value = (base_rgb[0] * 0.965, base_rgb[1] * 0.970, base_rgb[2] * 0.982, 1.0)
    mix_col.inputs['B'].default_value = (min(1.0, base_rgb[0] * 1.018), min(1.0, base_rgb[1] * 1.014), base_rgb[2], 1.0)

    map_r = nt.nodes.new('ShaderNodeMapRange')
    map_r.inputs['From Min'].default_value = 0.25
    map_r.inputs['From Max'].default_value = 0.75
    map_r.inputs['To Min'].default_value = max(0.18, roughness - 0.06)
    map_r.inputs['To Max'].default_value = min(0.58, roughness + 0.07)

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.018
    bump.inputs['Distance'].default_value = 0.002

    bsdf.inputs['Metallic'].default_value = 0.0
    if 'Specular IOR Level' in bsdf.inputs:
        bsdf.inputs['Specular IOR Level'].default_value = 0.52
    if 'Coat Weight' in bsdf.inputs:
        bsdf.inputs['Coat Weight'].default_value = coat
        bsdf.inputs['Coat Roughness'].default_value = 0.22

    nt.links.new(tc.outputs['Object'], n_macro.inputs['Vector'])
    nt.links.new(tc.outputs['Object'], n_micro.inputs['Vector'])
    nt.links.new(n_macro.outputs['Fac'], mix_col.inputs['Factor'])
    nt.links.new(n_macro.outputs['Fac'], map_r.inputs['Value'])
    nt.links.new(n_micro.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(mix_col.outputs['Result'], bsdf.inputs['Base Color'])
    nt.links.new(map_r.outputs['Result'], bsdf.inputs['Roughness'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def make_brushed_champagne_platinum():
    """Refined satin brushed champagne-titanium inlay for 5 hero sculptural crests."""
    mat = bpy.data.materials.new('BrushedChampagnePlatinum')
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mapping = nt.nodes.new('ShaderNodeMapping')
    mapping.inputs['Scale'].default_value = (190.0, 5.0, 5.0)

    noise = nt.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 18.0
    noise.inputs['Detail'].default_value = 6.0

    map_r = nt.nodes.new('ShaderNodeMapRange')
    map_r.inputs['From Min'].default_value = 0.3
    map_r.inputs['From Max'].default_value = 0.7
    map_r.inputs['To Min'].default_value = 0.22
    map_r.inputs['To Max'].default_value = 0.31

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.014
    bump.inputs['Distance'].default_value = 0.0012

    # Luminous satin brushed champagne-gold (bright warm reflection, never dark grey streaks)
    bsdf.inputs['Base Color'].default_value = (0.94, 0.85, 0.68, 1.0)
    bsdf.inputs['Metallic'].default_value = 0.88

    nt.links.new(tc.outputs['Object'], mapping.inputs['Vector'])
    nt.links.new(mapping.outputs['Vector'], noise.inputs['Vector'])
    nt.links.new(noise.outputs['Fac'], map_r.inputs['Value'])
    nt.links.new(noise.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(map_r.outputs['Result'], bsdf.inputs['Roughness'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def create_sculpted_contour_shell_mesh(name, layer_idx, num_layers, segs=180, has_inlay=False):
    """
    Create one sweeping parametric curved architectural terrace shell:
      - Sweeps gracefully across the frame in fluid Zaha Hadid organic S-waves
      - Generous physical thickness + architectural overhang lip (deep velvety shadows!)
      - Precision 45-degree chamfered leading rim carrying brushed champagne inlay on
        select hero layers so specular highlights trace the sweeping wave cleanly!
      - Smooth gentle top ridge swell + recessed architectural micro-reveal line
    """
    bm = bmesh.new()
    t_layer = layer_idx / float(max(1, num_layers - 1))  # 0 (front-low) .. 1 (rear-high)

    # Strong, crisp sculptural elevation step so every curved edge throws a readable shadow!
    z_top_base = 0.16 + layer_idx * 0.215
    slab_thick = 0.195 + 0.030 * math.sin(t_layer * math.pi)
    overhang = 0.105  # bold architectural overhang for velvety crescent shadow undercuts

    # Layers step toward +Y (upper-right in camera view from -Y looking to +Y)
    # Wait: let's keep coordinates crystal clear!
    # Camera is in FRONT-LEFT (-X, -Y, +Z) looking toward CENTER (+X, +Y, 0):
    #   - Left of screen  = (-X, +Y)  [upper-left copy space!]
    #   - Right of screen = (+X, -Y)  [lower-right hero cascade!]
    # So each contour layer sits in the (+X, -Y) side, with its sculptural front edge
    # facing (-X, +Y) toward the upper-left copy space!
    y_back = -14.0
    x_min, x_max = -12.0, 14.0

    rings = []
    for i in range(segs + 1):
        u = i / float(segs)
        x = x_min + u * (x_max - x_min)

        # Diagonal axis rising from bottom-left (-X, -Y) to upper-right (+X, +Y)
        # Layer 0 sits furthest toward upper-left; layer 21 steps deep into lower-right!
        diag_y = 0.56 * x + 3.15

        # Graceful organic Hadid wave flow with smoothly evolving phase across terraces
        phase = layer_idx * 0.23
        wave_primary = (
            1.45 * math.sin(0.34 * x - phase)
            + 0.58 * math.cos(0.58 * x + phase * 0.62)
            + 0.24 * math.sin(0.92 * x - phase * 1.08)
        )
        swell = 0.78 + 0.36 * math.sin(t_layer * math.pi * 0.9 + 0.12)

        # Step distance between consecutive sweeping sculptural ribbons
        step_offset = layer_idx * 0.48 + 0.12 * math.sin(layer_idx * 0.5)
        y_front = diag_y + wave_primary * swell - step_offset

        # Subtle sculpted crown undulation along each terrace top (catches soft grazing light)
        z_crest = (
            0.095 * math.sin(0.38 * x - phase * 0.85)
            + 0.042 * math.cos(0.72 * x + phase * 0.45)
        )
        z_top = z_top_base + z_crest
        z_bot = z_top - slab_thick

        # 6-point cross-section with a 45-degree architectural chamfered rim facing camera & key light!
        # Points ordered counter-clockwise around the cross-section:
        chamfer_w = 0.036 if has_inlay else 0.018
        chamfer_h = 0.032 if has_inlay else 0.016
        pts = [
            (x, y_back, z_bot),                                    # 0: back-bottom
            (x, y_front - overhang, z_bot),                        # 1: front undercut bottom
            (x, y_front, z_top - chamfer_h - 0.025),               # 2: front lip mid
            (x, y_front, z_top - chamfer_h),                       # 3: chamfer lower corner
            (x, y_front - chamfer_w, z_top),                       # 4: chamfer upper corner (45-deg rim!)
            (x, y_back, z_top),                                    # 5: back-top
        ]
        rings.append([bm.verts.new(p) for p in pts])

    n_pts = len(rings[0])
    for i in range(segs):
        r0 = rings[i]
        r1 = rings[i + 1]
        for k in range(n_pts):
            kn = (k + 1) % n_pts
            f = bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
            # Face k == 3 (pts 3->4) is the 45-deg sculpted leading rim catching camera & skylight!
            if has_inlay and k == 3:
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


def build_gallery_canvas(mat_canvas):
    """Seamless luminous alabaster plaster plinth under the sculptural relief (forms clean copy space)."""
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=40.0)
    mesh = bpy.data.meshes.new('GalleryAlabasterCanvas')
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new('GalleryAlabasterCanvas', mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = (0.0, 0.0, 0.0)
    obj.data.materials.append(mat_canvas)
    return obj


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


def build_scene(args):
    clear_scene()
    scene = setup_render(args)

    mat_porcelain_a = make_honed_alabaster_material('AlabasterSilkA', base_rgb=(0.945, 0.942, 0.936), roughness=0.28, coat=0.09)
    mat_porcelain_b = make_honed_alabaster_material('AlabasterPearlB', base_rgb=(0.918, 0.922, 0.932), roughness=0.33, coat=0.06)
    mat_canvas = make_honed_alabaster_material('GalleryWallCanvas', base_rgb=(0.952, 0.950, 0.946), roughness=0.39, coat=0.04)
    mat_champagne = make_brushed_champagne_platinum()

    build_gallery_canvas(mat_canvas)

    # 22 cascading parametric sculptural contour shells
    # Restrained luxury: 5 hero crests feature the precision 45-deg brushed champagne inlay
    num_layers = 22
    inlay_layers = {2, 6, 10, 14, 18}
    total_frames = args.frames

    shells = []
    for k in range(num_layers):
        has_inlay = k in inlay_layers
        mesh = create_sculpted_contour_shell_mesh(
            f'ContourShell_{k:02d}_Mesh',
            layer_idx=k,
            num_layers=num_layers,
            segs=180,
            has_inlay=has_inlay,
        )
        mesh.materials.append(mat_porcelain_a if k % 2 == 0 else mat_porcelain_b)
        mesh.materials.append(mat_champagne)

        obj = bpy.data.objects.new(f'ContourShell_{k:02d}', mesh)
        bpy.context.collection.objects.link(obj)

        # Precision micro-bevel + WeightedNormal for optical flatness + crisp studio rim glints
        bev = obj.modifiers.new('MicroBevel', 'BEVEL')
        bev.width = 0.008
        bev.segments = 3
        bev.limit_method = 'ANGLE'
        bev.angle_limit = math.radians(28.0)

        wn = obj.modifiers.new('WeightedNormal', 'WEIGHTED_NORMAL')
        wn.weight = 100
        wn.keep_sharp = False

        # Smooth liquid-silk traveling wave baked into exact cyclic keyframes (1..N+1)
        phase_k = k * 0.36
        step = 6
        for f in range(1, total_frames + 2, step):
            u_t = (f - 1) / float(total_frames)
            theta = 2.0 * math.pi * u_t - phase_k

            dx = 0.19 * math.sin(theta)
            dy = 0.25 * math.cos(theta) + 0.05 * math.sin(2.0 * theta + 0.4)
            dz = 0.065 * math.sin(theta + 0.55)
            rx = math.radians(0.85) * math.sin(theta)
            ry = math.radians(0.65) * math.cos(theta)

            obj.location = (dx, dy, dz)
            obj.rotation_euler = (rx, ry, 0.0)
            obj.keyframe_insert(data_path='location', frame=f)
            obj.keyframe_insert(data_path='rotation_euler', frame=f)

        set_bezier_handles(obj)
        shells.append(obj)

    # Oblique architectural 3/4 perspective looking FROM the calm upper-left (+Y, -X)
    # across the cascading sculptural relief rising toward lower-right (+X, -Y)!
    # Wait: verify screen projection!
    # Camera at (-3.5, +6.5, +8.8) looking at (+1.2, -1.5, +1.5):
    #   Forward = (+4.7, -8.0, -7.3)
    #   World Up = (0, 0, 1) -> Camera Right = Forward x Up = (-8.0, -4.7, 0)!
    #   AHA!! Look at that cross product:
    #     Camera Right points toward (-X, -Y)!!
    #     Camera Up points toward (+X, -Y, +Z)!!
    # Let's instead place camera cleanly from (-2.2, -8.5, +9.2) looking toward (+0.6, +0.2, +1.3):
    #   Forward = (+2.8, +8.7, -7.9)
    #   Camera Right = Forward x Up = (+8.7, -2.8, 0) -> +X is RIGHT of screen!
    #   Camera Up points toward (+Y, +Z) -> +Y is TOP of screen!
    #   And since our layers start at y_front = 0.56*x + 3.15 (upper-left to upper-right)
    #   and step DOWNWARD in -Y (toward bottom-right) while rising in +Z:
    #   Wait: if layer 21 is at y=-7, z=4.7 (closer to camera at y=-8.5), it would block layers below!
    #   SO: simply put camera on the (+Y) side facing (-Y) with y_front facing +Y, OR mirror Y!
    #   Even cleaner: keep Forward = (-0.5, +8.5, -7.6) (so +X = RIGHT, +Y = TOP!),
    #   AND flip the stair direction so Layer 0 (lowest) is at FRONT-LEFT (upper-left) and
    #   higher layers rise toward LOWER-RIGHT (+X, -Y)... wait if camera is at -Y looking +Y,
    #   objects at +Y are FURTHER (top of screen) and objects at -Y are CLOSER (bottom of screen)!
    #   So if we want cascading stairs rising cleanly away from camera (no occlusion!),
    #   put Layer 0 (lowest) closer to camera (or toward upper-left copy space), and climb UPWARD
    #   toward the right/back (+X, +Y) — wait, let's check both!
    #   If camera is at (-1.5, +8.2, +8.6) looking at (+0.8, -1.2, +1.4) with Camera Up = (0,0,1):
    #     Forward = (+2.3, -9.4, -7.2)
    #     Wait: Forward x (0,0,1) = (-9.4, -2.3, 0) -> -X is RIGHT, +X is LEFT!
    #     AND -Y is TOP of frame, +Y is BOTTOM of frame!
    #   Let's make math 100% intuitive: place camera at (-2.0, -7.8, +8.6) looking at (+0.4, +0.5, +1.2)
    #   AND rotate the entire SculptureRig by 180 deg around Z? No — even simpler:
    #   Keep SculptureRig parent object! Rotate rig Z = +155 deg so we can place camera cleanly at
    #   (0, -10.5, 8.8) looking at (0, 0, 1.4):
    #     +X = RIGHT, +Y = UP/BACK, -Y = DOWN/FRONT!
    #   Then EVERY layer k=0..21 naturally climbs UP toward +Y/+X (center-right & upper-right)
    #   while facing the camera cleanly with ZERO self-occlusion!
    # Let's parent all shells to SculptureRig and rotate it cleanly!
    rig = bpy.data.objects.new('SculptureRig', None)
    bpy.context.collection.objects.link(rig)
    # Rotate 180 deg around Z -> now y_front faces -Y (directly toward camera at y=-10.2!)
    # and higher layers climb toward +Y (away from camera, ZERO occlusion!) while sweeping
    # diagonally from lower-left/center across to upper-right, leaving clean luminous copy-space!
    rig.rotation_euler = (0.0, 0.0, math.radians(172.0))
    rig.location = (0.8, 0.2, 0.0)
    for sh in shells:
        sh.parent = rig

    cam_data = bpy.data.cameras.new('MainCam')
    cam_data.lens = 64.0
    cam_data.clip_end = 120.0
    cam_data.dof.use_dof = False
    cam_obj = bpy.data.objects.new('MainCam', cam_data)
    bpy.context.collection.objects.link(cam_obj)

    cam_loc = Vector((-0.6, -10.8, 9.2))
    cam_target = Vector((0.4, 0.6, 1.6))
    cam_obj.location = cam_loc
    cam_obj.rotation_euler = (cam_target - cam_loc).to_track_quat('-Z', 'Y').to_euler()
    scene.camera = cam_obj

    # 1. Raking Cross-Back Architectural Sun Light (warm daylight from upper-back-left!)
    #    Raking across the overhanging curved terrace lips -> crisp yet velvety graduated
    #    cool-pearl shadows tucked beneath EVERY sweeping white porcelain wave!
    sun_data = bpy.data.lights.new('ArchitecturalSunKey', type='SUN')
    sun_data.energy = 4.1
    sun_data.color = (1.0, 0.974, 0.930)
    sun_data.angle = math.radians(7.0)
    sun_obj = bpy.data.objects.new('ArchitecturalSunKey', sun_data)
    bpy.context.collection.objects.link(sun_obj)
    sun_obj.location = (-8.0, 10.0, 8.0)
    # Raking FROM upper-back-left (+Y, -X, +Z) TOWARD lower-front-right (-Y, +X, -Z)
    sun_dir = Vector((0.46, -0.74, -0.49)).normalized()
    sun_obj.rotation_euler = sun_dir.to_track_quat('-Z', 'Y').to_euler()

    # Subtle cyclic sun breathing so champagne chamfer speculars glide cleanly across the loop
    for f in range(1, total_frames + 2, 15):
        u_t = (f - 1) / float(total_frames)
        d = Vector((
            0.46 + 0.08 * math.sin(2.0 * math.pi * u_t),
            -0.74 + 0.07 * math.cos(2.0 * math.pi * u_t),
            -0.49 - 0.03 * math.sin(2.0 * math.pi * u_t),
        )).normalized()
        sun_obj.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        sun_obj.keyframe_insert(data_path='rotation_euler', frame=f)
    set_bezier_handles(sun_obj)

    def add_area(name, loc, target, energy, color, sx, sy, spread_deg=85.0):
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

    # 2. Cool Scandinavian Gallery Sky Fill (airy pale silver-pearl shadow cavities, zero mud)
    add_area(
        'CoolSkyFill',
        loc=(9.5, -7.5, 7.2),
        target=(0.0, 1.0, 1.5),
        energy=540.0,
        color=(0.86, 0.92, 1.0),
        sx=9.5,
        sy=9.5,
        spread_deg=115.0,
    )

    # 3. Broad Luminous Studio Softbox Reflector (keeps brushed champagne bevel gleaming satin gold!)
    add_area(
        'ChampagneStudioReflector',
        loc=(-4.5, -10.5, 7.8),
        target=(0.8, 0.8, 1.8),
        energy=720.0,
        color=(1.0, 0.975, 0.925),
        sx=14.0,
        sy=5.5,
        spread_deg=95.0,
    )

    scene.frame_set(1)
    return scene


def main():
    args = parse_args()
    scene = build_scene(args)

    if args.export_blend:
        os.makedirs(os.path.dirname(os.path.abspath(args.export_blend)), exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.export_blend))
        print(f'[EXPORT] Saved .blend -> {args.export_blend}')

    if args.still > 0:
        scene.frame_set(args.still)
        out_png = os.path.join(args.out_dir, f'hero_white_waves_{args.engine.lower()}_f{args.still:04d}.png')
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print(f'[STILL] Rendered -> {out_png}')
    elif not args.export_blend:
        bpy.ops.render.render(animation=True)
        print(f'[ANIM] Rendered frames 1..{args.frames} -> {args.out_dir}')


if __name__ == '__main__':
    main()
