import { asset } from '../paths.js';

const img = (id, n, es, en) => ({ src: asset(`assets/projects/${id}/${n}.webp`), alt: { es, en } });

const GH = 'https://github.com/ChristianIvanDev';
const PAGES = 'https://christianivandev.github.io';

export const PROJECTS = [
  {
    id: 'franja',
    group: 'web',
    featured: false,
    release: '2026-11-07',
    link: { href: `${PAGES}/franja/`, kind: 'demo' },
    code: `${GH}/franja`,
    stack: ['React', 'TypeScript', 'Intl API', 'Vitest'],
    title: { es: 'Franja', en: 'Franja' },
    summary: {
      es: 'Planificador de reuniones entre zonas horarias: encuentra la hora en la que todo el equipo coincide.',
      en: 'A meeting planner across time zones: finds the hour when the whole team overlaps.',
    },
    features: {
      es: [
        'Las 420 zonas horarias del mundo, con búsqueda por país, desfase o abreviatura',
        'Franja común resaltada y sugerencia del mejor horario',
        'Horario de verano, días de 23 y 25 horas y fines de semana de cada zona',
        'Exporta a Google Calendar o .ics y se comparte con un enlace, sin cuentas',
      ],
      en: [
        "All 420 of the world's time zones, searchable by country, offset or abbreviation",
        'Highlighted overlap and a suggested best time',
        "Daylight saving time, 23- and 25-hour days and each zone's weekends",
        'Exports to Google Calendar or .ics and is shared with a link, no accounts',
      ],
    },
    images: [img('franja', 1, 'Línea de tiempo con cinco personas en distintas ciudades y la franja común resaltada', 'Timeline with five people in different cities and the shared slot highlighted')],
  },
  {
    id: 'sinnube',
    group: 'web',
    featured: false,
    release: '2026-11-21',
    link: { href: `${PAGES}/sinnube/`, kind: 'demo' },
    code: `${GH}/sinnube`,
    stack: ['React', 'TypeScript', 'Web Workers', 'pdf-lib'],
    title: { es: 'Sinnube', en: 'Sinnube' },
    summary: {
      es: 'Herramientas de PDF e imágenes que funcionan en el navegador: tus archivos nunca se suben a un servidor.',
      en: 'PDF and image tools that run in the browser: your files are never uploaded to a server.',
    },
    features: {
      es: [
        'Une, divide y reordena PDF; convierte fotos en un PDF',
        'Comprime imágenes en paralelo con Web Workers',
        'Muestra y borra la ubicación GPS de las fotos sin perder calidad',
        'Funciona sin internet y demuestra que no envía ningún archivo',
      ],
      en: [
        'Merge, split and reorder PDFs; turn photos into a PDF',
        'Compresses images in parallel with Web Workers',
        "Shows and removes photos' GPS location without losing quality",
        'Works offline and proves it never sends a file',
      ],
    },
    images: [img('sinnube', 1, 'Herramienta para dividir un PDF con las miniaturas de sus páginas elegidas', 'Tool to split a PDF with thumbnails of the chosen pages')],
  },
  {
    id: 'lupa',
    group: 'web',
    featured: false,
    release: '2026-11-27',
    link: { href: `${PAGES}/lupa/`, kind: 'demo' },
    code: `${GH}/lupa`,
    stack: ['React', 'TypeScript', 'CodeMirror', 'Vitest'],
    title: { es: 'Lupa', en: 'Lupa' },
    summary: {
      es: 'Analizador de código Luau para Roblox: encuentra errores, problemas de rendimiento y riesgos de seguridad, y explica cómo arreglarlos.',
      en: 'A Luau code analyzer for Roblox: finds bugs, performance problems and security risks, and explains how to fix them.',
    },
    features: {
      es: [
        'Analizador sintáctico de Luau propio, con ámbitos de variables como en Roblox',
        '18 reglas de seguridad, errores, rendimiento, API obsoleta y estilo',
        'Cada problema subrayado en su línea, con un ejemplo de antes y después',
        'Funciona en el navegador: el código no sale de tu computadora',
      ],
      en: [
        'Its own Luau parser, with variable scopes as in Roblox',
        '18 rules for security, bugs, performance, deprecated API and style',
        'Each problem underlined on its line, with a before-and-after example',
        'Runs in the browser: the code never leaves your computer',
      ],
    },
    images: [img('lupa', 1, 'Script de tienda con un RemoteEvent subrayado y la explicación de cómo validarlo', 'Shop script with an underlined RemoteEvent and the explanation of how to validate it')],
  },
  {
    id: 'arancel',
    group: 'web',
    featured: false,
    release: '2026-11-28',
    link: { href: `${PAGES}/arancel/`, kind: 'demo' },
    code: `${GH}/arancel`,
    stack: ['React', 'TypeScript', 'Vite', 'Vitest'],
    title: { es: 'Arancel', en: 'Arancel' },
    summary: {
      es: 'Simulador de pedimentos de importación para México: calcula IGI, DTA, IEPS, IVA y prevalidación con las cuotas de 2026.',
      en: 'An import declaration simulator for Mexico: calculates import duty, customs fees, excise tax, VAT and prevalidation with the 2026 rates.',
    },
    features: {
      es: [
        'Valor en aduana con fletes, seguros e Incoterms, partida por partida',
        'Cuadro de liquidación ajustado a pesos completos, como el pedimento',
        'Cada paso explicado con el artículo de la ley que lo fundamenta',
        'Se comparte con un enlace y se imprime',
      ],
      en: [
        'Customs value with freight, insurance and Incoterms, item by item',
        'Settlement table rounded to whole pesos, as on the declaration',
        'Each step explained with the article of law behind it',
        'Shared with a link and printable',
      ],
    },
    images: [img('arancel', 1, 'Simulación de una importación con el cuadro de liquidación de DTA, IGI, IVA y prevalidación', 'An import simulation with the settlement table of customs fees, duty, VAT and prevalidation')],
  },
  {
    id: 'tronco',
    group: 'web',
    featured: false,
    release: '2026-11-28',
    link: { href: `${PAGES}/tronco/`, kind: 'demo' },
    code: `${GH}/tronco`,
    stack: ['React', 'TypeScript', 'SVG', 'Vitest'],
    title: { es: 'Tronco', en: 'Tronco' },
    summary: {
      es: 'Curso interactivo de Git en español con una terminal simulada en el navegador y un grafo de commits que se dibuja mientras escribes.',
      en: 'An interactive Git course in Spanish with a simulated terminal in the browser and a commit graph drawn as you type.',
    },
    features: {
      es: [
        'Siete lecciones, del primer commit a resolver un conflicto, con objetivos que se comprueban solos',
        'Git simulado con ramas, fusiones línea por línea y conflictos',
        'Terminal con historial, autocompletado y mensajes como los de Git en español',
        'Editor de archivos para resolver conflictos y progreso guardado',
      ],
      en: [
        'Seven lessons, from the first commit to resolving a conflict, with goals that check themselves',
        'Simulated Git with branches, line-by-line merges and conflicts',
        'Terminal with history, autocomplete and messages like Git in Spanish',
        'File editor to resolve conflicts and saved progress',
      ],
    },
    images: [img('tronco', 1, 'Lección de conflictos: la terminal, el grafo de las dos ramas y el archivo en conflicto', 'Conflict lesson: the terminal, the graph of both branches and the conflicted file')],
  },
  {
    id: 'malla',
    group: 'web',
    featured: false,
    release: '2026-12-11',
    link: { href: `${PAGES}/malla/`, kind: 'demo' },
    code: `${GH}/malla`,
    stack: ['React', 'TypeScript', 'three.js', 'glTF'],
    title: { es: 'Malla', en: 'Malla' },
    summary: {
      es: 'Inspector de modelos 3D en el navegador que detecta qué los hace pesados y exporta una versión optimizada.',
      en: 'A 3D model inspector in the browser that finds what makes models heavy and exports an optimized version.',
    },
    features: {
      es: [
        'Abre GLB, glTF, OBJ, FBX y STL con sus texturas',
        'Informe de optimización con nota de 0 a 100',
        'Vista de UVs, texturas, animaciones y árbol de la escena',
        'Exporta un GLB once veces más ligero en el modelo de ejemplo',
      ],
      en: [
        'Opens GLB, glTF, OBJ, FBX and STL with their textures',
        'Optimization report with a score from 0 to 100',
        'UV view, textures, animations and scene tree',
        'Exports a GLB eleven times lighter on the sample model',
      ],
    },
    images: [img('malla', 1, 'Faro en una isla con el informe de optimización a un lado', 'Lighthouse on an island with the optimization report beside it')],
  },
  {
    id: 'ramaje',
    group: 'web',
    featured: false,
    release: '2026-12-23',
    link: { href: `${PAGES}/ramaje/`, kind: 'demo' },
    code: `${GH}/ramaje`,
    stack: ['React', 'TypeScript', 'Canvas', 'GitHub API'],
    title: { es: 'Ramaje', en: 'Ramaje' },
    summary: {
      es: 'La historia de cualquier repositorio de GitHub como un mapa: ramas, merges y quién cambió qué.',
      en: 'The history of any GitHub repository as a map: branches, merges and who changed what.',
    },
    features: {
      es: [
        'Grafo de commits con ramas y merges, dibujado en Canvas',
        'Archivos que más cambian y actividad del equipo por día y hora',
        'Repetición animada de cómo creció el repositorio',
        'Enlaces que guardan la vista y cuidan el cupo de la API',
      ],
      en: [
        'Commit graph with branches and merges, drawn on Canvas',
        'Most-changed files and team activity by day and hour',
        'Animated replay of how the repository grew',
        'Links that keep the view and care for the API quota',
      ],
    },
    images: [img('ramaje', 1, 'Grafo de commits con ramas de colores y el detalle de un commit', 'Commit graph with colored branches and a commit detail')],
  },
  {
    id: 'aguante',
    group: 'web',
    featured: false,
    release: '2027-01-05',
    link: { href: `${PAGES}/aguante/`, kind: 'demo' },
    code: `${GH}/aguante`,
    stack: ['TypeScript', 'three.js', 'Web Audio', 'Gamepad API'],
    title: { es: 'Aguante', en: 'Aguante' },
    summary: {
      es: 'Shooter de zombis por oleadas en 3D que se juega en el navegador, con ratón y teclado, mando o en el teléfono.',
      en: 'A wave-based 3D zombie shooter played in the browser, with mouse and keyboard, a gamepad or on a phone.',
    },
    features: {
      es: [
        'Tres armas y tres tipos de zombi que rodean autos y edificios para llegar a ti',
        'Una mejora a elegir entre oleadas y récord guardado',
        'Modelos, efectos y sonido hechos con código, sin assets',
        'Simulación a paso fijo que se comporta igual a 30 o a 144 fps',
      ],
      en: [
        'Three weapons and three zombie types that go around cars and buildings to reach you',
        'An upgrade to choose between waves and a saved high score',
        'Models, effects and sound made with code, no assets',
        'Fixed-step simulation that behaves the same at 30 or 144 fps',
      ],
    },
    images: [img('aguante', 1, 'Combate en la oleada 7: la horda rodea al sobreviviente mientras dispara', 'Combat in wave 7: the horde surrounds the survivor while he shoots')],
  },
  {
    id: 'palomita',
    group: 'web',
    featured: false,
    release: '2027-01-19',
    link: { href: `${PAGES}/palomita/`, kind: 'demo' },
    code: `${GH}/palomita`,
    stack: ['Python', 'FastAPI', 'React', 'Pyodide'],
    title: { es: 'Palomita', en: 'Palomita' },
    summary: {
      es: 'Corrector de ejercicios de Python para clases: el alumno ve al instante qué pruebas pasa y el profesor sigue el avance del grupo en vivo.',
      en: 'A Python exercise grader for classes: students instantly see which tests pass and the teacher follows the group live.',
    },
    features: {
      es: [
        'Pistas en español según el error, con casos ocultos que no se pueden adivinar',
        'Panel del profesor en vivo y editor de ejercicios propios',
        'Corrección aislada en el servidor con FastAPI',
        'Modo demo que corre Python en el navegador con Pyodide',
      ],
      en: [
        'Hints in Spanish based on the error, with hidden cases that cannot be guessed',
        "Live teacher dashboard and an editor for the teacher's own exercises",
        'Isolated grading on the server with FastAPI',
        'Demo mode that runs Python in the browser with Pyodide',
      ],
    },
    images: [img('palomita', 1, 'Un ejercicio con el editor de código y los resultados con la pista de cada caso que falla', 'An exercise with the code editor and the results with a hint for each failing case')],
  },
  {
    id: 'habil',
    group: 'web',
    featured: false,
    release: '2027-01-30',
    link: { href: `${PAGES}/habil/`, kind: 'demo' },
    code: `${GH}/habil`,
    stack: ['TypeScript', 'React', 'JSON Schema', 'iCalendar'],
    title: { es: 'Hábil', en: 'Hábil' },
    summary: {
      es: 'Días hábiles y festivos oficiales de México con su fundamento legal, una calculadora de plazos y una API gratuita.',
      en: "Mexico's business days and official holidays with their legal basis, a deadline calculator and a free API.",
    },
    features: {
      es: [
        'Calendario de 1970 a 2100 con las reglas de cada época de la Ley Federal del Trabajo',
        'Calculadora de plazos que explica qué días cuentan y cuáles se saltan',
        'API estática en JSON y .ics, versionada y con su contrato en JSON Schema',
        'Fechas sin zona horaria para que un festivo nunca cambie de día',
      ],
      en: [
        'Calendar from 1970 to 2100 with the rules of each period of the Federal Labor Law',
        'Deadline calculator that explains which days count and which are skipped',
        'Static API in JSON and .ics, versioned and with its JSON Schema contract',
        'Dates without time zones so a holiday never shifts a day',
      ],
    },
    images: [img('habil', 1, 'Calendario de 2026 con los descansos obligatorios, los días tradicionales y las fechas cívicas', 'The 2026 calendar with mandatory rest days, traditional days and civic dates')],
  },
  {
    id: 'quincena',
    group: 'web',
    featured: false,
    release: '2027-02-08',
    link: { href: `${PAGES}/quincena/`, kind: 'demo' },
    code: `${GH}/quincena`,
    stack: ['React', 'TypeScript', 'Vite', 'Vitest'],
    title: { es: 'Quincena', en: 'Quincena' },
    summary: {
      es: 'Calculadoras de nómina para México: sueldo neto, aguinaldo, PTU y finiquito con el ISR y el IMSS de 2026.',
      en: 'Payroll calculators for Mexico: net salary, year-end bonus, profit sharing and severance with the 2026 income tax and social security.',
    },
    features: {
      es: [
        'Tarifa del ISR, subsidio para el empleo y cuotas del IMSS de 2026',
        'El ISR de aguinaldo y PTU por los dos métodos de la ley, lado a lado',
        'Finiquito y liquidación con indemnización y prima de antigüedad',
        'Cada cifra con sus cuentas y su fundamento legal',
      ],
      en: [
        'The 2026 income tax table, employment subsidy and social security fees',
        'Income tax on bonus and profit sharing by both legal methods, side by side',
        'Severance with indemnity and seniority premium',
        'Every figure with its math and legal basis',
      ],
    },
    images: [img('quincena', 1, 'Calculadora de sueldo neto con el ISR y las cuotas del IMSS de un sueldo de 20,000 pesos', 'Net salary calculator with the income tax and social security on a 20,000 peso salary')],
  },
  {
    id: 'grano',
    group: 'web',
    featured: false,
    release: '2027-02-16',
    link: { href: `${PAGES}/grano/`, kind: 'demo' },
    code: `${GH}/grano`,
    stack: ['TypeScript', 'Canvas', 'React', 'Vitest'],
    title: { es: 'Grano', en: 'Grano' },
    summary: {
      es: 'Simulador de partículas en el navegador: arena, agua, fuego, lava y más, cada grano con su física y sus reacciones a 60 pasos por segundo.',
      en: 'A particle simulator in the browser: sand, water, fire, lava and more, each grain with its own physics and reactions at 60 steps per second.',
    },
    features: {
      es: [
        'Diez materiales que se acomodan por densidad y reaccionan entre sí',
        'Fuego que se propaga y lava que con el agua se vuelve piedra',
        'Regiones que se duermen cuando nada cambia: un paso pasa de 4.4 ms a 0.1 ms',
        'Escenas de ejemplo y pincel para dibujar con el ratón o el dedo',
      ],
      en: [
        'Ten materials that settle by density and react with each other',
        'Fire that spreads and lava that turns to stone with water',
        'Regions that sleep when nothing changes: a step drops from 4.4 ms to 0.1 ms',
        'Example scenes and a brush to draw with the mouse or a finger',
      ],
    },
    images: [img('grano', 1, 'Un volcán cuya lava baja por la montaña hasta el lago y suelta vapor', 'A volcano whose lava flows down the mountain into the lake and gives off steam')],
  },
  {
    id: 'traza',
    group: 'web',
    featured: false,
    release: '2027-02-23',
    link: { href: `${PAGES}/traza/`, kind: 'demo' },
    code: `${GH}/traza`,
    stack: ['React', 'TypeScript', 'SVG', 'Vitest'],
    title: { es: 'Traza', en: 'Traza' },
    summary: {
      es: 'Algoritmos paso a paso en español: ordenamientos, búsquedas y grafos con el pseudocódigo resaltado y cada decisión explicada.',
      en: 'Algorithms step by step in Spanish: sorting, searching and graphs with highlighted pseudocode and every decision explained.',
    },
    features: {
      es: [
        'Diez algoritmos, de burbuja a Dijkstra, con su complejidad',
        'Avanzar, retroceder, reproducir o saltar a cualquier paso',
        'Datos aleatorios, ordenados, al revés o los tuyos',
        'Pruebas que comparan los resultados con la teoría',
      ],
      en: [
        'Ten algorithms, from bubble sort to Dijkstra, with their complexity',
        'Step forward, back, play or jump to any step',
        'Random, sorted, reversed or your own data',
        'Tests that check the results against the theory',
      ],
    },
    images: [img('traza', 1, 'Quicksort a la mitad con la línea del pseudocódigo resaltada y los contadores', 'Quicksort halfway with the pseudocode line highlighted and the counters')],
  },
  {
    id: 'campana',
    group: 'web',
    featured: false,
    release: '2027-03-02',
    link: { href: `${PAGES}/campana/`, kind: 'demo' },
    code: `${GH}/campana`,
    stack: ['React', 'TypeScript', 'Web Workers', 'Vitest'],
    title: { es: 'Campana', en: 'Campana' },
    summary: {
      es: 'Horarios escolares sin choques: cada profesor, grupo y aula en un solo lugar a la vez, con las horas libres al mínimo.',
      en: 'School timetables with no clashes: every teacher, class and room in one place at a time, with free periods kept to a minimum.',
    },
    features: {
      es: [
        'Diagnóstico que explica por qué un horario es imposible',
        'Armado con búsqueda con regreso y mejora con recocido simulado',
        'Vista por grupo, profesor o aula, y ajustes a mano con choques en vivo',
        'Imprime, exporta a CSV y se comparte con un enlace',
      ],
      en: [
        'A diagnosis that explains why a timetable is impossible',
        'Built with backtracking search and improved with simulated annealing',
        'Views by class, teacher or room, and manual moves with live clash checks',
        'Prints, exports to CSV and shares with a link',
      ],
    },
    images: [img('campana', 1, 'El horario de 1° A sin choques, con el resumen de horas libres arriba', 'The timetable for class 1A with no clashes and the free period summary on top')],
  },
  {
    id: 'chispa',
    group: 'web',
    featured: false,
    release: '2027-03-08',
    link: { href: `${PAGES}/chispa/`, kind: 'demo' },
    code: `${GH}/chispa`,
    stack: ['React', 'TypeScript', 'SVG', 'Vitest'],
    title: { es: 'Chispa', en: 'Chispa' },
    summary: {
      es: 'Juego de lógica: conecta compuertas hasta cumplir la tabla de verdad, de un cable a una calculadora de dos bits.',
      en: 'A logic game: wire up gates until the truth table checks out, from a single wire to a two-bit calculator.',
    },
    features: {
      es: [
        'Catorce niveles, de NOT, AND y OR a un sumador completo',
        'Lo que construyes se vuelve un chip para los niveles siguientes',
        'Cables que se iluminan con la señal y tabla de verdad en vivo',
        'Se juega con mouse o con el dedo, y guarda tu progreso',
      ],
      en: [
        'Fourteen levels, from NOT, AND and OR to a full adder',
        'What you build becomes a chip for later levels',
        'Wires that light up with the signal and a live truth table',
        'Plays with a mouse or a finger, and saves your progress',
      ],
    },
    images: [img('chispa', 1, 'El nivel XOR resuelto con cuatro compuertas y los cables encendidos', 'The XOR level solved with four gates and the wires lit up')],
  },
  {
    id: 'criba',
    group: 'web',
    featured: false,
    release: '2027-03-13',
    link: { href: `${PAGES}/criba/`, kind: 'demo' },
    code: `${GH}/criba`,
    stack: ['React', 'TypeScript', 'Web Workers', 'Vitest'],
    title: { es: 'Criba', en: 'Criba' },
    summary: {
      es: 'Probador de expresiones regulares que explica cada parte del patrón en español, con patrones mexicanos listos.',
      en: 'A regular expression tester that explains every part of the pattern in plain Spanish, with ready-made Mexican patterns.',
    },
    features: {
      es: [
        'Explicación del patrón parte por parte, señalada al pasar el mouse',
        'Errores en su lugar exacto, con mensajes claros',
        'CURP, RFC, CLABE y NSS con revisión del dígito verificador',
        'Un patrón que se traba se detiene sin congelar la página',
      ],
      en: [
        'A part-by-part explanation of the pattern, highlighted on hover',
        'Errors pointed out in their exact spot, with clear messages',
        'CURP, RFC, CLABE and NSS with check digit validation',
        'A runaway pattern is stopped without freezing the page',
      ],
    },
    images: [img('criba', 1, 'El patrón de CURP sobre cuatro claves: dos válidas con su desglose y dos con errores', 'The CURP pattern on four IDs: two valid ones broken down and two with errors')],
  },
  {
    id: 'caza-de-monstruos',
    group: 'roblox',
    featured: true,
    link: { href: 'https://www.roblox.com/es/games/134450784529527/Caza-de-mounstruos', kind: 'roblox' },
    stack: ['Luau', 'Roblox Studio', 'DataStore'],
    title: { es: 'Caza de Monstruos', en: 'Caza de Monstruos (Monster Hunt)' },
    summary: {
      es: 'Juego de cacería de criaturas legendarias con tres modos, zona de obbys y progresión completa.',
      en: 'A game about hunting legendary creatures, with three modes, an obby zone and full progression.',
    },
    features: {
      es: [
        'Modos Cacería, Horda y Cabaña, con preparación que escala con el tamaño del mapa',
        'Wendigo, Mothman, Pie Grande, Chupacabras y Demonio de Jersey',
        'Zona de obbys con un obby temático por monstruo',
        'Tienda con pestaña premium, pase de temporada, recompensa diaria y contratos semanales',
        'Armería, sala de trofeos y guardado de datos seguro',
        'En español e inglés, adaptado a móvil y mando',
      ],
      en: [
        'Hunt, Horde and Cabin modes, with prep time that scales with map size',
        'Wendigo, Mothman, Bigfoot, Chupacabra and Jersey Devil',
        'Obby zone with a themed obby for each monster',
        'Shop with a premium tab, season pass, daily reward and weekly contracts',
        'Armory, trophy room and safe data saving',
        'In Spanish and English, adapted to mobile and gamepad',
      ],
    },
    images: [
      img('caza-de-monstruos', 1, 'Cacería nocturna en el bosque nevado con escopeta mientras vigila el Pie Grande', 'Night hunt in the snowy forest with a shotgun while Bigfoot watches'),
      img('caza-de-monstruos', 2, 'Zona de obbys vista desde arriba, con pistas de colores alrededor de un centro', 'Obby zone seen from above, with colorful tracks around a hub'),
      img('caza-de-monstruos', 3, 'Pantalla de la armería para elegir el equipo de partida', 'Armory screen to choose the match loadout'),
      img('caza-de-monstruos', 4, 'Pase de temporada con sus recompensas por nivel', 'Season pass with its rewards per level'),
    ],
  },
  {
    id: 'build-a-pipe',
    group: 'roblox',
    featured: true,
    link: { href: 'https://www.roblox.com/es/games/70899491861878/Build-a-Pipe', kind: 'roblox' },
    stack: ['Luau', 'Roblox Studio'],
    title: { es: 'Build a Pipe! [Plumbing Simulator]', en: 'Build a Pipe! [Plumbing Simulator]' },
    summary: {
      es: 'Simulador de fontanería: conecta tuberías y controla la presión del agua en dos modos de juego.',
      en: 'A plumbing simulator: connect pipes and manage water pressure across two game modes.',
    },
    features: {
      es: [
        'Modo Arcade',
        'Modo Realista: recorres el escenario y consultas el plano de la tubería en una tablet',
        'Niveles tutoriales guiados que presentan cada pieza nueva',
        'Tienda de objetos que ayudan a resolver los niveles',
      ],
      en: [
        'Arcade mode',
        'Realistic mode: walk the scene and check the pipe blueprint on a tablet',
        'Guided tutorial levels that introduce each new piece',
        'Item shop with tools that help solve levels',
      ],
    },
    images: [
      img('build-a-pipe', 1, 'Portada de Build a Pipe! con tuberías y agua', 'Build a Pipe! key art with pipes and water'),
      img('build-a-pipe', 2, 'Modo Realista dentro de una casa con el plano de la tubería', 'Realistic mode inside a house with the pipe blueprint'),
      img('build-a-pipe', 3, 'Nivel de tuberías donde hay que controlar la presión del agua', 'Pipe level where you have to manage water pressure'),
    ],
  },
  {
    id: 'haunted-obby',
    group: 'roblox',
    featured: false,
    link: { href: 'https://www.roblox.com/es/games/90518449117709/Escape-the-Haunted-Obby-HALLOWEEN', kind: 'roblox' },
    stack: ['Luau', 'Roblox Studio'],
    title: { es: 'Escape the Haunted Obby', en: 'Escape the Haunted Obby' },
    summary: {
      es: 'Obby de Halloween con ambientación embrujada y productos de pago dentro del juego.',
      en: 'A Halloween obby with a haunted setting and in-game paid products.',
    },
    features: {
      es: ['Tema y decoración de Halloween', 'Productos Skip Stage, Speed Boost y Stage Pack', 'Ícono y arte del juego'],
      en: ['Halloween theme and decoration', 'Skip Stage, Speed Boost and Stage Pack products', 'Game icon and art'],
    },
    images: [
      img('haunted-obby', 1, 'Ícono de Haunted Obby con un castillo embrujado y una calabaza', 'Haunted Obby icon with a haunted castle and a pumpkin'),
      img('haunted-obby', 2, 'Primera etapa del obby en un cementerio embrujado con calabazas', 'First obby stage in a haunted graveyard with pumpkins'),
    ],
  },
  {
    id: 'mecha-apex',
    group: 'roblox',
    featured: false,
    status: 'in-dev',
    stack: ['Luau', 'Roblox Studio'],
    title: { es: 'Mecha: Apex Protocols', en: 'Mecha: Apex Protocols' },
    summary: {
      es: 'Juego de acción de mechas PvPvE en un mundo semiabierto.',
      en: 'A PvPvE mecha action game in a semi-open world.',
    },
    features: {
      es: ['Modelos de mecha y drones enemigos', 'Comportamiento de los drones enemigos', 'Sistema de combate con efectos de impacto'],
      en: ['Mecha and enemy drone models', 'Enemy drone behavior', 'Combat system with impact effects'],
    },
    images: [
      img('mecha-apex', 1, 'Dos modelos de mecha blanco y negro', 'Two white and black mecha models'),
      img('mecha-apex', 2, 'Mecha frente a un dron enemigo', 'Mecha facing an enemy drone'),
    ],
  },
  {
    id: 'culto-del-juicio',
    group: 'other',
    featured: false,
    link: { href: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3826352482', kind: 'steam' },
    stack: ['Lua', 'Project Zomboid Build 42'],
    title: { es: 'El Culto del Juicio', en: 'El Culto del Juicio (The Judgment Cult)' },
    summary: {
      es: 'Mod de Project Zomboid que añade un culto con jefes, arenas y su propia historia.',
      en: 'A Project Zomboid mod that adds a cult with bosses, arenas and its own story.',
    },
    features: {
      es: [
        'Jefes con sus propias arenas',
        'Cinemática de un culto con antorchas',
        'Nota con datos de los jefes que reaparece en el inventario',
        'Comerciantes y helicóptero, compatible con multijugador',
      ],
      en: [
        'Bosses with their own arenas',
        'Cutscene of a torch-bearing cult',
        'Lore note with boss info that reappears in the inventory',
        'Traders and a helicopter, multiplayer compatible',
      ],
    },
    images: [
      img('culto-del-juicio', 1, 'Póster del mod El Culto del Juicio', 'El Culto del Juicio mod poster'),
      img('culto-del-juicio', 2, 'Resumen de las funciones del mod', 'Overview of the mod features'),
    ],
  },
  {
    id: 'armero-blender',
    group: 'other',
    featured: false,
    stack: ['Python', 'Blender'],
    title: { es: 'Armero para Blender', en: 'Gunsmith for Blender' },
    summary: {
      es: 'Plugin de Blender para ensamblar armas completas con sus accesorios y colocarlas en escenas.',
      en: 'A Blender plugin to assemble complete weapons with their attachments and place them in scenes.',
    },
    features: {
      es: ['Montaje de miras, silenciadores y otros accesorios', 'Presets de armas propias', 'Importación de animaciones'],
      en: ['Fitting of sights, suppressors and other attachments', 'Custom weapon presets', 'Animation import'],
    },
    images: [img('armero-blender', 1, 'Panel de modding del plugin dentro de Blender', "The plugin's modding panel inside Blender")],
  },
  {
    id: 'agenda-docente',
    group: 'other',
    featured: false,
    stack: ['JavaScript', 'Chrome Extensions', 'Google Calendar API'],
    title: { es: 'Agenda Docente', en: 'Agenda Docente (Teacher Planner)' },
    summary: {
      es: 'Extensión de Chrome que reúne los horarios de varias plataformas de clases en un solo lugar.',
      en: 'A Chrome extension that brings schedules from several teaching platforms into one place.',
    },
    features: {
      es: ['Lee el horario de cada plataforma de clases', 'Vista unificada de la semana y de la próxima clase', 'Sincronización con Google Calendar'],
      en: ["Reads each teaching platform's schedule", 'Unified view of the week and the next lesson', 'Sync with Google Calendar'],
    },
    images: [img('agenda-docente', 1, 'Semana en Google Calendar con las clases que sincroniza Agenda Docente', 'A week in Google Calendar with the lessons Agenda Docente syncs')],
  },
  {
    id: 'plataforma-aduanera',
    group: 'other',
    featured: false,
    stack: ['Python', 'FastAPI', 'Django', 'Tailwind'],
    title: { es: 'Plataforma de consulta aduanera', en: 'Customs lookup platform' },
    summary: {
      es: 'Trabajo profesional: APIs y aplicación web para consultar datos aduanales y gestionar servicios portuarios.',
      en: 'Professional work: APIs and a web app to look up customs data and manage port services.',
    },
    features: {
      es: ['APIs RESTful con FastAPI', 'Interfaces web con Django y Tailwind', 'Gestión de servicios portuarios'],
      en: ['RESTful APIs with FastAPI', 'Web interfaces with Django and Tailwind', 'Port services management'],
    },
    images: [],
  },
];

/**
 * Las apps web se publican de a un commit por día: hasta su fecha, la demo está a medias.
 * Antes de `release` la tarjeta las muestra «en desarrollo» y sin enlaces; después, con todo.
 */
export function isReleased(project, now = new Date()) {
  if (!project.release) return true;
  return now >= new Date(`${project.release}T00:00:00`);
}
