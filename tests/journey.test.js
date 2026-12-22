import { describe, test, expect } from 'vitest';
import { JOURNEY } from '../src/content/journey.js';
import { CATEGORIES } from '../src/content/categories.js';
import { PROJECTS } from '../src/content/projects.js';
import { renderJourney } from '../src/render/journey.js';
import { renderDeveloper } from '../src/render/developer.js';
import { initJourney, progressAt, settle } from '../src/journey.js';
import { layout } from '../src/three/journeyScene.js';

const wrap = () => { const r = document.createElement('div'); r.append(renderJourney('es')); return r; };

describe('recorrido aduanal', () => {
  test('pasa por todos los proyectos de aduanas y los dos empleos', () => {
    const tools = JOURNEY.flatMap((s) => s.tools.map((x) => x.id));
    const aduanas = CATEGORIES.find((c) => c.id === 'aduanas').projects.filter((id) => id !== 'plataforma-aduanera' && PROJECTS.some((p) => p.id === id));
    expect([...tools].sort()).toEqual([...aduanas].sort());
    expect(JOURNEY.filter((s) => s.job)).toHaveLength(2);
  });

  test('está completo en los dos idiomas y sus enlaces internos existen', () => {
    for (const lang of ['es', 'en']) {
      const el = renderDeveloper(lang);
      expect(el.querySelectorAll('.tramo')).toHaveLength(6);
      expect(el.querySelector('.journey').textContent).not.toMatch(/journey\.|undefined/);
      for (const a of el.querySelectorAll('.journey a[href^="#"], .hero a[href^="#"]')) expect(el.querySelector(a.getAttribute('href')), a.getAttribute('href')).not.toBeNull();
    }
  });

  test('sin 3D o con movimiento reducido queda la cuadrícula con todo a la vista', () => {
    for (const o of [{ use3D: false, reduced: false }, { use3D: true, reduced: true }]) {
      const r = wrap();
      initJourney(r, o);
      expect(r.querySelector('.is-live')).toBeNull();
    }
  });

  test('si la escena no carga, vuelve a la cuadrícula', async () => {
    const r = wrap(); let cb;
    class IO { constructor(f) { cb = f; } observe() {} disconnect() {} }
    initJourney(r, { use3D: true, reduced: false, IO, load: () => Promise.reject(new Error('x')) });
    expect(r.querySelector('.is-live')).not.toBeNull();
    await cb([{ isIntersecting: true }]);
    expect(r.querySelector('.is-live')).toBeNull();
  });

  test('el avance sigue el centro de los tramos y se detiene en cada uno', () => {
    expect(progressAt([100, 300, 700], 50)).toBe(0);
    expect(progressAt([100, 300, 700], 500)).toBe(1.5);
    expect(progressAt([100, 300, 700], 900)).toBe(2);
    expect(settle(2.1)).toBe(2);
    expect(settle(2.9)).toBe(3);
  });

  test('el contenedor nunca da saltos al pasar de barco a grúa y de grúa a camión', () => {
    let prev = layout(0);
    for (let u = 0.001; u <= 5; u += 0.001) {
      const now = layout(u);
      expect(Math.hypot(now.box.x - prev.box.x, now.box.y - prev.box.y), `u=${u}`).toBeLessThan(0.25);
      expect(now.truck).toBeGreaterThanOrEqual(prev.truck);
      prev = now;
    }
    expect(layout(3).gate).toBe(0);
    expect(layout(3.2).gate).toBe(1);
    expect(layout(5).doors).toBe(1);
  });
});
