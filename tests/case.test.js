import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import glosa from '../src/content/cases/glosa.js';
import { renderCase } from '../src/render/case.js';
import { renderDeveloper } from '../src/render/developer.js';
import { BEST } from '../src/content/best.js';

/** Todo texto bilingüe debe venir en los dos idiomas. */
function pairs(value, path = '') {
  if (!value || typeof value !== 'object') return [];
  if ('es' in value || 'en' in value) return [[path, value]];
  return Object.entries(value).flatMap(([k, v]) => pairs(v, `${path}.${k}`));
}

describe('caso completo de Glosa', () => {
  test('cada texto está en español y en inglés', () => {
    for (const [path, v] of pairs(glosa)) {
      expect(v.es, path).toBeTruthy();
      expect(v.en, path).toBeTruthy();
    }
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

  test('un solo h1, títulos sin saltos de nivel y enlaces de regreso con su idioma', () => {
    const el = renderCase(glosa, 'en');
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    const levels = [...el.querySelectorAll('h1, h2, h3')].map((x) => Number(x.tagName[1]));
    levels.reduce((a, b) => { expect(b - a).toBeLessThanOrEqual(1); return b; });
    expect(el.querySelector('.case-back').getAttribute('href')).toBe('./?view=developer&lang=en#best-developer');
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
