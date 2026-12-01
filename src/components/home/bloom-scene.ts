import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Each petal is a fluted sheet with a curled rim and a narrow, folded base.
function petalGeometry() {
  const positions: number[] = [];
  const indices: number[] = [];
  const rows = 64, columns = 52;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const width = Math.pow(Math.sin(Math.PI * t), .64) * .64 + .018;
    for (let j = 0; j <= columns; j++) {
      const s = 2 * j / columns - 1;
      const pleat = Math.cos(s * 24 + 2 * t) * .022 * Math.sin(Math.PI * t);
      positions.push(
        .12 + 1.86 * t - .18 * t ** 5,
        s * width + .19 * t ** 2,
        .42 * Math.sin(Math.PI * t) - .23 * t + .5 * t ** 5 + width * s * s * .52 + pleat,
      );
      if (i < rows && j < columns) {
        const k = i * (columns + 1) + j;
        indices.push(k, k + columns + 1, k + 1, k + 1, k + columns + 1, k + columns + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function mountBloom(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({canvas, alpha: true, antialias: true, powerPreference: "low-power"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const studio = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflection = pmrem.fromScene(studio, .03);
  studio.dispose();
  pmrem.dispose();
  const scene = new THREE.Scene();
  scene.environment = reflection.texture;
  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, .1, 30);
  camera.position.z = 8;
  const flower = new THREE.Group();
  scene.add(flower);
  const petal = petalGeometry();
  const silver = new THREE.MeshStandardMaterial({color: 0xc8b5df, metalness: .91, roughness: .23, side: THREE.DoubleSide});
  const copper = new THREE.MeshStandardMaterial({color: 0xfb753d, metalness: .72, roughness: .26});
  for (let i = 0; i < 12; i++) {
    const inner = i >= 7;
    const mesh = new THREE.Mesh(petal, silver);
    mesh.rotation.order = "ZYX";
    mesh.rotation.z = (inner ? (i - 7 + .42) / 5 : i / 7) * Math.PI * 2;
    mesh.rotation.y = inner ? -.48 : -.13 + .09 * Math.sin(i * 3);
    mesh.rotation.x = inner ? .44 : .32;
    mesh.scale.setScalar(inner ? .65 : 1);
    flower.add(mesh);
  }
  const bead = new THREE.SphereGeometry(1, 16, 12);
  for (let i = 0; i < 40; i++) {
    const radius = .032 * Math.sqrt(i);
    const seed = new THREE.Mesh(bead, copper);
    seed.position.set(radius * Math.cos(i * 2.4), radius * Math.sin(i * 2.4), .27 - radius * .55);
    seed.scale.set(.043, .043, .065);
    flower.add(seed);
  }
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true, time = 0, last = 0, frame = 0, x = 0, y = 0;
  function draw(now: number) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, .05) : 0;
    last = now;
    if (!motion.matches) time += dt;
    const blend = 1 - Math.exp(-dt * 5);
    flower.rotation.x += ((motion.matches ? .23 : .23 + y * .27) - flower.rotation.x) * blend;
    flower.rotation.y += ((motion.matches ? -.25 : -.25 + x * .36) - flower.rotation.y) * blend;
    flower.rotation.z = -.2 + Math.sin(time * .24) * .24;
    renderer.render(scene, camera);
    canvas.style.opacity = "1";
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
  }
  flower.rotation.set(.23, -.25, -.2);
  function refresh() {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const {width, height} = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const halfHeight = Math.max(1.98, 1.98 * height / width);
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.right = halfHeight * width / height;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    refresh();
  }
  function move(e: PointerEvent) {
    const b = canvas.getBoundingClientRect();
    x = (e.clientX - b.left) / b.width * 2 - 1;
    y = (e.clientY - b.top) / b.height * 2 - 1;
  }
  function reset() { x = y = 0; }
  const size = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
  size.observe(canvas);
  view.observe(canvas);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  motion.addEventListener("change", refresh);
  document.addEventListener("visibilitychange", refresh);
  resize();
  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    view.disconnect();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", reset);
    motion.removeEventListener("change", refresh);
    document.removeEventListener("visibilitychange", refresh);
    petal.dispose(); bead.dispose(); silver.dispose(); copper.dispose();
    reflection.dispose(); renderer.dispose();
  };
}
