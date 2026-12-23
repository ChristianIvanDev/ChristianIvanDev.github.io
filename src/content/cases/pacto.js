/**
 * Caso completo de Pacto. Todo sale del repositorio (src/core/, ejemplos/ y README) o de una medición:
 * - 35 cambios probados de los dos lados y 77 pruebas: src/core/comparar.test.ts.
 * - Los tres cambios del acertijo se pasaron por el comparador, de un lado y del otro.
 * - 0.2 s: mediana de cinco corridas (173 ms) con 1,000 operaciones y 600 componentes, como en su prueba.
 * - Más de 90 segundos: la primera versión, según el README.
 */
export default {
  id: 'pacto',
  file: 'caso-pacto.html',
  title: {
    es: 'Saber qué cambio rompe una API antes de publicarla',
    en: 'Knowing which change breaks an API before release',
  },
  description: {
    es: 'Caso completo de Pacto: compara dos versiones de una API y distingue los cambios que rompen a quien ya la usa, en la web, en la terminal y en GitHub.',
    en: 'Full case study of Pacto: it compares two versions of an API and singles out the changes that break its current users, on the web, in the terminal and on GitHub.',
  },
  lead: {
    es: 'Cuando una API cambia, las aplicaciones que ya la usan pueden dejar de funcionar. Pacto compara la versión de antes con la nueva y dice qué se rompe, por qué y a quién le pasa.',
    en: 'When an API changes, the applications already using it can stop working. Pacto compares the old version with the new one and says what breaks, why and who is affected.',
  },
  facts: [
    { n: '35', label: { es: 'tipos de cambio probados de ida y de vuelta', en: 'kinds of change tested in both directions' } },
    { n: '77', label: { es: 'pruebas en cada cambio al código', en: 'tests on every code change' } },
    { n: '0.2 s', label: { es: 'para comparar una API de mil operaciones', en: 'to compare an API with a thousand operations' } },
  ],

  problem: {
    kind: 'sides',
    title: { es: 'El problema', en: 'The problem' },
    text: [
      {
        es: 'Quitar una operación rompe a quien la usa, y eso lo ve cualquiera. Los cambios peligrosos son los pequeños, porque el mismo cambio puede ser inofensivo o romperlo todo.',
        en: 'Removing an operation breaks whoever uses it, and anyone can see that. The dangerous changes are the small ones, because the same change can be harmless or break everything.',
      },
      {
        es: 'Depende de quién manda el dato. Estos son tres cambios en una API de pedidos:',
        en: 'It depends on who sends the data. Here are three changes in an orders API:',
      },
    ],
    sides: [
      { es: 'Si lo manda el cliente', en: 'If the client sends it' },
      { es: 'Si lo devuelve la API', en: 'If the API returns it' },
    ],
    changes: [
      {
        name: { es: '«cantidad» pasa de entero a número', en: '“quantity” goes from integer to number' },
        breaks: [false, true],
        why: [
          { es: 'Los enteros siguen valiendo.', en: 'Integers are still valid.' },
          { es: 'Puede llegar un 1.5 donde se esperaba un entero.', en: 'A 1.5 may arrive where an integer was expected.' },
        ],
      },
      {
        name: { es: '«dirección» es nueva y obligatoria', en: '“address” is new and required' },
        breaks: [true, false],
        why: [
          { es: 'Nadie la manda todavía: todos reciben un error.', en: 'Nobody sends it yet: everyone gets an error.' },
          { es: 'Es un dato más, y se puede ignorar.', en: 'It is one more value, and it can be ignored.' },
        ],
      },
      {
        name: { es: '«total» deja de ser obligatorio', en: '“total” is no longer required' },
        breaks: [false, true],
        why: [
          { es: 'Quien lo manda puede seguir mandándolo.', en: 'Whoever sends it can keep sending it.' },
          { es: 'Quien lo lee contaba con que siempre viniera.', en: 'Whoever reads it relied on it always being there.' },
        ],
      },
    ],
    yes: { es: 'Rompe', en: 'Breaks' },
    no: { es: 'No rompe', en: 'Safe' },
    unknown: { es: '¿Rompe?', en: 'Does it break?' },
    ask: { es: '¿De qué lado rompe cada uno?', en: 'On which side does each one break?' },
    answer: {
      es: 'Los tres rompen de un lado y del otro no. Por eso una lista de «cambios prohibidos» no alcanza: marcaría errores falsos o dejaría pasar los verdaderos.',
      en: 'All three break on one side and not on the other. That is why a list of “forbidden changes” is not enough: it would raise false alarms or let the real ones through.',
    },
    show: { es: 'Muéstrame las respuestas', en: 'Show me the answers' },
    hide: { es: 'Ocultar las respuestas', en: 'Hide the answers' },
  },

  decision: {
    title: { es: 'La decisión difícil', en: 'The hard decision' },
    text: {
      es: 'Había que decidir qué cuenta como romper. De eso depende que alguien confíe en el aviso o lo apague a la segunda falsa alarma. Consideré tres formas:',
      en: 'I had to decide what counts as breaking. That is what makes someone trust the warning, or turn it off after the second false alarm. I considered three ways:',
    },
    options: [
      {
        title: { es: 'Comparar los archivos', en: 'Comparing the files' },
        text: { es: 'Git ya lo hace. Dice qué renglones cambiaron, pero no si importan: reordenar el archivo parece un cambio enorme.', en: 'Git already does that. It shows which lines changed, but not whether they matter: reordering the file looks like a huge change.' },
      },
      {
        title: { es: 'Una lista de cambios prohibidos', en: 'A list of forbidden changes' },
        text: { es: 'Fácil de escribir y de explicar. Pero trata igual lo que se manda y lo que se recibe, y justo ahí se equivoca.', en: 'Easy to write and explain. But it treats what is sent and what is received the same way, which is where it goes wrong.' },
      },
      {
        chosen: true,
        title: { es: 'Seguir el dato según su dirección', en: 'Following the data in its direction' },
        text: { es: 'Lo que manda el cliente debe seguir aceptándose; lo que devuelve la API no debe sorprenderlo. Cada cambio se juzga con la regla de su lado.', en: 'What the client sends must still be accepted; what the API returns must not surprise it. Each change is judged by the rule for its side.' },
      },
    ],
    chosen: { es: 'Lo que elegí', en: 'What I chose' },
    cost: {
      es: 'Tiene un costo: son dos juegos de reglas, y un mismo dato puede viajar de ida y de vuelta. En ese caso Pacto muestra un solo aviso, con el resultado más grave.',
      en: 'It has a cost: there are two sets of rules, and the same data can travel both ways. When it does, Pacto shows a single warning with the more serious result.',
    },
  },

  diagram: {
    title: { es: 'Cómo está armado', en: 'How it fits together' },
    lead: { es: 'Un solo motor para quien revisa a mano y para quien lo quiere automático.', en: 'One engine for those who check by hand and those who want it automated.' },
    here: { es: 'Los archivos se quedan donde están: no se mandan a ningún servidor', en: 'Files stay where they are: they are not sent to any server' },
    inputs: [
      { title: { es: 'Página web', en: 'Web page' }, text: { es: 'Se sueltan las dos versiones y se ve el resultado', en: 'Drop both versions and see the result' } },
      { title: { es: 'Terminal y GitHub', en: 'Terminal and GitHub' }, text: { es: 'Una acción revisa cada propuesta de cambio y la detiene si rompe algo', en: 'An action checks every pull request and fails it if something breaks' } },
    ],
    engine: {
      title: { es: 'Comparador', en: 'Comparer' },
      text: { es: 'TypeScript: junta las dos versiones y juzga cada cambio según quién manda el dato', en: 'TypeScript: lines up both versions and judges each change by who sends the data' },
    },
    report: {
      title: { es: 'Informe', en: 'Report' },
      text: { es: 'Qué rompe, por qué, qué operaciones afecta y qué número de versión toca', en: 'What breaks, why, which operations it affects and what version number is due' },
    },
    source: {
      title: { es: 'Un solo archivo', en: 'A single file' },
      text: { es: 'La acción se empaqueta completa, así que no instala nada al correr', en: 'The action ships as one bundle, so it installs nothing when it runs' },
    },
    before: { es: 'Antes de publicar', en: 'Before release' },
  },

  steps: {
    title: { es: 'Cómo compara dos versiones', en: 'How it compares two versions' },
    lead: { es: 'Cinco pasos, de la operación completa al dato más pequeño.', en: 'Five steps, from the whole operation to the smallest value.' },
    items: [
      { title: { es: 'Emparejar', en: 'Match' }, text: { es: 'Une cada operación con la suya, aunque un parámetro de la ruta cambie de nombre.', en: 'Pairs each operation with its counterpart, even if a path parameter was renamed.' } },
      { title: { es: 'Separar', en: 'Separate' }, text: { es: 'Distingue lo que se manda de lo que se recibe.', en: 'Tells what is sent from what is received.' } },
      { title: { es: 'Simplificar', en: 'Simplify' }, text: { es: 'Deja igual lo que dice lo mismo escrito de otra forma.', en: 'Treats the same thing written in different ways as equal.' } },
      { title: { es: 'Juzgar', en: 'Judge' }, text: { es: 'Rompe, con cuidado o compatible, siempre con su razón.', en: 'Breaks, take care or compatible, always with a reason.' } },
      { title: { es: 'Juntar', en: 'Group' }, text: { es: 'Un cambio que afecta a veinte operaciones se cuenta una vez, con la lista completa.', en: 'A change that affects twenty operations is counted once, with the full list.' } },
    ],
    caption: { es: 'El ejemplo incluido: cinco cambios que rompen una API de pedidos, cada uno con su razón.', en: 'The included example: five changes that break an orders API, each with its reason.' },
  },

  proof: {
    title: { es: 'Cómo se comprobó', en: 'How it was tested' },
    items: [
      { title: { es: 'De ida y de vuelta', en: 'In both directions' }, text: { es: 'Los 35 tipos de cambio se prueban dos veces: como dato que se manda y como dato que se recibe.', en: 'All 35 kinds of change are tested twice: as data being sent and as data being received.' } },
      { title: { es: 'Sin falsas alarmas', en: 'No false alarms' }, text: { es: 'Lo mismo escrito de otra forma no debe marcar nada, ni una API comparada consigo misma.', en: 'The same thing written differently must raise nothing, and neither must an API compared with itself.' } },
      { title: { es: 'La acción, usándola', en: 'The action, by using it' }, text: { es: 'En cada cambio, GitHub corre la acción sobre el ejemplo y comprueba que encuentre lo que rompe.', en: 'On every change, GitHub runs the action on the example and checks that it finds what breaks.' } },
      { title: { es: 'Archivos ajenos', en: 'Other people’s files' }, text: { es: 'Un nombre escrito con mala intención no debe volverse formato ni una orden en la terminal.', en: 'A name written with bad intent must not turn into formatting or a terminal command.' } },
    ],
    storyTitle: { es: 'De más de 90 segundos a menos de uno', en: 'From over 90 seconds to under one' },
    story: {
      es: 'La primera versión recorría todo de nuevo en cada operación. Con mil operaciones y 600 componentes enlazados entre sí, no terminaba en 90 segundos. Ahora compara cada componente una sola vez y después sigue quién usa a quién. En mi computadora tarda 0.2 segundos, y una prueba cuida que no vuelva a pasar.',
      en: 'The first version walked through everything again for each operation. With a thousand operations and 600 components linked to each other, it did not finish in 90 seconds. Now it compares each component once and then follows who uses whom. It takes 0.2 seconds on my computer, and a test makes sure it does not happen again.',
    },
  },

  limits: {
    title: { es: 'Lo que no hace', en: 'What it does not do' },
    items: [
      { es: 'Solo ve lo que está escrito. Si la API cambia y su descripción no, Pacto no se entera.', en: 'It only sees what is written down. If the API changes and its description does not, Pacto cannot know.' },
      { es: 'No lee Swagger 2.0 ni descripciones repartidas en varios archivos: hay que unirlas antes.', en: 'It does not read Swagger 2.0 or descriptions split across files: they have to be merged first.' },
      { es: 'No sustituye las pruebas de la API ni hablar con quienes la usan.', en: 'It does not replace testing the API or talking to the people who use it.' },
    ],
    doubtTitle: { es: 'Cuando no puede saberlo', en: 'When it cannot know' },
    doubt: {
      es: 'Agregar un estado nuevo a un pedido puede romper a un cliente y a otro no: depende de cómo lo programaron. Esos cambios, y las reglas que Pacto no sabe comparar, salen «con cuidado» en lugar de callarse.',
      en: 'Adding a new status to an order may break one client and not another: it depends on how they wrote it. Those changes, and the rules Pacto cannot compare, are marked “take care” instead of being left out.',
    },
  },

  origin: {
    es: 'Pacto es un proyecto propio. La API de pedidos del ejemplo es inventada.',
    en: 'Pacto is a personal project. The orders API in the example is made up.',
  },
};
