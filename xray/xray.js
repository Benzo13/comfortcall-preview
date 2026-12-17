// Furnace and AC "x-ray": real-time 3D models that pull apart as you scroll.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const canvas = document.getElementById("gl");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#08080a");
scene.fog = new THREE.Fog("#08080a", 7, 14);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 50);
const accentCss = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ff6a1a";
const accent = new THREE.Color().setStyle(accentCss);

// Lights: warm key, cool rim, soft fill.
const key = new THREE.DirectionalLight(new THREE.Color("#ffd8b8"), 2.4); key.position.set(-2.5, 3.5, 3); scene.add(key);
const rim = new THREE.DirectionalLight(new THREE.Color("#7fb6ff"), 2.2); rim.position.set(3, 2, -3); scene.add(rim);
scene.add(new THREE.HemisphereLight("#cfd6e6", "#151515", 0.35));
const glowLight = new THREE.PointLight(accent, 0, 3); glowLight.position.set(0, 0.6, 0.2); scene.add(glowLight);

// ---------- materials ----------
const M = (c, m, r, extra = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, ...extra });
const mat = {
  cabinet: M("#3c4047", 0.5, 0.4),
  cabinetDark: M("#1b1c20", 0.5, 0.5),
  galv: M("#a3a8ae", 0.85, 0.38),
  stainless: M("#c9cdd3", 0.92, 0.26),
  black: M("#121316", 0.35, 0.55),
  brass: M("#b48a4f", 0.9, 0.32),
  copper: M("#b8703f", 0.95, 0.3),
  pcb: M("#1d6b3c", 0.1, 0.55),
  chip: M("#0d0d0f", 0.2, 0.4),
  white: M("#ecebe6", 0.0, 0.85),
  label: M("#d8d8d4", 0.0, 0.7),
  acBody: M("#3b3f45", 0.45, 0.48),
  slat: M("#50555c", 0.5, 0.45),
  fin: M("#aab1b8", 0.8, 0.35),
  grille: M("#0f1012", 0.5, 0.4),
  flame: new THREE.MeshBasicMaterial({ color: "#4f9dff", transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }),
};
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const at = (o, x, y, z) => (o.position.set(x, y, z), o);
const cyl = (r, l, m, seg = 32, open = false) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, seg, 1, open), m);

// Each part: a group with a home position, an explode offset and a label anchor.
function part(name, label, home, dir, anchor = new THREE.Vector3()) {
  const g = new THREE.Group(); g.name = name; g.position.copy(home);
  g.userData = { home: home.clone(), dir, label, anchor };
  return g;
}

// ---------- furnace (upflow gas furnace, ~21" x 40" x 29") ----------
const W = 0.53, H = 1.0, D = 0.72;
const furnace = new THREE.Group();
const fParts = {};
function addF(p) { furnace.add(p); fParts[p.name] = p; return p; }

// Cabinet shell
const sideL = addF(part("sideL", "", new THREE.Vector3(-W / 2, H / 2, 0), new THREE.Vector3(-0.42, 0, 0)));
sideL.add(box(0.012, H, D, mat.cabinet));
const sideR = addF(part("sideR", "", new THREE.Vector3(W / 2, H / 2, 0), new THREE.Vector3(0.42, 0, 0)));
sideR.add(box(0.012, H, D, mat.cabinet));
for (const s of [sideL, sideR]) { // knockouts: shallow round stamps
  for (const [y, z] of [[0.28, -0.15], [0.12, 0.05], [-0.25, -0.2]]) {
    const k = cyl(0.03, 0.004, mat.cabinetDark, 24); k.rotation.z = Math.PI / 2; k.position.set(s === sideL ? -0.007 : 0.007, y, z); s.add(k);
  }
}
const back = addF(part("back", "", new THREE.Vector3(0, H / 2, -D / 2), new THREE.Vector3(0, 0, -0.3)));
back.add(box(W, H, 0.012, mat.cabinet));
const shellFrame = addF(part("frame", "", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 0)));
shellFrame.add(at(box(W, 0.03, D, mat.cabinetDark), 0, 0.015, 0));
for (const x of [-1, 1]) { const r = box(0.02, 0.02, D, mat.cabinetDark); r.position.set(x * (W / 2 - 0.01), H - 0.01, 0); shellFrame.add(r); }
const deck = box(W - 0.03, 0.012, D - 0.03, mat.galv); deck.position.set(0, 0.5, 0); shellFrame.add(deck);

// Doors: two plain pressed-steel panels (sealed-combustion furnace: no vents, no window)
const doorT = addF(part("doorT", "", new THREE.Vector3(0, 0.75, D / 2), new THREE.Vector3(-0.62, 0.18, 0.42)));
doorT.add(box(W, H * 0.5 - 0.005, 0.014, mat.cabinet));
doorT.add(at(box(W - 0.09, H * 0.5 - 0.1, 0.006, mat.cabinet), 0, 0, 0.009));
doorT.add(at(cyl(0.008, 0.004, mat.black, 16).rotateX(Math.PI / 2), W / 2 - 0.05, -0.2, 0.011));
const doorB = addF(part("doorB", "", new THREE.Vector3(0, 0.25, D / 2), new THREE.Vector3(0.62, -0.06, 0.42)));
doorB.add(box(W, H * 0.5 - 0.005, 0.014, mat.cabinet));
doorB.add(at(box(W - 0.09, H * 0.5 - 0.1, 0.006, mat.cabinet), 0, 0, 0.009));
doorB.add(at(cyl(0.008, 0.004, mat.black, 16).rotateX(Math.PI / 2), W / 2 - 0.05, 0.2, 0.011));

// Heat exchanger: four clamshell serpentine sections
const hx = addF(part("hx", "Heat exchanger", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.34, -0.05), new THREE.Vector3(0, 0.8, 0)));
const hxPath = new THREE.CatmullRomCurve3([
  [0, 0.6, 0.16], [0, 0.63, -0.2], [0, 0.7, -0.26], [0, 0.76, -0.2], [0, 0.78, 0.08], [0, 0.84, 0.14], [0, 0.9, 0.06], [0, 0.92, -0.22], [0, 0.94, -0.26],
].map((p) => new THREE.Vector3(...p)));
for (const x of [-0.18, -0.06, 0.06, 0.18]) {
  const g = new THREE.TubeGeometry(hxPath, 90, 0.045, 16, false); g.scale(0.42, 1, 1);
  const t = new THREE.Mesh(g, mat.stainless); t.position.x = x; hx.add(t);
}
const hxPlate = box(W - 0.06, 0.2, 0.01, mat.galv); hxPlate.position.set(0, 0.86, -0.29); hx.add(hxPlate);

// Burners, manifold and gas valve
const burner = addF(part("burner", "Burners + gas valve", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.02, 0.62), new THREE.Vector3(0, 0.6, 0.24)));
const tray = box(0.44, 0.07, 0.12, mat.galv); tray.position.set(0, 0.6, 0.22); burner.add(tray);
const flames = [];
for (const x of [-0.18, -0.06, 0.06, 0.18]) {
  const b = cyl(0.022, 0.11, mat.galv, 20); b.rotation.x = Math.PI / 2; b.position.set(x, 0.6, 0.2); burner.add(b);
  const f = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.09, 16, 1, true), mat.flame); f.rotation.x = -Math.PI / 2; f.position.set(x, 0.6, 0.1); burner.add(f); flames.push(f);
}
const manifold = cyl(0.012, 0.46, mat.brass, 16); manifold.rotation.z = Math.PI / 2; manifold.position.set(0, 0.6, 0.29); burner.add(manifold);
const valve = box(0.08, 0.07, 0.09, mat.black); valve.position.set(0.21, 0.6, 0.3); burner.add(valve);
// black-iron gas line in through the right side, with a drip leg and shut-off
const iron = M("#1c1d20", 0.6, 0.6);
burner.add(at(cyl(0.012, 0.16, iron, 14).rotateZ(Math.PI / 2), 0.33, 0.6, 0.3));
burner.add(at(cyl(0.012, 0.4, iron, 14), 0.42, 0.6, 0.3));
burner.add(at(box(0.03, 0.012, 0.012, M("#d8b23a", 0.4, 0.6)), 0.42, 0.72, 0.32));
const knob = cyl(0.014, 0.02, mat.black, 16); knob.rotation.x = Math.PI / 2; knob.position.set(0.21, 0.62, 0.335); burner.add(knob);

// Inducer: collector box + draft inducer blower and motor
const inducer = addF(part("inducer", "Inducer motor", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.28, 0.22, 0.5), new THREE.Vector3(0.08, 0.86, 0.3)));
const coll = box(0.42, 0.12, 0.06, mat.galv); coll.position.set(0, 0.86, 0.2); inducer.add(coll);
const ihouse = cyl(0.085, 0.06, mat.black, 36); ihouse.rotation.x = Math.PI / 2; ihouse.position.set(0.08, 0.86, 0.26); inducer.add(ihouse);
const imotor = cyl(0.05, 0.08, mat.cabinetDark, 28); imotor.rotation.x = Math.PI / 2; imotor.position.set(0.08, 0.86, 0.305); inducer.add(imotor);
const iout = cyl(0.03, 0.07, mat.black, 20); iout.position.set(0.15, 0.93, 0.26); inducer.add(iout);
// 2" PVC exhaust off the inducer and PVC combustion-air intake, both out the top
const pvc = M("#eceae4", 0.55, 0);
inducer.add(at(cyl(0.028, 0.2, pvc, 20), 0.15, 1.03, 0.26));
inducer.add(at(cyl(0.028, 0.14, pvc, 20), -0.16, 1.06, 0.1));
const pswitch = box(0.05, 0.05, 0.03, mat.black); pswitch.position.set(-0.14, 0.88, 0.25); inducer.add(pswitch);

// Control board on the blower deck
const board = addF(part("board", "Control board", new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.3, 0.06, 0.56), new THREE.Vector3(-0.12, 0.44, 0.3)));
const pcb = box(0.17, 0.12, 0.008, mat.pcb); pcb.position.set(-0.12, 0.44, 0.3); board.add(pcb);
for (const [x, y, w, h] of [[-0.16, 0.47, 0.04, 0.03], [-0.1, 0.46, 0.02, 0.02], [-0.08, 0.42, 0.05, 0.02], [-0.15, 0.41, 0.03, 0.015], [-0.06, 0.47, 0.015, 0.03]]) {
  const c = box(w, h, 0.012, mat.chip); c.position.set(x, y, 0.307); board.add(c);
}
const led = new THREE.Mesh(new THREE.SphereGeometry(0.005, 10, 10), new THREE.MeshBasicMaterial({ color: "#33ff77" })); led.position.set(-0.05, 0.43, 0.31); board.add(led);
const xfmr = box(0.05, 0.045, 0.04, mat.black); xfmr.position.set(0.0, 0.44, 0.3); board.add(xfmr);

// Blower: housing, squirrel-cage wheel, motor, capacitor
const blower = addF(part("blower", "Blower", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 0.66), new THREE.Vector3(0, 0.27, 0.1)));
const housing = cyl(0.17, 0.36, mat.galv, 40, true); housing.material = mat.galv.clone(); housing.material.side = THREE.DoubleSide;
housing.rotation.z = Math.PI / 2; housing.position.set(0, 0.26, 0.0); blower.add(housing);
const outlet = box(0.36, 0.16, 0.16, mat.galv); outlet.position.set(0, 0.4, -0.08); blower.add(outlet);
const wheel = new THREE.Group(); wheel.position.set(0, 0.26, 0.0); blower.add(wheel);
const bladeGeo = new THREE.BoxGeometry(0.33, 0.006, 0.03);
for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2; const b = new THREE.Mesh(bladeGeo, mat.galv); b.position.set(0, Math.cos(a) * 0.13, Math.sin(a) * 0.13); b.rotation.x = -a + 0.5; wheel.add(b); }
const bmotor = cyl(0.065, 0.16, mat.black, 28); bmotor.rotation.z = Math.PI / 2; wheel.add(bmotor);
const cap = cyl(0.025, 0.08, mat.stainless, 20); cap.position.set(0.12, 0.44, 0.07); blower.add(cap);

// Filter (bottom, pleated)
const filter = addF(part("filter", "Filter", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.2, 0.5), new THREE.Vector3(0, 0.05, 0.1)));
const fFrame = box(W - 0.04, 0.05, D - 0.06, mat.white); fFrame.position.set(0, 0.055, 0); filter.add(fFrame);
for (let i = 0; i < 16; i++) { const p = box(0.008, 0.052, D - 0.08, mat.label); p.position.set(-0.22 + i * 0.03, 0.056, 0); filter.add(p); }

scene.add(furnace);

// ---------- AC condenser (near-cube, louvred guards, top fan grille, corner service panel) ----------
const S = 0.74, AH = 0.78;
const ac = new THREE.Group();
const aParts = {};
function addA(p) { ac.add(p); aParts[p.name] = p; return p; }
const acBase = addA(part("acBase", "", new THREE.Vector3(0, 0, 0), new THREE.Vector3()));
acBase.add(at(box(S + 0.02, 0.05, S + 0.02, mat.acBody), 0, 0.025, 0));
// coil: fin texture
const finTex = (() => {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256; const x = c.getContext("2d");
  x.fillStyle = "#8f979f"; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 3) { x.fillStyle = i % 6 ? "#b7bec5" : "#6f777e"; x.fillRect(i, 0, 1, 256); }
  for (let j = 10; j < 256; j += 22) { x.fillStyle = "#b5703f"; x.fillRect(0, j, 256, 4); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const coilMat = M("#ffffff", 0.7, 0.4, { map: finTex });
const coil = addA(part("coil", "Condenser coil", new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.22, 0, 0), new THREE.Vector3(-S / 2 + 0.06, 0.4, 0)));
for (const [x, z, ry] of [[-S / 2 + 0.06, 0, Math.PI / 2], [0, -S / 2 + 0.06, 0], [S / 2 - 0.06, 0, Math.PI / 2]]) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(S - 0.14, AH - 0.14), coilMat); p.material.side = THREE.DoubleSide;
  p.position.set(x, 0.42, z); p.rotation.y = ry; coil.add(p);
}
// guards on 4 sides
const slatGeo = new THREE.BoxGeometry(S - 0.06, 0.012, 0.035);
const guards = [];
for (const [nx, nz] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
  const g = addA(part("guard" + nx + nz, "", new THREE.Vector3(nx * S / 2, 0, nz * S / 2), new THREE.Vector3(nx * 0.38, 0, nz * 0.38)));
  g.rotation.y = Math.atan2(nx, nz);
  for (let i = 0; i < 20; i++) { const s = new THREE.Mesh(slatGeo, mat.slat); s.position.set(0, 0.09 + i * 0.031, 0); s.rotation.x = 0.55; g.add(s); }
  for (const sx of [-1, 1]) { const post = box(0.035, AH - 0.05, 0.035, mat.acBody); post.position.set(sx * (S / 2 - 0.015), AH / 2 + 0.02, -0.01); g.add(post); }
  guards.push(g);
}
// service panel on one corner (front-right)
const svc = box(0.16, 0.36, 0.012, mat.acBody); svc.position.set(0.04, 0.5, 0.012); aParts["guard01"].add(svc);
// compressor and copper lines
const comp = addA(part("comp", "Compressor", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.0, 0), new THREE.Vector3(0, 0.3, 0)));
const shell = cyl(0.12, 0.26, mat.black, 36); shell.position.set(0, 0.18, -0.02); comp.add(shell);
const dome = new THREE.Mesh(new THREE.SphereGeometry(0.12, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), mat.black); dome.position.set(0, 0.31, -0.02); comp.add(dome);
const line1 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.4, -0.02), new THREE.Vector3(0.1, 0.46, 0.08), new THREE.Vector3(0.26, 0.4, 0.26), new THREE.Vector3(0.3, 0.3, 0.32)]), 40, 0.011, 10), mat.copper); comp.add(line1);
const line2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.1, 0.2, 0.06), new THREE.Vector3(0.2, 0.22, 0.2), new THREE.Vector3(0.3, 0.22, 0.32)]), 30, 0.008, 10), mat.copper); comp.add(line2);
// top: cap, grille, fan, motor
const fan = addA(part("fan", "Fan + motor", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.55, 0), new THREE.Vector3(0, AH + 0.05, 0)));
const capTop = new THREE.Mesh(new THREE.RingGeometry(0.29, S / 2 * 1.38, 4, 1), mat.acBody); capTop.rotation.x = -Math.PI / 2; capTop.rotation.z = Math.PI / 4; capTop.position.y = AH; fan.add(capTop);
for (let r = 0.06; r <= 0.3; r += 0.03) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0035, 6, 64), mat.grille); t.rotation.x = Math.PI / 2; t.position.y = AH + 0.01; fan.add(t); }
for (let i = 0; i < 8; i++) { const sp = box(0.6, 0.008, 0.012, mat.grille); sp.rotation.y = (i / 8) * Math.PI; sp.position.y = AH + 0.012; fan.add(sp); }
const fmotor = cyl(0.065, 0.12, mat.black, 28); fmotor.position.y = AH - 0.05; fan.add(fmotor);
const blades = new THREE.Group(); blades.position.y = AH - 0.12; fan.add(blades);
for (let i = 0; i < 3; i++) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.006, 0.12), mat.black); b.position.x = 0.15;
  const holder = new THREE.Group(); holder.rotation.y = (i / 3) * Math.PI * 2; b.rotation.x = 0.35; holder.add(b); blades.add(holder);
}
scene.add(ac);

// ---------- floor glow + shadow ----------
const shadowTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(0,0,0,.75)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glowTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const floorGlow = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 4.5), new THREE.MeshBasicMaterial({ map: glowTex, color: accent, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }));
floorGlow.rotation.x = -Math.PI / 2; floorGlow.position.y = 0.001; scene.add(floorGlow);
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002; scene.add(shadow);

// ---------- particles: embers for heat, cool flecks for AC ----------
const PN = reduce ? 0 : 260;
const pGeo = new THREE.BufferGeometry(); const pPos = new Float32Array(PN * 3); const pSpd = new Float32Array(PN);
for (let i = 0; i < PN; i++) { pPos[i * 3] = (Math.random() - 0.5) * 5; pPos[i * 3 + 1] = Math.random() * 3; pPos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.5; pSpd[i] = 0.08 + Math.random() * 0.25; }
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({ size: 0.022, color: accent, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, map: glowTex });
const points = new THREE.Points(pGeo, pMat); scene.add(points);
const cool = new THREE.Color("#8fd0ff");

// ---------- highlight: clone materials per focusable part ----------
const focusable = { ...Object.fromEntries(["hx", "burner", "inducer", "board", "blower", "filter"].map((k) => [k, fParts[k]])), fan: aParts.fan, comp: aParts.comp, coil: aParts.coil };
for (const g of Object.values(focusable)) g.traverse((o) => { if (o.isMesh && o.material.isMeshStandardMaterial) { o.material = o.material.clone(); o.material.emissive = accent.clone(); o.material.emissiveIntensity = 0; } });

// ---------- scroll story ----------
const steps = [...document.querySelectorAll(".step")];
const defaults = { yaw: 0, pitch: 0.15, r: 3.3, ty: 0.5, ef: 0, ea: 0, m: 0, spin: 0 };
let prev = { ...defaults };
const stops = steps.map((el) => { const c = { ...prev, spin: 0, ...JSON.parse(el.dataset.cam || "{}") }; prev = c; return { el, cam: c, part: el.dataset.part || null, word: el.dataset.word || "HEAT" }; });
let centers = [];
function measure() { const vh = innerHeight; centers = stops.map((s) => s.el.offsetTop + s.el.offsetHeight / 2 - vh / 2); }
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const cur = { ...stops[0].cam };
let userYaw = 0, dragging = false, lastX = 0;
canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; });
addEventListener("pointerup", () => (dragging = false));
addEventListener("pointermove", (e) => { if (dragging) { userYaw -= (e.clientX - lastX) * 0.008; lastX = e.clientX; } });
// touch: horizontal swipes spin the model, vertical swipes scroll the page
let tx0 = 0, ty0 = 0;
canvas.addEventListener("touchstart", (e) => { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
canvas.addEventListener("touchmove", (e) => { const dx = e.touches[0].clientX - tx0, dy = e.touches[0].clientY - ty0; if (Math.abs(dx) > Math.abs(dy)) { userYaw -= dx * 0.008; } tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });

function target() {
  const y = scrollY;
  let i = 0; while (i < centers.length - 1 && y >= centers[i + 1]) i++;
  const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
  const span = centers[i + 1] - centers[i] || 1;
  const t = i >= centers.length - 1 ? 0 : ease(Math.min(1, Math.max(0, (y - centers[i]) / span)));
  const out = {}; for (const k of Object.keys(defaults)) out[k] = lerp(a.cam[k], b.cam[k], t);
  out.part = t < 0.4 ? a.part : t > 0.6 ? b.part : null;
  out.word = t < 0.5 ? a.word : b.word;
  out.progress = Math.min(1, Math.max(0, y / (document.documentElement.scrollHeight - innerHeight)));
  return out;
}

const tag = document.getElementById("tag"), tagText = tag.querySelector("span"), bar = document.getElementById("bar"), bigword = document.getElementById("bigword");
const v = new THREE.Vector3();
const clock = new THREE.Clock();
let spinAngle = 0;

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  const tg = target();
  const k = 1 - Math.pow(0.0015, dt); // smoothing
  for (const key of Object.keys(defaults)) cur[key] = lerp(cur[key], tg[key], k);
  if (!reduce) spinAngle += dt * 0.22 * cur.spin;
  if (!dragging) userYaw *= 1 - dt * 0.15 * (1 - cur.spin);

  // explode
  for (const p of Object.values(fParts)) p.position.copy(p.userData.home).addScaledVector(p.userData.dir, cur.ef);
  for (const p of Object.values(aParts)) p.position.copy(p.userData.home).addScaledVector(p.userData.dir, cur.ea);
  // swap models
  furnace.position.x = -cur.m * 3; ac.position.x = (1 - cur.m) * 3;
  furnace.visible = cur.m < 0.98; ac.visible = cur.m > 0.02;
  shadow.scale.setScalar(1 + (cur.ef + cur.ea) * 0.4);

  // moving bits
  wheel.rotation.x += dt * (1 + cur.ef * 3);
  blades.rotation.y += dt * (2 + cur.ea * 4);
  flames.forEach((f, i) => { f.scale.set(1, 0.85 + Math.sin(t * 18 + i) * 0.15, 1); f.material.opacity = 0.55 + cur.ef * 0.4; });
  glowLight.intensity = 0.6 + cur.ef * 1.2;

  // highlight focused part
  for (const [name, g] of Object.entries(focusable)) {
    const on = tg.part === name ? 0.12 + Math.sin(t * 4) * 0.05 : 0;
    g.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissiveIntensity = lerp(o.material.emissiveIntensity, on, k); });
  }

  // camera
  const yaw = cur.yaw + spinAngle + userYaw;
  const rr = cur.r * (innerWidth < 700 ? 1.4 : 1.12);
  const tgt = new THREE.Vector3(0, cur.ty, 0);
  camera.position.set(tgt.x + Math.sin(yaw) * Math.cos(cur.pitch) * rr, tgt.y + Math.sin(cur.pitch) * rr, tgt.z + Math.cos(yaw) * Math.cos(cur.pitch) * rr);
  camera.lookAt(tgt);

  // particles
  if (PN) {
    const arr = pGeo.attributes.position.array;
    for (let i = 0; i < PN; i++) { arr[i * 3 + 1] += pSpd[i] * dt * (1 - cur.m * 1.6); if (arr[i * 3 + 1] > 3) arr[i * 3 + 1] = 0; if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 3; }
    pGeo.attributes.position.needsUpdate = true;
    pMat.color.copy(accent).lerp(cool, cur.m);
  }
  floorGlow.material.color.copy(accent).lerp(cool, cur.m);

  // label tag on focused part
  const fp = tg.part && focusable[tg.part];
  if (fp) {
    fp.updateWorldMatrix(true, false);
    v.copy(fp.userData.anchor).applyMatrix4(fp.parent.matrixWorld).add(fp.position.clone().sub(fp.userData.home)).project(camera);
    const sx = (v.x * 0.5 + 0.5) * innerWidth, sy = (-v.y * 0.5 + 0.5) * innerHeight;
    tag.style.transform = `translate(${sx - 6}px, ${sy - 6}px)`; tagText.textContent = fp.userData.label; tag.hidden = false;
  } else tag.hidden = true;

  bar.style.transform = `scaleX(${tg.progress})`;
  if (bigword.textContent !== tg.word) bigword.textContent = tg.word;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = w < 700 ? 44 : 34;
  // keep the model clear of the text: right side on desktop, upper half on phones
  if (w >= 900) camera.setViewOffset(w, h, -w * 0.2, 0, w, h); else camera.setViewOffset(w, h, 0, h * 0.16, w, h);
  camera.updateProjectionMatrix();
  measure();
}
addEventListener("resize", resize); resize();
requestAnimationFrame(frame);
