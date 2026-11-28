import { describe, test, expect } from 'vitest';
import { renderQuiz, quizMessage } from '../src/render/quiz.js';
import { renderTeacher } from '../src/render/teacher.js';
import es from '../src/content/es.js';

const pulsar = (el, texto) => [...el.querySelectorAll('.quiz__option')].find((b) => b.textContent.includes(texto)).click();

describe('¿Por dónde empieza tu hijo?', () => {
  test('empieza mostrando solo la primera pregunta', () => {
    const el = renderQuiz('es');
    expect(el.querySelectorAll('.quiz__step')).toHaveLength(1);
    expect(el.querySelector('.quiz__title').textContent).toBe('¿Cuántos años tiene?');
    expect(el.querySelector('.quiz__count').textContent).toBe('Pregunta 1 de 4');
    expect(el.querySelector('.quiz__result-card')).toBeNull();
  });

  test('cada respuesta despliega la siguiente pregunta y deja un resumen', () => {
    const el = renderQuiz('es');
    pulsar(el, '10 a 12');
    expect(el.querySelectorAll('.quiz__step--done')).toHaveLength(1);
    expect(el.querySelector('.quiz__step--done').textContent).toContain('10 a 12');
    expect(el.querySelector('.quiz__title').textContent).toBe('¿Qué es lo que más le gusta?');
    expect(el.querySelector('.quiz__count').textContent).toBe('Pregunta 2 de 4');
  });

  test('al terminar recomienda una etapa con su plan y su mensaje de WhatsApp', () => {
    const el = renderQuiz('es');
    pulsar(el, '10 a 12');
    pulsar(el, 'videojuegos');
    pulsar(el, 'Nunca');
    pulsar(el, 'propio juego');
    expect(el.querySelector('.quiz__stage').textContent).toBe('Roblox');
    expect(el.querySelectorAll('.quiz__month li')).toHaveLength(3);
    const whatsapp = el.querySelector('[data-cta="quiz"]').getAttribute('href');
    expect(decodeURIComponent(whatsapp)).toContain('Mi hijo tiene 10 a 12 años y me recomendó empezar con Roblox');
    expect(el.querySelector('.quiz__actions').textContent).toContain('Arma tu obby');
    expect(el.querySelector('.quiz__count').textContent).toBe(es['quiz.done']);
  });

  test('«Cambiar» regresa a esa pregunta sin borrar las demás', () => {
    const el = renderQuiz('es');
    pulsar(el, '10 a 12');
    pulsar(el, 'videojuegos');
    pulsar(el, 'Nunca');
    pulsar(el, 'propio juego');
    el.querySelectorAll('.quiz__change')[1].click();
    expect(el.querySelector('.quiz__title').textContent).toBe('¿Qué es lo que más le gusta?');
    expect(el.querySelector('.quiz__result-card')).toBeNull();
    pulsar(el, 'Dibujar');
    // Las demás ya estaban contestadas: va directo al resultado.
    expect(el.querySelector('.quiz__stage')).not.toBeNull();
  });

  test('«Volver a empezar» borra todo', () => {
    const el = renderQuiz('es');
    ['7 a 9', 'retos', 'Nunca', 'lógica'].forEach((x) => pulsar(el, x));
    expect(el.querySelector('.quiz__stage').textContent).toBe('Lógica');
    el.querySelector('.quiz__restart').click();
    expect(el.querySelectorAll('.quiz__step')).toHaveLength(1);
    expect(el.querySelector('.quiz__bar').style.transform).toBe('scaleX(0)');
  });

  test('en inglés el mensaje también se traduce', () => {
    expect(quizMessage('en', { age: '13-15' }, 'web')).toBe('Hi Christian, I took the quiz on your site. My child is 13 to 15 years old and it recommended starting with Websites. Can we book a class?');
  });

  test('va justo después de la portada en la vista de profesor', () => {
    const page = renderTeacher('es');
    const hero = page.querySelector('.hero');
    expect(hero.nextElementSibling.id).toBe('quiz');
  });
});
