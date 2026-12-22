/**
 * Caso completo de Rastro. Todo sale del repositorio: src/core/, src/planes/ y README.
 * - El acertijo es src/planes/subconsulta.txt, con los tiempos propios que calcula medir().
 * - 17 planes, 12 consultas con problema y 99 pruebas: src/planes/ y src/core/core.test.ts, como corren en su CI.
 */
export default {
  id: 'rastro',
  file: 'caso-rastro.html',
  title: {
    es: 'Encontrar el paso que hace lenta una consulta',
    en: 'Finding the step that makes a query slow',
  },
  description: {
    es: 'Caso completo de Rastro: lee el plan de una consulta de PostgreSQL y calcula cuánto tardó de verdad cada paso, sin que el plan salga del navegador.',
    en: 'Full case study of Rastro: it reads the plan of a PostgreSQL query and works out how long each step really took, without the plan leaving the browser.',
  },
  lead: {
    es: 'Cuando una consulta de PostgreSQL tarda, la base puede explicar qué hizo, pero la explicación es difícil de leer. Rastro señala el paso que se llevó el tiempo, dice por qué y qué revisar.',
    en: 'When a PostgreSQL query is slow, the database can explain what it did, but the explanation is hard to read. Rastro points to the step that took the time, says why and what to check.',
  },
  facts: [
    { n: '17', label: { es: 'planes sacados de una base de PostgreSQL real', en: 'plans taken from a real PostgreSQL database' } },
    { n: '12', label: { es: 'consultas con un problema conocido, cada una con su prueba', en: 'queries with a known problem, each with its own test' } },
    { n: '99', label: { es: 'pruebas en cada cambio al código', en: 'tests on every code change' } },
  ],

  problem: {
    kind: 'plan',
    title: { es: 'El problema', en: 'The problem' },
    text: [
      {
        es: 'PostgreSQL entrega un plan: la lista de pasos que siguió y cuánto tardó cada uno. El detalle es que esos tiempos son un promedio por vuelta e incluyen a los pasos de abajo.',
        en: 'PostgreSQL returns a plan: the list of steps it took and how long each one lasted. The catch is that those times are an average per loop and include the steps below.',
      },
      {
        es: 'Esta consulta cuenta los pedidos de 20 clientes y tardó 742 ms. Esto dice su plan:',
        en: 'This query counts the orders of 20 customers and took 742 ms. This is what its plan says:',
      },
    ],
    says: { es: 'El plan dice', en: 'The plan says' },
    real: { es: 'Tardó por su cuenta', en: 'Took on its own' },
    // `share`: parte de los 741.65 ms, para el largo de la barra.
    steps: [
      { name: 'Index Only Scan', text: { es: 'recorre a los 20 clientes', en: 'goes through the 20 customers' }, says: { es: '742 ms', en: '742 ms' }, real: '0.3 ms', share: 0.04 },
      { name: 'Aggregate', text: { es: 'cuenta los pedidos de uno', en: 'counts one customer’s orders' }, says: { es: '37 ms, 20 vueltas', en: '37 ms, 20 loops' }, real: '0.7 ms', share: 0.09 },
      { name: 'Seq Scan', text: { es: 'lee la tabla de pedidos completa', en: 'reads the whole orders table' }, says: { es: '37 ms, 20 vueltas', en: '37 ms, 20 loops' }, real: '741 ms', share: 99.86 },
    ],
    ask: { es: '¿Qué paso hay que arreglar?', en: 'Which step needs fixing?' },
    answer: {
      es: 'El último. Son 37 ms, pero 20 veces: lee medio millón de pedidos por cada cliente. El primero parecía el más lento solo porque incluye a los otros dos.',
      en: 'The last one. It is 37 ms, but 20 times: it reads half a million orders for each customer. The first one looked slowest only because it includes the other two.',
    },
    show: { es: 'Muéstrame el tiempo real', en: 'Show me the real time' },
    hide: { es: 'Volver al plan', en: 'Back to the plan' },
  },

  decision: {
    title: { es: 'La decisión difícil', en: 'The hard decision' },
    text: {
      es: 'Había que decidir en qué número confiar para señalar un culpable. Consideré tres:',
      en: 'I had to decide which number to trust before blaming a step. I considered three:',
    },
    options: [
      {
        title: { es: 'El costo estimado', en: 'The estimated cost' },
        text: { es: 'Está en todos los planes, pero es una predicción. Y una mala predicción puede ser justo el problema.', en: 'Every plan has it, but it is a prediction. And a bad prediction may be the very problem.' },
      },
      {
        title: { es: 'El tiempo que trae el plan', en: 'The time in the plan' },
        text: { es: 'Es medido, pero hay que multiplicar y restar de cabeza. Dibujarlo más bonito no quita la trampa.', en: 'It is measured, but you have to multiply and subtract in your head. Drawing it nicely does not remove the trap.' },
      },
      {
        chosen: true,
        title: { es: 'El tiempo propio de cada paso', en: 'Each step’s own time' },
        text: { es: 'Rastro lo calcula a partir del plan, y con ese número ordena lo que conviene revisar primero.', en: 'Rastro works it out from the plan and uses that number to sort what is worth checking first.' },
      },
    ],
    chosen: { es: 'Lo que elegí', en: 'What I chose' },
    cost: {
      es: 'Tiene un costo: es una aproximación, porque el plan no dice cómo se repartieron el trabajo los procesos paralelos. Lo acepté y la página lo avisa junto a los resultados.',
      en: 'It has a cost: it is an approximation, because the plan does not say how parallel processes split the work. I accepted that, and the page says so next to the results.',
    },
  },

  diagram: {
    title: { es: 'Cómo está armado', en: 'How it fits together' },
    lead: { es: 'Dos formatos de entrada y un solo análisis.', en: 'Two input formats and a single analysis.' },
    here: { es: 'Todo esto pasa en el navegador: el plan no se sube', en: 'All of this happens in the browser: the plan is not uploaded' },
    inputs: [
      { title: { es: 'Plan en texto', en: 'Text plan' }, text: { es: 'Tal como sale de psql, con sus marcos y rayas', en: 'Straight from psql, borders and rules included' } },
      { title: { es: 'Plan en JSON', en: 'JSON plan' }, text: { es: 'Aunque el cliente lo entregue envuelto', en: 'Even if the client wraps it' } },
    ],
    engine: {
      title: { es: 'Lector y análisis', en: 'Reader and analysis' },
      text: { es: 'TypeScript: deja los dos formatos iguales, mide cada paso y busca problemas conocidos', en: 'TypeScript: turns both formats into the same shape, times each step and looks for known problems' },
    },
    report: {
      title: { es: 'Qué revisar', en: 'What to check' },
      text: { es: 'El paso lento, por qué lo es y, si se puede, un índice para probar', en: 'The slow step, why it is slow and, when possible, an index to try' },
    },
    source: {
      title: { es: '17 planes de PostgreSQL', en: '17 PostgreSQL plans' },
      text: { es: 'Un script crea una tienda inventada, corre las consultas y guarda sus planes', en: 'A script creates a made-up store, runs the queries and saves their plans' },
    },
    before: { es: 'Para las pruebas', en: 'For the tests' },
  },

  steps: {
    title: { es: 'Cómo mide cada paso', en: 'How it times each step' },
    lead: { es: 'Cinco cuentas para pasar del promedio al tiempo real.', en: 'Five sums to get from the average to the real time.' },
    items: [
      { title: { es: 'Las vueltas', en: 'The loops' }, text: { es: 'Multiplica el promedio por las veces que corrió el paso.', en: 'Multiplies the average by the times the step ran.' } },
      { title: { es: 'Lo de abajo', en: 'What is below' }, text: { es: 'Resta lo que tardaron los pasos que tiene debajo.', en: 'Subtracts the time taken by the steps below it.' } },
      { title: { es: 'Lo simultáneo', en: 'What runs at once' }, text: { es: 'Si varios procesos trabajaron a la vez, no suma sus tiempos.', en: 'If several processes worked at once, it does not add up their times.' } },
      { title: { es: 'Las consultas WITH', en: 'WITH queries' }, text: { es: 'Las cuenta una sola vez, aunque varios pasos las lean.', en: 'Counts them only once, even if several steps read them.' } },
      { title: { es: 'Las esperas', en: 'The waiting' }, text: { es: 'Si un paso esperó a otros, carga ese tiempo a quien lo hizo esperar.', en: 'If a step waited for others, it charges that time to whoever kept it waiting.' } },
    ],
    caption: { es: 'La misma consulta en Rastro: señala el paso lento y explica por qué lo es.', en: 'The same query in Rastro: it points to the slow step and explains why it is slow.' },
  },

  proof: {
    title: { es: 'Cómo se comprobó', en: 'How it was tested' },
    items: [
      { title: { es: 'Problemas a propósito', en: 'Problems on purpose' }, text: { es: 'Doce consultas tienen un problema conocido, y Rastro debe encontrarlo en cada una.', en: 'Twelve queries have a known problem, and Rastro must find it in each one.' } },
      { title: { es: 'Las cuentas cuadran', en: 'The sums add up' }, text: { es: 'En los 17 planes, los tiempos propios deben sumar entre el 90 y el 115 % del total.', en: 'In all 17 plans, the steps’ own times must add up to between 90 and 115% of the total.' } },
      { title: { es: 'Texto y JSON, lo mismo', en: 'Text and JSON, the same' }, text: { es: 'Cada consulta se guardó en los dos formatos y ambos deben leerse igual.', en: 'Each query was saved in both formats, and both must read the same.' } },
      { title: { es: 'Saber callarse', en: 'Knowing when to be quiet' }, text: { es: 'Dos consultas sanas deben salir sin un solo consejo.', en: 'Two healthy queries must come out without a single piece of advice.' } },
    ],
  },

  limits: {
    title: { es: 'Lo que no hace', en: 'What it does not do' },
    items: [
      { es: 'No conoce tus datos, tus otras consultas ni tu servidor: solo ve el plan.', en: 'It does not know your data, your other queries or your server: it only sees the plan.' },
      { es: 'No arregla la consulta. Sus sugerencias son un punto de partida y se prueban en una copia de la base.', en: 'It does not fix the query. Its suggestions are a starting point, to be tried on a copy of the database.' },
      { es: 'No acepta planes sin ejecutar: si solo traen estimaciones, lo explica y dice cómo sacar uno completo.', en: 'It does not take plans that were never run: if they only hold estimates, it says so and explains how to get a full one.' },
    ],
    doubtTitle: { es: 'Cuándo no propone un índice', en: 'When it does not suggest an index' },
    doubt: {
      es: 'Un índice de más ocupa espacio y frena las escrituras. Por eso Rastro solo propone uno si el filtro es sencillo; con un «OR» o una búsqueda a media palabra, prefiere no adivinar.',
      en: 'An extra index takes up space and slows down writes. So Rastro suggests one only if the filter is simple; with an “OR” or a mid-word search, it prefers not to guess.',
    },
  },

  origin: {
    es: 'Rastro es un proyecto propio y no pertenece al proyecto PostgreSQL. La tienda, los clientes y los pedidos son inventados; los planes y sus tiempos son de una base real.',
    en: 'Rastro is a personal project and is not part of the PostgreSQL project. The store, customers and orders are made up; the plans and their times come from a real database.',
  },
};
