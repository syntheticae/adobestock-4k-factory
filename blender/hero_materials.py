import math
import bpy


def setup_physical_sky(scene, elevation_deg=26.0, rotation_deg=226.0):
    world = bpy.data.worlds.new('MedPhysicalSky')
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()

    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    bg.inputs['Strength'].default_value = 0.082

    sky = nt.nodes.new('ShaderNodeTexSky')
    sky.sky_type = 'MULTIPLE_SCATTERING'
    sky.sun_disc = True
    sky.sun_size = math.radians(1.05)
    sky.sun_intensity = 1.2
    sky.sun_elevation = math.radians(elevation_deg)
    sky.sun_rotation = math.radians(rotation_deg)
    sky.altitude = 60.0
    sky.air_density = 1.25
    sky.aerosol_density = 2.2    # Warm golden Mediterranean coastal air
    sky.ozone_density = 1.75     # Crisp azure sky fill in arch shadows

    nt.links.new(sky.outputs['Color'], bg.inputs['Color'])
    nt.links.new(bg.outputs['Background'], out.inputs['Surface'])
    return sky


def make_travertine_pbr(name='TravertineStone', warm_tint=(0.76, 0.67, 0.56, 1.0), dark_vein=(0.55, 0.46, 0.36, 1.0), pore_strength=0.32):
    """Multi-scale 4K photorealistic porous Mediterranean travertine limestone PBR shader."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']

    tc = nt.nodes.new('ShaderNodeTexCoord')
    obj_info = nt.nodes.new('ShaderNodeObjectInfo')

    # Random per-slab subtle coordinate offset so adjacent pavers never repeat!
    vec_add = nt.nodes.new('ShaderNodeVectorMath')
    vec_add.operation = 'ADD'
    comb = nt.nodes.new('ShaderNodeCombineXYZ')
    math_m = nt.nodes.new('ShaderNodeMath')
    math_m.operation = 'MULTIPLY'
    math_m.inputs[1].default_value = 17.3
    nt.links.new(obj_info.outputs['Random'], math_m.inputs[0])
    nt.links.new(math_m.outputs['Value'], comb.inputs['X'])
    nt.links.new(math_m.outputs['Value'], comb.inputs['Y'])
    nt.links.new(tc.outputs['Object'], vec_add.inputs[0])
    nt.links.new(comb.outputs['Vector'], vec_add.inputs[1])

    # Layer 1: Stratified horizontal sedimentary bands
    mp_macro = nt.nodes.new('ShaderNodeMapping')
    mp_macro.inputs['Scale'].default_value = (0.75, 0.75, 3.8)
    nt.links.new(vec_add.outputs['Vector'], mp_macro.inputs['Vector'])

    noise_macro = nt.nodes.new('ShaderNodeTexNoise')
    noise_macro.inputs['Scale'].default_value = 2.6
    noise_macro.inputs['Detail'].default_value = 10.0
    noise_macro.inputs['Roughness'].default_value = 0.62
    noise_macro.inputs['Distortion'].default_value = 0.65
    nt.links.new(mp_macro.outputs['Vector'], noise_macro.inputs['Vector'])

    # Layer 2: Authentic travertine pitted cavities (high-contrast Voronoi/Noise mask)
    mp_pore = nt.nodes.new('ShaderNodeMapping')
    mp_pore.inputs['Scale'].default_value = (1.6, 1.6, 5.2)
    nt.links.new(vec_add.outputs['Vector'], mp_pore.inputs['Vector'])

    noise_pore = nt.nodes.new('ShaderNodeTexNoise')
    noise_pore.inputs['Scale'].default_value = 14.0
    noise_pore.inputs['Detail'].default_value = 8.0
    noise_pore.inputs['Roughness'].default_value = 0.72
    nt.links.new(mp_pore.outputs['Vector'], noise_pore.inputs['Vector'])

    ramp_pore = nt.nodes.new('ShaderNodeValToRGB')
    ramp_pore.color_ramp.elements[0].position = 0.24
    ramp_pore.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    ramp_pore.color_ramp.elements[1].position = 0.42
    ramp_pore.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(noise_pore.outputs['Fac'], ramp_pore.inputs['Fac'])

    # Layer 3: Ultra-fine 4K mineral sand micro-grain (keeps 100% zoom razor-sharp!)
    noise_micro = nt.nodes.new('ShaderNodeTexNoise')
    noise_micro.inputs['Scale'].default_value = 145.0
    noise_micro.inputs['Detail'].default_value = 6.0
    noise_micro.inputs['Roughness'].default_value = 0.65
    nt.links.new(vec_add.outputs['Vector'], noise_micro.inputs['Vector'])

    # Blend stone albedo with subtle per-tile tonal variation + darker cavities
    mix_vein = nt.nodes.new('ShaderNodeMix')
    mix_vein.data_type = 'RGBA'
    mix_vein.inputs['A'].default_value = dark_vein
    mix_vein.inputs['B'].default_value = warm_tint
    nt.links.new(noise_macro.outputs['Fac'], mix_vein.inputs['Factor'])

    # Subtle ambient occlusion in travertine cavities
    mix_pore_col = nt.nodes.new('ShaderNodeMix')
    mix_pore_col.data_type = 'RGBA'
    mix_pore_col.blend_type = 'MULTIPLY'
    mix_pore_col.inputs['Factor'].default_value = 0.28
    nt.links.new(mix_vein.outputs['Result'], mix_pore_col.inputs['A'])
    nt.links.new(ramp_pore.outputs['Color'], mix_pore_col.inputs['B'])
    nt.links.new(mix_pore_col.outputs['Result'], bsdf.inputs['Base Color'])

    # Physically varied roughness (smoother honed crests, rougher pits)
    mr_rough = nt.nodes.new('ShaderNodeMapRange')
    mr_rough.inputs['To Min'].default_value = 0.44
    mr_rough.inputs['To Max'].default_value = 0.78
    nt.links.new(noise_macro.outputs['Fac'], mr_rough.inputs['Value'])
    nt.links.new(mr_rough.outputs['Result'], bsdf.inputs['Roughness'])

    # Chained multi-scale Bump (micro grain -> travertine cavities -> macro stone)
    bump_micro = nt.nodes.new('ShaderNodeBump')
    bump_micro.inputs['Strength'].default_value = 0.14
    bump_micro.inputs['Distance'].default_value = 0.004
    nt.links.new(noise_micro.outputs['Fac'], bump_micro.inputs['Height'])

    bump_pore = nt.nodes.new('ShaderNodeBump')
    bump_pore.inputs['Strength'].default_value = pore_strength
    bump_pore.inputs['Distance'].default_value = 0.014
    nt.links.new(ramp_pore.outputs['Color'], bump_pore.inputs['Height'])
    nt.links.new(bump_micro.outputs['Normal'], bump_pore.inputs['Normal'])
    nt.links.new(bump_pore.outputs['Normal'], bsdf.inputs['Normal'])
    return mat


def make_limewash_plaster_pbr():
    """Hand-troweled sunlit warm Mediterranean limewash stucco with subtle trowel ridges."""
    return make_travertine_pbr(
        name='MedLimewashPlaster',
        warm_tint=(0.82, 0.76, 0.67, 1.0),
        dark_vein=(0.71, 0.64, 0.54, 1.0),
        pore_strength=0.12,
    )


def make_terracotta_pbr():
    """Aged artisanal terracotta clay with deep warm burnt sienna tones and authentic tactile clay grain."""
    return make_travertine_pbr(
        name='ArtisanalTerracotta',
        warm_tint=(0.44, 0.16, 0.085, 1.0),
        dark_vein=(0.24, 0.08, 0.042, 1.0),
        pore_strength=0.22,
    )


def make_pool_water_pbr():
    """Physically accurate Cycles crystal-clear Mediterranean pool water with crisp micro-ripples (IOR 1.333)."""
    mat = bpy.data.materials.new('CrystalPoolWater')
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (0.76, 0.97, 0.96, 1.0)
    bsdf.inputs['Roughness'].default_value = 0.012
    bsdf.inputs['IOR'].default_value = 1.333
    bsdf.inputs['Transmission Weight'].default_value = 0.98
    bsdf.inputs['Specular IOR Level'].default_value = 0.65

    # 4D procedural organic wind wavelets + circularly gliding mapping (true directional water flow, 100% seamless loop!)
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.name = 'RippleMapping'
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])

    n1 = nt.nodes.new('ShaderNodeTexNoise')
    n1.name = 'RipplePrimary'
    n1.noise_dimensions = '4D'
    n1.inputs['Scale'].default_value = 7.5
    n1.inputs['Detail'].default_value = 5.0
    n1.inputs['Roughness'].default_value = 0.45
    nt.links.new(mp.outputs['Vector'], n1.inputs['Vector'])

    n2 = nt.nodes.new('ShaderNodeTexNoise')
    n2.name = 'RippleFine'
    n2.noise_dimensions = '4D'
    n2.inputs['Scale'].default_value = 22.0
    n2.inputs['Detail'].default_value = 3.0
    n2.inputs['Roughness'].default_value = 0.42
    nt.links.new(mp.outputs['Vector'], n2.inputs['Vector'])

    b1 = nt.nodes.new('ShaderNodeBump')
    b1.inputs['Strength'].default_value = 0.13
    b1.inputs['Distance'].default_value = 0.020
    nt.links.new(n1.outputs['Fac'], b1.inputs['Height'])

    b2 = nt.nodes.new('ShaderNodeBump')
    b2.inputs['Strength'].default_value = 0.05
    b2.inputs['Distance'].default_value = 0.008
    nt.links.new(n2.outputs['Fac'], b2.inputs['Height'])
    nt.links.new(b1.outputs['Normal'], b2.inputs['Normal'])
    nt.links.new(b2.outputs['Normal'], bsdf.inputs['Normal'])
    return mat


def make_pool_slate_tile_pbr():
    """Submerged deep Aegean turquoise-slate mosaic tile bed."""
    mat = bpy.data.materials.new('PoolSlateMosaic')
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']

    tc = nt.nodes.new('ShaderNodeTexCoord')
    brick = nt.nodes.new('ShaderNodeTexBrick')
    brick.offset = 0.0
    brick.inputs['Scale'].default_value = 18.0
    brick.inputs['Mortar Size'].default_value = 0.035
    brick.inputs['Mortar Smooth'].default_value = 0.1
    brick.inputs['Brick Width'].default_value = 0.5
    brick.inputs['Row Height'].default_value = 0.5
    brick.inputs['Color1'].default_value = (0.025, 0.19, 0.24, 1.0)
    brick.inputs['Color2'].default_value = (0.04, 0.28, 0.33, 1.0)
    brick.inputs['Mortar'].default_value = (0.015, 0.08, 0.10, 1.0)
    nt.links.new(tc.outputs['Object'], brick.inputs['Vector'])
    nt.links.new(brick.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.22

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.25
    bump.inputs['Distance'].default_value = 0.008
    nt.links.new(brick.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    return mat


def make_olive_leaf_pbr():
    """Realistic silvery-sage Mediterranean olive leaf with natural subsurface scatter."""
    mat = bpy.data.materials.new('OliveLeafPBR')
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    geom = nt.nodes.new('ShaderNodeNewGeometry')
    mix = nt.nodes.new('ShaderNodeMix')
    mix.data_type = 'RGBA'
    # Top of leaf: rich muted Mediterranean olive green; underside: silvery pale sage!
    mix.inputs['A'].default_value = (0.14, 0.21, 0.10, 1.0)
    mix.inputs['B'].default_value = (0.34, 0.39, 0.30, 1.0)
    nt.links.new(geom.outputs['Backfacing'], mix.inputs['Factor'])
    nt.links.new(mix.outputs['Result'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.36
    bsdf.inputs['Subsurface Weight'].default_value = 0.22
    bsdf.inputs['Subsurface Scale'].default_value = 0.015
    return mat


def make_olive_bark_pbr():
    mat = bpy.data.materials.new('OliveBark')
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (0.18, 0.14, 0.11, 1.0)
    bsdf.inputs['Roughness'].default_value = 0.86
    return mat
