/**
 * Secciones para dar confianza a los papás: cómo es una clase, en qué se diferencia de otras
 * opciones y cómo cuidar a su hijo en Roblox.
 */

/** Una clase de 60 minutos, por bloques. Los minutos deben sumar 60. */
export const CLASS_FLOW = [
  {
    id: 'hello',
    minutes: 5,
    title: { es: 'Saludo y repaso', en: 'Hello and recap' },
    text: { es: 'Platicamos de lo que hizo la clase pasada y de lo que quiere crear hoy.', en: 'We talk about what they did last time and what they want to build today.' },
  },
  {
    id: 'warmup',
    minutes: 10,
    title: { es: 'Reto para calentar', en: 'Warm-up challenge' },
    text: { es: 'Un problema corto con lo que ya sabe, para arrancar con confianza.', en: 'A short problem using what they already know, to start with confidence.' },
  },
  {
    id: 'build',
    minutes: 30,
    title: { es: 'Construir', en: 'Build' },
    text: {
      es: 'El tema nuevo, aplicado a su propio proyecto. Él escribe el código; yo lo guío y resolvemos dudas al momento.',
      en: 'The new topic, applied to their own project. They write the code; I guide them and we solve questions on the spot.',
    },
  },
  {
    id: 'show',
    minutes: 10,
    title: { es: 'Mostrar y explicar', en: 'Show and explain' },
    text: { es: 'Presenta lo que hizo y explica cómo funciona. Explicarlo es la mejor prueba de que lo entendió.', en: 'They present what they made and explain how it works. Explaining it is the best proof they understood it.' },
  },
  {
    id: 'next',
    minutes: 5,
    title: { es: 'Qué sigue', en: 'What’s next' },
    text: { es: 'Una idea opcional para practicar en casa y lo que veremos la próxima vez.', en: 'An optional idea to practice at home and what we will cover next time.' },
  },
];

/** Comparación con otras formas de aprender. Las celdas de la primera columna son las mías. */
export const COMPARE = {
  columns: [
    { id: 'me', title: { es: 'Clases conmigo', en: 'Lessons with me' } },
    { id: 'recorded', title: { es: 'Cursos grabados', en: 'Recorded courses' } },
    { id: 'group', title: { es: 'Academias y campamentos en grupo', en: 'Group academies and camps' } },
  ],
  rows: [
    {
      id: 'attention',
      label: { es: 'Atención', en: 'Attention' },
      cells: [
        { es: 'Uno a uno, toda la clase', en: 'One-on-one, the whole lesson' },
        { es: 'Nadie revisa lo que hace', en: 'Nobody checks their work' },
        { es: 'Un profesor para muchos alumnos', en: 'One teacher for many students' },
      ],
    },
    {
      id: 'pace',
      label: { es: 'Ritmo', en: 'Pace' },
      cells: [
        { es: 'Se adapta en cada clase', en: 'Adjusted every lesson' },
        { es: 'El del video', en: 'The video’s pace' },
        { es: 'El del grupo', en: 'The group’s pace' },
      ],
    },
    {
      id: 'questions',
      label: { es: 'Dudas', en: 'Questions' },
      cells: [
        { es: 'Se resuelven en el momento', en: 'Answered on the spot' },
        { es: 'En foros, si alguien responde', en: 'On forums, if someone answers' },
        { es: 'Si alcanza el tiempo', en: 'If there is time' },
      ],
    },
    {
      id: 'project',
      label: { es: 'Proyecto', en: 'Project' },
      cells: [
        { es: 'El suyo, sobre lo que le gusta', en: 'Their own, about what they like' },
        { es: 'El mismo para todos', en: 'The same for everyone' },
        { es: 'El del temario', en: 'The one in the syllabus' },
      ],
    },
    {
      id: 'schedule',
      label: { es: 'Horario', en: 'Schedule' },
      cells: [
        { es: 'Eliges el que te acomode', en: 'You pick what works for you' },
        { es: 'Cuando quiera', en: 'Whenever they want' },
        { es: 'Fijo', en: 'Fixed' },
      ],
    },
  ],
  /** Cuándo conviene cada opción, para que la tabla sea honesta. */
  fit: [
    { es: 'Si tu hijo necesita guía, se frustra fácil o quiere crear algo propio.', en: 'If your child needs guidance, gets frustrated easily or wants to build something of their own.' },
    { es: 'Si ya es muy autónomo y solo necesita material.', en: 'If they are already very independent and only need material.' },
    { es: 'Si le motiva convivir con otros niños y el horario fijo te funciona.', en: 'If being with other kids motivates them and a fixed schedule works for you.' },
  ],
};

/** Guía de seguridad en Roblox. Revisada en noviembre de 2026 con la información oficial de Roblox. */
export const ROBLOX_SAFETY = {
  checked: '2026-11',
  officialUrl: 'https://about.roblox.com/newsroom/2026/06/age-based-roblox-kids-and-select-accounts-now-globally-available',
  steps: [
    {
      id: 'link',
      title: { es: 'Vincula tu cuenta de papá o mamá', en: 'Link your parent account' },
      text: {
        es: 'Crea tu propia cuenta, verifica que eres mayor de edad y vincúlala con la de tu hijo desde Configuración › Controles parentales. Desde ahí manejas todo lo demás.',
        en: 'Create your own account, verify you are an adult and link it to your child’s from Settings › Parental Controls. Everything else is managed from there.',
      },
    },
    {
      id: 'account',
      title: { es: 'Revisa el tipo de cuenta', en: 'Check the account type' },
      text: {
        es: 'Desde 2026 Roblox separa las cuentas por edad: Roblox Kids (5 a 8 años) y Roblox Select (9 a 15). Cada una trae ajustes pensados para esa edad.',
        en: 'Since 2026 Roblox splits accounts by age: Roblox Kids (ages 5 to 8) and Roblox Select (9 to 15). Each comes with settings designed for that age.',
      },
    },
    {
      id: 'chat',
      title: { es: 'Decide con quién puede hablar', en: 'Decide who they can talk to' },
      text: {
        es: 'En las cuentas Kids el chat empieza apagado; en las demás depende de una verificación de edad. Tú eliges si se queda así o con quién puede chatear.',
        en: 'On Kids accounts chat starts off; on others it depends on an age check. You choose whether it stays that way or who they can chat with.',
      },
    },
    {
      id: 'spending',
      title: { es: 'Pon un límite de gastos', en: 'Set a spending limit' },
      text: {
        es: 'Un límite mensual de Robux, aunque sea de cero, y avisos cada vez que compre algo. Así no hay sorpresas en la tarjeta.',
        en: 'A monthly Robux limit, even if it is zero, and alerts whenever they buy something. No surprises on your card.',
      },
    },
    {
      id: 'time',
      title: { es: 'Limita el tiempo de pantalla', en: 'Limit screen time' },
      text: {
        es: 'Roblox permite poner un máximo de tiempo al día, pero no a qué hora. Acuerden en casa cuándo se juega.',
        en: 'Roblox lets you cap time per day, but not when. Agree at home on when it’s playtime.',
      },
    },
    {
      id: 'talk',
      title: { es: 'Platiquen las reglas de oro', en: 'Talk through the golden rules' },
      text: {
        es: 'Nadie regala Robux. No se comparten datos personales ni se pasa la plática a otras apps. Si algo le incomoda, lo bloquea, lo reporta y te lo cuenta.',
        en: 'Nobody gives away free Robux. No personal details, and no moving the conversation to other apps. If something feels wrong, they block it, report it and tell you.',
      },
    },
  ],
};
