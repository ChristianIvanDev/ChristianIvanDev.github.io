import { describe, test, expect } from 'vitest';
import { PROJECTS } from '../src/content/projects.js';
import { CATEGORIES, TECH_FILTERS, techIds } from '../src/content/categories.js';
import { BEST, BEST_IDS } from '../src/content/best.js';
import { firstOnes, projectsByCategory, readyFirst } from '../src/render/shared.js';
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

  test('la vista de desarrollador muestra todos los proyectos agrupados, en el orden de las categorías y con lo terminado primero', () => {
    const el = renderDeveloper('es');
    const ids = [...el.querySelectorAll('.category [data-project]')].map((n) => n.dataset.project);
    expect(ids).toEqual(CATEGORIES.flatMap((c) =>
      readyFirst(c.projects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean)).map((p) => p.id)));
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
    expect(el.querySelectorAll('[data-project]:not([data-extra])[hidden]')).toHaveLength(0);
    expect(el.querySelectorAll('[data-extra]:not([hidden])')).toHaveLength(0);
    expect(TECH_FILTERS.length + 1).toBe(el.querySelectorAll('.filter').length);
  });

  test('cada tema enseña dos que no están en «Lo mejor», y el botón abre y cierra los demás', () => {
    const el = projectsByCategory('es');
    const cat = el.querySelector('[data-category="programadores"]');
    const ver = () => [...cat.querySelectorAll('[data-project]:not([hidden])')].map((n) => n.dataset.project);
    const todos = [...cat.querySelectorAll('[data-project]')].length;
    expect(ver()).toHaveLength(2);
    for (const id of ver()) expect(BEST_IDS).not.toContain(id);
    const boton = cat.querySelector('[data-more]');
    expect(boton.textContent).toBe(`Ver ${todos - 2} más`);
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    boton.click();
    expect(ver()).toHaveLength(todos);
    expect(boton.getAttribute('aria-expanded')).toBe('true');

    // Con un filtro no hay nada escondido, y al quitarlo el tema sigue abierto
    el.querySelector('[data-filter="sql"]').click();
    expect(boton.hidden).toBe(true);
    expect(ver()).toContain('rastro');
    el.querySelector('[data-filter="todas"]').click();
    expect(ver()).toHaveLength(todos);
    boton.click();
    expect(ver()).toHaveLength(2);
  });

  test('un tema con tres proyectos o menos no esconde nada', () => {
    expect(firstOnes([{ id: 'a' }, { id: 'b' }, { id: 'c' }])).toHaveLength(3);
    // Si casi todos son de «Lo mejor», se enseñan los primeros
    expect(firstOnes(['turno', 'folio', 'glosa', 'a'].map((id) => ({ id }))).map((p) => p.id)).toEqual(['turno', 'folio']);
  });

  test('«Lo mejor» trae seis proyectos completos en los dos idiomas', () => {
    expect(BEST).toHaveLength(6);
    for (const lang of ['es', 'en']) {
      const el = renderDeveloper(lang);
      const cards = [...el.querySelectorAll('[data-best]')];
      expect(cards.map((c) => c.dataset.best)).toEqual(BEST_IDS);
      for (const c of cards) {
        expect(c.querySelectorAll('dt')).toHaveLength(3);
        for (const n of c.querySelectorAll('dt, dd, h3')) expect(n.textContent.trim()).not.toMatch(/^$|^best\./);
      }
      expect(el.querySelector('.hero a[href="#best-developer"]')).not.toBeNull();
      expect(el.querySelector('#best-developer')).not.toBeNull();
    }
  });

  test('los textos del filtro existen en los dos idiomas', () => {
    for (const k of ['projects.filter.label', 'projects.filter.all', 'projects.filter.count']) {
      expect(es[k]).toBeTruthy();
      expect(en[k]).toBeTruthy();
    }
  });
});
