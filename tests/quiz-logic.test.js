import { describe, test, expect } from 'vitest';
import { QUESTIONS, RESULTS, recommend } from '../src/content/quiz.js';
import { STAGES } from '../src/content/learning.js';

const perfil = (age, likes, experience, goal) => ({ age, likes, experience, goal });

describe('recomendación del cuestionario', () => {
  test('a los 7–9 años se empieza con lógica', () => {
    expect(recommend(perfil('7-9', 'games', 'none', 'own-game'))).toBe('logic');
    expect(recommend(perfil('7-9', 'design', 'blocks', 'create'))).toBe('logic');
  });

  test('si ya escribe código a los 7–9, pasa a Python', () => {
    expect(recommend(perfil('7-9', 'puzzles', 'code', 'thinking'))).toBe('python');
  });

  test('al que le encanta Roblox y quiere su juego, Roblox', () => {
    expect(recommend(perfil('10-12', 'games', 'none', 'own-game'))).toBe('roblox');
    expect(recommend(perfil('13-15', 'games', 'blocks', 'own-game'))).toBe('roblox');
  });

  test('al que le gusta diseñar, páginas web', () => {
    expect(recommend(perfil('13-15', 'design', 'none', 'create'))).toBe('web');
  });

  test('retos y una habilidad para el futuro, Python', () => {
    expect(recommend(perfil('13-15', 'puzzles', 'blocks', 'future'))).toBe('python');
  });

  test('sin experiencia y queriendo pensar con lógica a los 10–12, lógica', () => {
    expect(recommend(perfil('10-12', 'puzzles', 'none', 'thinking'))).toBe('logic');
  });

  test('quien ya programa o tiene 16+ nunca regresa a lógica', () => {
    for (const q of QUESTIONS[1].options)
      for (const g of QUESTIONS[3].options) {
        expect(recommend(perfil('16+', q.id, 'none', g.id))).not.toBe('logic');
        expect(recommend(perfil('13-15', q.id, 'code', g.id))).not.toBe('logic');
      }
  });

  test('toda combinación da una etapa que existe y tiene resultado en los dos idiomas', () => {
    const ids = STAGES.map((s) => s.id);
    const [a, l, e, g] = QUESTIONS.map((q) => q.options.map((o) => o.id));
    for (const age of a) for (const likes of l) for (const experience of e) for (const goal of g) {
      const r = recommend({ age, likes, experience, goal });
      expect(ids).toContain(r);
      expect(RESULTS[r].month.es).toHaveLength(3);
      expect(RESULTS[r].month.en).toHaveLength(3);
    }
  });
});
