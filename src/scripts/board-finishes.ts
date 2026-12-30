import * as THREE from "three";
import lights from "../data/studio-lights.json";

// Use the Cycles light positions as reflection cards. Blender is Z-up, glTF is Y-up.
export function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.055, 0.06, 0.065);
  const panel = new THREE.PlaneGeometry(2, 2);
  const cards = lights.map(({ direction: [x, y, z], width, height, intensity }) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(intensity, intensity, intensity) });
    const card = new THREE.Mesh(panel, material);
    card.position.set(x, z, -y).normalize().multiplyScalar(5);
    card.scale.set(5 * width, 5 * height, 1);
    card.lookAt(0, 0, 0);
    studio.add(card);
    return card;
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.02);
  pmrem.dispose();
  panel.dispose();
  cards.forEach((card) => card.material.dispose());
  return environment.texture;
}

type FinishData = {
  surface: number;
  joints: [number, number, number, number, number][];
  labels: [number, number, number, number, number, string][];
};

// One rounded solder profile instanced at the KiCad front paste pads.
function solderProfile() {
  const vertices: number[] = [];
  const indices: number[] = [];
  const steps = 20;
  const curve = (x: number) => Math.sign(x) * Math.abs(x) ** 0.4;
  for (const [radius, rise] of [[1, 0], [0.95, 0.35], [0.81, 0.78], [0.57, 1], [0, 1]]) {
    const start = vertices.length / 3;
    for (let i = 0; i < steps; i++) {
      const t = (2 * Math.PI * i) / steps;
      vertices.push(radius * curve(Math.cos(t)), rise, -radius * curve(Math.sin(t)));
      if (start) {
        const a = start + i;
        const b = start + (i + 1) % steps;
        indices.push(a - steps, b - steps, a, a, b - steps, b);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function assemblyDetails({ surface, joints, labels }: FinishData) {
  const details = new THREE.Group();
  details.scale.setScalar(0.001); // KiCad millimetres to glTF metres.
  if (joints.length) {
    const tin = new THREE.MeshStandardMaterial({ color: 0xd1d4d7, metalness: 0.94, roughness: 0.21 });
    const solder = new THREE.InstancedMesh(solderProfile(), tin, joints.length);
    const transform = new THREE.Object3D();
    joints.forEach(([x, y, w, h, angle], index) => {
      transform.position.set(x, surface, y);
      transform.rotation.y = THREE.MathUtils.degToRad(angle);
      transform.scale.set(w * 0.485, Math.min(0.13, 0.24 * Math.min(w, h)), h * 0.485);
      transform.updateMatrix();
      solder.setMatrixAt(index, transform.matrix);
    });
    solder.receiveShadow = true;
    details.add(solder);
  }

  for (const [x, y, z, width, angle, value] of labels) {
    const lines = value.split("\n");
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = lines.length * 96;
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;
    ctx.fillStyle = "#fff";
    ctx.font = "76px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    lines.forEach((line, i) => ctx.fillText(line, 256, 96 * i + 48, 490));
    const ink = new THREE.MeshStandardMaterial({
      color: 0x88877b, map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false,
      roughness: 0.7,
    });
    const label = new THREE.Mesh(new THREE.PlaneGeometry(width, width * canvas.height / canvas.width), ink);
    label.rotation.set(-Math.PI / 2, 0, THREE.MathUtils.degToRad(angle));
    label.position.set(x, z + 0.012, y);
    details.add(label);
  }
  return details;
}

// Mipmapped brushed grain keeps close-ups detailed without shimmering at a distance.
export function brushedFinish() {
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 41;
  const noise = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  for (let y = 0; y < size; y++) {
    const stripe = 135 + 75 * noise();
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      pixels[i] = pixels[i + 1] = stripe + noise() * 45;
      pixels[i + 3] = 255;
    }
  }
  const grain = new THREE.DataTexture(pixels, size, size);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.generateMipmaps = true;
  grain.minFilter = THREE.LinearMipmapLinearFilter;
  grain.magFilter = THREE.LinearFilter;
  grain.needsUpdate = true;

  return (mesh: THREE.Mesh, material: THREE.MeshStandardMaterial) => {
    const geometry = mesh.geometry;
    if (!geometry.hasAttribute("uv")) {
      const positions = geometry.getAttribute("position");
      const uv = new Float32Array(2 * positions.count);
      const point = new THREE.Vector3();
      for (let i = 0; i < positions.count; i++) {
        point.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
        uv[2 * i] = point.x * 36;
        uv[2 * i + 1] = (point.z + point.y) * 160;
      }
      geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    }
    // Approximate a nearby strip light on the shield. The studio environment
    // alone is infinitely distant, so planar lids reflect a single flat color.
    geometry.computeBoundingBox();
    const box = geometry.boundingBox!;
    const span = box.getSize(new THREE.Vector3());
    const axis = span.x > span.z ? "x" : "z";
    const positions = geometry.getAttribute("position");
    const strip = new Float32Array(positions.count);
    const point = new THREE.Vector3();
    for (let i = 0; i < strip.length; i++) {
      point.fromBufferAttribute(positions, i).sub(box.min);
      strip[i] = (point[axis] + 0.38 * point[axis === "x" ? "z" : "x"]) / span[axis];
    }
    geometry.setAttribute("stripPosition", new THREE.BufferAttribute(strip, 1));
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = `attribute float stripPosition; varying float vStrip;
        ${shader.vertexShader}`.replace("#include <begin_vertex>", "#include <begin_vertex>\n vStrip = stripPosition;");
      shader.fragmentShader = `varying float vStrip;\n${shader.fragmentShader}`.replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
         vec3 ray = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir, normal), viewMatrix);
         float offset = vStrip + 0.42 * ray.x + 0.22 * ray.z;
         float band = smoothstep(0.13, 0.53, offset) * (1.0 - smoothstep(0.55, 0.92, offset));
         float edge = smoothstep(0.9, 1.28, offset);
         reflectedLight.indirectSpecular *= mix(1.0, 0.15 + band + 0.6 * edge, smoothstep(0.1, 0.6, ray.y));`
      );
    };
    material.roughnessMap = grain;
    material.bumpMap = grain;
    material.bumpScale = 0.000004;
  };
}

// The generic KiCad 1812 fuse is an unpainted 4.55 × 3.24 × 0.70 mm solid.
// Match the Blender finish along its local X axis. Other unpainted meshes
// (including test points) must keep their own material.
export function finishFuse(mesh: THREE.Mesh) {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute("position");
  if (position.count !== 24 || Array.isArray(mesh.material) || mesh.material.name) return;
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const size = box.getSize(new THREE.Vector3());
  const mm = size.clone().multiply(mesh.getWorldScale(new THREE.Vector3())).multiplyScalar(1000);
  if (Math.abs(mm.x - 4.55) > 0.01 || Math.abs(mm.y - 0.7) > 0.01 || Math.abs(mm.z - 3.24) > 0.01) return;

  const uv = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i++) uv[i * 2] = (position.getX(i) - box.min.x) / size.x;
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  function stripe(end: number[], body: number[]) {
    const data = new Uint8Array([...end, ...body, ...body, ...end]);
    const texture = new THREE.DataTexture(data, 4, 1);
    texture.needsUpdate = true;
    return texture;
  }
  const map = stripe([227, 153, 54, 255], [20, 20, 18, 255]);
  // glTF packs roughness into green and metalness into blue.
  const finish = stripe([0, 69, 237, 255], [0, 117, 0, 255]);
  mesh.material = new THREE.MeshStandardMaterial({
    map, metalnessMap: finish, roughnessMap: finish, metalness: 1, roughness: 1,
  });
}
