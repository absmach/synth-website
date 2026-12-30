"""Combine a reviewed assembly GLB with its KiCad copper. See README for tools."""
import argparse
import gzip
import json
from pathlib import Path
import struct
import subprocess
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]


def label_conductors(path):
    # gltfpack keeps node names with -kn, but drops KiCad's mesh names.
    data = path.read_bytes()
    size = struct.unpack_from("<I", data, 12)[0]
    scene = json.loads(data[20:20 + size])
    for node in scene["nodes"]:
        if "mesh" in node:
            node["name"] = scene["meshes"][node["mesh"]]["name"]
    text = json.dumps(scene, separators=(",", ":")).encode()
    text += b" " * (-len(text) % 4)
    header = struct.pack("<4sIII4s", b"glTF", 2, len(data) + len(text) - size, len(text), b"JSON")
    path.write_bytes(header + text + data[20 + size:])


def run(*args):
    subprocess.run(args, check=True)


def build(slug, assembly):
    board = ROOT / "public/showcase" / slug
    pcb, = (board / "kicad").glob("*.kicad_pcb")
    with TemporaryDirectory() as tmp:
        work = Path(tmp)
        copper = work / "conductors.glb"
        run("kicad-cli", "pcb", "export", "glb", "--no-components", "--no-board-body",
            "--include-tracks", "--include-pads", "--include-zones", "-o", copper, pcb)
        label_conductors(copper)
        # Batch thousands of faces before merging. Quantize once, after alignment.
        for source, name in [(assembly, "parts.glb"), (copper, "copper.glb")]:
            run("gltfpack", "-i", source, "-o", work / name, "-kn", "-km", "-noq")
        run("gltf-transform", "merge", work / "parts.glb", work / "copper.glb",
            work / "merged.glb", "--merge-scenes")
        run("gltfpack", "-i", work / "merged.glb", "-o", work / "board.glb",
            "-vp", "16", "-kn", "-km")
        target = ROOT / "src/models" / f"{slug}.glb.gz"
        target.parent.mkdir(exist_ok=True)
        target.write_bytes(gzip.compress((work / "board.glb").read_bytes(), mtime=0))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug")
    parser.add_argument("assembly", type=Path, help="Original Synth GLB without copper")
    args = parser.parse_args()
    build(args.slug, args.assembly)
