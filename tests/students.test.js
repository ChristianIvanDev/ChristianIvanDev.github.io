import { describe, test, expect } from 'vitest';
import { renderStudentGallery } from '../src/render/students.js';
import { renderTeacher } from '../src/render/teacher.js';
import { STUDENT_PROJECTS } from '../src/content/students.js';

const ejemplo = [
  {
    id: 'obby-de-sofi',
    student: 'Sofi',
    age: 11,
    stage: 'roblox',
    title: { es: 'Obby del volcán', en: 'Volcano obby' },
    text: { es: 'Su primer obby con lava y puntos de control.', en: 'Her first obby with lava and checkpoints.' },
    image: 'assets/students/obby-de-sofi.webp',
    alt: { es: 'Un obby con lava', en: 'An obby with lava' },
    link: 'https://www.roblox.com/',
  },
];

describe('galería de alumnos', () => {
  test('sin proyectos no se muestra y queda la nota de privacidad', () => {
    expect(renderStudentGallery('es', [])).toBeNull();
    const page = renderTeacher('es', new Date(), []);
    expect(page.querySelector('#students')).toBeNull();
    expect(page.querySelector('#students-teacher')).not.toBeNull();
  });

  test('con proyectos muestra cada uno y quita la nota', () => {
    const el = renderStudentGallery('es', ejemplo);
    expect(el.querySelectorAll('.gallery__card')).toHaveLength(1);
    expect(el.querySelector('.card__label').textContent).toBe('Sofi, 11 años · Roblox');
    expect(el.querySelector('img').getAttribute('alt')).toBe('Un obby con lava');
    const page = renderTeacher('es', new Date(), ejemplo);
    expect(page.querySelector('#students')).not.toBeNull();
    expect(page.querySelector('#students-teacher')).toBeNull();
  });

  test('en inglés', () => {
    const el = renderStudentGallery('en', ejemplo);
    expect(el.querySelector('.card__label').textContent).toBe('Sofi, age 11 · Roblox');
  });

  test('cada proyecto publicado tiene todos sus datos', () => {
    for (const p of STUDENT_PROJECTS) {
      for (const campo of ['id', 'student', 'age', 'stage', 'title', 'text', 'image', 'alt']) expect(p[campo]).toBeTruthy();
    }
  });
});
