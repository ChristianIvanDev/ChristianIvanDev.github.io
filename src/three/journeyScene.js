import * as THREE from 'three';
import { createKit } from './kit.js';
import { settle, smooth } from '../journey.js';

// Morado de la marca y, alrededor, colores de puerto: agua, grúas amarillas, contenedores y árboles
const C = {
  bg: 0x5b21b6, sea: 0x3a2fb0, foam: 0x7cc7ff, crest: 0xd6f1ff, land: 0x7434dc, road: 0x35137a, deep: 0x32107a, ink: 0x1f0a4d,
  mid: 0x8b5cf6, light: 0xc4b5fd, white: 0xffffff, pink: 0xffb3cf, rose: 0xf47fb0, soft: 0xfbe1ea, red: 0xff5d7a, green: 0x5df2a0, warm: 0xffd98a,
  yellow: 0xffc53d, orange: 0xff8f4a, teal: 0x2cc9b5, sky: 0x5aa9ff, leaf: 0x3ccf91, moss: 0x1fa67c, lime: 0xa5e06b, steel: 0xb9b3d9, glass: 0x9fe3ff, skin: 0xf2c6a0,
};
const lerp = THREE.MathUtils.lerp;
const span = (u, a, b) => smooth((u - a) / (b - a));

/** Dónde está cada cosa en el tramo `u` (0 = mar, 5 = planta). Sin three.js para poder probarla. */
export function layout(u) {
  const ship = lerp(-50, -12.5, span(u, 0, 1));
  const truck = u < 3.2 ? lerp(4.5, 18, span(u, 2.5, 3)) : u < 4 ? lerp(18, 44, span(u, 3.2, 4)) : lerp(44, 68, span(u, 4, 5));
  let box;
  if (u <= 1.15) box = { on: 'ship', x: ship + 5, y: 5.6 };
  else if (u < 2.45) {
    box = {
      on: 'crane',
      x: u < 2 ? lerp(-7.5, -1, span(u, 1.5, 2)) : lerp(-1, 4.5, span(u, 2, 2.2)),
      y: u < 2.2 ? lerp(5.6, 8.3, span(u, 1.15, 1.5)) : lerp(8.3, 1.95, span(u, 2.2, 2.45)),
    };
  } else box = { on: 'truck', x: truck, y: 1.95 };
  return { ship, truck, box, trolley: u <= 1.15 ? -7.5 : u < 2.45 ? box.x : 4.5, gate: span(u, 3.02, 3.2), doors: span(u, 4.7, 5), cruise: Math.max(0, 1 - Math.abs(u - 4) * 3) };
}

const CAMERA = [
  [-33, 7.5, 17, -45, 2.6, 0],
  [6, 8.5, 25, -5, 5, 0],
  [-6, 3.4, 15, 0, 7, 0],
  [32, 5, 14.5, 22, 2.8, 0],
  [53, 5, 15, 45, 2, 0],
  [80, 8.5, 21, 69, 3.4, -3],
];

export function initJourneyScene(container, { read, paint, sign = 'ADUANA', place = 'PLANTA' }) {
  const fine = window.matchMedia?.('(pointer: fine)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, fine ? 1.75 : 1.5));
  renderer.shadowMap.enabled = fine;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(C.bg, 26, 62);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x5b21b6, 1.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.castShadow = fine;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 60 });
  sun.shadow.bias = -0.002;
  scene.add(sun, sun.target);

  const { mat, put, box, tube, ball, beam, rail, group, live, label, many, container: cargoBox, bake } = createKit(scene);
  const GLASS = { rough: 0.15, metal: 0.2 };
  const cargo = cargoBox(3.9, 1.66, 1.66);
  const tones = [C.teal, C.sky, C.yellow, C.mid, C.white, C.orange, C.light];

  // Contenedor protagonista
  const hero = group();
  const heroBox = new THREE.Mesh(cargoBox(), new THREE.MeshStandardMaterial({ color: 0xffa3c8, emissive: C.rose, emissiveIntensity: 0.22, roughness: 0.5, vertexColors: true }));
  heroBox.castShadow = true; heroBox.receiveShadow = true; hero.add(heroBox);
  for (const s of [1, -1]) { const plate = label('CHRISTIAN E.', 2.7, 0.62, '#3b0f80', '#ffffff'); plate.position.set(0, 0.1, s * 0.875); if (s < 0) plate.rotation.y = Math.PI; hero.add(plate); }
  const code = label('LZC 202410', 1.1, 0.2, '#3b0f80', '#ffc4da'); code.position.set(1.1, -0.5, 0.876); hero.add(code);

  // Mar y barco
  put(scene, new THREE.PlaneGeometry(130, 90), mat(C.sea, { rough: 0.35 }), -65, -1, 0, false).rotation.x = -Math.PI / 2;
  const WAVES = 130;
  const waves = many(scene, new THREE.BoxGeometry(1.8, 0.04, 0.09), Array.from({ length: WAVES }, (_, i) => [0, 0, 0, [C.foam, C.mid, C.crest, C.sky][i % 4]]));
  waves.castShadow = false;
  const waveAt = Array.from({ length: WAVES }, (_, i) => ({ x: (i * 37.7) % 72, z: ((i * 23.3) % 46) - 28, s: 0.5 + ((i * 7) % 10) / 9 }));

  const ship = group();
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-11, -2.7); hullShape.lineTo(-10.6, -3); hullShape.lineTo(5.5, -3);
  hullShape.quadraticCurveTo(9.4, -2.7, 11.4, 0); hullShape.quadraticCurveTo(9.4, 2.7, 5.5, 3);
  hullShape.lineTo(-10.6, 3); hullShape.lineTo(-11, 2.7);
  const hull = (depth, color, y, k = 1) => {
    const g = new THREE.ExtrudeGeometry(hullShape, { depth, bevelEnabled: false, curveSegments: 14 }); g.scale(k, k, 1); g.rotateX(-Math.PI / 2);
    return put(ship, g, mat(color), 0, y, 0);
  };
  hull(0.8, C.orange, -1.7, 0.985); hull(0.16, C.white, -0.9, 1.004); hull(1.85, C.deep, -0.76); hull(0.2, C.teal, 0.72, 1.006); hull(0.2, C.steel, 1.09);
  for (const z of [-1, 1]) {
    rail(ship, [-10.6, 1.29, z * 2.85], [5.4, 1.29, z * 2.85], C.white, 0.5, 1.1);
    rail(ship, [5.4, 1.29, z * 2.85], [9, 1.29, z * 1.75], C.white, 0.5, 1); rail(ship, [9, 1.29, z * 1.75], [11, 1.29, 0], C.white, 0.5, 1);
    for (let i = 0; i < 5; i++) tube(ship, 0.14, 0.06, C.glass, -9.8 + i * 0.75, 0.2, z * 3, 'z', GLASS);
    // Ancla
    box(ship, 0.1, 0.62, 0.1, C.steel, 8.15, 0, z * 2.32); box(ship, 0.5, 0.1, 0.12, C.steel, 8.15, -0.3, z * 2.32);
  }
  tube(ship, 0.24, 0.3, C.yellow, 8.4, 1.45, 0.6); tube(ship, 0.24, 0.3, C.yellow, 8.4, 1.45, -0.6); box(ship, 0.8, 0.4, 1, C.teal, 7.6, 1.5, 0, 0.06);
  tube(ship, 0.06, 2.2, C.white, 9.6, 2.4, 0); ball(ship, 0.12, C.warm, 9.6, 3.5, 0, { glow: 1 });
  const deck = [];
  for (const [xi, x] of [-3.4, 0.8, 5].entries()) for (const [zi, z] of [-1.75, 0, 1.75].entries()) for (let l = 0; l < 3; l++) {
    if (l === 2 && (x === 5 || (xi + zi) % 2)) continue;
    deck.push([x, 2.15 + l * 1.72, z, tones[(xi * 2 + zi * 3 + l * 4) % tones.length]]);
  }
  many(ship, cargo, deck);
  for (const x of [-5.6, -1.3, 2.9]) for (const z of [-2.7, 2.7]) box(ship, 0.16, 2.6, 0.16, C.yellow, x, 2.5, z);
  // Castillo: pisos, ventanas, puente de mando, radar, chimenea y bote salvavidas
  box(ship, 2.6, 3.3, 4.6, C.white, -8.6, 2.9, 0, 0.1);
  for (let l = 0; l < 3; l++) { box(ship, 2.9, 0.1, 5, C.steel, -8.6, 1.95 + l * 1.05, 0); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) box(ship, 0.34, 0.36, 0.05, C.glass, -9.5 + i * 0.6, 2.4 + l * 1.05, s * 2.31, 0, GLASS); for (let i = 0; i < 5; i++) box(ship, 0.05, 0.36, 0.5, C.glass, -7.29, 2.4 + l * 1.05, -1.6 + i * 0.8, 0, GLASS); }
  box(ship, 2.2, 1.15, 6, C.white, -8.5, 5.2, 0, 0.12); box(ship, 2.26, 0.5, 5.7, C.ink, -8.45, 5.3, 0, 0.05, GLASS); box(ship, 2.5, 0.14, 6.3, C.teal, -8.5, 5.84, 0);
  rail(ship, [-7.4, 5.9, -3], [-7.4, 5.9, 3], C.white, 0.4, 1);
  tube(ship, 0.07, 2, C.steel, -7.9, 6.9, 0); beam(ship, [-7.9, 7.3, -0.8], [-7.9, 7.3, 0.8], 0.06, C.steel); ball(ship, 0.2, C.white, -7.9, 7.3, -0.8);
  const radar = live(box(ship, 0.12, 0.16, 1.5, C.red, -7.9, 7.95, 0));
  tube(ship, 0.62, 2, C.orange, -9.2, 6.8, 0, 'y', undefined, 0.52); tube(ship, 0.57, 0.36, C.white, -9.2, 7.15, 0); tube(ship, 0.54, 0.3, C.ink, -9.2, 7.75, 0);
  for (const z of [-2.75, 2.75]) { box(ship, 1.7, 0.5, 0.6, C.orange, -8.6, 4.3, z, 0.2); box(ship, 0.9, 0.24, 0.5, C.white, -8.6, 4.6, z, 0.08); }
  const shipName = label('PACÍFICO', 2.6, 0.5, '#ffffff', '#32107a'); shipName.position.set(3.6, 0.2, 3.01); ship.add(shipName);
  bake(ship);

  // Boyas y gaviotas
  const buoys = [[-33, 6.5, C.red], [-24, 7.5, C.green], [-38, -8, C.yellow]].map(([x, z, color]) => {
    const g = group(); g.position.set(x, -0.9, z); tube(g, 0.5, 0.4, color, 0, 0, 0); tube(g, 0.3, 1.2, color, 0, 0.7, 0, 'y', undefined, 0.12); ball(g, 0.13, C.warm, 0, 1.4, 0, { glow: 1.2 });
    return bake(g);
  });
  const gulls = Array.from({ length: 5 }, (_, i) => {
    const g = group();
    const wings = [-1, 1].map((s) => { const w = group(g); box(w, 0.2, 0.03, 0.62, C.white, 0, 0, s * 0.31); box(w, 0.14, 0.03, 0.3, C.steel, -0.03, 0, s * 0.74); return w; });
    box(g, 0.5, 0.13, 0.14, C.white, 0, -0.02, 0, 0.05); box(g, 0.12, 0.05, 0.06, C.orange, 0.3, 0, 0);
    return { g, wings, x: -42 + i * 9.5, y: 8.4 + (i % 3) * 1.1, z: -7 + ((i * 5) % 9), k: i * 1.7 };
  });
  const cloud = (x, y, z, s) => { const g = group(); g.position.set(x, y, z); g.scale.setScalar(s); for (const [dx, dy, r] of [[-1.7, 0, 0.9], [-0.5, 0.45, 1.25], [0.9, 0.2, 1.05], [1.9, -0.05, 0.7]]) ball(g, r, C.light, dx, dy, 0).castShadow = false; g.scale.y *= 0.62; return bake(g); };
  for (const [x, y, z, s] of [[-50, 13, -20, 1.6], [-30, 15, -24, 2], [-8, 16, -20, 1.4], [38, 13, -22, 1.5], [54, 14.5, -20, 1.9], [82, 15, -22, 1.6]]) cloud(x, y, z, s);

  // Muelle, patio y grúa
  const dock = group();
  put(dock, new THREE.BoxGeometry(140, 3, 80), mat(C.land), 70, -1.5, -8, false);
  box(dock, 0.9, 0.3, 80, C.steel, 0.45, 0.1, -8);
  for (let i = 0; i < 40; i++) box(dock, 0.92, 0.32, 0.9, C.yellow, 0.45, 0.105, -46 + i * 2);
  for (let i = 0; i < 9; i++) { tube(dock, 0.2, 0.5, C.ink, 1.3, 0.25, -21 + i * 4.5); tube(dock, 0.3, 0.14, C.ink, 1.3, 0.55, -21 + i * 4.5); tube(dock, 0.55, 0.4, C.ink, -0.2, -0.5, -21 + i * 4.5, 'x'); }
  for (const z of [-3.4, 3.4]) box(dock, 9.5, 0.06, 0.22, C.steel, 4.8, 0.03, z);
  put(dock, new THREE.PlaneGeometry(140, 4.6), mat(C.road), 71, 0.02, 0, false).rotation.x = -Math.PI / 2;
  for (const z of [-2.1, 2.1]) box(dock, 140, 0.03, 0.1, C.white, 71, 0.03, z).castShadow = false;
  // Postes de luz del patio y defensas de la carretera
  for (const x of [10, 17]) { tube(dock, 0.12, 8, C.steel, x, 4, -3.6); box(dock, 1.5, 0.22, 0.5, C.ink, x, 8, -3.4); box(dock, 1.3, 0.08, 0.4, C.warm, x, 7.87, -3.4, 0, { glow: 1 }); }
  for (let i = 0; i < 14; i++) box(dock, 0.12, 0.7, 0.12, C.steel, 33 + i * 2, 0.35, -2.9);
  box(dock, 27, 0.28, 0.08, C.white, 46, 0.62, -2.82); box(dock, 27, 0.08, 0.09, C.red, 46, 0.62, -2.8);
  const dashes = many(scene, new THREE.BoxGeometry(1.4, 0.03, 0.16), Array.from({ length: 40 }, () => [0, 0, 0, C.yellow]));
  dashes.castShadow = false;
  const yard = [];
  for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) for (let l = 0; l < 1 + ((c * 2 + r) % 3); l++) yard.push([9.5 + c * 4.3, 0.85 + l * 1.7, -6 - r * 2.2, tones[(c * 3 + r * 2 + l * 4) % tones.length]]);
  many(scene, cargo, yard);
  bake(dock);

  /** Grúa pórtico completa. La de atrás es decorado. */
  const makeCrane = () => {
    const g = group();
    for (const x of [1.6, 7.6]) for (const z of [-3.4, 3.4]) {
      box(g, 0.55, 10.4, 0.55, C.yellow, x, 5.8, z); box(g, 1.5, 0.5, 0.7, C.ink, x, 0.55, z, 0.08);
      for (const d of [-0.45, 0.45]) tube(g, 0.24, 0.3, C.steel, x + d, 0.26, z, 'z');
      for (let k = 0; k < 3; k++) box(g, 0.58, 0.24, 0.58, C.ink, x, 1.3 + k * 0.5, z);
    }
    for (const z of [-3.4, 3.4]) { box(g, 6.4, 0.45, 0.45, C.yellow, 4.6, 4.6, z); box(g, 6.4, 0.45, 0.45, C.yellow, 4.6, 10.6, z); beam(g, [1.6, 4.8, z], [7.6, 10.4, z], 0.2, C.orange); beam(g, [7.6, 4.8, z], [1.6, 10.4, z], 0.2, C.orange); }
    for (const x of [1.6, 7.6]) box(g, 0.45, 0.45, 7, C.yellow, x, 10.6, 0);
    // Pluma en celosía
    for (const z of [-0.8, 0.8]) { box(g, 25, 0.22, 0.22, C.yellow, -2.5, 11.1, z); box(g, 25, 0.18, 0.18, C.yellow, -2.5, 12, z); for (let i = 0; i < 16; i++) beam(g, [-15 + i * 1.56, i % 2 ? 11.1 : 12, z], [-13.44 + i * 1.56, i % 2 ? 12 : 11.1, z], 0.1, C.orange); }
    for (let i = 0; i < 9; i++) box(g, 0.14, 0.14, 1.6, C.orange, -14.9 + i * 3.1, 12, 0);
    ball(g, 0.18, C.red, -15, 12.3, 0, { glow: 1.4 });
    box(g, 3, 1.7, 2.6, C.teal, 8.2, 13, 0, 0.12); box(g, 3.05, 0.3, 2.65, C.white, 8.2, 13.3, 0); box(g, 1.6, 1.4, 2, C.ink, 9.4, 11.4, 0, 0.1);
    for (const z of [-0.7, 0.7]) { beam(g, [2, 10.8, z], [2.6, 16, 0], 0.24, C.yellow); beam(g, [4.6, 10.8, z], [2.6, 16, 0], 0.2, C.yellow); }
    ball(g, 0.16, C.red, 2.6, 16.2, 0, { glow: 1.4 });
    for (const [x, y] of [[-14, 12.1], [-6, 12.1], [8.6, 13.8]]) beam(g, [2.6, 15.9, 0], [x, y, 0], 0.07, C.white);
    for (let i = 0; i < 14; i++) box(g, 0.05, 0.05, 0.42, C.white, 7.95, 1.8 + i * 0.62, 3.4);
    for (const z of [3.2, 3.6]) box(g, 0.05, 8.6, 0.05, C.white, 7.95, 6, z);
    return g;
  };
  const crane = makeCrane(); bake(crane);
  const far = makeCrane(); far.position.set(1, 0, -21); bake(far);
  const trolley = group(); box(trolley, 1.6, 0.4, 2.2, C.ink, 0, 10.85, 0); box(trolley, 1.1, 0.9, 1, C.white, 1.3, 10.3, 0.7, 0.1); box(trolley, 1.12, 0.45, 0.8, C.glass, 1.32, 10.25, 0.82, 0.05, GLASS); box(trolley, 0.5, 0.4, 0.8, C.red, -0.4, 11.15, 0, 0.06);
  bake(trolley);
  const cables = [-0.9, 0.9].flatMap((x) => [-0.4, 0.4].map((z) => box(trolley, 0.05, 1, 0.05, C.white, x, 0, z)));
  const spreader = group(trolley);
  box(spreader, 3.7, 0.18, 0.5, C.red, 0, 0, 0); for (const x of [-1.85, 1.85]) { box(spreader, 0.2, 0.2, 1.7, C.red, x, 0, 0); for (const z of [-0.78, 0.78]) box(spreader, 0.24, 0.26, 0.16, C.ink, x, -0.1, z); } box(spreader, 1.5, 0.3, 0.9, C.yellow, 0, 0.18, 0, 0.05);
  bake(spreader);

  // Camión: chasis, cabina con parabrisas inclinado, espejos, escapes y tanque
  const truck = group();
  for (const z of [-0.5, 0.5]) box(truck, 7.2, 0.2, 0.16, C.ink, 0.9, 0.8, z);
  box(truck, 5.2, 0.18, 1.66, C.orange, -0.1, 1, 0); for (const z of [-0.84, 0.84]) for (let i = 0; i < 5; i++) box(truck, 0.2, 0.07, 0.03, i % 2 ? C.white : C.red, -2.3 + i * 1.1, 1, z);
  const cabShape = new THREE.Shape([[2.75, 0.7], [4.55, 0.7], [4.6, 1.5], [4.2, 2.75], [2.75, 2.85]].map(([x, y]) => new THREE.Vector2(x, y)));
  const cabGeo = new THREE.ExtrudeGeometry(cabShape, { depth: 1.56, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 3 }); cabGeo.translate(0, 0, -0.78);
  put(truck, cabGeo, mat(C.sky, { rough: 0.4 }), 0, 0, 0);
  const shield = box(truck, 0.06, 1, 1.42, C.ink, 4.5, 2.13, 0, 0, GLASS); shield.rotation.z = 0.31;
  for (const s of [-1, 1]) {
    box(truck, 0.75, 0.62, 0.05, C.ink, 3.72, 2.12, s * 0.865, 0, GLASS); box(truck, 0.03, 1.5, 0.04, C.deep, 3.25, 1.7, s * 0.875); box(truck, 0.2, 0.06, 0.06, C.white, 3.45, 1.55, s * 0.9);
    box(truck, 1.75, 0.16, 0.04, C.white, 3.62, 1.32, s * 0.875);
    beam(truck, [4.3, 2.3, s * 0.85], [4.5, 2.35, s * 1.12], 0.05, C.ink); box(truck, 0.1, 0.5, 0.2, C.ink, 4.5, 2.2, s * 1.14, 0.04);
    tube(truck, 0.09, 2.3, C.steel, 2.55, 2.2, s * 0.72, 'y', { rough: 0.25, metal: 0.5 }); tube(truck, 0.12, 0.7, C.ink, 2.55, 1.6, s * 0.72);
    tube(truck, 0.26, 1, C.steel, 1.35, 0.62, s * 0.66, 'x', { rough: 0.25, metal: 0.5 });
    box(truck, 0.1, 0.24, 0.36, C.warm, 4.72, 0.98, s * 0.6, 0.03, { glow: 1.2 }); box(truck, 0.06, 0.14, 0.24, C.red, -2.74, 0.95, s * 0.6, 0, { glow: 1 }); box(truck, 0.05, 0.5, 0.4, C.ink, -2.7, 0.55, s * 0.72);
    for (const x of [2.3, 3.8]) { const f = put(truck, new THREE.TorusGeometry(0.56, 0.07, 8, 16, Math.PI), mat(C.ink), x, 0.5, s * 0.82); f.scale.z = 2; }
  }
  box(truck, 0.24, 0.36, 1.8, C.white, 4.66, 0.62, 0, 0.08); for (let i = 0; i < 4; i++) box(truck, 0.05, 0.05, 0.9, C.ink, 4.71, 0.96 + i * 0.12, 0);
  box(truck, 0.5, 0.34, 1.3, C.white, 3.2, 3.06, 0, 0.1); for (let i = 0; i < 3; i++) box(truck, 0.1, 0.08, 0.14, C.yellow, 4.1, 2.92, -0.5 + i * 0.5, 0, { glow: 1.2 });
  bake(truck);
  const wheels = [];
  for (const x of [-2.1, -1.1, 2.3, 3.8]) for (const z of [-0.75, 0.75]) {
    const w = group(truck); w.position.set(x, 0.46, z);
    tube(w, 0.46, 0.34, C.ink, 0, 0, 0, 'z', { rough: 0.9 }); tube(w, 0.27, 0.37, C.steel, 0, 0, 0, 'z', { rough: 0.3, metal: 0.4 }); tube(w, 0.1, 0.41, C.red, 0, 0, 0, 'z');
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; tube(w, 0.035, 0.4, C.ink, Math.cos(a) * 0.18, Math.sin(a) * 0.18, 0, 'z'); }
    wheels.push(bake(w));
  }

  // Aduana: techo, caseta con agente, bandera, semáforo y barrera
  const customs = group(); customs.position.x = 27.5;
  for (const x of [-1.6, 1.6]) for (const z of [-3.6, 3.6]) { box(customs, 0.5, 5, 0.5, C.white, x, 2.5, z); box(customs, 0.8, 0.5, 0.8, C.steel, x, 0.25, z, 0.06); for (let k = 0; k < 3; k++) box(customs, 0.53, 0.2, 0.53, C.yellow, x, 0.75 + k * 0.42, z); }
  box(customs, 5, 0.9, 9, C.white, 0, 5.4, 0, 0.12); box(customs, 5.1, 0.2, 9.1, C.teal, 0, 4.9, 0); box(customs, 4.4, 0.16, 8.4, C.steel, 0, 5.92, 0);
  for (let i = 0; i < 3; i++) { const s = box(customs, 1.1, 0.06, 1.9, C.ink, 0, 6.2, -2.6 + i * 2.6, 0, GLASS); s.rotation.z = 0.25; box(customs, 3.4, 0.06, 0.2, C.warm, 0, 4.78, -2.6 + i * 2.6, 0, { glow: 1 }); }
  const front = label(sign, 3.6, 0.8, '#3b0f80', '#ffffff'); front.position.set(0, 5.45, 4.53); customs.add(front);
  const side = label(sign, 6, 0.8, '#3b0f80', '#ffffff'); side.position.set(2.53, 5.45, 0); side.rotation.y = Math.PI / 2; customs.add(side);
  box(customs, 2.4, 1.2, 1.6, C.teal, 0, 0.6, -4.7, 0.06); box(customs, 2.3, 1.1, 1.5, C.glass, 0, 1.75, -4.7, 0, GLASS); box(customs, 2.7, 0.2, 1.9, C.white, 0, 2.4, -4.7, 0.06);
  for (const x of [-1.12, 0, 1.12]) box(customs, 0.1, 1.2, 1.56, C.white, x, 1.75, -4.7);
  // Agente
  box(customs, 0.44, 0.6, 0.3, C.ink, -0.3, 0.3, -3); box(customs, 0.6, 0.62, 0.36, C.orange, -0.3, 0.9, -3, 0.06); box(customs, 0.62, 0.1, 0.38, C.lime, -0.3, 0.92, -3); box(customs, 0.36, 0.36, 0.34, C.skin, -0.3, 1.42, -3, 0.08); box(customs, 0.42, 0.14, 0.4, C.white, -0.3, 1.64, -3, 0.05);
  for (const s of [-1, 1]) box(customs, 0.16, 0.55, 0.2, C.orange, -0.3 + s * 0.39, 0.88, -3, 0.05);
  for (const [x, z] of [[-4.2, 2.7], [-5.6, 2.7], [-7, 2.7], [4.2, 2.7]]) { box(customs, 0.44, 0.06, 0.44, C.orange, x, 0.03, z); put(customs, new THREE.ConeGeometry(0.17, 0.6, 14), mat(C.orange), x, 0.34, z); tube(customs, 0.125, 0.12, C.white, x, 0.36, z, 'y', undefined, 0.09); }
  tube(customs, 0.08, 9, C.white, -4.2, 4.5, -4.6); ball(customs, 0.16, C.yellow, -4.2, 9.05, -4.6);
  const cloth = document.createElement('canvas'); cloth.width = 96; cloth.height = 8;
  const paint2d = cloth.getContext('2d'); ['#12915f', '#ffffff', '#e23b4e'].forEach((c, i) => { paint2d.fillStyle = c; paint2d.fillRect(i * 32, 0, 32, 8); });
  const clothMap = new THREE.CanvasTexture(cloth); clothMap.colorSpace = THREE.SRGBColorSpace; clothMap.magFilter = THREE.NearestFilter;
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.55, 14, 1), new THREE.MeshStandardMaterial({ map: clothMap, side: THREE.DoubleSide, roughness: 0.8 }));
  flag.position.set(-2.8, 8.1, -4.6); flag.castShadow = true; customs.add(flag);
  const flagX = Float32Array.from({ length: flag.geometry.attributes.position.count }, (_, i) => flag.geometry.attributes.position.getX(i));
  box(customs, 0.25, 3.4, 0.25, C.ink, -2.6, 1.7, 3); box(customs, 0.8, 1.9, 0.8, C.ink, -2.6, 3.9, 3, 0.12); box(customs, 0.6, 0.2, 0.6, C.yellow, -2.6, 0.1, 3);
  for (const y of [4.72, 3.82]) { box(customs, 0.7, 0.07, 0.3, C.ink, -2.6, y, 3.5); box(customs, 0.3, 0.07, 0.7, C.ink, -2.1, y, 3); }
  const lampMat = (color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1 });
  const red = lampMat(C.red); const green = lampMat(C.green);
  const bulb = new THREE.SphereGeometry(0.33, 20, 14);
  for (const [dx, dz] of [[0, 0.32], [0.32, 0]]) { put(customs, bulb, red, -2.6 + dx, 4.35, 3 + dz, false); put(customs, bulb, green, -2.6 + dx, 3.45, 3 + dz, false); }
  box(customs, 0.5, 1.3, 0.5, C.yellow, -1.6, 0.65, 2.75, 0.06);
  const arm = live(group(customs)); arm.position.set(-1.6, 1.3, 2.6);
  for (let i = 0; i < 6; i++) box(arm, 0.16, 0.24, 0.9, i % 2 ? C.white : C.red, 0, 0, -0.45 - i * 0.9);
  tube(arm, 0.24, 0.3, C.ink, 0, 0, 0, 'x'); bake(arm); bake(customs);

  // Carretera: árboles que pasan y cerros
  const greens = [C.leaf, C.moss, C.lime, C.leaf, C.teal];
  const trees = Array.from({ length: 24 }, (_, i) => {
    const g = group(); const back = i % 4 !== 0; const color = greens[i % greens.length];
    tube(g, 0.17, 1, 0x7a4a5e, 0, 0.5, 0, 'y', undefined, 0.12);
    if (i % 3 === 1) { put(g, new THREE.IcosahedronGeometry(0.95, 1), mat(color), 0, 1.75, 0); put(g, new THREE.IcosahedronGeometry(0.6, 1), mat(color), 0.55, 1.35, 0.25); put(g, new THREE.IcosahedronGeometry(0.5, 1), mat(color), -0.5, 1.4, -0.2); }
    else for (const [r, h, y] of [[1, 1.3, 1.35], [0.78, 1.15, 2.05], [0.52, 1, 2.7]]) put(g, new THREE.ConeGeometry(r, h, 9), mat(color), 0, y, 0);
    bake(g);
    g.position.z = back ? -4.8 - ((i * 5) % 7) : 4 + (i % 3) * 0.5; g.rotation.y = i;
    return { g, x: i * 1.166, size: back ? 0.8 + (i % 4) * 0.18 : 0.42 };
  });
  for (const [x, r, color] of [[34, 9, 0x5a2fc4], [46, 12, 0x4a37c0], [59, 8, 0x5a2fc4]]) { const m = put(scene, new THREE.SphereGeometry(r, 32, 18), mat(color), x, -r * 0.35, -24, false); m.scale.z = 0.5; }

  // Planta: fachada con ventanas, andenes, tarimas y montacargas
  const plant = group(); plant.position.set(70, 0, -8);
  box(plant, 18, 6.4, 8, C.white, 0, 3.2, 0, 0.12); box(plant, 18.1, 0.9, 8.1, C.teal, 0, 0.45, 0, 0.05); box(plant, 18.3, 0.5, 8.3, C.yellow, 0, 6.35, 0, 0.1);
  for (let i = 0; i < 3; i++) { const t = box(plant, 5.4, 1.7, 7, C.sky, -6 + i * 6, 7.2, 0); t.rotation.z = 0.16; const v = box(plant, 0.08, 1, 6.2, C.glass, -3.28 + i * 6, 7.5, 0, 0, GLASS); v.rotation.z = 0.16; }
  for (let i = 0; i < 18; i++) box(plant, 0.05, 5.4, 0.05, C.steel, -8.6 + i * 1.01, 3.4, 4);
  for (let i = 0; i < 6; i++) box(plant, 0.06, 1, 0.9, C.glass, 9.03, 4.3, -3 + i * 1.2, 0, GLASS);
  for (const x of [-2.9, 3.1]) { tube(plant, 0.45, 1.6, C.steel, x, 8.7, -2, 'y', { rough: 0.3, metal: 0.4 }); tube(plant, 0.6, 0.25, C.orange, x, 9.6, -2); }
  const plantName = label(place, 4.2, 0.9, '#ffffff', '#7434dc'); plantName.position.set(0, 5.35, 4.12); plant.add(plantName);
  const shutters = [-6, 0, 6].map((x, n) => {
    put(plant, new THREE.PlaneGeometry(3.8, 3.7), mat(C.warm, { glow: 0.55 }), x, 1.9, 4.06, false);
    // Estantes que se ven al abrir
    for (let l = 0; l < 2; l++) { box(plant, 3.2, 0.08, 0.1, C.orange, x, 0.5 + l * 1.35, 4.1).castShadow = false; for (let i = 0; i < 4; i++) box(plant, 0.6, 0.55 + ((i + n) % 3) * 0.16, 0.1, [C.orange, C.teal, C.sky, C.mid][(i + l + n) % 4], x - 1.15 + i * 0.76, 0.85 + l * 1.35, 4.1).castShadow = false; }
    for (const s of [-1, 1]) { box(plant, 0.26, 3.9, 0.3, C.ink, x + s * 2.03, 1.95, 4.12); for (let k = 0; k < 3; k++) box(plant, 0.28, 0.24, 0.32, C.yellow, x + s * 2.03, 0.4 + k * 0.6, 4.125); }
    box(plant, 4.6, 0.14, 1.1, C.orange, x, 4.12, 4.5);
    const s = live(group(plant)); s.position.set(x, 3.8, 4.2);
    for (let i = 0; i < 9; i++) box(s, 3.8, 0.38, 0.08, i % 2 ? C.steel : C.light, 0, -0.2 - i * 0.415, 0);
    return bake(s);
  });
  for (const [x, n] of [[-3, 3], [3, 2], [-8.6, 2]]) { for (const k of [-0.4, 0, 0.4]) box(plant, 1.1, 0.12, 0.2, C.orange, x, 0.08, 5.4 + k); for (let l = 0; l < n; l++) box(plant, 1 - l * 0.12, 0.6, 0.9 - l * 0.1, [C.warm, C.sky, C.teal][l], x, 0.45 + l * 0.61, 5.4, 0.04); }
  const lift = group(); lift.position.set(75.4, 0, -2.7);
  box(lift, 1.5, 0.6, 0.9, C.yellow, 0, 0.6, 0, 0.1); box(lift, 0.5, 0.5, 0.86, C.ink, 0.6, 1, 0, 0.08); box(lift, 0.45, 0.14, 0.5, C.ink, 0, 0.97, 0);
  for (const x of [-0.45, 0.55]) for (const z of [-0.4, 0.4]) { box(lift, 0.06, 1.2, 0.06, C.ink, x, 1.5, z); tube(lift, 0.26, 0.2, C.ink, x, 0.27, z * 1.1, 'z'); tube(lift, 0.12, 0.23, C.white, x, 0.27, z * 1.1, 'z'); }
  box(lift, 1.2, 0.07, 0.95, C.yellow, 0.05, 2.12, 0); for (const z of [-0.26, 0.26]) { box(lift, 0.08, 2.1, 0.1, C.steel, -0.85, 1.15, z); box(lift, 0.9, 0.06, 0.14, C.steel, -1.3, 0.3, z); }
  box(lift, 0.8, 0.65, 0.8, C.warm, -1.35, 0.68, 0, 0.04); bake(lift);
  bake(plant);

  const tmp = new THREE.Object3D();
  const eye = new THREE.Vector3(); const look = new THREE.Vector3();
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  let portrait = false; let pull = 1;

  function resize() {
    const { clientWidth: w, clientHeight: hh } = container;
    if (!w || !hh) return;
    renderer.setSize(w, hh, false);
    camera.aspect = w / hh;
    portrait = w < 861;
    pull = portrait ? Math.max(1, 1.12 / camera.aspect) : Math.max(1, 1.5 / camera.aspect);
    // El texto va a la izquierda (o abajo en el celular): la escena se corre al lado libre
    camera.setViewOffset(w, hh, portrait ? 0 : -w * 0.17, portrait ? hh * 0.2 : 0, w, hh);
  }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  function pose(p, time) {
    const u = settle(p);
    const s = layout(u);
    const open = Math.max(s.gate, smooth(gate));
    const bob = Math.sin(time * 1.1) * 0.12;
    ship.position.set(s.ship, bob, 0); ship.rotation.z = Math.sin(time * 0.8) * 0.008;
    hero.position.set(s.box.x, s.box.y + (s.box.on === 'ship' ? bob : s.box.on === 'crane' ? (1 - span(u, 1.15, 1.35)) * bob : 0), 0);
    radar.rotation.y = time * 1.6;
    for (const [n, b] of buoys.entries()) { b.position.y = -0.9 + Math.sin(time * 1.3 + n * 2) * 0.12; b.rotation.z = Math.sin(time + n) * 0.09; }
    for (const g of gulls) {
      g.g.position.set(g.x + Math.sin(time * 0.22 + g.k) * 4, g.y + Math.sin(time * 0.6 + g.k) * 0.4, g.z + Math.cos(time * 0.22 + g.k) * 3);
      g.g.rotation.y = -time * 0.22 - g.k;
      g.wings.forEach((w, n) => { w.rotation.x = (n ? -1 : 1) * (0.15 + Math.sin(time * 5 + g.k) * 0.4); });
    }
    const fp = flag.geometry.attributes.position;
    for (let n = 0; n < fp.count; n++) fp.setZ(n, Math.sin(flagX[n] * 2.6 - time * 4) * 0.16 * ((flagX[n] + 1.35) / 2.7));
    fp.needsUpdate = true; flag.geometry.computeVertexNormals();
    const hang = s.box.on === 'crane' ? span(u, 1.2, 1.5) * (1 - span(u, 2.25, 2.4)) : 0;
    hero.rotation.set(Math.sin(time * 1.3) * 0.025 * hang, Math.sin(time * 0.7) * 0.12 * hang, 0);

    trolley.position.x = s.trolley;
    const grab = s.box.on === 'crane' ? hero.position.y + 0.98 : u < 1.15 ? lerp(9.2, hero.position.y + 0.98, span(u, 0.95, 1.15)) : lerp(2.93, 9.2, span(u, 2.45, 2.7));
    spreader.position.y = grab;
    for (const c of cables) { c.scale.y = 10.7 - grab; c.position.y = (10.7 + grab) / 2; }

    truck.position.set(s.truck, 0, 0);
    const road = travel;
    for (const w of wheels) w.rotation.z = -(s.truck + road) / 0.46;
    red.emissiveIntensity = lerp(1.6, 0.05, open); green.emissiveIntensity = lerp(0.05, 1.6, open);
    // La apagada queda oscura, no solo sin brillo
    red.color.set(C.red).multiplyScalar(lerp(1, 0.12, open)); green.color.set(C.green).multiplyScalar(lerp(0.12, 1, open));
    arm.rotation.x = open * 1.35;
    for (const d of shutters) d.scale.y = 1 - s.doors * 0.88;

    for (let i = 0; i < 40; i++) { tmp.position.set(10 + ((((i * 3.2 - road) % 128) + 128) % 128), 0.05, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); dashes.setMatrixAt(i, tmp.matrix); }
    dashes.instanceMatrix.needsUpdate = true;
    for (const tr of trees) {
      const k = (((tr.x - road) % 28) + 28) % 28;
      tr.g.position.x = 32 + k;
      // Crecen y se encogen en las orillas para que no aparezcan de golpe
      tr.g.scale.setScalar(Math.max(0.001, tr.size * smooth(Math.min(k, 28 - k) / 3)));
    }
    waveAt.forEach((w, i) => {
      const k = (((w.x - time * 1.6 * w.s) % 72) + 72) % 72;
      tmp.position.set(-73 + k, -0.97, w.z); tmp.scale.set(w.s * smooth(Math.min(k, 72 - k) / 6), 1, 1); tmp.updateMatrix(); waves.setMatrixAt(i, tmp.matrix);
    });
    waves.instanceMatrix.needsUpdate = true;

    const i = Math.min(CAMERA.length - 2, Math.floor(u)); const f = u - i;
    const v = CAMERA[i].map((n, k) => lerp(n, CAMERA[i + 1][k], f));
    look.set(v[3], v[4], v[5]);
    eye.set(v[0], v[1], v[2]).sub(look).multiplyScalar(pull);
    eye.applyAxisAngle(THREE.Object3D.DEFAULT_UP, mouse.sx * 0.09); eye.y += mouse.sy * 0.7;
    camera.position.copy(eye).add(look); camera.position.y = Math.max(1, camera.position.y);
    camera.lookAt(look);
    scene.fog.near = 24 * pull; scene.fog.far = 60 * pull;
    sun.target.position.set(look.x, 0, 0); sun.position.set(look.x + 9, 20, 14);
  }

  const onPointer = (e) => { mouse.x = (e.clientX / window.innerWidth - 0.5) * 2; mouse.y = (e.clientY / window.innerHeight - 0.5) * 2; };
  if (fine) window.addEventListener('pointermove', onPointer, { passive: true });

  let visible = false; let raf = 0; let last = 0; let time = 0; let travel = 0; let gate = 0; let shown = null;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; time += dt;
    const p = read();
    // Sigue al scroll con un poco de inercia; si el salto es grande, llega directo
    shown = shown === null || Math.abs(p - shown) > 2 ? p : lerp(shown, p, 1 - Math.exp(-dt * 7));
    travel += dt * 7 * layout(settle(shown)).cruise;
    // El camión llega en rojo y la luz cambia cuando ya se está leyendo el tramo
    gate = Math.min(1, Math.max(0, gate + (shown > 2.9 ? dt : -dt) / 0.9));
    mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;
    paint(p);
    pose(shown, time);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  function update() {
    const run = visible && document.visibilityState === 'visible' && container.offsetParent !== null;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); });
  io.observe(container);
  document.addEventListener('visibilitychange', update);
  pose(read(), 0); renderer.render(scene, camera);

  return {
    update,
    dispose() {
      cancelAnimationFrame(raf); raf = 0; visible = false;
      io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
      renderer.dispose(); renderer.domElement.remove();
    },
  };
}
