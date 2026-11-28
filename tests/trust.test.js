import { describe, test, expect } from 'vitest';
import { renderClassFlow, renderCompare, renderAvailability, renderRobloxSafety } from '../src/render/trust.js';
import { renderTeacher } from '../src/render/teacher.js';
import { renderDeveloper } from '../src/render/developer.js';
import { CLASS_FLOW, COMPARE, ROBLOX_SAFETY } from '../src/content/trust.js';
import { CONTACT } from '../src/render/contact.js';
import es from '../src/content/es.js';
import en from '../src/content/en.js';

describe('así es una clase', () => {
  test('los bloques suman la clase de 60 minutos', () => {
    expect(CLASS_FLOW.reduce((n, b) => n + b.minutes, 0)).toBe(60);
  });

  test('cada bloque dice sus minutos de inicio y fin', () => {
    const el = renderClassFlow('es');
    const tiempos = [...el.querySelectorAll('.flow__time')].map((n) => n.textContent);
    expect(tiempos).toEqual(['Min 0 a 5', 'Min 5 a 15', 'Min 15 a 45', 'Min 45 a 55', 'Min 55 a 60']);
    expect(el.querySelectorAll('.flow__seg')).toHaveLength(CLASS_FLOW.length);
  });
});

describe('comparación', () => {
  test('todas las filas tienen una celda por opción', () => {
    for (const r of COMPARE.rows) expect(r.cells).toHaveLength(COMPARE.columns.length);
    expect(COMPARE.fit).toHaveLength(COMPARE.columns.length);
  });

  test('es una tabla con encabezados y la primera columna resaltada', () => {
    const el = renderCompare('es');
    expect(el.querySelectorAll('thead th[scope="col"]')).toHaveLength(3);
    expect(el.querySelectorAll('tbody th[scope="row"]')).toHaveLength(COMPARE.rows.length + 1);
    expect(el.querySelector('thead .compare__mine').textContent).toBe('Clases conmigo');
  });
});

describe('horarios disponibles', () => {
  test('inserta la agenda de Google Calendar con un título accesible', () => {
    const el = renderAvailability('es');
    const frame = el.querySelector('iframe');
    expect(frame.getAttribute('src')).toBe(CONTACT.bookingEmbed);
    expect(frame.getAttribute('src')).toMatch(/^https:\/\/calendar\.google\.com\/calendar\/appointments\/schedules\/.+\?gv=true$/);
    expect(frame.getAttribute('title')).toBe(es['availability.frame']);
    expect(frame.getAttribute('loading')).toBe('lazy');
    expect(el.querySelector('a').getAttribute('href')).toBe(CONTACT.booking);
  });

  test('sin agenda no se muestra', () => {
    expect(renderAvailability('es', { embed: '' })).toBeNull();
  });
});

describe('Roblox seguro', () => {
  test('seis pasos, con la fuente oficial', () => {
    const el = renderRobloxSafety('es');
    expect(el.querySelectorAll('.safety__card')).toHaveLength(6);
    expect(el.querySelector('.safety__source a').getAttribute('href')).toBe(ROBLOX_SAFETY.officialUrl);
  });

  test('también en inglés', () => {
    const el = renderRobloxSafety('en');
    expect(el.querySelector('h2').textContent).toBe(en['safety.title']);
    expect(el.textContent).toContain('Link your parent account');
  });
});

describe('orden en la vista de profesor', () => {
  test('clase después del recorrido; comparación antes de precios; horarios y Roblox después', () => {
    const ids = [...renderTeacher('es').querySelectorAll(':scope > section')].map((s) => s.id || s.dataset.section);
    const at = (id) => ids.indexOf(id);
    expect(at('class-flow')).toBe(at('path') + 1);
    expect(at('compare')).toBeLessThan(at('pricing'));
    expect(at('availability')).toBe(at('pricing') + 1);
    expect(at('roblox-safety')).toBe(at('availability') + 1);
  });

  test('nada de esto aparece en la vista de desarrollador', () => {
    const dev = renderDeveloper('es');
    for (const id of ['class-flow', 'compare', 'availability', 'roblox-safety']) expect(dev.querySelector(`#${id}`)).toBeNull();
  });
});
