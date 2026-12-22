/**
 * Caso completo de Glosa. Todo sale del repositorio (motor/, ejemplos/ y README) o de una medición:
 * - 20 registros y 14 catálogos: motor/campos.go y motor/catalogo/anexo22.json.
 * - 22,001 renglones en 0.7 s: mediana de cinco corridas del .wasm en Node, con mil pedimentos ficticios sin errores.
 * - 1.2 MB: lo que se descarga del motor publicado, comprimido.
 * - Los tres errores: renglón 8 de ejemplos/m9999003.352, con el texto que devuelve el motor.
 */
export default {
  id: 'glosa',
  file: 'caso-glosa.html',
  title: {
    es: 'Encontrar el error antes de que detenga el pedimento',
    en: 'Finding the mistake before it stops the shipment',
  },
  description: {
    es: 'Caso completo de Glosa: un motor de reglas en Go que revisa el archivo de pedimentos en el navegador, sin subirlo.',
    en: 'Full case study of Glosa: a rules engine in Go that checks Mexican customs files in the browser, with no upload.',
  },
  lead: {
    es: 'Glosa revisa el archivo con el que se valida un pedimento de aduana y señala cada error con su línea, su campo y la regla que incumple. Todo pasa en el navegador: el archivo nunca se sube.',
    en: 'Glosa checks the file used to validate a Mexican customs declaration and flags every mistake with its line, its field and the rule it breaks. It all happens in the browser: the file is never uploaded.',
  },
  facts: [
    { n: '20', label: { es: 'tipos de registro revisados campo por campo', en: 'record types checked field by field' } },
    { n: '14', label: { es: 'catálogos oficiales del Anexo 22', en: 'official catalogs from Anexo 22' } },
    { n: '0.7 s', label: { es: 'para revisar 22,001 renglones', en: 'to check 22,001 lines' } },
  ],

  problem: {
    title: { es: 'El problema', en: 'The problem' },
    text: [
      {
        es: 'Antes de pagar un pedimento, la agencia aduanal manda un archivo de texto a validar. Si un solo campo está mal, el archivo se rechaza y hay que corregirlo y mandarlo otra vez.',
        en: 'Before a customs declaration is paid, the customs agency sends a text file to be validated. If a single field is wrong, the file is rejected and has to be fixed and sent again.',
      },
      {
        es: 'Buscar ese campo a mano es difícil porque el archivo no está hecho para leerse. Así se ve el renglón de una sola mercancía:',
        en: 'Finding that field by hand is hard because the file was never meant to be read. This is the line for a single item:',
      },
    ],
    ask: { es: 'Este renglón tiene tres errores. ¿Los ves?', en: 'This line has three mistakes. Can you spot them?' },
    show: { es: 'Muéstrame los errores', en: 'Show me the mistakes' },
    hide: { es: 'Ocultar los errores', en: 'Hide the mistakes' },
    // [texto] o [texto, número de error]
    line: [
      ['551|6000125|94033001|'], ['3', 1], ['|00|'], ['ESCRITÓRIOS DE MADERA DE DEMOSTRACION', 2],
      ['|4349.60000|22485|'], ['30000', 3], ['|1200.00|5.000|6|5.00000|6||0|1||||CHN|USA|||||'],
    ],
    errors: [
      {
        title: { es: 'La partida debía ser la 2', en: 'The item number should be 2' },
        text: { es: 'Las partidas van consecutivas y la anterior fue la 1.', en: 'Items are numbered in sequence and the previous one was 1.' },
      },
      {
        title: { es: 'Sobra un acento', en: 'There is an accent' },
        text: { es: 'El archivo es texto ASCII: la «Ó» no se admite.', en: 'The file is plain ASCII text: “Ó” is not allowed.' },
      },
      {
        title: { es: 'El precio no cuadra con los dólares', en: 'The price does not match the dollars' },
        text: { es: '1,200 dólares por 18.12345 son $21,748, no $30,000. Se tolera un peso de diferencia.', en: '1,200 dollars at 18.12345 is $21,748 pesos, not $30,000. The tolerance is one peso.' },
      },
    ],
    note: { es: 'Archivo ficticio, incluido como ejemplo en Glosa.', en: 'Fictional file, included in Glosa as an example.' },
  },

  decision: {
    title: { es: 'La decisión difícil', en: 'The hard decision' },
    text: {
      es: 'El archivo trae datos del importador, precios y proveedores. Quería que la revisión sirviera en una página y también en la terminal, sin pedirle a nadie que me mande ese archivo. Había tres caminos:',
      en: 'The file holds importer data, prices and suppliers. I wanted the check to work on a web page and in the terminal, without asking anyone to send me that file. There were three ways to do it:',
    },
    options: [
      {
        title: { es: 'Un servidor', en: 'A server' },
        text: { es: 'Un solo motor, pero cada archivo tendría que salir de la computadora de quien lo revisa. También habría que pagar y cuidar el servidor.', en: 'A single engine, but every file would have to leave the user’s computer. The server would also need paying for and looking after.' },
      },
      {
        title: { es: 'Las reglas dos veces', en: 'The rules written twice' },
        text: { es: 'TypeScript para la página y otro lenguaje para la terminal. Con el tiempo, las dos versiones dejarían de decir lo mismo.', en: 'TypeScript for the page and another language for the terminal. Over time, the two versions would stop agreeing.' },
      },
      {
        chosen: true,
        title: { es: 'Un motor en Go, compilado a WebAssembly', en: 'One engine in Go, compiled to WebAssembly' },
        text: { es: 'Las reglas se escriben una vez. El mismo código corre en la terminal y dentro del navegador, y el archivo no se mueve de su lugar.', en: 'The rules are written once. The same code runs in the terminal and inside the browser, and the file stays where it is.' },
      },
    ],
    chosen: { es: 'Lo que elegí', en: 'What I chose' },
    cost: {
      es: 'Tiene un costo: el navegador descarga 1.2 MB de motor la primera vez. Lo acepté porque a cambio nadie tiene que confiarle su archivo a un servidor.',
      en: 'It has a cost: the browser downloads a 1.2 MB engine the first time. I accepted it because, in return, nobody has to trust a server with their file.',
    },
  },

  diagram: {
    title: { es: 'Cómo está armado', en: 'How it fits together' },
    lead: { es: 'Dos entradas, un motor y el mismo reporte.', en: 'Two ways in, one engine and the same report.' },
    here: { es: 'Todo esto pasa en la computadora de quien lo usa', en: 'All of this happens on the user’s computer' },
    inputs: [
      {
        title: { es: 'Página web', en: 'Web page' },
        text: { es: 'React manda el archivo a un Web Worker, para que la pantalla no se congele', en: 'React sends the file to a Web Worker, so the screen never freezes' },
      },
      {
        title: { es: 'Terminal', en: 'Terminal' },
        text: { es: 'Un comando recibe la ruta del archivo', en: 'A command takes the path of the file' },
      },
    ],
    engine: {
      title: { es: 'Motor de reglas en Go', en: 'Rules engine in Go' },
      text: { es: 'En la página corre como WebAssembly; en la terminal, como programa normal', en: 'On the page it runs as WebAssembly; in the terminal, as a regular program' },
    },
    report: {
      title: { es: 'Reporte', en: 'Report' },
      text: { es: 'Línea, campo, mensaje y de dónde sale la regla', en: 'Line, field, message and where the rule comes from' },
    },
    source: {
      title: { es: 'Anexo 22, en PDF', en: 'Anexo 22, as a PDF' },
      text: { es: 'Un script en Python saca los 14 catálogos, se revisan a mano y quedan dentro del motor', en: 'A Python script extracts the 14 catalogs, which are checked by hand and built into the engine' },
    },
    before: { es: 'Antes de publicar', en: 'Before release' },
  },

  steps: {
    title: { es: 'Cómo revisa un archivo', en: 'How it checks a file' },
    lead: { es: 'Cinco pasos, del renglón suelto al archivo completo.', en: 'Five steps, from a single line to the whole file.' },
    items: [
      { title: { es: 'Leer', en: 'Read' }, text: { es: 'Separa renglones y campos, y agrupa los de cada pedimento.', en: 'Splits lines and fields, and groups those of each declaration.' } },
      { title: { es: 'Estructura', en: 'Structure' }, text: { es: '¿Están los registros obligatorios y en su orden?', en: 'Are the required records there, and in order?' } },
      { title: { es: 'Campos', en: 'Fields' }, text: { es: 'Tipo, longitud, fechas reales y claves que existan en el catálogo.', en: 'Type, length, real dates and codes that exist in the catalog.' } },
      { title: { es: 'Relaciones', en: 'Relations' }, text: { es: 'Lo que un renglón dice contra lo que dice otro: partidas, fracciones, tasas y tipo de cambio.', en: 'What one line says against another: items, tariff codes, rates and exchange rate.' } },
      { title: { es: 'Cierre', en: 'Closing' }, text: { es: 'El último registro debe contar bien los pedimentos y los renglones.', en: 'The last record must count declarations and lines correctly.' } },
    ],
    caption: { es: 'El ejemplo con errores: 12 renglones, 20 errores y 1 aviso, cada uno en su lugar.', en: 'The example with mistakes: 12 lines, 20 errors and 1 warning, each in its place.' },
  },

  proof: {
    title: { es: 'Cómo se comprobó', en: 'How it was tested' },
    items: [
      { title: { es: 'El motor en Go', en: 'The Go engine' }, text: { es: 'Siete pruebas. En 26 casos se rompe una regla a propósito y se exige el error en su línea y su campo.', en: 'Seven tests. In 26 cases a rule is broken on purpose and the error must appear on its line and field.' } },
      { title: { es: 'El motor ya compilado', en: 'The compiled engine' }, text: { es: 'Otras cinco pruebas corren sobre el archivo WebAssembly, no sobre una imitación.', en: 'Another five tests run against the WebAssembly file, not a stand-in.' } },
      { title: { es: 'Los archivos correctos', en: 'Correct files' }, text: { es: 'También se exige lo contrario: dos ejemplos sin errores deben salir sin un solo aviso.', en: 'The opposite is required too: two examples with no mistakes must come out without a single warning.' } },
      { title: { es: 'Velocidad', en: 'Speed' }, text: { es: 'Mil pedimentos ficticios, 22,001 renglones, en 0.7 segundos. Lo medí en mi computadora con el motor compilado; en otra puede variar.', en: 'One thousand fictional declarations, 22,001 lines, in 0.7 seconds. Measured on my computer with the compiled engine; yours may differ.' } },
    ],
  },

  limits: {
    title: { es: 'Lo que no hace', en: 'What it does not do' },
    items: [
      { es: 'No sustituye la validación oficial: revisa una parte de las reglas, y un archivo limpio aquí todavía puede ser rechazado.', en: 'It does not replace the official validation: it covers part of the rules, and a clean file here can still be rejected.' },
      { es: 'No consulta sistemas del SAT, así que no sabe si una patente o un RFC existen.', en: 'It does not query tax authority systems, so it cannot tell whether a broker licence or tax ID exists.' },
      { es: 'No recalcula impuestos: suma los que declara el archivo.', en: 'It does not recalculate taxes: it adds up the ones the file declares.' },
    ],
    doubtTitle: { es: 'Cuando la regla no es clara', en: 'When the rule is unclear' },
    doubt: {
      es: 'Los lineamientos no dicen si el último registro se cuenta a sí mismo. En vez de adivinar y marcar un error falso, Glosa acepta las dos cuentas y lo explica en el repositorio.',
      en: 'The guidelines do not say whether the last record counts itself. Instead of guessing and raising a false error, Glosa accepts both counts and explains it in the repository.',
    },
  },

  origin: {
    es: 'Glosa es un proyecto propio. Trabajé con agentes aduanales en Lázaro Cárdenas, pero aquí no hay código ni datos de ese trabajo: las reglas salen de documentos públicos y los archivos de ejemplo son inventados.',
    en: 'Glosa is a personal project. I worked with customs brokers in Lázaro Cárdenas, but none of that work’s code or data is here: the rules come from public documents and the example files are made up.',
  },
};
