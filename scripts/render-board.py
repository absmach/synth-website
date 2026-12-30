"""Render the site's KiCad GLBs with Blender Cycles. See README for setup."""

import argparse
from pathlib import Path

import bpy as b
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("slug")
parser.add_argument("--gpu", choices=["ONEAPI", "OPTIX", "CUDA", "HIP", "METAL"])
parser.add_argument("--output", type=Path, default=root / "public/images/renders")
view = parser.add_mutually_exclusive_group()
view.add_argument("--angled", action="store_true")
view.add_argument("--detail", action="store_true")
parser.add_argument("--samples", type=int)
args = parser.parse_args()
(model,) = (root / "public/showcase" / args.slug).glob("*.glb")
output = args.output
output.mkdir(parents=True, exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
b.ops.import_scene.gltf(filepath=str(model))
s = b.context.scene
s.render.engine = "CYCLES"
if args.gpu:
    prefs = b.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = args.gpu
    if args.gpu == "ONEAPI":
        prefs.use_oneapirt = False  # Also works without the optional Embree GPU runtime.
    devices = prefs.get_devices_for_type(args.gpu)
    for device in devices:
        device.use = device.type == args.gpu
    if not any(d.use for d in devices):
        parser.error(f"No {args.gpu} device available")
    print("Rendering on", [d.name for d in devices if d.use], flush=True)
    s.cycles.device = "GPU"
s.cycles.samples = args.samples or (16 if args.angled else 8)
s.cycles.use_denoising = True
if args.detail:
    s.cycles.use_auto_tile = True
    s.cycles.tile_size = 512
s.cycles.max_bounces = 5
s.cycles.transparent_max_bounces = 10
s.render.resolution_x = 1440 if args.angled else (1600 if args.detail else 960)
s.render.resolution_y = 1080 if args.angled else (1280 if args.detail else 768)
s.render.resolution_percentage = 100
s.render.film_transparent = True
s.render.image_settings.file_format = "WEBP"
s.render.image_settings.quality = 96
s.render.image_settings.color_mode = "RGBA"
s.render.threads_mode = "FIXED"
s.render.threads = 14
s.view_settings.view_transform = "AgX"
s.view_settings.look = "AgX - Medium High Contrast"
s.world = b.data.worlds.new("Studio")
s.world.color = (0.18, 0.21, 0.24)
b.context.view_layer.update()


def color(material):
    return tuple(round(c, 3) for c in material.diffuse_color)


substrate = (0.42, 0.45, 0.29, 1)
meshes = [o for o in s.objects if o.type == "MESH"]
(pcb,) = [o for o in meshes if any(m and color(m) == substrate for m in o.data.materials)]
center = pcb.matrix_world @ (sum((Vector(p) for p in pcb.bound_box), Vector()) / 8)
# Frame all models in the same studio. Bake world matrices before detaching parents.
scale = 47 / max(pcb.dimensions)
transforms = [(o, o.matrix_world.copy()) for o in meshes]
for o, mat in transforms:
    o.parent = None
    o.matrix_world = mat
    o.location = (mat.translation - center) * scale
    o.scale *= scale
b.context.view_layer.update()


def shader(m, rgb, metal, rough, bevel=0, grain=0):
    m.use_nodes = True
    tree = m.node_tree
    nodes = tree.nodes
    nodes.clear()
    link = tree.links.new
    out = nodes.new("ShaderNodeOutputMaterial")
    bs = nodes.new("ShaderNodeBsdfPrincipled")
    bs.inputs["Base Color"].default_value = (*rgb, 1)
    bs.inputs["Metallic"].default_value = metal
    bs.inputs["Roughness"].default_value = rough
    link(bs.outputs[0], out.inputs[0])
    if bevel:
        n = nodes.new("ShaderNodeBevel")
        n.inputs["Radius"].default_value = bevel
        n.samples = 3
        link(n.outputs[0], bs.inputs["Normal"])
    if grain:
        tex = nodes.new("ShaderNodeTexNoise")
        geo = nodes.new("ShaderNodeNewGeometry")
        link(geo.outputs["Position"], tex.inputs["Vector"])
        tex.inputs["Scale"].default_value = 18
        tex.inputs["Detail"].default_value = 2
        bump = nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.28
        bump.inputs["Distance"].default_value = grain
        link(tex.outputs["Fac"], bump.inputs["Height"])
        if bevel:
            link(n.outputs[0], bump.inputs["Normal"])
        link(bump.outputs[0], bs.inputs["Normal"])
    return bs


# KiCad uses different material indices per assembly. Match the stock finishes
# by glTF base color, including alpha to distinguish mask and screen printing.
copper = [m for m in b.data.materials if color(m) == (0.7, 0.61, 0, 1)]
if not copper:
    parser.error(f"{model.name} has no recognized KiCad copper material")
for m in list(b.data.materials):
    rgb = m.diffuse_color[:3]
    k = color(m)
    if k == (0.08, 0.2, 0.14, 0.83):
        bs = shader(m, (0.001, 0.046, 0.023), 0, 0.34, 0, 0.012)
        t = m.node_tree
        tr = t.nodes.new("ShaderNodeBsdfTransparent")
        tr.inputs[0].default_value = (0.24, 0.74, 0.5, 1)
        mix = t.nodes.new("ShaderNodeMixShader")
        mix.inputs[0].default_value = 0.43
        t.links.new(bs.outputs[0], mix.inputs[1])
        t.links.new(tr.outputs[0], mix.inputs[2])
        t.links.new(mix.outputs[0], t.nodes.get("Material Output").inputs[0])

    elif k == substrate:
        shader(m, (0.012, 0.035, 0.017), 0, 0.55)
    elif k == (1, 1, 1, 0.9):
        shader(m, (0.89, 0.9, 0.82), 0, 0.65)
    elif m == copper[0]:
        shader(m, (0.46, 0.65, 0.46), 0.4, 0.4)
    elif m in copper or k == (0.5, 0.5, 0.5, 1):
        shader(m, (0.68, 0.7, 0.67), 0.87, 0.28, 0.014)
    elif k[:3] in {(0.709, 0.504, 0.21), (0.93, 0.745, 0.319), (0.93, 0.855, 0.591)}:
        shader(m, (0.96, 0.6, 0.21), 0.98, 0.22, 0.025)
    elif min(rgb) > 0.18 and max(rgb) - min(rgb) < 0.18:
        shader(m, (0.56, 0.59, 0.63), 0.91, 0.28, 0.033, 0.004)
    else:
        shader(m, rgb, 0, 0.49, 0.038, 0.02)


def point(o, target):
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()


def lamp(name, loc, wh, power, col):
    b.ops.object.light_add(type="AREA", location=loc)
    o = b.context.object
    o.name = name
    o.data.shape = "RECTANGLE"
    o.data.size = wh[0]
    o.data.size_y = wh[1]
    o.data.energy = power
    o.data.color = col
    point(o, (0, 0, 0))


lamp("Silk", (-34, -24, 67), (68, 36), 66000, (1, 0.94, 0.86))
lamp("Strip", (30, 46, 39), (72, 9), 46000, (0.81, 0.92, 1))
lamp("Fill", (60, -18, 22), (11, 50), 27500, (1, 0.89, 0.76))
lamp("Edge", (-68, 21, 17), (14, 52), 32000, (0.74, 0.84, 1))

b.ops.object.camera_add(location=(-75, -111, 114) if args.angled else (0, 0, 100))
cam = s.camera = b.context.object
point(cam, (0, 0, 0))
cam.data.clip_end = 1000
if args.angled:
    cam.data.lens = 80
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = (cam.location - Vector((0, -4, 1.4))).length
    cam.data.dof.aperture_fstop = 0.105
else:
    cam.data.type = "ORTHO"
    corners = [o.matrix_world @ Vector(v) for o in meshes for v in o.bound_box]
    cam.data.ortho_scale = 2.10 * max(max(abs(v.x), abs(v.y) * 1.25) for v in corners)
suffix = "angled" if args.angled else ("detail" if args.detail else "top")
s.render.filepath = str(output / f"{args.slug}-{suffix}.webp")
b.ops.render.render(write_still=True)
