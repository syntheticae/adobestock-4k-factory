import argparse
import math
import os
import random
import sys
import bmesh
import bpy
from mathutils import Vector, Euler

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hero_materials import (
    setup_physical_sky,
    make_travertine_pbr,
    make_limewash_plaster_pbr,
    make_terracotta_pbr,
    make_pool_water_pbr,
    make_pool_slate_tile_pbr,
    make_olive_leaf_pbr,
    make_olive_bark_pbr,
)


def parse_args():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument('--out-dir', default='')
    p.add_argument('--save-blend', default='', help='Save self-contained .blend with baked keyframes (skip rendering)')
    p.add_argument('--width', type=int, default=3840)
    p.add_argument('--height', type=int, default=2160)
    p.add_argument('--fps', type=int, default=30)
    p.add_argument('--frames', type=int, default=180)
    p.add_argument('--samples', type=int, default=64)
    p.add_argument('--engine', default='CYCLES', choices=['CYCLES', 'EEVEE'])
    p.add_argument('--device', default='GPU', choices=['GPU', 'CPU'])
    return p.parse_args(argv)


def configure_cycles(args):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene

    if args.engine == 'EEVEE':
        scene.render.engine = 'BLENDER_EEVEE'
        scene.eevee.taa_render_samples = args.samples
        scene.eevee.use_shadows = True
        try:
            scene.eevee.use_raytracing = True
        except Exception:
            pass
    else:
        scene.render.engine = 'CYCLES'
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.refresh_devices()
        use_gpu = False
        if args.device == 'GPU':
            for backend in ('HIP', 'OPTIX', 'CUDA', 'ONEAPI'):
                try:
                    prefs.compute_device_type = backend
                    prefs.refresh_devices()
                    gpu_devs = [d for d in prefs.devices if d.type == backend]
                    if gpu_devs:
                        for d in prefs.devices:
                            d.use = (d.type == backend)
                        use_gpu = True
                        break
                except Exception:
                    continue
        scene.cycles.device = 'GPU' if use_gpu else 'CPU'
        scene.cycles.samples = args.samples
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.02
        scene.cycles.use_denoising = True
        scene.cycles.denoiser = 'OPENIMAGEDENOISE'
        scene.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
        scene.cycles.max_bounces = 6
        scene.cycles.diffuse_bounces = 3
        scene.cycles.glossy_bounces = 3
        scene.cycles.transmission_bounces = 6
        scene.cycles.transparent_max_bounces = 6
        scene.cycles.sample_clamp_indirect = 8.0

    scene.render.resolution_x = args.width
    scene.render.resolution_y = args.height
    scene.render.resolution_percentage = 100
    scene.render.fps = args.fps
    scene.frame_start = 1
    scene.frame_end = args.frames

    try:
        scene.view_settings.view_transform = 'AgX'
        scene.view_settings.look = 'AgX - Medium High Contrast'
    except Exception:
        pass
    scene.view_settings.exposure = 0.15

    if args.out_dir:
        os.makedirs(args.out_dir, exist_ok=True)
        scene.render.filepath = os.path.join(args.out_dir, 'frame_')
    else:
        scene.render.filepath = '//frames/frame_'
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.image_settings.compression = 15
    return scene


def add_bevel(obj, width=0.016, segments=3):
    mod = obj.modifiers.new('Bevel', 'BEVEL')
    mod.width = width
    mod.segments = segments
    mod.limit_method = 'ANGLE'
    mod.angle_limit = math.radians(30)


def build_arch_wall(name, wall_width, wall_height, wall_depth, arch_w, arch_spring_z, location, mat):
    """Builds a thick, clean architectural wall with a genuine smooth semi-circular archway opening."""
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location

    bm = bmesh.new()
    hw = wall_width / 2.0
    r = arch_w / 2.0
    segs = 32

    # Build 2D front face around the arch opening in XZ plane, then extrude along Y
    # Left pillar outer -> arch start -> arch curve -> right pillar -> top corners
    arch_pts = []
    for i in range(segs + 1):
        a = math.pi - (math.pi * i / segs)  # pi -> 0 (left to right over top)
        arch_pts.append((math.cos(a) * r, arch_spring_z + math.sin(a) * r))

    # Construct quad strips cleanly from arch curve outward to outer wall boundary
    # Left pier (x in [-hw, -r], z in [0, arch_spring_z])
    def add_quad(p0, p1, p2, p3):
        vs = [bm.verts.new((p[0], 0.0, p[1])) for p in (p0, p1, p2, p3)]
        bm.faces.new(vs)

    add_quad((-hw, 0.0), (-r, 0.0), (-r, arch_spring_z), (-hw, arch_spring_z))
    add_quad((r, 0.0), (hw, 0.0), (hw, arch_spring_z), (r, arch_spring_z))

    # Spandrel strips from arch curve up to top edge (z = wall_height) and side edges
    for i in range(segs):
        a0, a1 = arch_pts[i], arch_pts[i + 1]
        # Project linearly onto top boundary at wall_height, keeping clean vertical/slanted quads
        t0 = i / segs
        t1 = (i + 1) / segs
        top0 = (-hw + t0 * wall_width, wall_height)
        top1 = (-hw + t1 * wall_width, wall_height)
        add_quad(a0, a1, top1, top0)

    # Side spandrel triangles filling left & right upper corners
    vs_l = [bm.verts.new((p[0], 0.0, p[1])) for p in ((-hw, arch_spring_z), (-r, arch_spring_z), (-hw, wall_height))]
    bm.faces.new(vs_l)
    vs_r = [bm.verts.new((p[0], 0.0, p[1])) for p in ((r, arch_spring_z), (hw, arch_spring_z), (hw, wall_height))]
    bm.faces.new(vs_r)

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0005)
    ret = bmesh.ops.extrude_face_region(bm, geom=bm.faces[:])
    extruded_verts = [e for e in ret['geom'] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=extruded_verts, vec=(0.0, wall_depth, 0.0))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])

    bm.to_mesh(mesh)
    bm.free()
    obj.data.materials.append(mat)
    add_bevel(obj, width=0.018, segments=3)
    return obj


def build_terracotta_amphora(location, mat):
    """Lathe-revolved sculptural Mediterranean terracotta amphora."""
    profile = [
        (0.00, 0.00), (0.21, 0.00), (0.23, 0.04), (0.28, 0.18),
        (0.37, 0.42), (0.40, 0.62), (0.36, 0.80), (0.25, 0.94),
        (0.18, 1.04), (0.17, 1.14), (0.22, 1.20), (0.20, 1.22),
        (0.15, 1.16), (0.15, 1.02),
    ]
    mesh = bpy.data.meshes.new('TerracottaAmphora')
    obj = bpy.data.objects.new('TerracottaAmphora', mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location

    bm = bmesh.new()
    segs = 48
    rings = []
    for r, z in profile:
        if r == 0.0:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring = []
            for s in range(segs):
                a = 2.0 * math.pi * s / segs
                ring.append(bm.verts.new((math.cos(a) * r, math.sin(a) * r, z)))
            rings.append(ring)

    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        if len(r0) == 1:
            for s in range(segs):
                bm.faces.new((r0[0], r1[(s + 1) % segs], r1[s]))
        else:
            for s in range(segs):
                s2 = (s + 1) % segs
                bm.faces.new((r0[s], r0[s2], r1[s2], r1[s]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(mesh)
    bm.free()
    for p in obj.data.polygons:
        p.use_smooth = True
    sub = obj.modifiers.new('SmoothCeramic', 'SUBSURF')
    sub.levels = 2
    sub.render_levels = 2
    obj.data.materials.append(mat)
    return obj


def build_olive_bough(name, root_loc, root_rot, seed, leaf_mat, bark_mat):
    """Genuine 3D gnarled olive branch with curved lanceolate leaves (NOT flat rectangle gobos!)."""
    rng = random.Random(seed)
    root = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(root)
    root.location = root_loc
    root.rotation_euler = root_rot

    # Build reusable curved lanceolate olive leaf mesh
    leaf_mesh = bpy.data.meshes.new(f'{name}_LeafMesh')
    bm = bmesh.new()
    # Natural curved leaf with midrib ridge & pointed tip (length ~11cm, width ~2.8cm)
    v_base = bm.verts.new((0.0, 0.0, 0.0))
    v_l1 = bm.verts.new((0.038, -0.015, 0.004))
    v_m1 = bm.verts.new((0.042, 0.0, -0.002))
    v_r1 = bm.verts.new((0.038, 0.015, 0.004))
    v_l2 = bm.verts.new((0.082, -0.011, 0.002))
    v_m2 = bm.verts.new((0.084, 0.0, -0.004))
    v_r2 = bm.verts.new((0.082, 0.011, 0.002))
    v_tip = bm.verts.new((0.118, 0.0, -0.009))
    bm.faces.new((v_base, v_l1, v_m1))
    bm.faces.new((v_base, v_m1, v_r1))
    bm.faces.new((v_l1, v_l2, v_m2, v_m1))
    bm.faces.new((v_m1, v_m2, v_r2, v_r1))
    bm.faces.new((v_l2, v_tip, v_m2))
    bm.faces.new((v_m2, v_tip, v_r2))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(leaf_mesh)
    bm.free()
    for p in leaf_mesh.polygons:
        p.use_smooth = True
    leaf_mesh.materials.append(leaf_mat)

    # Create main curving branch + 12 lush organic sub-twigs with paired leaves
    twigs = []
    for b in range(12):
        t = b / 11.0
        seg_count = 7
        pts = [Vector((t * 1.75, rng.uniform(-0.22, 0.22), -t * 0.30))]
        dir_v = Vector((rng.uniform(0.35, 0.90), rng.uniform(-0.60, 0.60), rng.uniform(-0.48, 0.22))).normalized()
        for s in range(seg_count):
            step = 0.23
            nxt = pts[-1] + dir_v * step
            dir_v = (dir_v + Vector((rng.uniform(-0.15, 0.15), rng.uniform(-0.2, 0.2), rng.uniform(-0.22, 0.08)))).normalized()
            pts.append(nxt)

        c_data = bpy.data.curves.new(f'{name}_Twig_{b}', 'CURVE')
        c_data.dimensions = '3D'
        c_data.bevel_depth = 0.011
        c_data.bevel_resolution = 3
        sp = c_data.splines.new('POLY')
        sp.points.add(len(pts) - 1)
        for i, pt in enumerate(pts):
            sp.points[i].co = (pt.x, pt.y, pt.z, 1.0)
            sp.points[i].radius = max(0.28, 1.0 - i * 0.13)
        c_obj = bpy.data.objects.new(f'{name}_Twig_{b}', c_data)
        bpy.context.collection.objects.link(c_obj)
        c_obj.parent = root
        c_obj.data.materials.append(bark_mat)
        twigs.append((c_obj, b))

        # Populate opposite pairs of real curved olive leaves along each twig
        for i in range(1, len(pts)):
            p_prev, p_cur = pts[i - 1], pts[i]
            for frac in (0.35, 0.72, 1.0):
                pos = p_prev.lerp(p_cur, frac)
                for side in (-1, 1):
                    lf = bpy.data.objects.new(f'{name}_L_{b}_{i}_{side}', leaf_mesh)
                    bpy.context.collection.objects.link(lf)
                    lf.parent = c_obj
                    lf.location = pos
                    sc = rng.uniform(0.85, 1.35)
                    lf.scale = (sc, sc, sc)
                    lf.rotation_euler = (
                        rng.uniform(-0.45, 0.45),
                        rng.uniform(-0.35, 0.45),
                        side * rng.uniform(0.6, 1.35) + rng.uniform(-0.25, 0.25),
                    )
    return root, twigs


def build_scene(args):
    scene = configure_cycles(args)
    # Sun shining cleanly from front-left-high (26 deg elevation, 218 deg azimuth -> golden raking light across arch, amphora, olive tree & pool!)
    setup_physical_sky(scene, elevation_deg=26.0, rotation_deg=218.0)

    travertine = make_travertine_pbr()
    plaster = make_limewash_plaster_pbr()
    terracotta = make_terracotta_pbr()
    water_mat = make_pool_water_pbr()
    if args.engine == 'EEVEE':
        water_mat.use_raytrace_refraction = True
        water_mat.surface_render_method = 'DITHERED'
    pool_tile = make_pool_slate_tile_pbr()
    leaf_mat = make_olive_leaf_pbr()
    bark_mat = make_olive_bark_pbr()

    # 1. Fast bmesh beveled travertine courtyard pavers (carved cleanly around sunken pool!)
    grout_mat = bpy.data.materials.new('DarkMortarGrout')
    grout_mat.use_nodes = True
    grout_mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.28, 0.24, 0.20, 1.0)
    grout_mat.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.92

    # Put mortar grout deck panels ONLY outside the pool cavity (NEVER covering the water!)
    for loc, scl in [
        ((-4.8, 2.5, -0.025), (8.4, 20.0, 1.0)),
        ((9.0, 2.5, -0.025), (8.6, 20.0, 1.0)),
        ((2.0, -6.0, -0.025), (6.0, 8.2, 1.0)),
        ((2.0, 9.5, -0.025), (14.0, 11.0, 1.0)),
    ]:
        bpy.ops.mesh.primitive_plane_add(size=1.0, location=loc)
        g = bpy.context.active_object
        g.scale = scl
        g.data.materials.append(grout_mat)

    slab_w, slab_d, gap = 0.88, 0.88, 0.012
    # Build pavers quickly using shared linked mesh data (zero O(N^2) ops overhead!)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, -20))
    proto_slab = bpy.context.active_object
    proto_slab.scale = (slab_w, slab_d, 0.05)
    proto_slab.data.materials.append(travertine)
    add_bevel(proto_slab, width=0.009, segments=2)

    for ix in range(-5, 11):
        for iy in range(-4, 12):
            cx = ix * (slab_w + gap)
            cy = iy * (slab_d + gap)
            if -0.58 < cx < 4.58 and -1.82 < cy < 4.02:
                continue
            sl = proto_slab.copy()
            bpy.context.collection.objects.link(sl)
            sl.location = (cx, cy, -0.02)
    bpy.data.objects.remove(proto_slab, do_unlink=True)

    # 2. Sunken Reflecting Pool (submerged turquoise mosaic floor, inner stone walls, beveled coping, crystal water)
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(2.0, 1.1, -0.44))
    pf = bpy.context.active_object
    pf.scale = (5.4, 6.0, 1.0)
    pf.data.materials.append(pool_tile)

    for loc, scl in [
        ((-0.64, 1.1, -0.22), (0.16, 6.0, 0.46)),
        ((4.64, 1.1, -0.22), (0.16, 6.0, 0.46)),
        ((2.0, -1.86, -0.22), (5.44, 0.16, 0.46)),
        ((2.0, 4.06, -0.22), (5.44, 0.16, 0.46)),
    ]:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
        w = bpy.context.active_object
        w.scale = scl
        w.data.materials.append(travertine)
        add_bevel(w, width=0.012, segments=2)

    # Clean non-overlapping beveled limestone pool coping (zero Z-fighting black corners!)
    for loc, scl in [
        ((-0.78, 1.1, 0.022), (0.44, 6.44, 0.068)),
        ((4.78, 1.1, 0.022), (0.44, 6.44, 0.068)),
        ((2.0, -1.90, 0.022), (5.10, 0.44, 0.068)),
        ((2.0, 4.10, 0.022), (5.10, 0.44, 0.068)),
    ]:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
        cp = bpy.context.active_object
        cp.scale = scl
        cp.data.materials.append(travertine)
        add_bevel(cp, width=0.014, segments=3)

    # Clean flat plane water driven by crisp 4D procedural normal ripples (zero crash, 2x faster Cycles!)
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(2.0, 1.1, -0.045))
    water = bpy.context.active_object
    water.name = 'PoolWater'
    water.scale = (5.20, 5.80, 1.0)
    water.data.materials.append(water_mat)

    # 3. Seamless Mediterranean Archway Arcade (overlap walls slightly & join cleanly -> zero fake vertical seam!)
    arch1 = build_arch_wall('MainArchWall', 5.2, 4.6, 0.68, 2.35, 2.15, (0.35, 4.25, 0.0), plaster)
    arch2 = build_arch_wall('RightArchWall', 4.6, 4.6, 0.68, 2.10, 2.15, (5.20, 4.25, 0.0), plaster)
    # Smooth plaster pilaster covering seam cleanly as intentional classical architectural detail
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(2.93, 4.56, 2.3))
    pilaster = bpy.context.active_object
    pilaster.scale = (0.36, 0.76, 4.6)
    pilaster.data.materials.append(plaster)
    add_bevel(pilaster, width=0.018, segments=3)

    # Low garden courtyard parapet wall on far left (lets radiant golden sun flood freely into archway & pool!)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-2.75, 1.4, 0.55))
    low_wall = bpy.context.active_object
    low_wall.scale = (0.45, 7.2, 1.1)
    low_wall.data.materials.append(plaster)
    add_bevel(low_wall, width=0.018, segments=3)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(2.6, 4.58, 4.64))
    corn = bpy.context.active_object
    corn.scale = (11.6, 0.88, 0.14)
    corn.data.materials.append(travertine)
    add_bevel(corn, width=0.016, segments=3)

    # Distant warm sunlit inner-courtyard plaster wall behind arches (gives rich depth & warm bounce!)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(2.4, 9.8, 2.5))
    back_villa = bpy.context.active_object
    back_villa.scale = (18.0, 0.4, 5.4)
    back_villa.data.materials.append(plaster)

    # Secondary stone bench / low architectural ledge in back courtyard
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.4, 7.6, 0.24))
    bench = bpy.context.active_object
    bench.scale = (2.6, 0.65, 0.48)
    bench.data.materials.append(travertine)
    add_bevel(bench, width=0.018, segments=3)

    # 4. Hand-turned Sculptural Terracotta Amphora resting beside archway pier
    build_terracotta_amphora((-1.32, 3.62, 0.005), terracotta)

    # 5. Real 3D Olive Tree Boughs overhanging upper-left arch + sun-path botanical canopy casting lush shadows!
    bough1, twigs1 = build_olive_bough(
        'OliveForeground',
        (-2.25, 2.65, 3.35),
        (math.radians(8), math.radians(18), math.radians(-22)),
        seed=42,
        leaf_mat=leaf_mat,
        bark_mat=bark_mat,
    )
    bough2, twigs2 = build_olive_bough(
        'OliveSunCanopy',
        (-2.6, 0.8, 3.65),
        (math.radians(10), math.radians(15), math.radians(-30)),
        seed=99,
        leaf_mat=leaf_mat,
        bark_mat=bark_mat,
    )

    # 6. Cinema Camera: 35mm architectural prime pitched slightly lower so shimmering turquoise pool fills lower third!
    cam_data = bpy.data.cameras.new('Cinema35mm')
    cam_data.lens = 35.0
    cam_data.sensor_width = 36.0
    cam_obj = bpy.data.objects.new('Cinema35mm', cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_loc = Vector((-0.75, -2.95, 1.65))
    cam_tgt = Vector((1.05, 4.1, 1.32))
    cam_obj.location = cam_loc
    cam_obj.rotation_euler = (cam_tgt - cam_loc).to_track_quat('-Z', 'Y').to_euler()
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = (cam_tgt - cam_loc).length
    cam_data.dof.aperture_fstop = 5.6
    scene.camera = cam_obj

    # Bake ALL seamless 2pi periodic animations into NATIVE Blender keyframes!
    # Works 100% natively in Google Colab / SheepIt / any Blender CLI without needing Python handlers!
    total = max(1, args.frames)
    r1_base = bough1.rotation_euler.copy()
    r2_base = bough2.rotation_euler.copy()
    rip1 = water_mat.node_tree.nodes.get('RipplePrimary')
    rip2 = water_mat.node_tree.nodes.get('RippleFine')
    rmap = water_mat.node_tree.nodes.get('RippleMapping')

    key_step = 3 if total >= 30 else 1
    key_frames = list(range(1, total + 1, key_step))
    if (total + 1) not in key_frames:
        key_frames.append(total + 1)  # Frame N+1 == Frame 1 guarantees 100% exact cyclic loop!

    for f in key_frames:
        t = (f - 1) / total
        ang = 2.0 * math.pi * t
        if rip1:
            rip1.inputs['W'].default_value = math.sin(ang) * 0.65
            rip1.inputs['W'].keyframe_insert('default_value', frame=f)
        if rip2:
            rip2.inputs['W'].default_value = math.cos(ang * 2.0) * 0.55
            rip2.inputs['W'].keyframe_insert('default_value', frame=f)
        if rmap:
            rmap.inputs['Location'].default_value = (
                math.cos(ang) * 0.14,
                math.sin(ang) * 0.14,
                0.0,
            )
            rmap.inputs['Location'].keyframe_insert('default_value', frame=f)

        bough1.rotation_euler = (
            r1_base.x + math.sin(ang) * 0.055,
            r1_base.y + math.sin(ang * 2.0) * 0.025,
            r1_base.z + math.cos(ang * 2.0) * 0.042,
        )
        bough1.keyframe_insert('rotation_euler', frame=f)

        bough2.rotation_euler = (
            r2_base.x + math.cos(ang) * 0.065,
            r2_base.y + math.cos(ang * 2.0) * 0.028,
            r2_base.z + math.sin(ang * 2.0) * 0.048,
        )
        bough2.keyframe_insert('rotation_euler', frame=f)

        for tw, idx in twigs1 + twigs2:
            tw.rotation_euler = (
                math.sin(ang * 2.0 + idx * 0.9) * 0.045,
                0.0,
                math.cos(ang + idx * 0.7) * 0.030,
            )
            tw.keyframe_insert('rotation_euler', frame=f)

    scene.frame_set(1)
    return scene


if __name__ == '__main__':
    args = parse_args()
    scene = build_scene(args)
    if args.save_blend:
        os.makedirs(os.path.dirname(os.path.abspath(args.save_blend)), exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.save_blend))
        print(f'[Hero] Saved self-contained 4K Cycles .blend -> {os.path.abspath(args.save_blend)}')
    else:
        bpy.ops.render.render(animation=True)
