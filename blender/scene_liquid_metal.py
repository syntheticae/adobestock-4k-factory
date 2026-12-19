import math
import os
import sys
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import parse_args, reset_scene, add_camera, add_area_light, render_animation

PRESETS = {
    'champagne_gold': {
        'base': (0.94, 0.78, 0.48, 1.0),
        'env_dark': (0.04, 0.025, 0.012, 1.0),
        'env_mid': (0.68, 0.45, 0.20, 1.0),
        'env_bright': (1.0, 0.93, 0.78, 1.0),
    },
    'molten_copper': {
        'base': (0.90, 0.48, 0.30, 1.0),
        'env_dark': (0.04, 0.014, 0.008, 1.0),
        'env_mid': (0.62, 0.24, 0.12, 1.0),
        'env_bright': (1.0, 0.80, 0.62, 1.0),
    },
}


def setup_studio_hdri_world(scene, preset):
    """Smooth panoramic studio softbox gradient world -> zero blown-out white strips, silky gold reflections."""
    world = scene.world
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    bg.inputs['Strength'].default_value = 2.45

    tc = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Generated'], sep.inputs['Vector'])

    wave = nt.nodes.new('ShaderNodeTexWave')
    wave.wave_type = 'BANDS'
    wave.bands_direction = 'DIAGONAL'
    wave.inputs['Scale'].default_value = 1.65
    wave.inputs['Distortion'].default_value = 2.2
    wave.inputs['Detail'].default_value = 1.5
    nt.links.new(tc.outputs['Generated'], wave.inputs['Vector'])

    ramp = nt.nodes.new('ShaderNodeValToRGB')
    el = ramp.color_ramp.elements
    el[0].position = 0.08
    el[0].color = preset['env_dark']
    el[1].position = 0.92
    el[1].color = preset['env_bright']
    mid = ramp.color_ramp.elements.new(0.52)
    mid.color = preset['env_mid']

    nt.links.new(wave.outputs['Fac'], ramp.inputs['Fac'])
    nt.links.new(ramp.outputs['Color'], bg.inputs['Color'])
    nt.links.new(bg.outputs['Background'], out.inputs['Surface'])


def make_liquid_metal_mat(base_color):
    mat = bpy.data.materials.new('LiquidMetal')
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = base_color
    bsdf.inputs['Metallic'].default_value = 1.0
    bsdf.inputs['Roughness'].default_value = 0.11
    bsdf.inputs['Coat Weight'].default_value = 0.25
    bsdf.inputs['Coat Roughness'].default_value = 0.04
    return mat


def build_scene(args):
    preset = PRESETS.get(args.preset, PRESETS['champagne_gold'])
    scene = reset_scene(args)
    setup_studio_hdri_world(scene, preset)
    # Pure 360-degree studio HDRI environment (zero harsh rectangular light card reflections!)
    add_camera(location=(0.0, -7.2, 4.4), target=(0.0, 0.2, 0.0), lens=55.0)

    bpy.ops.mesh.primitive_grid_add(x_subdivisions=170, y_subdivisions=110, size=14.0, location=(0, 0, 0))
    mesh_obj = bpy.context.active_object
    mesh_obj.name = 'LiquidSurface'
    mesh_obj.scale = (1.35, 1.0, 1.0)
    for poly in mesh_obj.data.polygons:
        poly.use_smooth = True
    mesh_obj.data.materials.append(make_liquid_metal_mat(preset['base']))

    base_xy = [(v.co.x, v.co.y) for v in mesh_obj.data.vertices]
    total = args.frames

    def update_wave(scn):
        t = (scn.frame_current - 1) / total
        ang = 2.0 * math.pi * t
        verts = mesh_obj.data.vertices
        for i, (x, y) in enumerate(base_xy):
            z = (
                0.45 * math.sin(x * 0.58 - ang) * math.cos(y * 0.34)
                + 0.30 * math.cos(x * 0.32 + y * 0.54 - ang)
                + 0.14 * math.sin(x * 1.05 - y * 0.68 + ang * 2.0)
            )
            verts[i].co.z = z
        mesh_obj.data.update()

    bpy.app.handlers.frame_change_pre.clear()
    bpy.app.handlers.frame_change_pre.append(update_wave)
    update_wave(scene)
    return scene


if __name__ == '__main__':
    args = parse_args()
    scene = build_scene(args)
    render_animation(scene)
