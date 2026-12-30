"""Render the site's KiCad GLBs with Blender Cycles. See README for setup."""

import argparse
import json
import math
import subprocess
import tempfile
from pathlib import Path

import bpy as b
import numpy as np
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("slug")
parser.add_argument("--kicad-python", default="/usr/bin/python3")
parser.add_argument("--gpu", choices=["ONEAPI", "OPTIX", "CUDA", "HIP", "METAL"])
parser.add_argument("--output", type=Path, default=root / "public/images/renders")
view = parser.add_mutually_exclusive_group()
view.add_argument("--angled", action="store_true")
view.add_argument("--detail", action="store_true")
view.add_argument("--case", type=Path, help="Aligned case.glb from synth-case")
parser.add_argument("--closed", action="store_true")
parser.add_argument("--samples", type=int)
parser.add_argument(
    "--bands", action="store_true", help="Denoise overlapping bands to reduce peak RAM"
)
args = parser.parse_args()
if args.closed and not args.case:
    parser.error("--closed requires --case")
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
        prefs.use_oneapirt = (
            False  # Also works without the optional Embree GPU runtime.
        )
    devices = prefs.get_devices_for_type(args.gpu)
    for device in devices:
        device.use = device.type == args.gpu
    if not any(d.use for d in devices):
        parser.error(f"No {args.gpu} device available")
    print("Rendering on", [d.name for d in devices if d.use], flush=True)
    s.cycles.device = "GPU"
s.cycles.samples = args.samples or (128 if args.angled else 48)
s.cycles.use_adaptive_sampling = True
s.cycles.adaptive_min_samples = 12 if args.angled else 6
s.cycles.adaptive_threshold = 0.023 if args.angled else 0.038
s.cycles.use_denoising = True
s.cycles.use_auto_tile = True
s.cycles.tile_size = 512
s.cycles.max_bounces = 5
s.cycles.transparent_max_bounces = 10
s.render.resolution_x = 1440 if args.angled else (1600 if args.detail else 960)
s.render.resolution_y = 1080 if args.angled else (1280 if args.detail else 768)
s.render.resolution_percentage = 100
s.render.film_transparent = True
s.render.image_settings.file_format = "WEBP"
s.render.image_settings.quality = 89 if args.case else 96
s.render.image_settings.color_mode = "RGBA"
s.render.threads_mode = "FIXED"
s.render.threads = 14
s.view_settings.view_transform = "AgX"
s.view_settings.look = "AgX - Medium High Contrast"
s.world = b.data.worlds.new("Studio")


def studio():
    # Build a linear HDR panorama. Long strip reflections and dark flags give
    # curved metal a legible profile even against a transparent background.
    w, h = 1024, 512
    u, v = np.meshgrid(
        np.linspace(-math.pi, math.pi, w), np.linspace(-math.pi / 2, math.pi / 2, h)
    )
    rays = np.stack((np.cos(u) * np.cos(v), -np.sin(u) * np.cos(v), np.sin(v)), axis=-1)
    pixels = np.full((h, w, 4), 0.028, dtype=np.float32)
    pixels[:, :, 3] = 1
    for panel in json.loads((root / "src/data/studio-lights.json").read_text()):
        direction, width, height, intensity = (
            panel[k] for k in ("direction", "width", "height", "intensity")
        )
        axis = Vector(direction).normalized()
        right = axis.cross(Vector((0, 0, 1))).normalized()
        up = right.cross(axis)
        depth = np.maximum(0.001, rays @ axis)
        x = (rays @ right) / (depth * width)
        y = (rays @ up) / (depth * height)
        panel = np.clip((1 - np.maximum(abs(x), abs(y))) * 12, 0, 1)
        pixels[:, :, :3] += (panel * intensity * np.clip(0.6 + y * 0.4, 0, 1))[
            :, :, None
        ]
    image = b.data.images.new("Softboxes", width=w, height=h, float_buffer=True)
    image.pixels.foreach_set(pixels.ravel())
    s.world.use_nodes = True
    tree = s.world.node_tree
    env = tree.nodes.new("ShaderNodeTexEnvironment")
    env.image = image
    tree.links.new(env.outputs[0], tree.nodes["Background"].inputs[0])


studio()
b.context.view_layer.update()


def color(material):
    return tuple(round(c, 3) for c in material.diffuse_color)


substrate = (0.42, 0.45, 0.29, 1)
meshes = [o for o in s.objects if o.type == "MESH"]
(pcb,) = [
    o for o in meshes if any(m and color(m) == substrate for m in o.data.materials)
]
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


def shader(m, rgb, metal, rough, bevel=0, grain=0, brushed=False):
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
        n.samples = 5
        link(n.outputs[0], bs.inputs["Normal"])
    if grain:
        tex = nodes.new("ShaderNodeTexNoise")
        geo = nodes.new("ShaderNodeNewGeometry")
        coords = geo.outputs["Position"]
        if brushed:
            # Fine parallel tooling marks, with variation in both gloss and normal.
            stretch = nodes.new("ShaderNodeVectorMath")
            stretch.operation = "MULTIPLY"
            link(coords, stretch.inputs[0])
            stretch.inputs[1].default_value = (0.045, 0.58, 0.58)
            coords = stretch.outputs[0]
            bs.inputs["Anisotropic"].default_value = 0.45
            bs.inputs["Tangent"].default_value = (1, 0, 0)
            gloss = nodes.new("ShaderNodeMapRange")
            gloss.inputs["To Min"].default_value = 0.06
            gloss.inputs["To Max"].default_value = 0.31
            link(tex.outputs["Fac"], gloss.inputs[0])
            link(gloss.outputs[0], bs.inputs["Roughness"])
        link(coords, tex.inputs["Vector"])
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
# Only known plated surfaces get metallic shaders. KiCad uses very close
# cream tones for JST nylon, ceramic bodies and tin contacts.
finishes = json.loads((root / "src/data/kicad-finishes.json").read_text())
# The HDMI-A shield shares its grey with switches. Check only the faces
# assigned to this material, excluding the signal pins extending past it.
hdmi = finishes["hdmi"]
shields = set()
for obj in meshes:
    for index, material in enumerate(obj.data.materials):
        if not material or list(color(material)[:3]) != hdmi["color"]:
            continue
        coords = np.array(
            [
                obj.data.vertices[i].co[:]
                for face in obj.data.polygons
                if face.material_index == index
                for i in face.vertices
            ]
        )
        if coords.size:
            size = np.ptp(coords, axis=0) * np.abs(obj.scale[:]) * 1000 / scale
            if np.allclose(sorted(size), sorted(hdmi["sizeMm"]), atol=0.02):
                shields.add(material)
                print("HDMI-A shield", obj.name, material.name, flush=True)

for m in list(b.data.materials):
    rgb = m.diffuse_color[:3]
    k = color(m)
    if k == (0.08, 0.2, 0.14, 0.83):
        bs = shader(m, (0.001, 0.039, 0.017), 0, 0.33, 0, 0.009)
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
        shader(m, (0.39, 0.57, 0.36), 0.4, 0.4, 0.012)
    elif list(k[:3]) in finishes["housings"]:
        shader(m, (0.86, 0.855, 0.805), 0, 0.56, 0.036, 0.012)
    elif m in copper or list(k[:3]) in finishes["contacts"]:
        shader(m, (0.68, 0.7, 0.67), 0.87, 0.28, 0.014)
    elif list(k[:3]) in finishes["gold"]:
        shader(m, (0.98, 0.63, 0.23), 0.98, 0.21, 0.032, 0.002)
    elif m in shields or list(k[:3]) in finishes["shells"]:
        shader(m, (0.59, 0.62, 0.66), 0.97, 0.23, 0.045, 0.016, brushed=True)
    else:
        shader(m, rgb, 0, 0.49, 0.038, 0.02)


# The unpainted Fuse_1812_4532Metric STEP is one rectangular solid. Use
# its local long axis for the two plated ends, including rotated instances.
for obj in meshes:
    if obj.data.materials or len(obj.data.vertices) != 24:
        continue
    size = [v * 1000 / scale for v in obj.dimensions]
    if any(abs(a - b) > 0.01 for a, b in zip(size, (4.55, 3.24, 0.70))):
        continue
    print("1812 fuse finish", obj.name, flush=True)
    mat = b.data.materials.new("1812 PPTC")
    obj.data.materials.append(mat)
    bs = shader(mat, (0.08, 0.08, 0.07), 0, 0.46, 0.03)
    tree = mat.node_tree
    coord = tree.nodes.new("ShaderNodeTexCoord")
    separate = tree.nodes.new("ShaderNodeSeparateXYZ")
    tree.links.new(coord.outputs["Generated"], separate.inputs[0])
    ends = tree.nodes.new("ShaderNodeMath")
    ends.operation = "COMPARE"
    tree.links.new(separate.outputs["X"], ends.inputs[0])
    ends.inputs[1].default_value = 0.5
    ends.inputs[2].default_value = 0.25
    for socket, outer, inner in [
        ("Base Color", (0.89, 0.6, 0.21, 1), (0.08, 0.08, 0.07, 1)),
        ("Metallic", (0.93,) * 4, (0,) * 4),
        ("Roughness", (0.27,) * 4, (0.46,) * 4),
    ]:
        mix = tree.nodes.new("ShaderNodeMixRGB")
        tree.links.new(ends.outputs[0], mix.inputs[0])
        mix.inputs[1].default_value = outer
        mix.inputs[2].default_value = inner
        tree.links.new(mix.outputs[0], bs.inputs[socket])


def assembly():
    # pcbnew runs in the system Python, independent of Blender's Python ABI.
    (source,) = (model.parent / "kicad").glob("*.kicad_pcb")
    data = json.loads(
        subprocess.check_output(
            [args.kicad_python, Path(__file__).with_name("board-finishes.py"), source]
        )
    )
    mm = scale / 1000
    z = pcb.dimensions.z / 2 + 0.04 * mm

    def position(x, y):
        return (x * 1e-9 - center.x) * scale, (y * 1e-9 - center.y) * scale

    # Smooth, shallow solder menisci only on rectangular paste apertures.
    # Store compact dimensions in millimetres for the interactive viewer.
    joints, labels = [], []
    verts, faces = [], []
    for x, y, w, h, angle in data["pads"]:
        cx, cy = position(x, y)
        a, d = math.radians(angle), min(w, h) * 1e-6
        if d < 0.15 or d > 2.5:
            continue
        rx, ry = w * 4.85e-7, h * 4.85e-7
        height = min(0.13, 0.24 * d)
        joints.append([x / 1e6, -y / 1e6, w / 1e6, h / 1e6, angle])
        count = 20
        for ring, (factor, rise) in enumerate(
            ((1, 0), (0.95, 0.35), (0.81, 0.78), (0.57, 1))
        ):
            start = len(verts)
            for i in range(count):
                t = 2 * math.pi * i / count
                u, v = math.cos(t), math.sin(t)
                dx = factor * rx * math.copysign(abs(u) ** 0.4, u)
                dy = factor * ry * math.copysign(abs(v) ** 0.4, v)
                verts.append(
                    (
                        cx + mm * (dx * math.cos(a) - dy * math.sin(a)),
                        cy + mm * (dx * math.sin(a) + dy * math.cos(a)),
                        z + mm * height * rise,
                    )
                )
                if ring:
                    j, k = start + i, start + (i + 1) % count
                    faces.append((j - count, k - count, k, j))
        faces.append(tuple(range(start, start + count)))
    mesh = b.data.meshes.new("Reflow")
    mesh.from_pydata(verts, [], faces)
    mesh.polygons.foreach_set("use_smooth", np.ones(len(faces), dtype=bool))
    tin = b.data.materials.new("Solder")
    shader(tin, (0.62, 0.64, 0.66), 0.94, 0.21)
    mesh.materials.append(tin)
    s.collection.objects.link(b.data.objects.new("Solder", mesh))

    # Place part values only on verified flat package tops, never on a lead or PCB.
    ink = b.data.materials.new("Laser")
    shader(ink, (0.16, 0.16, 0.145), 0, 0.65)
    graph = b.context.evaluated_depsgraph_get()
    for x, y, value, angle in data["chips"]:
        cx, cy = position(x, y)

        def hit(dx, dy, cx=cx, cy=cy):
            return s.ray_cast(graph, Vector((cx + dx, cy + dy, 30)), Vector((0, 0, -1)))

        ok, pos, normal, _, part, _ = hit(0, 0)
        if not ok or normal.z < 0.99 or pos.z < z + 0.3 * mm:
            continue
        # Measure in scene units, accounting for rotated and quantized glTF meshes.
        bounds = [part.matrix_world @ Vector(v) for v in part.bound_box]
        width = min(
            max(p[i] for p in bounds) - min(p[i] for p in bounds) for i in (0, 1)
        )
        if not 3.8 * mm <= width <= 26 * mm:
            continue
        length = width * 0.49
        if any(
            abs(hit(dx, dy)[1].z - pos.z) > 0.02 * mm
            for dx in (-length / 2, length / 2)
            for dy in (-length / 2, length / 2)
        ):
            continue
        text = b.data.curves.new(value, "FONT")
        text.body = (
            value
            if len(value) < 11
            else value[: len(value) // 2] + "\n" + value[len(value) // 2 :]
        )
        text.align_x = text.align_y = "CENTER"
        text.space_character = 1.08
        text.materials.append(ink)
        label = b.data.objects.new(value, text)
        s.collection.objects.link(label)
        label.location = (cx, cy, pos.z + mm * 0.004)
        b.context.view_layer.update()
        label.scale *= length / max(label.dimensions.x, 0.01)
        label.rotation_euler.z = math.radians(angle)
        labels.append(
            [
                x / 1e6,
                -y / 1e6,
                round((pos.z / scale + center.z) * 1000, 4),
                round(length / mm, 3),
                angle,
                text.body,
            ]
        )
    if args.detail:
        return {
            "surface": round((z / scale + center.z) * 1000, 4),
            "joints": joints,
            "labels": labels,
        }


finish_data = assembly()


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


lamp("Silk", (-34, -24, 67), (68, 36), 57000, (1, 0.94, 0.86))
lamp("Strip", (30, 46, 39), (72, 9), 36000, (0.81, 0.92, 1))
lamp("Fill", (60, -18, 22), (11, 50), 21000, (1, 0.89, 0.76))
lamp("Edge", (-68, 21, 17), (14, 52), 28000, (0.74, 0.84, 1))

b.ops.object.camera_add(location=(-75, -111, 114) if args.angled else (0, 0, 100))
cam = s.camera = b.context.object
point(cam, (0, 0, 0))
cam.data.clip_end = 1000


def enclosure():
    """Import the aligned Synth case and separate the lid and board for inspection."""
    s.render.resolution_x, s.render.resolution_y = 1540, 1260
    s.cycles.samples = args.samples or 96
    mm = scale / 1000
    parts = list(s.objects)
    b.ops.import_scene.gltf(filepath=str(args.case.resolve()))
    b.context.view_layer.update()
    shells = [o for o in s.objects if o.type == "MESH" and o not in parts]
    nylon = b.data.materials.new("Graphite PA12")
    bs = shader(nylon, (0.032, 0.041, 0.049), 0, 0.54, 0.065, 0.033)
    bs.inputs["Sheen Weight"].default_value = 0.13
    (lid,) = [o for o in shells if o.name == "case_lid"]
    for part in shells:
        mat = part.matrix_world.copy()
        part.parent = None
        part.matrix_world = mat
        part.location = (mat.translation - center) * scale
        part.scale *= scale
        part.data.materials.clear()
        part.data.materials.append(nylon)
    if not args.closed:
        for obj in parts:
            if obj.type in ("MESH", "FONT"):
                obj.location.z += 21 * mm
        lid.location.z += 50 * mm
        lamp("Under lid", (4, -26, 22), (44, 5), 6500, (1, 0.96, 0.9))
        point(b.context.object, (0, 0, 11))
    b.context.view_layer.update()
    cam.data.type = "ORTHO"
    cam.rotation_euler = Vector((-0.45, 1, -0.56)).to_track_quat("-Z", "Y").to_euler()
    # Frame the actual shell bounds, including the raised lid.
    rotation = cam.rotation_euler.to_matrix()
    points = [
        rotation.transposed() @ (o.matrix_world @ Vector(v))
        for o in shells
        for v in o.bound_box
    ]
    lo = Vector(min(p[i] for p in points) for i in range(3))
    hi = Vector(max(p[i] for p in points) for i in range(3))
    cam.location = rotation @ ((lo + hi) * 0.5 + Vector((0, 0, 130)))
    cam.data.ortho_scale = max((hi - lo).x, (hi - lo).y * 11 / 9) * 1.07
    # A raking light across the engraving reveals its actual depth.
    lamp("Grazing", (-48, 12, 38), (8, 53), 24500, (0.91, 0.96, 1))
    return "case-closed" if args.closed else "case-open"


if args.case:
    name = enclosure()
elif args.angled:
    name = f"{args.slug}-angled"
    cam.data.lens = 80
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = (cam.location - Vector((0, -4, 1.4))).length
    cam.data.dof.aperture_fstop = 0.17
else:
    cam.data.type = "ORTHO"
    corners = [o.matrix_world @ Vector(v) for o in meshes for v in o.bound_box]
    cam.data.ortho_scale = 2.10 * max(max(abs(v.x), abs(v.y) * 1.25) for v in corners)
    name = f"{args.slug}-detail" if args.detail else f"{args.slug}-top"


def reflection_cards():
    # A black flag and a softbox reflected in each stamped lid. Limit these
    # cards to glossy rays so they don't obscure the board or cast shadows.
    card = b.data.materials.new("Strip softbox")
    card.use_nodes = True
    tree = card.node_tree
    nodes = tree.nodes
    coord = nodes.new("ShaderNodeTexCoord")
    separate = nodes.new("ShaderNodeSeparateXYZ")
    ramp = nodes.new("ShaderNodeValToRGB")
    emit = nodes.new("ShaderNodeEmission")
    emit.inputs["Strength"].default_value = 3.8
    stops = ramp.color_ramp.elements
    stops[0].color = (0.03, 0.035, 0.045, 1)
    stops[1].color = (0.09, 0.1, 0.12, 1)
    for position, value in [
        (0.23, 0.04),
        (0.35, 0.16),
        (0.43, 0.92),
        (0.49, 0.7),
        (0.57, 0.04),
        (0.63, 0.025),
        (0.78, 0.52),
    ]:
        stops.new(position).color = (value * 0.95, value, value * 1.04, 1)
    tree.links.new(coord.outputs["Generated"], separate.inputs[0])
    tree.links.new(separate.outputs["X"], ramp.inputs[0])
    tree.links.new(ramp.outputs[0], emit.inputs[0])
    tree.links.new(emit.outputs[0], nodes["Material Output"].inputs[0])
    for obj in meshes:
        if not any(
            m in shields or (m and list(color(m)[:3]) in finishes["shells"])
            for m in obj.data.materials
        ):
            continue
        bounds = [obj.matrix_world @ Vector(v) for v in obj.bound_box]
        top = sum(bounds, Vector()) / 8
        top.z = max(v.z for v in bounds)
        span = max(obj.dimensions)
        ray = (
            (top - cam.location).reflect(Vector((0, 0, 1)))
            if args.angled
            else Vector((0, 0, 1))
        )
        b.ops.mesh.primitive_plane_add(
            size=span * 1.6, location=top + ray * (span * 0.53 / ray.z)
        )
        plane = b.context.object
        # Offset the highlight across the assembly, keeping the light direction consistent.
        plane.location.x += span * (top.y - top.x * 0.35) / 130
        plane.rotation_euler.z = 0.48
        plane.visible_camera = plane.visible_diffuse = plane.visible_shadow = False
        plane.visible_transmission = plane.visible_volume_scatter = False
        plane.data.materials.append(card)


if not args.case:
    reflection_cards()
s.render.filepath = str(output / f"{name}.webp")
if args.bands:
    # Render overlapping horizontal bands to bound Cycles' denoising workspace.
    width, height = s.render.resolution_x, s.render.resolution_y
    pixels = np.empty((height, width, 4), dtype=np.float32)
    s.render.use_border = s.render.use_crop_to_border = True
    final_path = s.render.filepath
    s.render.image_settings.file_format = "PNG"
    with tempfile.TemporaryDirectory() as work:
        for bottom in range(0, height, 448):
            top = min(bottom + 448, height)
            y0, y1 = max(0, bottom - 32), min(height, top + 32)
            s.render.border_min_y = (y0 + 0.01) / height
            s.render.border_max_y = min(1.0, (y1 + 0.01) / height)
            s.render.filepath = f"{work}/piece{bottom}.png"
            b.ops.render.render(write_still=True)
            piece = b.data.images.load(s.render.filepath)
            assert tuple(piece.size) == (width, y1 - y0), tuple(piece.size)
            data = np.empty((y1 - y0, width, 4), dtype=np.float32)
            piece.pixels.foreach_get(data.ravel())
            pixels[bottom:top] = data[bottom - y0 : top - y0]
            b.data.images.remove(piece)
    s.render.filepath = final_path
    result = b.data.images.new("Full frame", width, height, alpha=True)
    result.pixels.foreach_set(pixels.ravel())
    result.filepath_raw = final_path
    result.file_format = "WEBP"
    result.save(quality=s.render.image_settings.quality)
    b.data.images.remove(result)
else:
    b.ops.render.render(write_still=True)
if args.detail:
    (output / f"{args.slug}-finish.json").write_text(
        json.dumps(finish_data, separators=(",", ":")) + "\n"
    )
    # Use the same supersampled render for the smaller gallery card.
    card = b.data.images.load(s.render.filepath)
    card.scale(960, 768)
    card.filepath_raw = str(output / f"{args.slug}-top.webp")
    card.file_format = "WEBP"
    card.save(quality=96)
