import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Piezas para armar modelos de bloques. `bake` junta las fijas por material para dibujar mucho con poco. */
export function createKit(scene) {
  const mats = new Map();
  const mat = (color, { glow = 0, rough = 0.6, metal = 0 } = {}) => {
    const k = [color, glow, rough, metal].join();
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, emissive: glow ? color : 0, emissiveIntensity: glow }));
    return mats.get(k);
  };
  const put = (parent, geo, material, x, y, z, shadow = true) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (parent, w, h, d, color, x, y, z, r = 0, opts) =>
    put(parent, r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), mat(color, opts), x, y, z);
  /** Cilindro; `axis` es hacia dónde apunta. */
  const tube = (parent, r, len, color, x, y, z, axis = 'y', opts, r2 = r) => {
    const g = new THREE.CylinderGeometry(r2, r, len, 14);
    if (axis === 'x') g.rotateZ(Math.PI / 2);
    if (axis === 'z') g.rotateX(Math.PI / 2);
    return put(parent, g, mat(color, opts), x, y, z);
  };
  const ball = (parent, r, color, x, y, z, opts) => put(parent, new THREE.SphereGeometry(r, 16, 12), mat(color, opts), x, y, z);
  /** Barra entre dos puntos. */
  const beam = (parent, a, b, size, color) => {
    const A = new THREE.Vector3(...a); const B = new THREE.Vector3(...b);
    const m = put(parent, new THREE.BoxGeometry(size, size, A.distanceTo(B)), mat(color), 0, 0, 0);
    m.position.copy(A).lerp(B, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), B.sub(A).normalize());
    return m;
  };
  /** Barandal: postes y dos pasamanos a lo largo de una línea. */
  const rail = (parent, a, b, color, height = 0.55, gap = 1) => {
    const A = new THREE.Vector3(...a); const B = new THREE.Vector3(...b);
    const n = Math.max(1, Math.round(A.distanceTo(B) / gap));
    for (let i = 0; i <= n; i++) { const p = A.clone().lerp(B, i / n); box(parent, 0.05, height, 0.05, color, p.x, p.y + height / 2, p.z); }
    for (const k of [1, 0.55]) beam(parent, [a[0], a[1] + height * k, a[2]], [b[0], b[1] + height * k, b[2]], 0.05, color);
  };
  const group = (parent = scene) => { const g = new THREE.Group(); parent.add(g); return g; };
  /** Grupo o pieza que se mueve por su cuenta: bake no lo junta. */
  const live = (o) => { o.userData.live = true; return o; };

  const label = (text, w, h, ink, paper) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = Math.round((512 * h) / w);
    const g = c.getContext('2d');
    g.fillStyle = paper; g.fillRect(0, 0, c.width, c.height);
    let size = c.height * 0.72;
    do { g.font = `${size}px "Lilita One", "Trebuchet MS", sans-serif`; size -= 2; } while (g.measureText(text).width > 480);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, c.height / 2);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.7 }));
  };

  /** Muchas piezas iguales en una sola llamada de dibujo: [x, y, z, color]. */
  const many = (parent, geo, items) => {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.65, vertexColors: Boolean(geo.attributes.color) }), items.length);
    const o = new THREE.Object3D(); const col = new THREE.Color();
    items.forEach(([x, y, z, color], i) => { o.position.set(x, y, z); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col.set(color)); });
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    parent.add(m);
    return m;
  };

  const plain = (geo) => { const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.deleteAttribute('uv'); return g; };

  /** Contenedor con marco, costillas, puertas y esquineros. El tono de cada parte va en los vértices. */
  const container = (L = 4, H = 1.7, D = 1.7) => {
    const parts = [];
    const add = (w, h, d, x, y, z, tone) => {
      const g = plain(new THREE.BoxGeometry(w, h, d)); g.translate(x, y, z);
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(tone), 3));
      parts.push(g);
    };
    add(L - 0.1, H - 0.1, D - 0.1, 0, 0, 0, 0.82);
    const n = Math.round(L / 0.3);
    for (let i = 0; i < n; i++) { const x = -L / 2 + 0.24 + (i * (L - 0.48)) / (n - 1); for (const s of [-1, 1]) add(0.13, H - 0.3, 0.06, x, 0, s * (D / 2 - 0.045), 1); add(0.13, 0.05, D - 0.3, x, H / 2 - 0.045, 0, 1); }
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      add(0.13, H, 0.13, x * (L / 2 - 0.065), 0, z * (D / 2 - 0.065), 0.68);
      for (const y of [-1, 1]) add(0.2, 0.15, 0.2, x * (L / 2 - 0.09), y * (H / 2 - 0.07), z * (D / 2 - 0.09), 0.5);
    }
    for (const y of [-1, 1]) for (const s of [-1, 1]) { add(L, 0.12, 0.11, 0, y * (H / 2 - 0.06), s * (D / 2 - 0.055), 0.68); add(0.11, 0.12, D, s * (L / 2 - 0.055), y * (H / 2 - 0.06), 0, 0.68); }
    // Puertas: dos hojas, cuatro barras y sus manijas
    for (const z of [-0.39, 0.39]) add(0.05, H - 0.28, 0.7, L / 2 - 0.03, 0, z, 0.95);
    for (const z of [-0.58, -0.2, 0.2, 0.58]) { add(0.06, H - 0.2, 0.045, L / 2, 0, z, 1.25); add(0.07, 0.05, 0.2, L / 2 + 0.01, -0.22, z, 0.5); }
    return mergeGeometries(parts);
  };

  /** Junta en una malla por material todo lo fijo de un grupo. */
  const bake = (root) => {
    root.updateWorldMatrix(true, true);
    const inverse = root.matrixWorld.clone().invert();
    const by = new Map(); const gone = [];
    (function walk(o) {
      for (const c of o.children) {
        if (c.userData.live) continue;
        if (c.isMesh && !c.isInstancedMesh && !c.material.map && [...mats.values()].includes(c.material)) {
          const g = plain(c.geometry); g.applyMatrix4(inverse.clone().multiply(c.matrixWorld));
          const k = `${c.material.uuid}:${c.castShadow}`;
          if (!by.has(k)) by.set(k, { material: c.material, shadow: c.castShadow, geos: [] });
          by.get(k).geos.push(g); gone.push(c);
        }
        walk(c);
      }
    })(root);
    for (const c of gone) { c.parent.remove(c); c.geometry.dispose(); }
    for (const { material, shadow, geos } of by.values()) { put(root, mergeGeometries(geos), material, 0, 0, 0, shadow); geos.forEach((g) => g.dispose()); }
    return root;
  };

  return { mat, put, box, tube, ball, beam, rail, group, live, label, many, container, bake };
}
