import { describe, test, expect } from 'vitest';
import { renderDeveloper } from '../src/render/developer.js';
import { renderTeacher } from '../src/render/teacher.js';

describe('tarjetas resumidas en celular', () => {
  test('cada proyecto trae su botón y abre y cierra sus detalles', () => {
    const el = renderDeveloper('es');
    for (const card of el.querySelectorAll('.project')) {
      const button = card.querySelector('.project__toggle');
      const title = card.querySelector('.project__title').textContent;
      expect(button.getAttribute('aria-label')).toBe(`Ver detalles de ${title}`);
      button.click();
      expect(card.classList.contains('is-open')).toBe(true);
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(button.getAttribute('aria-label')).toBe(`Ocultar detalles de ${title}`);
      button.click();
      expect(card.classList.contains('is-open')).toBe(false);
    }
  });

  test('la vista de profesor no cambia', () => {
    expect(renderTeacher('es').querySelector('.project__toggle')).toBeNull();
  });
});
