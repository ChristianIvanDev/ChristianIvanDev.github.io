/**
 * Caso completo de Turno. Todo sale del repositorio: db/migraciones/, turno/api.py, pruebas/ y README.
 * - 39 pruebas: las que corre su CI contra PostgreSQL 17.
 * - 1 de 50, 0 encimadas, 20 reintentos y 10 INSERT directos: pruebas/test_concurrencia.py.
 * - 33 de 50 con «503»: el error de la primera versión, contado en el README.
 */
export default {
  id: 'turno',
  file: 'caso-turno.html',
  title: {
    es: 'Que dos personas no aparten la misma hora',
    en: 'Keeping two people from booking the same slot',
  },
  description: {
    es: 'Caso completo de Turno: una API de reservaciones con FastAPI y PostgreSQL que no encima citas, aunque muchas personas pidan la misma hora a la vez.',
    en: 'Full case study of Turno: a booking API with FastAPI and PostgreSQL that never overlaps bookings, even when many people ask for the same slot at once.',
  },
  lead: {
    es: 'Turno es una API para reservar por hora: un consultorio, un taller o una sala de juntas. Aunque muchas personas pidan la misma hora en el mismo instante, solo una se la queda.',
    en: 'Turno is an API for booking by the hour: a clinic, a repair shop or a meeting room. Even if many people ask for the same slot at the same instant, only one gets it.',
  },
  facts: [
    { n: { es: '1 de 50', en: '1 of 50' }, label: { es: 'se queda con la hora cuando todos la piden a la vez', en: 'gets the slot when everyone asks at once' } },
    { n: '0', label: { es: 'citas encimadas tras apartar, mover y cancelar al azar', en: 'overlapping bookings after random booking, moving and canceling' } },
    { n: '39', label: { es: 'pruebas contra un PostgreSQL real', en: 'tests against a real PostgreSQL' } },
  ],

  problem: {
    kind: 'race',
    title: { es: 'El problema', en: 'The problem' },
    text: [
      {
        es: 'Para apartar una hora, lo más natural es preguntar si está libre y, si lo está, guardar la cita. Funciona bien mientras llega una persona a la vez.',
        en: 'To book a slot, the natural way is to ask whether it is free and, if it is, save the booking. It works well while people arrive one at a time.',
      },
      {
        es: 'Pero entre la pregunta y el guardado pasa un instante, y ahí cabe alguien más. Ana y Luis quieren las 10:00:',
        en: 'But there is an instant between asking and saving, and someone else can fit in it. Ana and Luis both want 10:00:',
      },
    ],
    // `who`: en qué columna va. Los pasos con `later` salen al tocar el botón.
    steps: [
      { who: 0, name: 'Ana', text: { es: 'pregunta: ¿están libres las 10:00? Sí.', en: 'asks: is 10:00 free? Yes.' } },
      { who: 1, name: 'Luis', text: { es: 'pregunta: ¿están libres las 10:00? Sí.', en: 'asks: is 10:00 free? Yes.' } },
      { who: 0, later: true, name: 'Ana', text: { es: 'guarda su cita a las 10:00.', en: 'saves a booking at 10:00.' } },
      { who: 1, later: true, name: 'Luis', text: { es: 'guarda la suya a las 10:00.', en: 'saves one at 10:00 too.' } },
    ],
    ask: { es: '¿Quién se queda con la hora?', en: 'Who gets the slot?' },
    answer: {
      es: 'Los dos. Nadie se equivocó: cuando Luis preguntó, la cita de Ana todavía no existía. El error se nota hasta que los dos llegan al consultorio.',
      en: 'Both. Nobody did anything wrong: when Luis asked, Ana’s booking did not exist yet. The mistake shows up only when they both arrive at the clinic.',
    },
    show: { es: 'Muéstrame qué pasa', en: 'Show me what happens' },
    hide: { es: 'Volver al principio', en: 'Back to the start' },
  },

  decision: {
    title: { es: 'La decisión difícil', en: 'The hard decision' },
    text: {
      es: 'Había que decidir quién tiene la última palabra sobre una hora. Consideré tres lugares:',
      en: 'Something had to have the final say over a slot. I considered three places:',
    },
    options: [
      {
        title: { es: 'Preguntar antes de guardar', en: 'Ask before saving' },
        text: { es: 'Es lo más fácil de escribir, pero deja abierto justo el hueco por el que se cuelan dos citas.', en: 'It is the easiest to write, but it leaves open the very gap that lets two bookings in.' },
      },
      {
        title: { es: 'Un candado en la aplicación', en: 'A lock in the application' },
        text: { es: 'Sirve con una sola copia del programa. Con dos copias, o si alguien escribe directo en la base, ya no protege.', en: 'It works with a single copy of the program. With two copies, or if someone writes straight to the database, it no longer protects.' },
      },
      {
        chosen: true,
        title: { es: 'Que decida la base de datos', en: 'Let the database decide' },
        text: { es: 'Una regla de PostgreSQL rechaza dos horarios que se crucen, sin importar cuántas conexiones lo intenten ni desde qué programa.', en: 'A PostgreSQL rule rejects any two times that overlap, no matter how many connections try or from which program.' },
      },
    ],
    chosen: { es: 'Lo que elegí', en: 'What I chose' },
    code: `CONSTRAINT ocupaciones_sin_empalmes EXCLUDE USING gist (
  recurso_id WITH =,
  apartado WITH &&
) WHERE (estado = 'activa')`,
    codeNote: {
      es: 'La regla completa: mismo recurso, horarios que se cruzan y cita activa. Vacaciones y comidas viven en la misma tabla, así que también quedan protegidas.',
      en: 'The whole rule: same resource, overlapping times and an active booking. Holidays and lunch breaks live in the same table, so they are protected too.',
    },
    cost: {
      es: 'Tiene un costo: las reglas quedan escritas para PostgreSQL y cambiar de base obligaría a rehacerlas. Lo acepté porque a cambio hay un solo lugar que cuidar.',
      en: 'It has a cost: the rules are written for PostgreSQL, and switching databases would mean redoing them. I accepted it because, in return, there is only one place to look after.',
    },
  },

  diagram: {
    title: { es: 'Cómo está armado', en: 'How it fits together' },
    lead: { es: 'La API y la demostración usan las mismas reglas, no una copia.', en: 'The API and the demo use the same rules, not a copy.' },
    here: {
      es: 'La API usa un servidor de PostgreSQL; la demostración, uno que corre dentro del navegador',
      en: 'The API uses a PostgreSQL server; the demo uses one that runs inside the browser',
    },
    inputs: [
      { title: { es: 'API', en: 'API' }, text: { es: 'FastAPI recibe la petición y revisa los datos', en: 'FastAPI receives the request and checks the data' } },
      { title: { es: 'Demostración', en: 'Demo' }, text: { es: 'Una página en React, sin servidor', en: 'A React page, with no server' } },
    ],
    engine: {
      title: { es: 'Reglas en PostgreSQL', en: 'Rules in PostgreSQL' },
      text: { es: 'Funciones para apartar, mover y cancelar, con la restricción detrás', en: 'Functions to book, move and cancel, with the constraint behind them' },
    },
    report: {
      title: { es: 'Respuesta', en: 'Response' },
      text: { es: 'La cita, o un rechazo que dice por qué', en: 'The booking, or a rejection that says why' },
    },
    source: {
      title: { es: 'Dos archivos SQL', en: 'Two SQL files' },
      text: { es: 'El esquema y las reglas: los mismos para la API y la demostración', en: 'The schema and the rules: the same for the API and the demo' },
    },
    before: { es: 'Al arrancar', en: 'At startup' },
  },

  steps: {
    title: { es: 'Qué pasa al apartar', en: 'What happens on a booking' },
    lead: { es: 'Cinco pasos en una sola transacción: o se cumplen todos, o no se guarda nada.', en: 'Five steps in a single transaction: either all of them hold or nothing is saved.' },
    items: [
      { title: { es: 'Formarse', en: 'Queue up' }, text: { es: 'Las peticiones para la misma persona o sala pasan de una en una. Las demás no esperan.', en: 'Requests for the same person or room go one at a time. The rest do not wait.' } },
      { title: { es: '¿Es un reintento?', en: 'Is it a retry?' }, text: { es: 'Si se cortó la conexión y llega la misma petición con su clave, se devuelve la misma cita.', en: 'If the connection dropped and the same request arrives with its key, it gets the same booking back.' } },
      { title: { es: 'Horario', en: 'Opening hours' }, text: { es: 'Que ese servicio se dé, que esté abierto y que la hora no haya pasado.', en: 'The service must be offered, the place open and the time not in the past.' } },
      { title: { es: 'Margen', en: 'Buffer' }, text: { es: 'Suma el tiempo de limpieza o traslado, sin alargar la cita.', en: 'Adds cleaning or travel time without making the booking longer.' } },
      { title: { es: 'Guardar', en: 'Save' }, text: { es: 'Si se cruza con otra, PostgreSQL la rechaza: «Ese horario ya está ocupado».', en: 'If it overlaps another one, PostgreSQL rejects it: “That time is already taken”.' } },
    ],
    caption: { es: 'La demostración, con datos ficticios. Las rayas son el margen de limpieza entre citas.', en: 'The demo, with fictional data. The stripes are the cleaning buffer between bookings.' },
  },

  proof: {
    title: { es: 'Cómo se comprobó', en: 'How it was tested' },
    items: [
      { title: { es: 'Cincuenta a la vez', en: 'Fifty at once' }, text: { es: 'Cincuenta hilos arrancan juntos y piden la misma hora: una cita y 49 rechazos.', en: 'Fifty threads start together and ask for the same slot: one booking and 49 rejections.' } },
      { title: { es: 'Reintentos', en: 'Retries' }, text: { es: 'Veinte envíos simultáneos con la misma clave dejan una sola cita.', en: 'Twenty simultaneous sends with the same key leave a single booking.' } },
      { title: { es: 'Al azar', en: 'At random' }, text: { es: 'Veinte hilos apartan, mueven y cancelan sin orden. Al final no queda ni un cruce.', en: 'Twenty threads book, move and cancel in no order. In the end, not one overlap is left.' } },
      { title: { es: 'Por la puerta de atrás', en: 'Through the back door' }, text: { es: 'Diez conexiones escriben directo en la base, sin pasar por la API. Solo entra una.', en: 'Ten connections write straight to the database, skipping the API. Only one gets in.' } },
    ],
    storyTitle: { es: 'El error que encontraron las pruebas', en: 'The bug the tests found' },
    story: {
      es: 'La primera versión funcionaba, hasta que llegaron 50 peticiones juntas: 33 recibieron un «503». Pedir la conexión y usarla ocurrían en hilos distintos; quien ya tenía conexión se quedaba sin hilo para seguir. Ahora cada petición abre, consulta y confirma en el mismo hilo.',
      en: 'The first version worked until 50 requests arrived together: 33 got a “503”. Getting a connection and using it happened in different threads, so whoever had a connection was left without a thread to go on. Now each request opens, queries and commits in the same thread.',
    },
  },

  limits: {
    title: { es: 'Lo que no hace', en: 'What it does not do' },
    items: [
      { es: 'No manda correos ni mensajes, y no cobra.', en: 'It does not send emails or messages, and it does not take payments.' },
      { es: 'No tiene cuentas de usuario: quien tiene el identificador de una cita puede verla, moverla o cancelarla.', en: 'It has no user accounts: whoever holds a booking’s identifier can view, move or cancel it.' },
      { es: 'La administración usa una sola clave compartida, sin permisos por persona.', en: 'Administration uses a single shared key, with no per-person permissions.' },
    ],
    doubtTitle: { es: 'La hora que no existe', en: 'The hour that does not exist' },
    doubt: {
      es: 'En Tijuana, el día que se adelanta el reloj hay una hora que nunca llega. Turno no la ofrece, y una prueba lo comprueba.',
      en: 'In Tijuana, on the day clocks go forward, there is an hour that never comes. Turno does not offer it, and a test makes sure.',
    },
  },

  origin: {
    es: 'Turno es un proyecto propio. El consultorio, las personas y las citas de la demostración son inventados.',
    en: 'Turno is a personal project. The clinic, the people and the bookings in the demo are made up.',
  },
};
