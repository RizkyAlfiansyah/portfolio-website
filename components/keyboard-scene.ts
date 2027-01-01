import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { extrude } from "./key-logo";

export function layout(count: number, compact = false) {
  const rows = Math.min(compact ? 5 : 4, count);
  const bottom = Math.min(3, Math.ceil(count / rows));
  let remaining = count - bottom;
  const length = Math.max(compact ? 5.5 : 7.5, Math.ceil(remaining / Math.max(1, rows - 1)) + 0.5);
  return Array.from({ length: rows }, (_, row) => {
    const slots = rows - 1 - row;
    const n = !slots ? bottom : compact && row === 2 ? Math.floor(remaining / slots) : Math.ceil(remaining / slots);
    remaining -= n;
    const first = Math.min(length - n + 1, (compact ? [1, 1.25, 1.5, 1.125, 1.25] : [1, 1.25, 1.75, 1.75])[row]);
    let x = -length / 2;
    return Array.from({ length: n }, (_, column) => {
      const space = row === rows - 1 && n === 3 && column === 1;
      const units =
        n === 1 ? length : column === 0 ? first : space ? length - first * 2 : column === n - 1 ? length / 2 - x : 1;
      const key = { row, column, space, x: (x + units / 2) * 19, y: ((rows - 1) / 2 - row) * 19, width: units * 19 };
      x += units;
      return key;
    });
  }).flat();
}
type Key = ReturnType<typeof layout>[number];
const faces = ["#ceb0fa", "#ffe18b", "#a1e7bb", "#ffafc0", "#9fe2f4"];
const inks = ["#54277c", "#764308", "#145132", "#841c43", "#114961"];

export function surface({ row, space, width }: Key, x: number, y: number) {
  const curve = space ? -0.016 * y * y : 0.012 * Math.min(6.5, (Math.abs(x) * 13) / (width - 6)) ** 2;
  return [11.5, 10, 9.4, 10, 10][row] + [0.115, 0.04, -0.04, -0.1, -0.1][row] * y + curve;
}

function shell(key: Key) {
  const positions: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const ring = (inset: number, r: number, height: number, shade: number) => {
    const w = key.width / 2 - inset,
      h = 9.5 - inset;
    const start = positions.length / 3;
    for (let side = 0; side < 4; side++) {
      const a = (side * Math.PI) / 2,
        sx = side === 0 || side === 3 ? 1 : -1,
        sy = side < 2 ? 1 : -1;
      for (let i = 0; i < 16; i++) {
        const angle = a + (Math.min(1, i / 6) * Math.PI) / 2;
        let x = sx * (w - r) + r * Math.cos(angle),
          y = sy * (h - r) + r * Math.sin(angle);
        if (i > 6) {
          if (side % 2 === 0) x *= 1 - (i - 6) / 5;
          else y *= 1 - (i - 6) / 5;
        }
        positions.push(x, y, height > 0 ? height : surface(key, x, y) + height);
        colors.push(shade, shade, shade);
        const j = positions.length / 3 - 1,
          k = start + ((j - start + 1) % 64);
        if (start) indices.push(j - 64, k - 64, j, j, k - 64, k);
      }
    }
  };
  ring(0.5, 1.2, 0.35, 0.23);
  ring(0.5, 1.2, 1, 0.42);
  ring(0.66, 1.2, 2.3, 0.31);
  ring(2.52, 1.35, -0.65, 0.81);
  ring(2.64, 1.31, -0.31, 0.96);
  ring(2.82, 1.25, -0.1, 1);
  ring(3.1, 1.18, 0, 1);
  const rimStart = indices.length;
  for (let i = 1; i <= 8; i++) ring(3.1 + i * 0.74, 1.18 * (1 - i / 9), 0, 1);
  const end = positions.length / 3;
  // Bridge opposite edges so long triangles never span the dish.
  const base = end - 64;
  for (let i = 0; i < 31; i++) {
    const a = base + ((27 + i) % 64),
      b = base + ((27 - i + 64) % 64);
    if (i > 0) indices.push(a, a + 1, b);
    indices.push(((a + 1 - base) % 64) + base, ((b - 1 - base + 64) % 64) + base, b);
  }
  indices.push(base + 58, base + 59, base + 60);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  // Reuse the first band on the dished top so the focus outline tracks the cap through travel and tilt.
  const outline = new T.BufferGeometry();
  outline.setAttribute("position", g.getAttribute("position"));
  outline.setIndex(g.index);
  outline.setDrawRange(rimStart, 64 * 6);
  return { geometry: g, outline };
}

function grain(contrast: number) {
  const bytes = new Uint8Array(256 * 256 * 4);
  let seed = 17;
  for (let i = 0; i < bytes.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    bytes.fill(255 - Math.floor((seed / 2147483647) * contrast), i, i + 3);
    bytes[i + 3] = 255;
  }
  const map = new T.DataTexture(bytes, 256, 256);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Give scrolling and painting a turn between the expensive parts of initial WebGL setup.
const yieldFrame = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export async function build(canvas: HTMLCanvasElement, buttons: HTMLElement[], compact: boolean, initial = false) {
  if (initial) await yieldFrame();
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new T.Scene(),
    board = new T.Group();
  scene.add(board);
  const studio = new T.Scene();
  const panel = new T.PlaneGeometry(1, 1);
  const softbox = new T.MeshBasicMaterial({ color: new T.Color(2.4, 2.4, 2.4) });
  for (const [x, y, z, w, h] of [
    [-4, 6, 6, 8, 3],
    [7, 1, 3, 2, 9],
    [0, -6, 2, 12, 2],
  ]) {
    const light = new T.Mesh(panel, softbox);
    light.position.set(x, y, z);
    light.scale.set(w, h, 1);
    light.lookAt(0, 0, 0);
    studio.add(light);
  }
  if (initial) await yieldFrame();
  const generator = new T.PMREMGenerator(renderer);
  const environment = generator.fromScene(studio, 0.08);
  scene.environment = environment.texture;
  generator.dispose();
  panel.dispose();
  softbox.dispose();
  if (initial) await yieldFrame();
  const camera = new T.PerspectiveCamera(20, compact ? 1.1 : 5 / 3, 1, 600);
  camera.position.z = compact ? 334 : 302;
  board.rotation.order = "ZXY";
  const pitch = compact ? -0.4 : -0.61;
  board.rotation.set(pitch, 0, compact ? -0.055 : -0.085);
  const map = grain(140),
    flecks = grain(36);
  function plastic(g: T.BufferGeometry, color: string, metal = false) {
    const pos = g.getAttribute("position"),
      uv = [];
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      uv.push((pos.getX(i) + z * 0.68) / 28, (pos.getY(i) + z * 0.77) / 28);
    }
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    const m = new T.MeshStandardMaterial({
      color,
      map: metal ? null : flecks,
      bumpMap: map,
      bumpScale: metal ? 0.012 : 0.19,
      roughnessMap: metal ? null : map,
      roughness: metal ? 0.56 : 0.69,
      metalness: metal ? 0.52 : 0,
      envMapIntensity: metal ? 0.67 : 0.36,
      vertexColors: !metal,
    });
    return new T.Mesh(g, m);
  }
  const keys = layout(buttons.length, compact);
  const height = keys[0].y * 2 + 19;
  const width = keys[0].x * -2 + keys[0].width;
  function slab(w: number, h: number, d: number, z: number, r: number, c: string) {
    const geometry = new RoundedBoxGeometry(w, h, d, 7, r);
    const pos = geometry.getAttribute("position");
    if (d === 4) {
      // Transform the smooth normals with the wedge. Recomputing on unshared vertices would facet the bevel.
      const normals = geometry.getAttribute("normal");
      const n = new T.Vector3();
      for (let i = 0; i < pos.count; i++) {
        const slope = ((pos.getZ(i) - 2) * 0.8) / h;
        const scale = ((pos.getY(i) + h / 2) * 0.8) / h;
        pos.setZ(i, pos.getZ(i) + (pos.getZ(i) - 2) * scale);
        n.fromBufferAttribute(normals, i);
        n.z /= 1 + scale;
        n.y -= slope * n.z;
        n.normalize();
        normals.setXYZ(i, n.x, n.y, n.z);
      }
    }
    const mesh = plastic(geometry, c, true);
    mesh.position.z = z;
    board.add(mesh);
    return mesh;
  }
  slab(width + 6, height + 6, 4, -6.4, 1.9, "#ff7298");
  if (initial) await yieldFrame();
  slab(width + 8, height + 8, 7, -1.45, 3.2, "#ffb526");
  slab(width + 0.5, height + 0.5, 1, 1.62, 0.45, "#201822");
  const housing = new T.BoxGeometry(13.6, 13.6, 3.5);
  const switchMaterial = new T.MeshStandardMaterial({ color: "#493a44" });
  const switchTop = new RoundedBoxGeometry(13.6, 13.6, 3.4, 2, 0.8);
  const post = new T.BoxGeometry(4.2, 1.5, 3.5);
  const housingMaterial = new T.MeshStandardMaterial({ color: "#bcb6ac" });
  const postMaterial = new T.MeshStandardMaterial({ color: "#df8357" });
  const loader = new SVGLoader();
  const logoMaterial = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.57, envMapIntensity: 0.32 });
  const focusMaterial = new T.MeshBasicMaterial({
    color: "#21172f",
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const caps = [];
  let start = performance.now();
  for (const [i, key] of keys.entries()) {
    if (initial && (i === 0 || performance.now() - start > 10)) {
      await yieldFrame();
      start = performance.now();
    }
    const group = new T.Group();
    const stem = new T.Mesh(housing, switchMaterial);
    stem.position.set(key.x, key.y, 3);
    board.add(stem);
    const mechanism = new T.Group();
    mechanism.position.set(key.x, key.y, 5);
    const cross = new T.Mesh(post, postMaterial);
    cross.position.z = 2.9;
    const bar = cross.clone();
    bar.rotation.z = Math.PI / 2;
    mechanism.add(new T.Mesh(switchTop, housingMaterial), cross, bar);
    mechanism.visible = false;
    board.add(mechanism);
    group.position.set(key.x, key.y, 3.2);
    board.add(group);
    const tile = buttons[i].querySelector<HTMLElement>(".skill-tile")!;
    const tone = Number(tile.dataset.tone);
    const { geometry, outline } = shell(key);
    const cap = plastic(geometry, faces[tone]);
    const focus = new T.Mesh(outline, focusMaterial);
    focus.visible = false;
    group.add(focus);
    const svg = tile.querySelector("svg")!;
    const { paths } = loader.parse(new XMLSerializer().serializeToString(svg));
    const { width: w, height: h } = svg.viewBox.baseVal,
      size = Math.max(w, h);
    const face = new T.Color(faces[tone]),
      deep = new T.Color(inks[tone]);
    const geo = extrude(
      paths.flatMap((p) => p.toShapes()),
      {
        k: 10.6 / size,
        cx: w / 2,
        cy: h / 2 - size * 0.051,
        z0: -0.08,
        z1: 0.63,
        bevel: 0.085,
        draft: 0.035,
        tolerance: size * 0.0012,
        top: deep,
        edge: deep.clone().lerp(face, 0.12),
        wall: deep.clone().multiplyScalar(0.6),
        foot: deep.clone().multiplyScalar(0.3),
        floor: face,
        floorDepth: 0.08,
        keep: 0.09,
      },
    );
    const p = geo.getAttribute("position");
    for (let j = 0; j < p.count; j++) p.setZ(j, p.getZ(j) + surface(key, p.getX(j), p.getY(j)));
    const logo = new T.Mesh(geo, logoMaterial);
    group.add(cap, logo);
    caps.push({ group, mechanism, cap, logo, key, face, focus });
  }
  if (initial) await yieldFrame();
  const keyLight = new T.DirectionalLight(0xfff6ea, 1.66);
  keyLight.position.set(-70, 75, 140);
  const rim = new T.DirectionalLight(0xddeaff, 1.21);
  rim.position.set(60, 120, 38);
  scene.add(new T.HemisphereLight(0xffffff, 0xffedff, 0.87), keyLight, rim);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  keyLight.castShadow = true;
  Object.assign(keyLight.shadow.camera, { left: -91, right: 91, top: 90, bottom: -90, near: 1, far: 330 });
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.bias = -0.00036;
  keyLight.shadow.radius = 9;
  board.traverse((o) => {
    o.castShadow = o.receiveShadow = true;
  });
  function draw() {
    renderer.render(scene, camera);
  }
  function resize() {
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw();
  }
  resize();
  return { pitch, board, camera, renderer, caps, draw, resize, map, flecks, keyLight, environment };
}
