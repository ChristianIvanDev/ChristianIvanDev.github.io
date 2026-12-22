import { prefersReduced } from './motion.js';

const clamp = (n) => Math.min(1, Math.max(0, n));
export const smooth = (x) => { const c = clamp(x); return c * c * c * (c * (c * 6 - 15) + 10); };

/** En qué tramo va la lectura (con decimales): interpola entre los centros de los tramos. */
export function progressAt(centers, y) {
  if (y <= centers[0]) return 0;
  for (let i = 1; i < centers.length; i++) {
    if (y < centers[i]) return i - 1 + (y - centers[i - 1]) / (centers[i] - centers[i - 1]);
  }
  return centers.length - 1;
}

/** Se detiene en cada tramo para que dé tiempo de leer, y viaja en medio. */
export const settle = (p) => { const i = Math.floor(p); return i + smooth((p - i - 0.15) / 0.7); };

/**
 * Activa el recorrido 3D. Si no se puede (sin WebGL, movimiento reducido o falla la carga)
 * queda la cuadrícula de tarjetas, con todo el contenido.
 */
export function initJourney(root, { use3D, reduced = prefersReduced(), IO = window.IntersectionObserver, load = () => import('./three/journeyScene.js') } = {}) {
  const section = root.querySelector('.journey');
  if (!section || !use3D || reduced || typeof IO !== 'function') return { update() {}, dispose() {} };

  const canvas = section.querySelector('.journey__canvas');
  const steps = [...section.querySelectorAll('[data-step]')];
  const stops = [...section.querySelectorAll('[data-stop]')];
  const fill = section.querySelector('.route__fill');
  let scene = null;
  let dead = false;
  let active = -1;
  section.classList.add('is-live');

  const read = () => {
    const centers = steps.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
    return progressAt(centers, window.innerHeight / 2);
  };
  const paint = (p) => {
    fill.style.transform = `scaleY(${p / (steps.length - 1)})`;
    const now = Math.round(p);
    if (now === active) return;
    active = now;
    steps.forEach((s, i) => s.classList.toggle('is-active', i === now));
    stops.forEach((s, i) => {
      s.classList.toggle('is-past', i <= now);
      if (i === now) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    });
  };
  const onStop = (e) => {
    const a = e.target.closest('[data-stop]');
    if (!a) return;
    e.preventDefault();
    // Con teclado, sin desplazamiento animado
    steps[Number(a.dataset.stop)].scrollIntoView({ block: 'center', behavior: e.detail === 0 ? 'auto' : 'smooth' });
  };
  section.querySelector('.route').addEventListener('click', onStop);

  const io = new IO(async (entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    try {
      const mod = await load();
      if (dead) return;
      scene = mod.initJourneyScene(canvas, { read, paint, sign: section.dataset.sign, place: section.dataset.place });
      section.classList.add('is-ready');
    } catch (err) {
      console.warn('[3d] no se pudo iniciar el recorrido', err);
      section.classList.remove('is-live');
    }
  }, { rootMargin: '60% 0px' });
  io.observe(section);

  return {
    update() { scene?.update(); },
    dispose() { dead = true; io.disconnect(); scene?.dispose(); },
  };
}
