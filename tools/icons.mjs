// Iconos de los proyectos: public/assets/icons/<id>.svg. Uso: node tools/icons.mjs
// Misma retícula para todos: 64 × 64, fondo del color de la app, figura blanca y un acento que dice qué hace.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = '#fff'; const Y = '#ffc53d'; const G = '#4ade80'; const R = '#ff6b6b'; const B = '#7cc7ff'; const O = '#ff9f5a'; const P = '#ffb3cf'; const V = '#c4b5fd';
const r = (x, y, w, h, c, q = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`;
const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const f = (d, q) => `<path d="${d}" fill="${q}"/>`;
const s = (d, q, w = 4) => `<path d="${d}" fill="none" stroke="${q}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const o = (x, y, q, k, w = 4, fill = 'none') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${fill}" stroke="${k}" stroke-width="${w}"/>`;

const sheet = (x, y, w, h) => f(`M${x + 3} ${y}h${w - 13}l10 10v${h - 13}a3 3 0 0 1-3 3H${x + 3}a3 3 0 0 1-3-3V${y + 3}a3 3 0 0 1 3-3z`, W);
const coin = (x, y, q, bg) => o(x, y, q, bg, 3, Y) + s(`M${x + q * 0.32} ${y - q * 0.32}c-${q * 0.2}-${q * 0.3}-${q * 0.7}-${q * 0.2}-${q * 0.68} ${q * 0.08}c0 ${q * 0.35} ${q * 0.72} ${q * 0.15} ${q * 0.72} ${q * 0.5}c0 ${q * 0.3}-${q * 0.55} ${q * 0.36}-${q * 0.75} ${q * 0.02}M${x} ${y - q * 0.62}v${q * 1.24}`, bg, 2.4);
const percent = (x, y, k, q, w = 3.4) => s(`M${x + k} ${y - k}L${x - k} ${y + k}`, q, w) + c(x - k * 0.75, y - k * 0.75, k * 0.45, q) + c(x + k * 0.75, y + k * 0.75, k * 0.45, q);
const lens = (x, y, q, k, bg) => s(`M${x + q * 0.75} ${y + q * 0.75}l${q * 0.8} ${q * 0.8}`, bg, 9) + o(x, y, q, bg, 8, bg) + s(`M${x + q * 0.8} ${y + q * 0.8}l${q * 0.75} ${q * 0.75}`, k, 5) + o(x, y, q, k, 4);
const check = (x, y, q, bg, fill = G) => o(x, y, q, bg, 3, fill) + s(`M${x - q * 0.42} ${y + q * 0.02}l${q * 0.32} ${q * 0.34}l${q * 0.56}-${q * 0.66}`, bg, 3.6);
const cargo = (x, y, w, h, q, ink) => r(x, y, w, h, q, 2.5) + s(Array.from({ length: Math.floor(w / 7) - 1 }, (_, i) => `M${x + (w / Math.floor(w / 7)) * (i + 1)} ${y + 4}v${h - 8}`).join(''), ink, 2.2);
const page = (bg, top) => r(11, 14, 42, 38, W, 5) + f('M16 14h32a5 5 0 0 1 5 5v7H11v-7a5 5 0 0 1 5-5z', top) + s('M22 10v8M42 10v8', W, 5) + s('M22 10v8M42 10v8', bg, 1.6);
const db = (x, y, w, h, q, ink) => f(`M${x} ${y + 4}v${h - 8}c0 6 ${w} 6 ${w} 0V${y + 4}z`, q) + `<ellipse cx="${x + w / 2}" cy="${y + 4}" rx="${w / 2}" ry="4" fill="${q}" stroke="${ink}" stroke-width="2"/>` + s(`M${x + 1} ${y + h / 2}c1 4 ${w - 3} 4 ${w - 2} 0`, ink, 2);

export const ICONS = {
  // Aduanas
  'plataforma-aduanera': ['#4c1d95', (b) => r(9, 12, 46, 40, W, 5) + f('M14 12h36a5 5 0 0 1 5 5v5H9v-5a5 5 0 0 1 5-5z', V) + c(15, 17, 1.8, b) + c(21, 17, 1.8, b) + cargo(16, 28, 32, 17, '#f47fb0', '#8a1f56')],
  maniobra: ['#0c4a6e', (b) => s('M32 8v11', W, 4) + s('M32 19L13 31M32 19l19 12', W, 3) + cargo(10, 31, 44, 23, W, b) + check(48, 50, 9, b)],
  fraccion: ['#0f766e', (b) => f('M11 14a4 4 0 0 1 4-4h17a5 5 0 0 1 3.5 1.500l17 17a4 4 0 0 1 0 6L35 52a4 4 0 0 1-6 0L12.5 35.500A5 5 0 0 1 11 32z', W) + c(20, 19, 3.6, b) + s('M27 24l12 12M22 30l10 10', b, 3) + lens(43, 42, 8, Y, b)],
  glosa: ['#1f4d46', (b) => sheet(12, 9, 34, 46) + s('M19 24h16M19 31h20M19 45h12', '#9db8b3', 3.4) + s('M19 38h17', R, 3.8) + lens(43, 41, 8, Y, b)],
  bahia: ['#17365d', () => r(14, 12, 11, 9, B, 1.5) + r(26.5, 12, 11, 9, B, 1.5) + r(14, 22.5, 11, 9, W, 1.5) + r(26.5, 22.5, 11, 9, O, 1.5) + r(39, 22.5, 11, 9, W, 1.5) + f('M8 35h48l-6 14a5 5 0 0 1-4.6 3H18.6a5 5 0 0 1-4.6-3z', W)],
  clavija: ['#2447c5', (b) => s('M8 24h12v-6h10v28H20v-6H8', W, 5) + r(38, 18, 16, 28, W, 1.5) + s('M30 26h8M30 38h8', Y, 5) + s('M42 32l4 4 6-8', b, 4)],
  cerrojo: ['#123c36', (b) => s('M21 31v-9a11 11 0 0 1 21-4', W, 6) + r(13, 30, 38, 25, Y, 5) + c(32, 40, 4, b) + s('M32 41v7', b, 4)],
  muda: ['#2c2568', () => s('M9 21h20c12 0 4 22 16 22h10', '#8f86d1', 5) + s('M9 43h16c13 0 7-22 19-22h8', Y, 7) + s('M43 10l12 11-12 11', Y, 7)],
  porte: ['#155e75', (b) => r(7, 18, 31, 24, W, 3) + f('M40 25h8a4 4 0 0 1 3.4 2L56 34v8H40z', Y) + f('M44 29h4l3.5 6H44z', b) + r(7, 40, 49, 4, W, 1) + o(18, 45, 5, b, 3, W) + o(46, 45, 5, b, 3, W) + s('M15 30l5 5 9-10', '#16a34a', 4)],
  origen: ['#1f5c4b', (b) => o(28, 34, 19, W, 4) + s('M9 34h38M28 15c-11 11-11 27 0 38M28 15c11 11 11 27 0 38', W, 3) + `<path d="M45 8a11 11 0 0 1 11 11c0 8-11 17-11 17S34 27 34 19A11 11 0 0 1 45 8z" fill="${Y}" stroke="${b}" stroke-width="3"/>` + c(45, 19, 4, b)],
  costeo: ['#0b6463', (b) => f('M28 10l19 9.500v20L28 50 9 39.500v-20z', W) + s('M9.5 20L28 29.5 46.5 20M28 29.500V49', b, 3) + f('M16 16l19 9.500v7l5-2.5v-7L21 13.5z', O) + coin(45, 43, 11, b)],
  retorno: ['#8a3b12', (b) => s('M50 27A20 20 0 1 0 51 38', W, 5) + f('M54 14v16H39z', W) + r(22, 24, 20, 17, Y, 2) + s('M22 31h20M32 24v7', b, 2.8)],
  demora: ['#3f3a99', (b) => cargo(8, 32, 44, 20, O, '#8a3b12') + o(43, 22, 12, b, 4, W) + s('M43 15v7l5 3', b, 3.6)],
  estiba: ['#c4512a', (b) => s('M10 12v40h44V12', W, 4.5) + r(15, 33, 16, 15, Y) + r(33, 33, 16, 15, W) + r(15, 20, 11, 11, W) + r(28, 17, 21, 14, '#7ee0d3') + s('M23 33v5M41 33v5M38 17v5', b, 2.6)],
  arancel: ['#1d4ed8', (b) => sheet(12, 9, 34, 46) + s('M19 24h14M19 31h18M19 38h9', '#a9bdf0', 3.4) + o(43, 42, 12, b, 3, Y) + percent(43, 42, 5, b)],
  // Finanzas
  ruta: ['#0a5c36', (b) => ['stroke="#fff" stroke-width="7"', `stroke="${b}" stroke-width="1.200" stroke-dasharray="3 2.600"`].map((t) => `<path d="M18 48V35a8 8 0 0 1 8-8h11a8 8 0 0 0 8-8v-3" fill="none" ${t}/>`).join('') + '<circle cx="18" cy="48" r="6" fill="#ffc629"/><circle cx="45" cy="17" r="9" fill="#ffc629"/><path d="M41 17l3 3.200 5.500-6.200" fill="none" stroke="#063d24" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
  arqueo: ['#17305c', () => '<path d="M12 19h40M32 19v24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M15 29h10M15 37h7M39 29h10M42 37h7" stroke="#9fb6de" stroke-width="4" stroke-linecap="round"/><path d="M14 48h36M14 54h36" stroke="#ff6b5e" stroke-width="3" stroke-linecap="round"/>'],
  puja: ['#8f1330', () => '<g transform="scale(1.3333)"><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 20 11-11 7 7-11 11z"/><path d="m27 21 11 13"/><path d="M9 39h17" stroke="#ffc65c"/></g></g>'],
  tramite: ['#2b2e83', () => '<path d="M14 20h13v24h13" fill="none" stroke="#9fa3ec" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="20" r="6" fill="#fff"/><circle cx="27" cy="32" r="6" fill="#fff"/><path d="m40 44 5 5 10-12" fill="none" stroke="#f4b63f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],
  taller: ['#123c43', () => '<path d="M41 13a11 11 0 0 0-10.500 14.500L14.500 43.500a4.500 4.500 0 0 0 6.400 6.400L36.800 34A11 11 0 0 0 51 20.500l-6.500 6.500-6-1.500-1.500-6L43.500 13A11 11 0 0 0 41 13z" fill="#ffb27a"/><circle cx="18" cy="46.500" r="1.900" fill="#123c43"/>'],
  folio: ['#1f5c46', (b) => f('M13 9h32v44l-5.3-4-5.3 4-5.4-4-5.3 4-5.4-4L13 53z', W) + s('M20 19h18M20 26h18M20 33h8', '#9dbfb1', 3.4) + f('M39 44l-3 13 7-3.5 7 3.5-3-13z', O) + check(43, 40, 10, b, Y)],
  buzon: ['#1d4e9e', () => '<path d="M20 11h24v17H20z" fill="#fff"/><path d="M25 17h14M25 22h9" stroke="#1d4e9e" stroke-width="2.6" stroke-linecap="round"/><rect x="11" y="26" width="42" height="27" rx="5" fill="#f2b8ae"/><path d="M11 31a5 5 0 0 1 5-5h32a5 5 0 0 1 5 5v3H11z" fill="#d6402f"/><path d="M18 30h28" stroke="#7d1d13" stroke-width="3.4" stroke-linecap="round"/><path d="M25 43.500l5 5 10-10" fill="none" stroke="#1d4e9e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
  turno: ['#7a3e12', (b) => page(b, O) + r(16, 31, 9, 7, '#e6d5c5') + r(28, 31, 9, 7, '#16a34a') + r(40, 31, 8, 7, '#e6d5c5') + r(16, 41, 9, 7, '#e6d5c5') + r(28, 41, 9, 7, '#e6d5c5') + r(40, 41, 8, 7, '#e6d5c5') + s('M30 34.500l2 2 3.5-4', W, 2.2)],
  concilia: ['#4b3a8f', (b) => r(8, 12, 22, 40, W, 4) + r(34, 12, 22, 40, Y, 4) + s('M13 20h12M13 44h8', '#a79bd6', 3.2) + s('M39 20h12M39 44h8', '#a8740a', 3.2) + o(32, 32, 10, b, 3.5, W) + s('M27.5 29.500h9M27.5 34.500h9', b, 3.4)],
  activo: ['#1d5e4a', (b) => f('M9 53V31l12-8v8l12-8v8l12-8v30z', W) + r(15, 38, 6, 6, b, 1) + r(25, 38, 6, 6, b, 1) + r(35, 38, 6, 6, b, 1) + s('M12 11c14 0 26 3 38 17', Y, 4.5) + f('M55 34l-12.5-3.5L52 21z', Y)],
  tasa: ['#5b2a6e', (b) => r(7, 14, 44, 30, W, 5) + r(7, 21, 44, 7, V, 0) + s('M14 36h12', '#b89cc6', 3.6) + o(44, 42, 12.5, b, 3, Y) + percent(44, 42, 5, b)],
  anual: ['#1f4f8f', (b) => page(b, B) + s('M18 34h12M18 42h8', '#a5bddb', 3.6) + coin(43, 42, 12, b)],
  quincena: ['#047857', (b) => r(16, 14, 40, 24, '#a7f3d0', 4) + `<rect x="8" y="22" width="42" height="27" rx="4" fill="${W}" stroke="${b}" stroke-width="3"/>` + coin(29, 35.5, 9, b) + c(14.5, 35.5, 2.2, b) + c(43.5, 35.5, 2.2, b)],
  finiquito: ['#8c2f4b', (b) => s('M24 20v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5', W, 4.5) + r(8, 20, 48, 31, W, 5) + r(8, 32, 48, 3.5, b, 0) + coin(32, 36, 11, b)],
  habil: ['#c2410c', (b) => page(b, Y) + [0, 1, 2, 3].map((i) => r(16 + i * 8.5, 31, 6, 6, i === 3 ? R : '#f1c9b4', 1.5) + r(16 + i * 8.5, 41, 6, 6, i === 1 ? '#16a34a' : '#f1c9b4', 1.5)).join('')],
  anaquel: ['#b8430f', (b) => s('M11 10v44M53 10v44', W, 4.5) + s('M11 30h42M11 50h42', W, 4.5) + r(17, 15, 12, 12, Y) + r(32, 18, 14, 9, '#7ee0d3') + r(17, 38, 15, 9, P) + r(35, 34, 12, 13, W) + s('M23 15v4M41 34v4', b, 2.4)],
  // Educación
  palomita: ['#1d4ed8', (b) => r(8, 11, 44, 36, W, 5) + f('M13 11h34a5 5 0 0 1 5 5v4H8v-4a5 5 0 0 1 5-5z', B) + s('M16 28l6 5-6 5M27 39h8', b, 4) + check(45, 44, 11.5, b)],
  campana: ['#0f766e', (b) => c(32, 50, 5.5, Y) + f('M32 11c-9 0-15 6.5-15 15.500V37l-5 8h40l-5-8V26.500C47 17.5 41 11 32 11z', W) + s('M32 11V8', W, 5) + s('M9 25c0-5 2-9 5-12M55 25c0-5-2-9-5-12', Y, 4) + s('M32 21v9l6 3.5', b, 3.6)],
  'agenda-docente': ['#7c3aed', (b) => r(14, 9, 38, 46, W, 5) + r(14, 9, 9, 46, V, 4) + s('M10 18h8M10 27h8M10 36h8M10 45h8', Y, 3.6) + s('M29 19h16M29 26h10', '#b9a3ea', 3.6) + o(40, 41, 10, b, 3.4, W) + s('M40 35v6l4 2.5', b, 3)],
  traza: ['#be185d', (b) => r(10, 38, 9, 14, W) + r(22, 24, 9, 28, Y) + r(34, 32, 9, 20, Y) + r(46, 17, 9, 35, W) + s('M27 16c2-6 10-6 12 0', W, 3.6) + f('M43.5 14l-3 8-6-5z', W)],
  tronco: ['#2e1065', (b) => s('M26 54V12', W, 5) + s('M26 42c0-9 18-7 18-18', G, 5) + c(26, 12, 5.5, W) + c(26, 28, 5.5, W) + c(26, 50, 5.5, W) + c(44, 21, 6, G) + f('M52 8c1 7-3 11-9 11 0-7 3-11 9-11z', G)],
  chispa: ['#1e1b4b', (b) => s('M7 24h12M7 40h12M46 32h5', W, 4) + f('M17 14h13a18 18 0 0 1 0 36H17z', W) + `<path d="M36 17L23 35h8l-3 13 14-19h-8z" fill="${Y}" stroke="${b}" stroke-width="2.5" stroke-linejoin="round"/>` + c(54, 32, 4.5, Y)],
  pupitre: ['#2b2f8f', (b) => c(32, 15, 6.5, Y) + f('M20 32c0-7 5-10 12-10s12 3 12 10z', Y) + r(8, 31, 48, 6.5, W, 2.5) + s('M14 38v15M50 38v15', W, 4.5) + r(20, 38, 24, 7, B, 1.5)],
  gis: ['#1f3b35', (b) => r(7, 11, 50, 36, '#c98a4b', 4) + r(11, 15, 42, 28, '#2f6154', 2) + s('M17 35c4-12 9-14 13-6s8 5 11-6', W, 3.6) + `<rect x="42" y="25" width="7.5" height="21" rx="2.5" transform="rotate(-38 46 35)" fill="${P}" stroke="${b}" stroke-width="2"/>` + r(20, 50, 24, 4, '#c98a4b', 2)],
  // Programadores
  dique: ['#12343b', () => '<path d="M8 27c4-4 8-4 12 0s8 4 12 0v25H8z" fill="#3cc4c0"/><path d="M32 14h9l9 38H32z" fill="#e9e4d8"/><path d="M32 24h11.400M32 34h13.700M32 44h16" stroke="#b9b1a0" stroke-width="2.400"/><path d="M49 45h8" stroke="#3cc4c0" stroke-width="5" stroke-linecap="round"/>'],
  llave: ['#5b1a2e', () => '<circle cx="21" cy="32" r="11.500" fill="none" stroke="#f0c36a" stroke-width="7"/><path d="M33 32h23M45 32v11M53 32v8" fill="none" stroke="#f0c36a" stroke-width="6.500" stroke-linecap="round"/>'],
  ronda: ['#17352b', () => '<g transform="scale(1.3333)"><path d="M38 24a14 14 0 1 1-5-10.700" fill="none" stroke="#8fd0a8" stroke-width="4" stroke-linecap="round"/><path d="M34 6v8h-8" fill="none" stroke="#8fd0a8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="m18 24.500 4.500 4.500 8-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>'],
  lastre: ['#274357', () => '<path d="M20 20 32 9l12 11" fill="none" stroke="#ff6a13" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="31" r="6" fill="none" stroke="#fff" stroke-width="4"/><path d="M21 38h22l6 17H15z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'],
  vecindad: ['#171a3b', () => '<path d="M7 22l3-7h12l3 7v32H7z" fill="#e0558a"/><path d="M23.500 22l3-7h11l3 7v32h-17z" fill="#5583e8"/><path d="M39 22l3-7h12l3 7v32H39z" fill="#d99a2b"/><path d="M12 27h8v8h-8zM12 41h8v8h-8z" fill="#ffe9a8"/><path d="M28 27h8v8h-8zM28 41h8v8h-8zM44 27h8v8h-8zM44 41h8v8h-8z" fill="#171a3b"/>'],
  hilo: ['#2f2559', () => '<path d="M7 45c9 0 8-26 18-26s6 22 15 22 7-9 7-15" fill="none" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/><path d="M39 56 52 9" stroke="#fbf8f1" stroke-width="5" stroke-linecap="round"/><path d="m49.500 18 1.200-4.300" stroke="#2f2559" stroke-width="2.200" stroke-linecap="round"/>'],
  acuse: ['#0b4452', (b) => r(8, 13, 48, 38, '#ffb347', 4) + s('M17 21v22M25 21v22M39 21v22M47 21v22', b, 3) + s('M18 32l10 10 19-21', b, 12) + s('M18 32l10 10 19-21', W, 6)],
  atina: ['#2036c9', () => '<circle cx="27" cy="27" r="17" fill="none" stroke="#fff" stroke-width="6"/><path d="m40 40 14 14" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="27" cy="27" r="7" fill="#e5f53d"/>'],
  piezas: ['#ffc42e', () => '<path d="M11 11h19v19H11z" fill="#1b1a16"/><circle cx="43.500" cy="20.500" r="9.500" fill="#1b1a16"/><path d="M20.500 34 30 53H11z" fill="#1b1a16"/><path d="M34 34h19v19H34z" fill="none" stroke="#1b1a16" stroke-width="5"/>'],
  corte: ['#10291b', () => '<path d="M12 20h17M12 32h11M12 44h9M43 20h9M41 32h11M35 44h17" stroke="#9fd3b2" stroke-width="5" stroke-linecap="round"/><path d="M39 8 24 35h9l-6 21 17-28h-9z" fill="#ffd75e"/>'],
  trenza: ['#17163a', (b) => s('M19 8c0 16 26 14 26 30 0 9-7 12-13 18', '#3fc9bd', 10) + s('M45 8c0 16-26 14-26 30 0 9 7 12 13 18', b, 17) + s('M45 8c0 16-26 14-26 30 0 9 7 12 13 18', '#ff6f9f', 10)],
  marea: ['#06303a', () => s('M12 12h10M12 21h18M12 30h10', W, 5) + f('M4 43c7 0 7-7 14-7s7 7 14 7 7-7 14-7 7 7 14 7v3a14 14 0 0 1-14 14H18A14 14 0 0 1 4 46z', '#ff5a3c') + f('M4 51c7 0 7-5 14-5s7 5 14 5 7-5 14-5 7 5 14 5c-2 6-7 9-14 9H18c-7 0-12-3-14-9z', '#2cc0d0')],
  escarcha: ['#9c3320', () => '<circle cx="32" cy="32" r="24" fill="#fdfefe"/>' + f('M32 32V8a24 24 0 0 1 20.8 36z', '#a9cfe2') + s('M34 16l13 23M40 13v13l11 3M36 24h14', '#ffffff', 2.5) + s('M16 36a16 16 0 0 1 9-19', '#c42a1c', 4) + '<circle cx="32" cy="32" r="5" fill="#1d2429"/>'],
  cerca: ['#00573f', () => '<path d="M13 19l31-8 9 27-23 15-19-11z" fill="#1c6f55" stroke="#141414" stroke-width="7" stroke-linejoin="round"/><path d="M13 19l31-8 9 27-23 15-19-11z" fill="none" stroke="#f7c200" stroke-width="7" stroke-linejoin="round" stroke-dasharray="9 7"/><circle cx="32" cy="32" r="8" fill="#fff"/>'],
  rescate: ['#06303f', () => '<circle cx="32" cy="32" r="17" fill="none" stroke="#fff" stroke-width="12"/><circle cx="32" cy="32" r="17" fill="none" stroke="#ff5b1f" stroke-width="12" stroke-dasharray="13.35 13.35" stroke-dashoffset="6.7"/>'],
  rubrica: ['#2a1fa8', () => f('M23 9h27v40H23z', '#f7b7c8') + f('M13 15h27v41H13z', W) + s('M18 46c3-10 8-12 8-6s-6 6-3 1 7-6 9-3-1 4 5 1', '#2a1fa8', 3.4)],
  rastro: ['#a3311f', (b) => s('M32 19v8M32 27H17v7M32 27h15v7', W, 3.6) + r(23, 9, 18, 11, W, 3) + r(8, 33, 18, 11, W, 3) + `<rect x="36" y="31" width="22" height="22" rx="5" fill="${Y}"/>` + s('M47 36v6.500l4 2.5', b, 3.6)],
  pacto: ['#0b6660', (b) => s('M6 32h8M50 32h8', W, 4.5) + f('M14 20h9a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-9a8 8 0 0 1-5-7.500v-9A8 8 0 0 1 14 20z', W) + s('M27 27h7M27 37h7', W, 4) + f('M50 18h-9a3 3 0 0 0-3 3v22a3 3 0 0 0 3 3h9a8 8 0 0 0 6-8V26a8 8 0 0 0-6-8z', Y) + s('M43 27h4M43 37h4', b, 3.6)],
  esquema: ['#2b4c9b', (b) => r(8, 10, 24, 22, W, 3) + r(8, 10, 24, 7, B, 3) + s('M13 22h14M13 27h9', '#a9b9dd', 2.8) + r(32, 33, 24, 22, W, 3) + r(32, 33, 24, 7, Y, 3) + s('M37 45h14M37 50h9', '#a9b9dd', 2.8) + s('M36 21h6a4 4 0 0 1 4 4v4M20 36v6a4 4 0 0 0 4 4h4', W, 3.4)],
  migra: ['#0f6650', (b) => db(7, 11, 21, 26, W, b) + db(36, 27, 21, 26, Y, b) + s('M34 16h8a5 5 0 0 1 5 5', W, 3.8) + f('M47 27l-6-6h12z', W)],
  sonda: ['#1e3a5f', (b) => o(32, 32, 20, W, 3.5) + o(32, 32, 10, W, 3) + s('M32 32l15-15', Y, 4.5) + c(32, 32, 4, W) + c(21, 41, 3.5, G)],
  traspaso: ['#166534', (b) => r(7, 14, 22, 36, W, 4) + s('M7 26h22M7 38h22M18 14v36', b, 2.4) + s('M32 32h9M37 27l5 5-5 5', Y, 3.8) + db(43, 20, 15, 24, W, b)],
  tanda: ['#7c2d12', (b) => r(8, 13, 36, 9, W, 4) + r(8, 27, 36, 9, W, 4) + r(8, 41, 24, 9, W, 4) + check(46, 45, 11, b)],
  resguardo: ['#312e81', (b) => f('M32 8l20 8v14c0 13-9 22-20 26-11-4-20-13-20-26V16z', W) + r(22, 23, 9, 9, b, 2) + r(33, 23, 9, 9, b, 2) + r(22, 34, 9, 9, b, 2) + r(33, 34, 9, 9, Y, 2)],
  compuerta: ['#14532d', (b) => r(12, 12, 8, 40, W, 3) + r(44, 12, 8, 40, W, 3) + s('M24 32h16M34 25l7 7-7 7', Y, 4.5) + s('M20 20h24M20 44h24', W, 2.5)],
  lupa: ['#0e7c86', (b) => s('M41 41l11 11', Y, 7.5) + o(27, 27, 17, W, 5) + s('M23 21l-6 6 6 6M31 21l6 6-6 6', W, 4)],
  criba: ['#14532d', (b) => c(18, 13, 3.4, R) + c(28, 11, 3.4, Y) + c(38, 13, 3.4, R) + c(47, 11, 3.4, R) + f('M10 20h44L38 38v10l-12 6V38z', W) + s('M19 26h26M25 32h14', '#8ab39a', 2.6) + c(46, 50, 4.5, Y)],
  ramaje: ['#1b1b1f', (b) => s('M8 32h48', W, 4.5) + s('M14 32c6 0 6-15 13-15h16c6 0 5 15 11 15', '#f472a0', 4.5) + s('M20 32c6 0 6 15 13 15h20', G, 4.5) + c(14, 32, 5, W) + c(29, 17, 5, '#f472a0') + c(42, 17, 5, '#f472a0') + c(37, 47, 5, G) + c(52, 32, 5, W)],
  cotejo: ['#4338ca', (b) => r(8, 11, 22, 42, W, 4) + r(34, 11, 22, 42, W, 4) + s('M13 20h12M13 44h9M39 20h12M39 44h9', '#aaa5e6', 3.2) + r(8, 27, 22, 10, R, 0) + r(34, 27, 22, 10, G, 0) + s('M15 32h8M41 32h8M45 28.500v7', b, 3)],
  latido: ['#16181d', (b) => r(8, 12, 48, 33, W, 5) + r(12, 16, 40, 25, '#22262e', 2) + s('M16 29h7l4-8 6 15 4-9 2 2h9', G, 3.8) + s('M24 52h16M32 46v5', W, 4.5)],
  // Productividad
  balanza: ['#1c5f8f', (b) => s('M32 12v39M20 52h24M12 19h40', W, 4.5) + c(32, 11, 4, Y) + s('M14 20L7 36M14 20l7 16M50 20l-7 12M50 20l7 12', W, 2.6) + f('M4.5 35h19a9.5 9.5 0 0 1-19 0z', Y) + f('M40.5 31h19a9.5 9.5 0 0 1-19 0z', G)],
  sinnube: ['#1a1c1a', (b) => f('M20 38a11 11 0 0 1-1-22 14 14 0 0 1 27 3 9.5 9.5 0 0 1-1 19z', '#8f97a3') + `<path d="M24 25h13l8 8v19a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V28a3 3 0 0 1 3-3z" fill="${W}" stroke="${b}" stroke-width="3"/>` + s('M27 40h12M27 47h8', '#a5b0ae', 3.2) + s('M10 10l12 12M47 46l7 7', '#34d399', 5)],
  franja: ['#1b1c19', (b) => r(8, 14, 48, 8, '#6f726b', 4) + r(8, 28, 48, 8, '#6f726b', 4) + r(8, 42, 48, 8, '#6f726b', 4) + r(14, 14, 26, 8, W, 4) + r(22, 28, 28, 8, W, 4) + r(10, 42, 30, 8, W, 4) + `<rect x="25" y="8" width="13" height="48" rx="4" fill="#ff6a3d" opacity=".9"/>`],
  retrato: ['#1f2a37', (b) => c(23, 20, 9, W) + f('M8 52V46c0-9 6-14 15-14s15 5 15 14v6z', W) + r(42, 38, 6, 14, B) + r(50, 26, 6, 26, Y)],
  // Gráficos
  malla: ['#1b1b2f', (b) => f('M32 9l20 11.500v23L32 55 12 43.5v-23z', '#4a49a8') + s('M32 9l20 11.500v23L32 55 12 43.5v-23zM12 20.500L32 32l20-11.500M32 32v23M12 43.5L32 32l20 11.500M32 9v23', W, 2.4) + [[32, 9], [52, 20.5], [52, 43.5], [32, 55], [12, 43.5], [12, 20.5], [32, 32]].map(([x, y]) => c(x, y, 3.4, Y)).join('')],
  grano: ['#14161b', (b) => [[29, 9], [35, 16], [28, 22], [34, 29]].map(([x, y]) => r(x, y, 6, 6, Y, 0)).join('') + f('M8 54v-6h6v-6h6v-6h24v6h6v6h6v6z', '#e6b955') + r(8, 48, 12, 6, '#4f8fe6', 0) + r(14, 42, 6, 6, '#7cc7ff', 0) + r(44, 48, 12, 6, '#ff6a3d', 0) + r(44, 42, 6, 6, '#ff9f5a', 0)],
  'armero-blender': ['#c2570c', (b) => [0, 45, 90, 135].map((a) => `<rect x="27" y="7" width="10" height="50" rx="3" fill="${W}" transform="rotate(${a} 32 32)"/>`).join('') + c(32, 32, 18, W) + c(32, 32, 11.5, b) + s('M32 17v9M32 38v9M17 32h9M38 32h9', b, 3.4) + c(32, 32, 3.6, Y)],
  // Juegos
  'caza-de-monstruos': ['#14532d', (b) => f('M14 26L8 9l14 8zM50 26l6-17-14 8z', Y) + f('M32 13c13 0 21 8 21 21S44 55 32 55 11 47 11 34s8-21 21-21z', G) + f('M18 27l11 6a6 6 0 0 1-11-6zM46 27l-11 6a6 6 0 0 0 11-6z', b) + f('M19 41h26c-2 7-7 9-13 9s-11-2-13-9z', b) + f('M22 41h6l-3 5zM36 41h6l-3 5z', W)],
  'build-a-pipe': ['#0369a1', (b) => s('M14 20h16a14 14 0 0 1 14 14v3', W, 13) + s('M14 17h16a17 17 0 0 1 15 10', '#cfe6f5', 3) + r(8, 10, 7, 20, Y, 2) + r(34, 35, 20, 7, Y, 2) + f('M44 45c4 5 5.5 7 5.5 9a5.5 5.5 0 0 1-11 0c0-2 1.5-4 5.5-9z', B)],
  aguante: ['#0b0f1a', (b) => r(18, 15, 28, 30, '#8fce6a', 9) + r(24, 41, 16, 9, '#8fce6a', 2) + c(26, 29, 4.5, W) + c(38, 29, 4.5, b) + c(26, 29, 1.8, b) + s('M26 39h12M29 37v4M35 37v4', b, 2.4) + o(32, 32, 23, '#ff4d2e', 3.6) + s('M32 5v9M32 50v9M5 32h9M50 32h9', '#ff4d2e', 4)],
  'haunted-obby': ['#3b0764', (b) => s('M32 17c0-5 2-8 6-9', G, 4.5) + `<ellipse cx="19" cy="35" rx="11" ry="17" fill="#f9822b"/><ellipse cx="45" cy="35" rx="11" ry="17" fill="#f9822b"/><ellipse cx="32" cy="35" rx="13" ry="19" fill="#ffa04d"/>` + f('M17 33l5-8 6 8zM36 33l6-8 5 8z', b) + f('M15 40l5 3 4-3 4 3 4-3 4 3 4-3 4 3 5-3c-2 8-9 11-17 11s-15-3-17-11z', b)],
  'mecha-apex': ['#7f1d1d', (b) => s('M18 18L12 8M46 18l6-10', Y, 4) + f('M16 17h32l6 12-5 18-10 8H25l-10-8-5-18z', W) + f('M15 28h34l-3 9H36l-4-4-4 4H18z', b) + s('M21 32h6M37 32h6', '#5ff0ff', 3.4) + s('M27 46h10M28.5 51h7', b, 3)],
  'culto-del-juicio': ['#1c1917', (b) => f('M32 8c12 5 19 18 21 46H11C13 26 20 13 32 8z', '#a8323a') + f('M32 18c8 4 11 11 11 20 0 7-5 11-11 11s-11-4-11-11c0-9 3-16 11-20z', b) + c(27, 35, 2.8, Y) + c(37, 35, 2.8, Y) + s('M32 41v9M28.5 44h7', Y, 2.6)],
  peldano: ['#17191e', (b) => f('M8 54V44h12V34h12V24h12v30z', O) + s('M8 44h12V34h12V24h12', W, 4) + s('M50 54V11', W, 4) + f('M50 10l-13 5 13 5z', Y)],
  relieve: ['#1e3a5f', (b) => c(47, 17, 6, Y) + f('M5 47l18-27 11 15 6-8 19 20z', '#6fa84f') + f('M23 20l-6.5 9.8 5 3.2 4-3.5 4 2z', W) + f('M5 46h54v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z', '#4fb3d9')],
};

export const iconSvg = (id) => {
  const [bg, draw] = ICONS[id];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="${bg}"/>${draw(bg)}</svg>\n`;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public/assets/icons');
  mkdirSync(out, { recursive: true });
  for (const id of Object.keys(ICONS)) writeFileSync(resolve(out, `${id}.svg`), iconSvg(id));
  console.log(`${Object.keys(ICONS).length} iconos en ${out}`);
}
