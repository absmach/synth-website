import palette from "../data/kicad-finishes.json";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { assemblyDetails, brushedFinish, finishFuse, studioEnvironment } from "./board-finishes";

type ViewName = "top" | "angled" | "bottom";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// KiCad also uses the HDMI shield grey for switches. GLTFLoader splits
// the connector into separate primitives for the shield, insert and pins.
function isHdmiShield(mesh: THREE.Mesh) {
  const size = new THREE.Box3().setFromObject(mesh).getSize(new THREE.Vector3()).multiplyScalar(1000);
  const expected = [...palette.hdmi.sizeMm].sort((a, b) => a - b);
  return size.toArray().sort((a, b) => a - b).every((v, i) => Math.abs(v - expected[i]) < 0.02);
}

function mount(root: HTMLElement) {
  const url = root.dataset.glb;
  const stage = root.querySelector<HTMLElement>("[data-viewer-stage]");
  const status = root.querySelector<HTMLElement>("[data-viewer-status]");
  const fallback = root.querySelector<HTMLElement>("[data-viewer-fallback]");
  if (!url || !stage || !status) return;

  const say = (text: string) => {
    status.textContent = text;
  };

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    say("3D unavailable. Select the render to zoom.");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.85;
  // The assembly stays fixed as the camera orbits, so compute shadows only once.
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "application");
  canvas.setAttribute("aria-label", root.dataset.label ?? "3D view of the board");
  canvas.hidden = true;
  stage.append(canvas);

  const scene = new THREE.Scene();
  scene.environment = studioEnvironment(renderer);
  scene.environmentIntensity = 1.15;
  const sun = new THREE.DirectionalLight(0xfff1de, 2.45);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0xdcecff, 2.45);
  rim.position.set(2, -3, -2);
  scene.add(rim);
  // Bounce light onto the underside so the mask stays legible between reflections.
  scene.add(new THREE.HemisphereLight(0x595959, 0xf6faff, 1.15));

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 2000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reduceMotion;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 1.2;
  controls.listenToKeyEvents(canvas);

  let center = new THREE.Vector3();
  let preset: ViewName | null = "top";
  let loaded = false;
  let visible = false;
  let tween: { from: THREE.Vector3; to: THREE.Vector3; start: number } | null = null;

  // Fit the projected bounds in both axes, including tall connectors and the near edge.
  const extent = new THREE.Vector3();
  const viewPosition = (view: ViewName) => {
    const direction = view === "angled"
      ? new THREE.Vector3(-0.46, 0.7, 0.68).normalize()
      : new THREE.Vector3(0, view === "top" ? 1 : -1, 0.00001).normalize();
    const right = new THREE.Vector3().crossVectors(camera.up, direction).normalize();
    const up = new THREE.Vector3().crossVectors(direction, right);
    const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 0.91;
    let distance = 0;
    for (let i = 0; i < 8; i++) {
      const corner = new THREE.Vector3(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1).multiply(extent);
      const halfHeight = Math.max(Math.abs(corner.dot(up)), Math.abs(corner.dot(right)) / camera.aspect);
      distance = Math.max(distance, corner.dot(direction) + halfHeight / slope);
    }
    return center.clone().addScaledVector(direction, distance);
  };

  const goTo = (view: ViewName) => {
    if (!loaded) return;
    preset = view;
    controls.target.copy(center);
    const to = viewPosition(view);
    if (reduceMotion) {
      camera.position.copy(to);
      controls.update();
    } else {
      tween = { from: camera.position.clone(), to, start: performance.now() };
    }
    wake();
    root.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.view === view));
    });
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (loaded && preset && !controls.autoRotate) {
      tween = null;
      camera.position.copy(viewPosition(preset));
    }
    wake();
  };
  new ResizeObserver(resize).observe(stage);

  let raf = 0;
  const frame = (now: number) => {
    if (tween) {
      const t = Math.min((now - tween.start) / 700, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      // Travel around the PCB even when flipping directly from top to bottom.
      const from = new THREE.Spherical().setFromVector3(tween.from.clone().sub(center));
      const to = new THREE.Spherical().setFromVector3(tween.to.clone().sub(center));
      camera.position.setFromSphericalCoords(
        THREE.MathUtils.lerp(from.radius, to.radius, eased),
        THREE.MathUtils.lerp(from.phi, to.phi, eased),
        THREE.MathUtils.lerp(from.theta, to.theta, eased),
      ).add(center);
      if (t === 1) tween = null;
    }
    const changed = controls.update();
    renderer.render(scene, camera);
    raf = 0;
    if (changed || tween || controls.autoRotate) wake();
  };
  const wake = () => {
    if (loaded && visible && !document.hidden && !raf) raf = requestAnimationFrame(frame);
  };
  controls.addEventListener("start", () => {
    tween = null;
    preset = null;
  });
  controls.addEventListener("change", wake);
  document.addEventListener("visibilitychange", wake);

  const controlsBar = root.querySelector<HTMLElement>(".sc-controls");
  const spin = root.querySelector<HTMLButtonElement>("[data-spin]");
  spin?.setAttribute("aria-pressed", String(controls.autoRotate));
  spin?.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
    wake();
    spin.setAttribute("aria-pressed", String(controls.autoRotate));
  });
  root.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((b) => {
    b.addEventListener("click", () => goTo(b.dataset.view as ViewName));
  });

  const masks = new Set<THREE.MeshStandardMaterial>();
  const coveredCopper = 0x46aa83;
  const copper = new Set<THREE.MeshStandardMaterial>();
  const maskButton = root.querySelector<HTMLButtonElement>("[data-mask]");
  maskButton?.addEventListener("click", () => {
    const show = maskButton.getAttribute("aria-pressed") !== "true";
    masks.forEach((material) => {
      material.visible = show;
    });
    copper.forEach((material) => material.color.setHex(show ? coveredCopper : 0xe4b55c));
    maskButton.setAttribute("aria-pressed", String(show));
    wake();
  });

  const load = async () => {
    say("Loading the 3D model…");
    try {
      const [gltf, finishes] = await Promise.all([
        new GLTFLoader().loadAsync(url),
        fetch(root.dataset.finishes!).then((r) => r.ok ? r.json() : null).catch(() => null),
      ]);
      // Match the Blender finishes by KiCad base color. Several meshes share each material.
      gltf.scene.updateMatrixWorld(true);
      const brush = brushedFinish();
      const metals = new Set<THREE.MeshStandardMaterial>();
      const finished = new Set<THREE.MeshStandardMaterial>();
      gltf.scene.traverse((mesh) => {
        if (!(mesh instanceof THREE.Mesh)) return;
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        for (const material of [mesh.material].flat()) {
          if (!(material instanceof THREE.MeshStandardMaterial)) continue;
          if (metals.has(material)) brush(mesh, material);
          if (finished.has(material)) continue;
          finished.add(material);
          const { r, g, b } = material.color;
          const matches = (x: number, y: number, z: number) =>
            Math.abs(r - x) < 0.001 && Math.abs(g - y) < 0.001 && Math.abs(b - z) < 0.001;
          const inGroup = (group: number[][]) => group.some(([x, y, z]) => matches(x, y, z));
          const finish = (color: number, metalness: number, roughness: number) => {
            material.color.setHex(color);
            material.metalness = metalness;
            material.roughness = roughness;
          };
          if (material.transparent && matches(0.08, 0.2, 0.14)) {
            finish(0x003a20, 0, 0.45);
            material.envMapIntensity = 0.18;
            material.opacity = 0.69;
            material.depthWrite = false;
            masks.add(material);
          } else if (material.transparent && matches(1, 1, 1)) {
            finish(0xfffef2, 0, 0.65);
            material.transparent = false;
            material.depthWrite = true;
            material.opacity = 1;
          } else if (matches(0.42, 0.45, 0.29)) {
            finish(0x142418, 0, 0.55);
          } else if (matches(0.7, 0.61, 0)) {
            // Rebuilt GLBs separate the traces and pads. USB-UART has a single copper finish.
            if (material.name === "mat_0" || material.name === "mat_12") {
              copper.add(material);
              finish(coveredCopper, 0.3, 0.53);
            } else {
              finish(0xd0d5da, 0.88, 0.3);
            }
          } else if (inGroup(palette.housings)) {
            finish(0xefeee8, 0, 0.56);
          } else if (inGroup(palette.contacts)) {
            finish(0xd7dad6, 0.87, 0.28);
          } else if (inGroup(palette.gold)) {
            finish(0xffcc79, 0.96, 0.22);
          } else if (inGroup(palette.shells) || (inGroup([palette.hdmi.color]) && isHdmiShield(mesh))) {
            finish(0xcbd1d9, 0.97, 0.29);
            metals.add(material);
            brush(mesh, material);
          } else {
            material.roughness = 0.49;
            material.metalness = 0;
          }
        }
        finishFuse(mesh);
        // Thin transparent layers should not cast a solid shadow over the copper.
        if ([mesh.material].flat().some((m) => masks.has(m))) mesh.castShadow = false;
      });
      if (maskButton) maskButton.hidden = masks.size === 0;
      scene.add(gltf.scene);
      if (finishes) scene.add(assemblyDetails(finishes));
      const box = new THREE.Box3().setFromObject(gltf.scene);
      center = box.getCenter(new THREE.Vector3());
      box.getSize(extent).multiplyScalar(0.5);
      const radius = extent.length();
      sun.target.position.copy(center);
      sun.position.copy(center).addScaledVector(new THREE.Vector3(-1.5, 2.4, 1.4), radius);
      Object.assign(sun.shadow.camera, {
        left: -radius, right: radius, top: radius, bottom: -radius,
        near: radius, far: radius * 5,
      });
      sun.shadow.camera.updateProjectionMatrix();
      sun.shadow.normalBias = radius * 0.002;
      sun.shadow.bias = -0.00015;
      renderer.shadowMap.needsUpdate = true;
      controls.target.copy(center);
      controls.minDistance = radius * 0.8;
      controls.maxDistance = radius * 8;
      camera.near = radius * 0.02;
      camera.far = radius * 40;
      resize();
      camera.position.copy(viewPosition("top"));
      controls.update();
      renderer.render(scene, camera);
      loaded = true;
      canvas.hidden = false;
      if (controlsBar) controlsBar.hidden = false;
      if (fallback) fallback.hidden = true;
      root.dataset.ready = "true";
      say("Drag to rotate, scroll to zoom, arrow keys to move.");
      wake();
    } catch {
      say("3D unavailable. Select the render to zoom.");
    }
  };

  new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible && !loaded && !root.dataset.started) {
        root.dataset.started = "true";
        load();
      }
      wake();
    },
    { rootMargin: "200px" },
  ).observe(root);
}

document.querySelectorAll<HTMLElement>("[data-board-viewer]").forEach(mount);
