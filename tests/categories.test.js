import { describe, test, expect } from 'vitest';
import { PROJECTS } from '../src/content/projects.js';
import { CATEGORIES, TECH_FILTERS, techIds } from '../src/content/categories.js';
import { projectsByCategory } from '../src/render/shared.js';
import { renderDeveloper } from '../src/render/developer.js';
import es from '../src/content/es.js';
import en from '../src/content/en.js';

const all = CATEGORIES.flatMap((c) => c.projects);

describe('proyectos por tema', () => {
  test('cada proyecto del portafolio está en exactamente una categoría', () => {
    for (const p of PROJECTS) expect(all.filter((id) => id === p.id), p.id).toHaveLength(1);
    expect(new Set(all).size).toBe(all.length);
  });

  test('cada categoría tiene título y descripción en los dos idiomas', () => {
    for (const c of CATEGORIES) for (const k of ['title', 'lead']) {
      expect(c[k].es).toBeTruthy();
      expect(c[k].en).toBeTruthy();
    }
  });

  test('cada proyecto entra en al menos un filtro de tecnología', () => {
    for (const p of PROJECTS) expect(techIds(p).length, p.id).toBeGreaterThan(0);
  });

  test('la vista de desarrollador muestra todos los proyectos agrupados, en el orden de las categorías', () => {
    const el = renderDeveloper('es');
    const ids = [...el.querySelectorAll('.category [data-project]')].map((n) => n.dataset.project);
    expect(ids).toEqual(all.filter((id) => PROJECTS.some((p) => p.id === id)));
    expect(el.querySelector('.category__title').textContent).toContain('Aduanas');
  });

  test('el filtro oculta lo que no usa esa tecnología y las categorías vacías', () => {
    const el = projectsByCategory('en');
    el.querySelector('[data-filter="python"]').click();
    const visibles = [...el.querySelectorAll('[data-project]:not([hidden])')].map((n) => n.dataset.project);
    expect(visibles.sort()).toEqual(PROJECTS.filter((p) => techIds(p).includes('python')).map((p) => p.id).sort());
    expect(el.querySelector('[data-category="juegos"]').hidden).toBe(true);
    expect(el.querySelector('[data-filter="python"]').getAttribute('aria-pressed')).toBe('true');
    expect(el.querySelector('[role="status"]').textContent).toBe(en['projects.filter.count'].replace('{n}', String(visibles.length)));

    el.querySelector('[data-filter="todas"]').click();
    expect(el.querySelectorAll('[data-project][hidden]')).toHaveLength(0);
    expect(TECH_FILTERS.length + 1).toBe(el.querySelectorAll('.filter').length);
  });

  test('los textos del filtro existen en los dos idiomas', () => {
    for (const k of ['projects.filter.label', 'projects.filter.all', 'projects.filter.count']) {
      expect(es[k]).toBeTruthy();
      expect(en[k]).toBeTruthy();
    }
  });
});
