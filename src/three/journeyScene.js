import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { settle, smooth } from '../journey.js';

const C = {
  bg: 0x5b21b6, sea: 0x4c1d95, foam: 0x9f7aea, land: 0x7434dc, road: 0x3b0f80, deep: 0x32107a,
  mid: 0x8b5cf6, light: 0xc4b5fd, white: 0xffffff, pink: 0xffb3cf, soft: 0xfbe1ea, red: 0xff5d7a, green: 0x5df2a0, warm: 0xffd98a,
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

export function initJourneyScene(container, { read, paint, sign = 'ADUANA' }) {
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

  const mats = new Map();
  const mat = (color, glow = 0) => {
    const k = `${color}:${glow}`;
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.6, emissive: glow ? color : 0, emissiveIntensity: glow }));
    return mats.get(k);
  };
  const put = (parent, geo, material, x, y, z, shadow = true) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (parent, w, hh, d, color, x, y, z, r = 0) => put(parent, r ? new RoundedBoxGeometry(w, hh, d, 3, r) : new THREE.BoxGeometry(w, hh, d), mat(color), x, y, z);
  const group = (parent = scene) => { const g = new THREE.Group(); parent.add(g); return g; };

  const label = (text, w, hh, ink, paper) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = Math.round((512 * hh) / w);
    const g = c.getContext('2d');
    g.fillStyle = paper; g.fillRect(0, 0, c.width, c.height);
    let size = c.height * 0.72;
    do { g.font = `${size}px "Lilita One", "Trebuchet MS", sans-serif`; size -= 2; } while (g.measureText(text).width > 480);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, c.height / 2);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, hh), new THREE.MeshStandardMaterial({ map, roughness: 0.7 }));
  };

  /** Muchas piezas iguales en una sola llamada de dibujo: [x, y, z, color]. */
  const many = (parent, geo, items) => {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.65 }), items.length);
    const o = new THREE.Object3D(); const col = new THREE.Color();
    items.forEach(([x, y, z, color], i) => { o.position.set(x, y, z); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col.set(color)); });
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    parent.add(m);
    return m;
  };
  const cargo = new RoundedBoxGeometry(3.9, 1.65, 1.65, 2, 0.07);
  const tones = [C.mid, C.light, C.white, 0x6d28d9, C.mid, 0xa78bfa];

  // Contenedor protagonista
  const hero = group();
  box(hero, 4, 1.7, 1.7, C.pink, 0, 0, 0, 0.06);
  for (let i = 0; i < 9; i++) for (const z of [-0.87, 0.87]) box(hero, 0.12, 1.4, 0.06, 0xf48fb5, -1.76 + i * 0.44, 0, z);
  const plate = label('CHRISTIAN E.', 2.7, 0.62, '#3b0f80', '#ffffff'); plate.position.set(0, 0.1, 0.91); hero.add(plate);
  for (const z of [-0.4, 0.4]) box(hero, 0.05, 1.4, 0.07, C.soft, 2.02, 0, z);

  // Mar y barco
  put(scene, new THREE.PlaneGeometry(130, 90), mat(C.sea), -65, -1, 0, false).rotation.x = -Math.PI / 2;
  const waves = many(scene, new THREE.BoxGeometry(1.8, 0.04, 0.09), Array.from({ length: 90 }, (_, i) => [0, 0, 0, i % 3 ? C.mid : C.foam]));
  waves.castShadow = false;
  const waveAt = Array.from({ length: 90 }, (_, i) => ({ x: (i * 37.7) % 72, z: ((i * 23.3) % 46) - 28, s: 0.5 + ((i * 7) % 10) / 9 }));
  const ship = group();
  const hullShape = new THREE.Shape([[-11, -3], [6.5, -3], [9.5, -1.7], [11, 0], [9.5, 1.7], [6.5, 3], [-11, 3]].map(([x, y]) => new THREE.Vector2(x, y)));
  const hull = (depth, color, y) => { const m = put(ship, new THREE.ExtrudeGeometry(hullShape, { depth, bevelEnabled: false }), mat(color), 0, y, 0); m.rotation.x = -Math.PI / 2; return m; };
  hull(0.9, C.pink, -1.7); hull(1.9, C.deep, -0.8); hull(0.25, C.soft, 1.05);
  const deck = [];
  for (const [xi, x] of [-3.4, 0.8, 5].entries()) for (const [zi, z] of [-1.75, 0, 1.75].entries()) for (let l = 0; l < 3; l++) {
    if (l === 2 && (x === 5 || (xi + zi) % 2)) continue;
    deck.push([x, 2.15 + l * 1.72, z, tones[(xi * 2 + zi + l * 3) % tones.length]]);
  }
  many(ship, cargo, deck);
  box(ship, 2.6, 5.4, 5, C.white, -8.6, 4, 0, 0.12); box(ship, 2.8, 0.7, 5.6, C.deep, -8.5, 5.6, 0); box(ship, 1.1, 2, 1.1, C.pink, -9.2, 7.6, 0, 0.1);

  // Muelle, patio y grúa
  put(scene, new THREE.BoxGeometry(140, 3, 80), mat(C.land), 70, -1.5, -8, false);
  box(scene, 0.8, 0.35, 80, C.soft, 0.4, 0.12, -8);
  put(scene, new THREE.PlaneGeometry(140, 4.6), mat(C.road), 71, 0.02, 0, false).rotation.x = -Math.PI / 2;
  const dashes = many(scene, new THREE.BoxGeometry(1.4, 0.03, 0.16), Array.from({ length: 40 }, () => [0, 0, 0, C.light]));
  dashes.castShadow = false;
  const yard = [];
  for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) for (let l = 0; l < 1 + ((c * 2 + r) % 3); l++) yard.push([9.5 + c * 4.3, 0.85 + l * 1.7, -6 - r * 2.2, tones[(c + r * 2 + l) % tones.length]]);
  many(scene, cargo, yard);

  const crane = group();
  for (const x of [1.6, 7.6]) for (const z of [-3.4, 3.4]) box(crane, 0.55, 11, 0.55, C.soft, x, 5.5, z);
  for (const z of [-3.4, 3.4]) { box(crane, 6.4, 0.45, 0.45, C.soft, 4.6, 4.6, z); box(crane, 6.4, 0.45, 0.45, C.soft, 4.6, 10.6, z); }
  for (const x of [1.6, 7.6]) box(crane, 0.45, 0.45, 7, C.soft, x, 10.6, 0);
  for (const z of [-0.8, 0.8]) box(crane, 25, 0.5, 0.35, C.white, -2.5, 11.3, z);
  box(crane, 2.4, 1.6, 2.4, C.pink, 8.4, 12.2, 0, 0.12);
  box(crane, 0.4, 4.2, 0.4, C.soft, 2.4, 13.4, 0);
  for (const [x, len, a] of [[-4.6, 14.6, 0.26], [5.4, 7.2, -0.6]]) { const s = box(crane, len, 0.14, 0.14, C.light, x, 13.5, 0); s.rotation.z = a; }
  const trolley = group(); box(trolley, 1.6, 0.5, 2.2, C.deep, 0, 10.9, 0);
  const cables = [-0.9, 0.9].map((x) => box(trolley, 0.06, 1, 0.06, C.white, x, 0, 0));
  const spreader = box(trolley, 3.6, 0.24, 1.3, C.deep, 0, 0, 0);

  // Camión
  const truck = group();
  box(truck, 5.2, 0.28, 1.6, C.deep, -0.1, 0.94, 0);
  box(truck, 1.7, 2.1, 1.75, C.white, 3.55, 1.75, 0, 0.16); box(truck, 0.12, 0.75, 1.45, C.road, 4.4, 2.15, 0); box(truck, 0.8, 0.6, 1.79, C.road, 3.85, 2.15, 0);
  box(truck, 0.5, 0.5, 1.75, C.pink, 4.35, 0.95, 0, 0.08);
  for (const z of [-0.6, 0.6]) put(truck, new THREE.BoxGeometry(0.08, 0.2, 0.3), mat(C.warm, 1.2), 4.63, 1, z, false);
  const tyre = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 20); tyre.rotateX(Math.PI / 2);
  const wheels = [];
  for (const x of [-2.1, -1.1, 2.3, 3.8]) for (const z of [-0.75, 0.75]) { const w = put(truck, tyre, mat(0x1f0a4d), x, 0.46, z); box(w, 0.34, 0.12, 0.36, C.light, 0, 0, 0); wheels.push(w); }

  // Aduana: techo, semáforo y barrera
  const customs = group(); customs.position.x = 27.5;
  for (const x of [-1.6, 1.6]) for (const z of [-3.6, 3.6]) box(customs, 0.5, 5, 0.5, C.soft, x, 2.5, z);
  box(customs, 5, 0.9, 9, C.white, 0, 5.4, 0, 0.12); box(customs, 5.1, 0.2, 9.1, C.pink, 0, 4.9, 0);
  const front = label(sign, 3.6, 0.8, '#3b0f80', '#ffffff'); front.position.set(0, 5.45, 4.53); customs.add(front);
  const side = label(sign, 6, 0.8, '#3b0f80', '#ffffff'); side.position.set(2.53, 5.45, 0); side.rotation.y = Math.PI / 2; customs.add(side);
  box(customs, 2.2, 2.6, 1.6, C.mid, 0, 1.3, -4.6, 0.1); 
  box(customs, 0.25, 3.4, 0.25, C.deep, -2.6, 1.7, 3); box(customs, 0.8, 1.9, 0.8, C.deep, -2.6, 3.9, 3, 0.12);
  const lampMat = (color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1 });
  const red = lampMat(C.red); const green = lampMat(C.green);
  const bulb = new THREE.SphereGeometry(0.33, 20, 14);
  for (const [dx, dz] of [[0, 0.32], [0.32, 0]]) { put(customs, bulb, red, -2.6 + dx, 4.35, 3 + dz, false); put(customs, bulb, green, -2.6 + dx, 3.45, 3 + dz, false); }
  const arm = group(customs); arm.position.set(-1.6, 1.3, 2.6);
  for (let i = 0; i < 6; i++) box(arm, 0.16, 0.24, 0.9, i % 2 ? C.white : C.red, 0, 0, -0.45 - i * 0.9);

  // Carretera: árboles que pasan y cerros
  const trunk = new THREE.CylinderGeometry(0.14, 0.18, 0.9, 8);
  const crown = new THREE.ConeGeometry(0.95, 2.4, 7);
  const trees = Array.from({ length: 22 }, (_, i) => {
    const g = group(); const back = i % 4 !== 0;
    put(g, trunk, mat(C.deep), 0, 0.45, 0); put(g, crown, mat(i % 3 ? 0xa78bfa : C.pink), 0, 1.9, 0);
    g.position.z = back ? -4.6 - ((i * 5) % 7) : 4 + (i % 3) * 0.5;
    return { g, x: i * 1.27, size: back ? 0.8 + (i % 4) * 0.18 : 0.42 };
  });
  for (const [x, r] of [[34, 9], [46, 12], [59, 8]]) { const m = put(scene, new THREE.SphereGeometry(r, 28, 16), mat(0x6528c9), x, -r * 0.35, -24, false); m.scale.z = 0.5; }

  // Planta
  const plant = group(); plant.position.set(70, 0, -8);
  box(plant, 18, 6.4, 8, C.white, 0, 3.2, 0, 0.12); box(plant, 18.3, 0.8, 8.3, C.pink, 0, 6.2, 0, 0.1);
  for (let i = 0; i < 3; i++) { const t = box(plant, 5.4, 1.7, 7, C.mid, -6 + i * 6, 7.2, 0); t.rotation.z = 0.16; }
  const shutters = [-6, 0, 6].map((x) => {
    put(plant, new THREE.PlaneGeometry(3.8, 3.7), mat(C.warm, 0.9), x, 1.9, 4.03, false);
    const s = group(plant); s.position.set(x, 3.8, 4.1);
    for (let i = 0; i < 5; i++) box(s, 3.9, 0.7, 0.08, i % 2 ? C.mid : 0x7c3aed, 0, -0.38 - i * 0.75, 0);
    return s;
  });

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
    const hang = s.box.on === 'crane' ? span(u, 1.2, 1.5) * (1 - span(u, 2.25, 2.4)) : 0;
    hero.rotation.set(Math.sin(time * 1.3) * 0.025 * hang, Math.sin(time * 0.7) * 0.12 * hang, 0);

    trolley.position.x = s.trolley;
    const grab = s.box.on === 'crane' ? hero.position.y + 0.98 : u < 1.15 ? lerp(9.4, hero.position.y + 0.98, span(u, 0.95, 1.15)) : lerp(2.93, 9.4, span(u, 2.45, 2.7));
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
