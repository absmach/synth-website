import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type ViewName = "top" | "angled" | "bottom";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    root.dispatchEvent(new Event("viewer-error"));
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.65;
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "application");
  canvas.setAttribute("aria-label", root.dataset.label ?? "3D view of the board");
  canvas.hidden = true;
  stage.append(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(30, 9, 40);
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 0.09));

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 2000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reduceMotion;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 1.2;
  controls.listenToKeyEvents(canvas);

  let center = new THREE.Vector3();
  let radius = 50;
  let loaded = false;
  let visible = false;
  let tween: { from: THREE.Vector3; to: THREE.Vector3; start: number } | null = null;

  // Start close: the board should fill the viewer, without clipping on any shape of it.
  // Height-limited (wide viewer): the bounding sphere takes 68% of the sphere-fit distance (the angled view may crop a near corner, like a close-up).
  // Width-limited (phone): 95% of the sphere-fit distance across the horizontal field of view.
  const startDistance = () => {
    const vHalf = THREE.MathUtils.degToRad(camera.fov / 2);
    const hHalf = Math.atan(Math.tan(vHalf) * camera.aspect);
    return Math.max((radius / Math.sin(vHalf)) * 0.68, (radius / Math.sin(hHalf)) * 0.95);
  };

  const viewPosition = (view: ViewName) => {
    const d = startDistance();
    const offset =
      view === "top"
        ? new THREE.Vector3(0, d, 0.001)
        : view === "bottom"
          ? new THREE.Vector3(0, -d, 0.001)
          : new THREE.Vector3(d * 0.45, d * 0.75, d * 0.65);
    return center.clone().add(offset);
  };

  const goTo = (view: ViewName) => {
    if (!loaded) return;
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
    wake();
  };
  new ResizeObserver(resize).observe(stage);

  let raf = 0;
  const frame = (now: number) => {
    if (tween) {
      const t = Math.min((now - tween.start) / 700, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      camera.position.lerpVectors(tween.from, tween.to, eased);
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
  const maskButton = root.querySelector<HTMLButtonElement>("[data-mask]");
  maskButton?.addEventListener("click", () => {
    const show = maskButton.getAttribute("aria-pressed") !== "true";
    masks.forEach((material) => {
      material.visible = show;
    });
    maskButton.setAttribute("aria-pressed", String(show));
    wake();
  });

  const load = async () => {
    say("Loading the 3D model…");
    try {
      const gltf = await new GLTFLoader().loadAsync(url);
      // KiCad exports both mask and white silkscreen as transparent materials.
      gltf.scene.traverse((mesh) => {
        if (!(mesh instanceof THREE.Mesh)) return;
        for (const material of [mesh.material].flat()) {
          if (!(material instanceof THREE.MeshStandardMaterial) || !material.transparent) continue;
          const { r, g, b } = material.color;
          if (g > r && g > b) {
            // Let the exported copper show through without tinting the silkscreen.
            material.opacity = Math.min(material.opacity, 0.62);
            masks.add(material);
          }
        }
      });
      if (maskButton) maskButton.hidden = masks.size === 0;
      scene.add(gltf.scene);
      const box = new THREE.Box3().setFromObject(gltf.scene);
      center = box.getCenter(new THREE.Vector3());
      radius = box.getSize(new THREE.Vector3()).length() / 2;
      controls.target.copy(center);
      controls.minDistance = radius * 0.8;
      controls.maxDistance = radius * 8;
      camera.near = radius * 0.02;
      camera.far = radius * 40;
      camera.position.copy(viewPosition("top"));
      camera.updateProjectionMatrix();
      loaded = true;
      resize();
      canvas.hidden = false;
      if (controlsBar) controlsBar.hidden = false;
      if (fallback) fallback.hidden = true;
      // Open on the top view, which shows every part; the angled view is one click away.
      controls.autoRotate = false;
      spin?.setAttribute("aria-pressed", "false");
      goTo("top");
      root.dataset.ready = "true";
      say("Drag to rotate, scroll to zoom, arrow keys to move.");
      wake();
    } catch {
      root.dispatchEvent(new Event("viewer-error"));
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
