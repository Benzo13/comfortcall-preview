// 3D cutaway house: warm (or cool) air flows from the basement furnace through the ducts into every room.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const canvas = document.getElementById("gl");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color("#0a0c11");
scene.fog = new THREE.Fog("#0a0c11", 18, 40);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
const accent = new THREE.Color().setStyle(getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ff6a1a");
const coolC = new THREE.Color("#58b6ff");

scene.add(new THREE.HemisphereLight("#9fb3d9", "#1a1410", 0.55));
const moon = new THREE.DirectionalLight("#9db8ff", 1.2); moon.position.set(-8, 12, 10); scene.add(moon);
const warmFill = new THREE.DirectionalLight("#ffcf9e", 0.8); warmFill.position.set(6, 5, 8); scene.add(warmFill);

const M = (c, r = 0.85, m = 0, e = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...e });
const mat = {
  wall: M("#d6d0c6"), wallIn: M("#e4ddd2"), floor: M("#8b6a4c", 0.7), slab: M("#5b5b5e", 0.95), siding: M("#353a42", 0.8),
  trim: M("#e9e6df", 0.6), roof: M("#202328", 0.9), window: new THREE.MeshStandardMaterial({ color: "#ffd59a", emissive: "#ffb766", emissiveIntensity: 1.4 }),
  duct: M("#b9bec4", 0.35, 0.85), furnace: M("#3c4047", 0.45, 0.5), sofa: M("#55606e", 0.9), bed: M("#c9c2b8", 0.9), wood: M("#6b4b33", 0.7),
  grass: M("#141a14", 1), ac: M("#3b3f45", 0.5, 0.45), grille: M("#101114", 0.5, 0.4),
};
const box = (w, h, d, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; };

// House: 8 m wide (x), 6 m deep (z). Basement -2.4..0, main 0..2.7, upstairs 2.7..5.4, gable roof to 7.3.
const WX = 8, DZ = 6, B = -2.4, F1 = 0, F2 = 2.7, TOP = 5.4, T = 0.15;
const house = new THREE.Group(); scene.add(house);
// lawn around the footprint (leaves a hole so the basement shows when the house is cut open)
house.add(box(30, 0.05, 30 - DZ / 2 - 15, mat.grass, 0, -0.03, -DZ / 2 - (30 - DZ / 2 - 15) / 2));
house.add(box(15 - WX / 2, 0.05, DZ, mat.grass, -WX / 2 - (15 - WX / 2) / 2, -0.03, 0));
house.add(box(15 - WX / 2, 0.05, DZ, mat.grass, WX / 2 + (15 - WX / 2) / 2, -0.03, 0));
// cutaway ground: hide the lawn in front of the basement when cut
const lawnFront = box(30, 0.05, 12, mat.grass, 0, -0.01, DZ / 2 + 6); house.add(lawnFront);
const lawnCap = box(WX, 0.05, DZ, mat.grass, 0, -0.01, 0); house.add(lawnCap);
// basement box (below ground, visible when cut)
house.add(box(WX, T, DZ, mat.slab, 0, B, 0));
house.add(box(WX, -B, T, mat.slab, 0, B / 2, -DZ / 2));
house.add(box(T, -B, DZ, mat.slab, -WX / 2, B / 2, 0));
house.add(box(T, -B, DZ, mat.slab, WX / 2, B / 2, 0));
// floors
house.add(box(WX, T, DZ, mat.floor, 0, F1, 0));
house.add(box(WX, T, DZ, mat.floor, 0, F2, 0));
house.add(box(WX, T, DZ, mat.wallIn, 0, TOP, 0));
// back + side walls (interior faces light)
house.add(box(WX, TOP, T, mat.wallIn, 0, TOP / 2, -DZ / 2));
house.add(box(T, TOP, DZ, mat.wallIn, -WX / 2, TOP / 2, 0));
house.add(box(T, TOP, DZ, mat.wallIn, WX / 2, TOP / 2, 0));
// interior partitions with a doorway gap
for (const y0 of [F1, F2]) { house.add(box(T, 2.7, 3.6, mat.wall, 0.4, y0 + 1.35, -1.2)); }
// furniture: sofa + rug downstairs left, kitchen island right, beds upstairs
house.add(box(2.2, 0.45, 0.9, mat.sofa, -2.2, F1 + 0.3, -2.2)); house.add(box(2.2, 0.5, 0.2, mat.sofa, -2.2, F1 + 0.55, -2.6));
house.add(box(1.8, 0.95, 0.9, mat.wood, 2.2, F1 + 0.55, -1.2));
house.add(box(1.6, 0.5, 2.0, mat.bed, -2.3, F2 + 0.3, -1.8)); house.add(box(1.6, 0.8, 0.1, mat.wood, -2.3, F2 + 0.5, -2.85));
house.add(box(1.4, 0.5, 1.9, mat.bed, 2.3, F2 + 0.3, -1.9)); house.add(box(1.4, 0.8, 0.1, mat.wood, 2.3, F2 + 0.5, -2.9));
// rugs, back-wall windows (night sky), lamps
house.add(box(2.6, 0.02, 1.8, M("#7a3b2a", 0.95), -2.2, F1 + 0.09, -1.3));
house.add(box(1.9, 0.02, 1.4, M("#2d4a6b", 0.95), -2.3, F2 + 0.09, -0.4));
for (const [x, y] of [[-2.2, 1.5], [2.2, 1.5], [-2.2, 4.2], [2.2, 4.2]]) house.add(box(1.3, 1.1, 0.05, M("#1b2a44", 0.4, 0, { emissive: "#24406e", emissiveIntensity: 0.6 }), x, y, -DZ / 2 + 0.09));
for (const [x, y] of [[-3.4, F1], [3.3, F2]]) { house.add(box(0.06, 1.4, 0.06, M("#222"), x, y + 0.75, -2.5)); house.add(box(0.35, 0.3, 0.35, new THREE.MeshStandardMaterial({ color: "#ffd9a8", emissive: "#ffb766", emissiveIntensity: 1.2 }), x, y + 1.55, -2.5)); }
// basement light
{ const bl = new THREE.PointLight("#ffd2a0", 9, 7, 1.5); bl.position.set(0, -0.6, 0); house.add(bl); }
house.add(box(WX - 0.3, 0.02, DZ - 0.3, M("#6d6d70", 0.9), 0, B + 0.09, 0));
// interior warm lights
for (const [x, y] of [[-2, 2], [2.2, 2], [-2, 4.6], [2.2, 4.6]]) { const l = new THREE.PointLight("#ffc78a", 6, 6, 1.6); l.position.set(x, y, -0.5); house.add(l); }

// front facade + roof (slide away on cutaway)
const facade = new THREE.Group(); house.add(facade);
const front = new THREE.Mesh(new THREE.BoxGeometry(WX + 0.1, TOP, T), mat.siding); front.position.set(0, TOP / 2, DZ / 2); facade.add(front);
for (const [x, y, w, h] of [[-2.3, 1.4, 1.6, 1.3], [2.3, 1.4, 1.6, 1.3], [-2.3, 4.0, 1.4, 1.2], [2.3, 4.0, 1.4, 1.2]]) {
  facade.add(box(w, h, 0.05, mat.window, x, y, DZ / 2 + 0.08)); facade.add(box(w + 0.16, 0.08, 0.12, mat.trim, x, y - h / 2 - 0.04, DZ / 2 + 0.1));
}
facade.add(box(1.0, 2.1, 0.05, M("#6a3b2a", 0.6), 0, 1.05, DZ / 2 + 0.08));
const roof = new THREE.Group(); house.add(roof);
const slope = Math.hypot(DZ / 2 + 0.4, 1.9);
for (const s of [-1, 1]) { const p = box(WX + 0.6, 0.18, slope, mat.roof.clone()); p.position.set(0, TOP + 0.95, s * (DZ / 4 + 0.1)); p.rotation.x = s * Math.atan2(1.9, DZ / 2 + 0.4); roof.add(p); }
for (const s of [-1, 1]) { const g = new THREE.Shape(); g.moveTo(-DZ / 2, 0); g.lineTo(DZ / 2, 0); g.lineTo(0, 1.9); g.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(g), mat.siding.clone()); m.position.set(s * WX / 2, TOP, 0); m.rotation.y = Math.PI / 2; m.material.side = THREE.DoubleSide; roof.add(m); }

const trunkYPre = -0.4;
// furnace + ducts in the basement
const FX = -2, FZ = -1.6;
house.add(box(0.55, 1.0, 0.72, mat.furnace, FX, B + 0.58, FZ));
house.add(box(0.56, 0.006, 0.01, mat.grille, FX, B + 0.58, FZ + 0.365)); // seam between the two doors
for (const y of [B + 0.33, B + 0.83]) house.add(box(0.47, 0.42, 0.01, mat.furnace, FX, y, FZ + 0.37)); // pressed door panels
house.add(box(0.58, 0.35, 0.72, mat.duct, FX, B + 1.25, FZ)); // A-coil cabinet the line set feeds
// return drop into the furnace side (filter rack)
house.add(box(0.35, B + 0.95 - trunkYPre, 0.5, mat.duct, FX - 0.45, (trunkYPre + B + 0.35) / 2 + 0.25, FZ));
// PVC exhaust + intake: up to the joists, then out the back wall
const pvcM = M("#eceae4", 0.55, 0);
for (const dx of [0.12, -0.12]) {
  house.add(box(0.06, -0.15 - (B + 1.08), 0.06, pvcM, FX + dx, (B + 1.08 - 0.15) / 2, FZ - 0.25));
  house.add(box(0.06, 0.06, 1.4 - 0.25, pvcM, FX + dx, -0.15, FZ - 0.25 - (1.4 - 0.25) / 2 + 0.03));
}
const trunkY = -0.4;
house.add(box(0.6, 0.6, 0.45, mat.duct, FX, (B + 1.42 + trunkY) / 2 + 0.05, FZ));
house.add(box(6.6, 0.25, 0.45, mat.duct, 0.9, trunkY, FZ)); // supply trunk
house.add(box(0.5, 0.25, 4.2, mat.duct, FX - 0.8, trunkY, -0.4).translateY(0)); // return trunk toward front
const pipe = (x, z, y0, y1) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, y1 - y0, 16), mat.duct); p.position.set(x, (y0 + y1) / 2, z); house.add(p); };
const reg = (x, y, z) => house.add(box(0.35, 0.03, 0.15, mat.grille, x, y + 0.09, z));
const runs = [[-2.8, -1.0, false], [2.6, -0.3, false], [-3.6, -2.6, true], [3.6, -2.6, true]];
for (const [x, z, up] of runs) { pipe(x, z, trunkY, up ? F2 + 0.05 : F1 + 0.05); reg(x, up ? F2 : F1, z); }
// AC condenser outside, right side
const acU = new THREE.Group(); acU.position.set(WX / 2 + 1.3, 0, -1.6); house.add(acU);
acU.add(box(1.0, 0.08, 1.0, M("#8e8e8a", 0.95), 0, 0.04, 0)); // concrete pad
acU.add(box(0.75, 0.72, 0.75, mat.ac, 0, 0.44, 0));
for (let i = 0; i < 12; i++) for (const r of [0, 1]) { const f = box(0.012, 0.6, 0.77, mat.grille, -0.33 + i * 0.06, 0.42, 0); if (r) f.rotation.y = Math.PI / 2; acU.add(f); } // vertical louvres, all 4 sides
acU.add(box(0.77, 0.06, 0.77, mat.ac, 0, 0.82, 0)); // top cap
{ const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.02, 32), mat.grille); fan.position.y = 0.86; acU.add(fan); }
acU.add(box(0.2, 0.5, 0.02, mat.ac, 0.27, 0.42, 0.385)); // corner service panel
const lineset = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(WX / 2 + 0.9, 0.3, -1.6), new THREE.Vector3(WX / 2 + 0.2, 0.05, -1.6), new THREE.Vector3(WX / 2 - 0.3, -0.25, -1.6), new THREE.Vector3(FX + 0.4, B + 1.3, FZ)]), 60, 0.025, 8), M("#b8703f", 0.3, 0.9)); house.add(lineset);

// airflow paths (supply)
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const paths = runs.map(([x, z, up]) => new THREE.CatmullRomCurve3([V(FX, B + 1.2, FZ), V(FX, trunkY, FZ), V(x * 0.6, trunkY, FZ), V(x, trunkY, z * 0.5 + FZ * 0.5), V(x, trunkY + 0.2, z), V(x, (up ? F2 : F1) + 0.15, z), V(x + (x > 0 ? -0.6 : 0.6), (up ? F2 : F1) + 1.2, z + 0.6), V(x + (x > 0 ? -1.4 : 1.4), (up ? F2 : F1) + 1.7, z + 1.4)]));
const returnPath = new THREE.CatmullRomCurve3([V(-1.5, F1 + 0.6, 1.8), V(FX - 0.8, F1 - 0.1, 1.6), V(FX - 0.8, trunkY, 1.0), V(FX - 0.8, trunkY, FZ), V(FX, B + 0.3, FZ)]);
const PER = reduce ? 0 : 120;
const flowGroups = [];
const glow = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
function makeFlow(curve, n, color, size) {
  const g = new THREE.BufferGeometry(); const pos = new Float32Array(n * 3); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ size, map: glow, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const p = new THREE.Points(g, m); house.add(p);
  const off = Float32Array.from({ length: n }, () => Math.random()), jit = Float32Array.from({ length: n * 3 }, () => (Math.random() - 0.5) * 0.12);
  const f = { curve, p, g, m, off, jit, n }; flowGroups.push(f); return f;
}
const supply = paths.map((c) => makeFlow(c, PER, accent.clone(), 0.3));
const ret = makeFlow(returnPath, reduce ? 0 : 60, new THREE.Color("#9aa6b8"), 0.18);

// ---------- scroll story ----------
const steps = [...document.querySelectorAll(".step")];
const keys = ["px", "py", "pz", "tx", "ty", "tz", "cut", "flow", "mode"];
let prev = {};
const stops = steps.map((el) => { const c = { ...prev, ...JSON.parse(el.dataset.cam) }; prev = c; return { el, cam: c, word: el.dataset.word || "HOME" }; });
let centers = [];
const measure = () => (centers = stops.map((s) => s.el.offsetTop + s.el.offsetHeight / 2 - innerHeight / 2));
const ease = (t) => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t;
const cur = { ...stops[0].cam };
let userYaw = 0, dragging = false, lastX = 0;
canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; });
addEventListener("pointerup", () => (dragging = false));
addEventListener("pointermove", (e) => { if (dragging) { userYaw -= (e.clientX - lastX) * 0.004; lastX = e.clientX; } });
let tx0 = 0, ty0 = 0;
canvas.addEventListener("touchstart", (e) => { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
canvas.addEventListener("touchmove", (e) => { const dx = e.touches[0].clientX - tx0, dy = e.touches[0].clientY - ty0; if (Math.abs(dx) > Math.abs(dy)) userYaw -= dx * 0.004; tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
function target() {
  const y = scrollY; let i = 0; while (i < centers.length - 1 && y >= centers[i + 1]) i++;
  const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
  const t = i >= centers.length - 1 ? 0 : ease(Math.min(1, Math.max(0, (y - centers[i]) / (centers[i + 1] - centers[i] || 1))));
  const o = {}; for (const k of keys) o[k] = lerp(a.cam[k], b.cam[k], t);
  o.word = t < 0.5 ? a.word : b.word; o.progress = Math.min(1, y / (document.documentElement.scrollHeight - innerHeight)); return o;
}
const bar = document.getElementById("bar"), bigword = document.getElementById("bigword");
const clock = new THREE.Clock(); const tmp = new THREE.Vector3();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05), time = clock.elapsedTime;
  const tg = target(), k = 1 - Math.pow(0.002, dt);
  for (const key of keys) cur[key] = lerp(cur[key], tg[key], k);
  if (!dragging) userYaw *= 1 - dt * 0.4;
  // cutaway: facade drops into the ground, roof lifts and fades, lawn in front of basement sinks
  facade.position.set(0, -cur.cut * 1.5, cur.cut * 9); facade.visible = cur.cut < 0.9;
  roof.position.y = cur.cut * 3.5; roof.children.forEach((m) => { m.material.transparent = true; m.material.opacity = 1 - cur.cut; }); roof.visible = cur.cut < 0.98;
  lawnFront.position.y = -0.01 - cur.cut * 3; lawnFront.visible = cur.cut < 0.95; lawnCap.visible = false;
  // airflow
  const col = accent.clone().lerp(coolC, cur.mode);
  for (const f of supply) { f.m.color.copy(col); f.m.opacity = cur.flow * 0.95; }
  ret.m.opacity = cur.flow * 0.5;
  for (const f of flowGroups) {
    if (!f.n) continue; const arr = f.g.attributes.position.array;
    for (let i = 0; i < f.n; i++) { const u = (f.off[i] + time * 0.12) % 1; f.curve.getPointAt(u, tmp); arr[i * 3] = tmp.x + f.jit[i * 3]; arr[i * 3 + 1] = tmp.y + f.jit[i * 3 + 1]; arr[i * 3 + 2] = tmp.z + f.jit[i * 3 + 2]; }
    f.g.attributes.position.needsUpdate = true;
  }
  // camera orbit around target with user drag
  const tgt = tmp.set(cur.tx, cur.ty, cur.tz).clone();
  const rel = new THREE.Vector3(cur.px - cur.tx, cur.py - cur.ty, cur.pz - cur.tz);
  rel.applyAxisAngle(new THREE.Vector3(0, 1, 0), userYaw + (reduce ? 0 : Math.sin(time * 0.15) * 0.04));
  if (innerWidth < 700) rel.multiplyScalar(1.35);
  camera.position.copy(tgt).add(rel); camera.lookAt(tgt);
  bar.style.transform = `scaleX(${tg.progress})`;
  if (bigword.textContent !== tg.word) bigword.textContent = tg.word;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 700 ? 46 : 36;
  if (w >= 900) camera.setViewOffset(w, h, -w * 0.22, 0, w, h); else camera.setViewOffset(w, h, 0, h * 0.14, w, h);
  camera.updateProjectionMatrix(); measure();
}
addEventListener("resize", resize); resize(); requestAnimationFrame(frame);
