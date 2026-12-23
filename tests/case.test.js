import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { CASES } from '../src/content/cases/index.js';
import { renderCase } from '../src/render/case.js';
import { renderDeveloper } from '../src/render/developer.js';
import { BEST } from '../src/content/best.js';

/** Todo texto bilingüe debe venir en los dos idiomas. */
function pairs(value, path = '') {
  if (!value || typeof value !== 'object') return [];
  if ('es' in value || 'en' in value) return [[path, value]];
  return Object.entries(value).flatMap(([k, v]) => pairs(v, `${path}.${k}`));
}

const { glosa, turno, rastro, folio, pacto } = CASES;

describe.each(Object.values(CASES))('caso completo de $id', (c) => {
  test('cada texto está en español y en inglés', () => {
    for (const [path, v] of pairs(c)) {
      expect(v.es, path).toBeTruthy();
      expect(v.en, path).toBeTruthy();
    }
  });

  test('un solo h1, títulos sin saltos de nivel y enlaces de regreso con su idioma', () => {
    const el = renderCase(c, 'en');
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    const levels = [...el.querySelectorAll('h1, h2, h3')].map((x) => Number(x.tagName[1]));
    levels.reduce((a, b) => { expect(b - a).toBeLessThanOrEqual(1); return b; });
    expect(el.querySelector('.case-back').getAttribute('href')).toBe('./?view=developer&lang=en#best-developer');
  });

  test('el html del caso lleva su título, su imagen y el caso correcto', () => {
    const html = readFileSync(c.file, 'utf8');
    expect(html).toContain(`<title>${c.title.es} ·`);
    expect(html).toContain(c.description.es);
    expect(html).toContain(`data-case="${c.id}"`);
    expect(html).toContain(`og-${c.id}.png`);
    expect(BEST.find((b) => b.id === c.id).page).toBe(c.file);
  });
});

describe('casos completos', () => {
  test('en Turno, el final de la historia sale al tocar el botón y se puede repetir', () => {
    const el = renderCase(turno, 'es');
    const button = el.querySelector('.spot button');
    const visible = () => el.querySelectorAll('.race li:not([hidden])').length;
    expect(visible()).toBe(2);
    button.click();
    expect(visible()).toBe(4);
    expect(el.querySelector('.race__answer').hidden).toBe(false);
    button.click();
    expect(visible()).toBe(2);
  });

  test('en Rastro, el tiempo propio de cada paso sale al tocar el botón', () => {
    const el = renderCase(rastro, 'es');
    const button = el.querySelector('.spot button');
    const visible = () => el.querySelectorAll('.plan__real:not([hidden])').length;
    expect(visible()).toBe(0);
    button.click();
    expect(visible()).toBe(3);
    button.click();
    expect(visible()).toBe(0);
  });

  test('en Folio las cuentas de las dos facturas cuadran y la firma descubre solo una', () => {
    const n = (s) => Number(s.replace(/[$,]/g, ''));
    for (const { values } of folio.problem.invoices) {
      const [units, price, subtotal, tax, total] = values.map(n);
      expect(units * price).toBeCloseTo(subtotal, 2);
      expect(subtotal * 0.16).toBeCloseTo(tax, 2);
      expect(subtotal + tax).toBeCloseTo(total, 2);
    }
    for (const x of folio.problem.invoices) expect(x.own === folio.problem.signed).toBe(x.ok);
    const el = renderCase(folio, 'es');
    const button = el.querySelector('.spot button');
    expect(el.querySelectorAll('.seal__check:not([hidden])')).toHaveLength(0);
    button.click();
    expect(el.querySelectorAll('.seal__check:not([hidden])')).toHaveLength(2);
    expect(el.querySelectorAll('.seal__check.is-wrong')).toHaveLength(1);
    button.click();
    expect(el.querySelectorAll('.seal__check:not([hidden])')).toHaveLength(0);
  });

  test('en Pacto cada cambio rompe de un solo lado, y se ve al tocar el botón', () => {
    const el = renderCase(pacto, 'es');
    const button = el.querySelector('.spot button');
    expect(el.querySelectorAll('.is-break, .is-safe')).toHaveLength(0);
    button.click();
    for (const li of el.querySelectorAll('.sides li')) {
      expect(li.querySelectorAll('.is-break')).toHaveLength(1);
      expect(li.querySelectorAll('.is-safe')).toHaveLength(1);
    }
    button.click();
    expect(el.querySelectorAll('.is-break, .is-safe, .sides span:not([hidden])')).toHaveLength(0);
  });

  test('los errores del renglón se descubren y se vuelven a esconder', () => {
    const el = renderCase(glosa, 'es');
    const button = el.querySelector('.spot button');
    const list = el.querySelector('.spot__errors');
    expect(list.hidden).toBe(true);
    button.click();
    expect(list.hidden).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelectorAll('.spot mark')).toHaveLength(list.children.length);
    button.click();
    expect(list.hidden).toBe(true);
  });

  test('la tarjeta de «Lo mejor» lleva a una página que existe y se publica', () => {
    const el = renderDeveloper('es');
    const config = readFileSync('vite.config.js', 'utf8');
    for (const b of BEST.filter((x) => x.page)) {
      expect(el.querySelector(`[data-best="${b.id}"] .project__case`).getAttribute('href')).toBe(`./${b.page}`);
      expect(existsSync(b.page)).toBe(true);
      expect(config).toContain(b.page);
      expect(existsSync(`public/og-${b.id}.png`)).toBe(true);
    }
  });
});
