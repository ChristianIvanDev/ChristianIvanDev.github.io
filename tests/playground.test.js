import { describe, test, expect } from 'vitest';
import { renderPlayground } from '../src/render/playground.js';
import { renderTeacher } from '../src/render/teacher.js';
import { renderDeveloper } from '../src/render/developer.js';
import { PATIO, isPatioLive } from '../src/content/playground.js';
import es from '../src/content/es.js';
import en from '../src/content/en.js';

const despues = new Date(`${PATIO.release}T12:00:00`);
const antes = new Date('2026-01-01T12:00:00');

describe('Pruébalo ahora (Patio)', () => {
  test('seis actividades, cada una con su enlace directo', () => {
    const el = renderPlayground('es', despues);
    const links = [...el.querySelectorAll('.play__card')];
    expect(links).toHaveLength(6);
    expect(links.map((a) => a.getAttribute('href'))).toEqual(PATIO.activities.map((a) => `${PATIO.url}#/${a.id}`));
    expect(el.querySelector('h2').textContent).toBe(es['play.title']);
  });

  test('en inglés usa los textos en inglés', () => {
    const el = renderPlayground('en', despues);
    expect(el.querySelector('h2').textContent).toBe(en['play.title']);
    expect(el.textContent).toContain('Program the robot');
  });

  test('antes de publicarse Patio no aparece', () => {
    expect(isPatioLive(antes)).toBe(false);
    expect(renderPlayground('es', antes)).toBeNull();
    expect(renderTeacher('es', antes).querySelector('#playground')).toBeNull();
  });

  test('aparece en la vista de profesor, no en la de desarrollador', () => {
    expect(renderTeacher('es', despues).querySelector('#playground')).not.toBeNull();
    expect(renderDeveloper('es').querySelector('#playground')).toBeNull();
  });
});
