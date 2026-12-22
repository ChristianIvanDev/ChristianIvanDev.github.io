import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { PROJECTS } from '../src/content/projects.js';
import { CATEGORIES } from '../src/content/categories.js';
import { ICONS, iconSvg } from '../tools/icons.mjs';
import { renderDeveloper } from '../src/render/developer.js';

describe('iconos de los proyectos', () => {
  test('cada proyecto, también los que faltan por publicar, tiene el suyo y es distinto', () => {
    const ids = new Set([...PROJECTS.map((p) => p.id), ...CATEGORIES.flatMap((c) => c.projects)]);
    for (const id of ids) expect(ICONS[id], id).toBeTruthy();
    expect(new Set(Object.keys(ICONS).map(iconSvg)).size).toBe(Object.keys(ICONS).length);
  });

  test('los archivos coinciden con los dibujos', () => {
    for (const id of Object.keys(ICONS)) expect(readFileSync(`public/assets/icons/${id}.svg`, 'utf8').replace(/\r/g, ''), id).toBe(iconSvg(id));
  });

  test('cada tarjeta y cada herramienta del recorrido lo enseña', () => {
    const el = renderDeveloper('es');
    for (const card of el.querySelectorAll('.project, .tool')) expect(card.querySelector('.project__icon')).not.toBeNull();
  });
});
