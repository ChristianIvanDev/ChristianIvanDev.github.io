/**
 * «¿Por dónde empieza tu hijo?»: cuatro preguntas que recomiendan una etapa de STAGES
 * (logic, python, roblox, web) y un plan para el primer mes.
 */

export const QUESTIONS = [
  {
    id: 'age',
    title: { es: '¿Cuántos años tiene?', en: 'How old are they?' },
    options: [
      { id: '7-9', label: { es: '7 a 9', en: '7 to 9' } },
      { id: '10-12', label: { es: '10 a 12', en: '10 to 12' } },
      { id: '13-15', label: { es: '13 a 15', en: '13 to 15' } },
      { id: '16+', label: { es: '16 o más', en: '16 or older' } },
    ],
  },
  {
    id: 'likes',
    title: { es: '¿Qué es lo que más le gusta?', en: 'What do they enjoy most?' },
    options: [
      { id: 'games', icon: '🎮', label: { es: 'Los videojuegos, sobre todo Roblox', en: 'Video games, especially Roblox' } },
      { id: 'puzzles', icon: '🧩', label: { es: 'Los retos y los acertijos', en: 'Challenges and puzzles' } },
      { id: 'design', icon: '🎨', label: { es: 'Dibujar y diseñar', en: 'Drawing and design' } },
      { id: 'internet', icon: '🌐', label: { es: 'Internet, videos y redes', en: 'The internet, videos and social media' } },
    ],
  },
  {
    id: 'experience',
    title: { es: '¿Ya ha programado algo?', en: 'Have they coded before?' },
    options: [
      { id: 'none', label: { es: 'Nunca', en: 'Never' } },
      { id: 'blocks', label: { es: 'Un poco, con bloques (como Scratch)', en: 'A little, with blocks (like Scratch)' } },
      { id: 'code', label: { es: 'Sí, ya escribe código', en: 'Yes, they already write code' } },
    ],
  },
  {
    id: 'goal',
    title: { es: '¿Qué te gustaría que lograra?', en: 'What would you like them to achieve?' },
    options: [
      { id: 'own-game', label: { es: 'Hacer su propio juego', en: 'Make their own game' } },
      { id: 'thinking', label: { es: 'Pensar con más lógica', en: 'Think more logically' } },
      { id: 'future', label: { es: 'Una habilidad para su futuro', en: 'A skill for their future' } },
      { id: 'create', label: { es: 'Que use la computadora para crear, no solo para jugar', en: 'Use the computer to create, not just to play' } },
    ],
  },
];

/** Puntos que cada respuesta le suma a cada etapa. */
const POINTS = {
  likes: {
    games: { roblox: 3 },
    puzzles: { logic: 1, python: 2 },
    design: { web: 3 },
    internet: { web: 2, python: 1 },
  },
  experience: {
    none: { logic: 2 },
    blocks: { python: 1, roblox: 1 },
    code: { python: 1, roblox: 1, web: 1 },
  },
  goal: {
    'own-game': { roblox: 2 },
    thinking: { logic: 2, python: 1 },
    future: { python: 2, web: 1 },
    create: { roblox: 1, web: 1 },
  },
  age: {
    '7-9': { logic: 2 },
    '10-12': {},
    '13-15': { python: 1 },
    '16+': { python: 1, web: 1 },
  },
};

const ORDER = ['logic', 'python', 'roblox', 'web'];

/**
 * La etapa recomendada. A los 7–9 años se empieza con lógica salvo que ya escriba código, y
 * un adolescente que ya programa no regresa a lógica. En empate gana la etapa más temprana.
 */
export function recommend(answers) {
  if (answers.age === '7-9') return answers.experience === 'code' ? 'python' : 'logic';
  const score = { logic: 0, python: 0, roblox: 0, web: 0 };
  for (const [question, answer] of Object.entries(answers)) {
    for (const [stage, n] of Object.entries(POINTS[question]?.[answer] ?? {})) score[stage] += n;
  }
  if (answers.experience === 'code' || answers.age === '16+') score.logic = -Infinity;
  return ORDER.reduce((best, s) => (score[s] > score[best] ? s : best), ORDER[0]);
}

/** Lo que se muestra con cada recomendación. */
export const RESULTS = {
  logic: {
    why: {
      es: 'Antes de escribir código conviene aprender a pensar como programador: pasos en orden, patrones y ciclos. Con retos visuales avanza rápido y sin frustrarse.',
      en: 'Before writing code it helps to learn to think like a programmer: steps in order, patterns and loops. With visual challenges they progress fast without getting frustrated.',
    },
    month: {
      es: ['Resuelve sus primeros retos paso a paso', 'Usa ciclos y condiciones para resolverlos con menos pasos', 'Arma su primer minijuego con bloques'],
      en: ['Solves their first challenges step by step', 'Uses loops and conditions to solve them in fewer steps', 'Builds their first block-based mini game'],
    },
    tryId: 'robot',
  },
  python: {
    why: {
      es: 'Python es un lenguaje real y fácil de leer. Es la mejor base para cualquier cosa que quiera hacer después: juegos, webs o ciencia de datos.',
      en: 'Python is a real language that is easy to read. It is the best foundation for whatever they want to do next: games, websites or data science.',
    },
    month: {
      es: ['Escribe sus primeros programas con variables y decisiones', 'Dibuja figuras y espirales con turtle', 'Termina un juego de texto que puede compartir'],
      en: ['Writes their first programs with variables and decisions', 'Draws shapes and spirals with turtle', 'Finishes a text game they can share'],
    },
    tryId: 'arte',
  },
  roblox: {
    why: {
      es: 'Si ya le encanta Roblox, esa es la mejor motivación: aprende Luau creando algo que sus amigos pueden jugar desde el primer mes.',
      en: 'If they already love Roblox, that is the best motivation: they learn Luau by making something their friends can play from the first month.',
    },
    month: {
      es: ['Construye su primer obby en Roblox Studio', 'Programa pinchos, trampolines y puntos de control', 'Publica su juego e invita a sus amigos'],
      en: ['Builds their first obby in Roblox Studio', 'Codes spikes, trampolines and checkpoints', 'Publishes the game and invites friends'],
    },
    tryId: 'obby',
  },
  web: {
    why: {
      es: 'Le gusta diseñar y lo que ve en internet: con HTML, CSS y JavaScript puede crear páginas que funcionan en cualquier pantalla y mostrarlas al mundo.',
      en: 'They like design and what they see online: with HTML, CSS and JavaScript they can build pages that work on any screen and show them to the world.',
    },
    month: {
      es: ['Arma su primera página con texto e imágenes', 'Le da su propio estilo con colores y tipografías', 'La publica en internet con su propio enlace'],
      en: ['Builds their first page with text and images', 'Gives it their own style with colors and fonts', 'Publishes it online with their own link'],
    },
    tryId: 'camino',
  },
};
