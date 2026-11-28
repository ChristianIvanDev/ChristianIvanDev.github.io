/**
 * Patio: actividades interactivas para que alumnos y papás vean para qué sirve programar.
 * Hasta `release` la sección no se muestra, porque el sitio todavía no está publicado.
 */
export const PATIO = {
  url: 'https://christianivandev.github.io/patio/',
  release: '2026-11-28',
  activities: [
    {
      id: 'juego',
      icon: '🎮',
      title: { es: 'Cambia el juego', en: 'Change the game' },
      text: {
        es: 'Un nivel imposible… hasta que cambias la gravedad y el salto. Cada regla es una línea de código.',
        en: 'An impossible level… until you change gravity and jumping. Every rule is a line of code.',
      },
    },
    {
      id: 'robot',
      icon: '🤖',
      title: { es: 'Programa al robot', en: 'Program the robot' },
      text: {
        es: 'Ocho retos con bloques, ciclos y condiciones, y el mismo programa escrito en Python.',
        en: 'Eight challenges with blocks, loops and conditions, plus the same program written in Python.',
      },
    },
    {
      id: 'arte',
      icon: '🎨',
      title: { es: 'Arte con código', en: 'Art with code' },
      text: {
        es: 'Espirales, flores y estrellas con dos números: cuánto avanzar y cuánto girar.',
        en: 'Spirals, flowers and stars from two numbers: how far to move and how much to turn.',
      },
    },
    {
      id: 'obby',
      icon: '🧱',
      title: { es: 'Arma tu obby', en: 'Build your obby' },
      text: {
        es: 'Dibuja un nivel, juégalo y llévalo a Roblox Studio con un script listo para pegar.',
        en: 'Draw a level, play it and take it to Roblox Studio with a ready-to-paste script.',
      },
    },
    {
      id: 'vida-real',
      icon: '🧮',
      title: { es: 'Programar para la vida real', en: 'Code for real life' },
      text: {
        es: '¿Cuándo me alcanza para lo que quiero? y un reparto justo de tareas, con su código.',
        en: 'When can I afford what I want? and a fair chore split, with their code.',
      },
    },
    {
      id: 'camino',
      icon: '🗺️',
      title: { es: 'El camino de un alumno', en: 'A student’s path' },
      text: {
        es: 'De la lógica a las páginas web, con un ejemplo para tocar en cada etapa.',
        en: 'From logic to websites, with a hands-on example at every stage.',
      },
    },
  ],
};

export function isPatioLive(now = new Date()) {
  return now >= new Date(`${PATIO.release}T00:00:00`);
}

/** Enlace directo a una actividad. */
export const activityUrl = (id) => `${PATIO.url}#/${id}`;
