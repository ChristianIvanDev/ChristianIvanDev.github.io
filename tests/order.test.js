import { describe, test, expect } from 'vitest';
import { projectsByCategory, readyFirst } from '../src/render/shared.js';

const ids = (el, category) => [...el.querySelectorAll(`[data-category="${category}"] [data-project]`)].map((c) => c.dataset.project);

describe('orden de los proyectos', () => {
  test('lo terminado va primero y conserva su orden', () => {
    const items = [{ id: 'a', release: '2027-01-25' }, { id: 'b' }, { id: 'c', status: 'in-dev' }, { id: 'd' }];
    expect(readyFirst(items, new Date('2026-12-22T12:00:00')).map((p) => p.id)).toEqual(['b', 'd', 'a', 'c']);
  });

  test('en ningún tema aparece algo terminado después de algo en desarrollo', () => {
    const el = projectsByCategory('es', new Date('2026-12-22T12:00:00'));
    for (const section of el.querySelectorAll('.category')) {
      const pending = [...section.querySelectorAll('[data-project]')].map((c) => c.querySelector('.chip--warn') !== null);
      expect(pending, section.dataset.category).toEqual([...pending].sort((a, b) => a - b));
    }
  });

  test('al llegar su fecha, un proyecto sube solo a su lugar', () => {
    const before = ids(projectsByCategory('es', new Date('2026-12-22T12:00:00')), 'educacion');
    const after = ids(projectsByCategory('es', new Date('2028-01-01T12:00:00')), 'educacion');
    expect(before.indexOf('palomita')).toBeGreaterThan(before.indexOf('tronco'));
    expect(after.indexOf('palomita')).toBeLessThan(after.indexOf('tronco'));
  });
});
