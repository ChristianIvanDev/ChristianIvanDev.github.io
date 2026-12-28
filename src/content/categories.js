/**
 * Categorías por tema para la vista de desarrollador. Cada proyecto va en una sola categoría y,
 * dentro de ella, el orden pone primero lo de mayor impacto. Los proyectos que aún no están en
 * PROJECTS (siguen en la cola de publicación) se listan aquí desde ya y aparecen solos al agregarse.
 */
export const CATEGORIES = [
  {
    id: 'aduanas',
    title: { es: 'Aduanas y comercio exterior', en: 'Customs and foreign trade' },
    lead: {
      es: 'Trabajo profesional para agentes aduanales y servicios portuarios, y herramientas con los datos oficiales: la Tarifa, el archivo de pedimentos, la Carta Porte, las reglas de origen, el costo puesto en destino, las demoras en puerto, el plano de estiba del buque, los mensajes entre navieras y puertos, la temperatura de los contenedores refrigerados, las esperas del camión y el acomodo de la carga.',
      en: 'Professional work for customs brokers and port services, plus tools built on official data: the customs tariff, declaration files, the Carta Porte waybill, rules of origin, landed cost, port demurrage, ship stowage plans, messages between carriers and ports, refrigerated container temperature, truck waiting times, and container loading.',
    },
    projects: ['plataforma-aduanera', 'maniobra', 'fraccion', 'glosa', 'bahia', 'acuse', 'cerca', 'escarcha', 'porte', 'origen', 'costeo', 'retorno', 'demora', 'estiba', 'arancel'],
  },
  {
    id: 'finanzas',
    title: { es: 'Finanzas, nómina y negocio', en: 'Finance, payroll and business' },
    lead: {
      es: 'Facturas, documentos, pagos, cierres bancarios, aprobaciones de compra, talleres, subastas, entregas a domicilio, reservaciones, créditos, nómina, plazos legales e inventario. Lo fiscal y lo laboral es para México, con el fundamento de cada resultado.',
      en: 'Invoices, documents, payments, bank settlements, purchase approvals, repair shops, auctions, deliveries, bookings, loans, payroll, legal deadlines and inventory. Tax and labor tools are for Mexico, every result backed by the rule it comes from.',
    },
    projects: ['buzon', 'corte', 'arqueo', 'tramite', 'taller', 'puja', 'ruta', 'folio', 'turno', 'concilia', 'activo', 'tasa', 'anual', 'quincena', 'finiquito', 'habil', 'anaquel'],
  },
  {
    id: 'educacion',
    title: { es: 'Educación', en: 'Education' },
    lead: {
      es: 'Herramientas para el salón y para aprender a programar: corrección al instante, quizzes en vivo, pizarra compartida y horarios sin choques.',
      en: 'Tools for the classroom and for learning to code: instant grading, live quizzes, a shared whiteboard and clash-free timetables.',
    },
    projects: ['palomita', 'pupitre', 'gis', 'campana', 'tronco', 'agenda-docente', 'traza', 'chispa'],
  },
  {
    id: 'programadores',
    title: { es: 'Herramientas para programadores', en: 'Developer tools' },
    lead: {
      es: 'Cambiar un sistema de PHP a Python sin apagarlo, proteger una API del exceso de tráfico, unir el inicio de sesión de varias aplicaciones, practicar la seguridad de una API, separar los datos de varias empresas en una sola base, recuperar una base después de un desastre, validar claves mexicanas, revisar que funcione lo publicado, diseñar y migrar esquemas SQL, explicar y acelerar consultas lentas, medir cuánta gente aguanta una API, encontrar qué servicio hizo lenta una petición, medir y mejorar un buscador, juntar lo que varias personas escriben a la vez, armar formularios que funcionan con teclado, detectar cambios que rompen una API, analizar código Luau, comparar respuestas de APIs, probar expresiones regulares, leer la historia de un repositorio y vigilar sitios.',
      en: 'Move a system from PHP to Python without shutting it down, protect an API from excess traffic, share one sign-in across applications, practice API security, keep several companies’ data apart in one database, recover a database after a disaster, validate Mexican ID numbers, check that published apps work, design and migrate SQL schemas, explain and speed up slow queries, measure how many people an API can handle, find which service slowed down a request, measure and improve a search engine, merge what several people write at once, build forms that work with a keyboard, catch breaking API changes, analyze Luau code, compare API responses, test regular expressions, read a repository’s history and monitor sites.',
    },
    projects: ['compuerta', 'tanda', 'traspaso', 'resguardo', 'sonda', 'dique', 'llave', 'cerrojo', 'vecindad', 'rescate', 'muda', 'clavija', 'ronda', 'lastre', 'marea', 'hilo', 'trenza', 'atina', 'piezas', 'rastro', 'pacto', 'esquema', 'migra', 'lupa', 'cotejo', 'criba', 'ramaje', 'latido'],
  },
  {
    id: 'productividad',
    title: { es: 'Productividad, privacidad y datos públicos', en: 'Productivity, privacy and public data' },
    lead: {
      es: 'Utilidades del día a día que no suben tus archivos a ningún servidor, como revisar si un PDF firmado fue alterado, y datos de INEGI fáciles de leer: el censo y el comercio exterior.',
      en: 'Everyday tools that never upload your files to a server, such as checking whether a signed PDF was altered, and Mexican census and foreign trade data made easy to read.',
    },
    projects: ['rubrica', 'balanza', 'sinnube', 'franja', 'retrato'],
  },
  {
    id: 'graficos',
    title: { es: 'Gráficos 3D y simulación', en: '3D graphics and simulation' },
    lead: {
      es: 'Modelos 3D, física de partículas y automatización de Blender.',
      en: '3D models, particle physics and Blender automation.',
    },
    projects: ['malla', 'grano', 'armero-blender'],
  },
  {
    id: 'juegos',
    title: { es: 'Juegos, Roblox y mods', en: 'Games, Roblox and mods' },
    lead: {
      es: 'Juegos publicados en Roblox, herramientas para crear en Roblox Studio, un shooter 3D en el navegador y un mod para Project Zomboid.',
      en: 'Games published on Roblox, tools for building in Roblox Studio, a 3D browser shooter and a Project Zomboid mod.',
    },
    projects: ['caza-de-monstruos', 'build-a-pipe', 'peldano', 'relieve', 'aguante', 'haunted-obby', 'mecha-apex', 'culto-del-juicio'],
  },
];

/** Filtros por tecnología: cada uno agrupa las tecnologías de la misma familia. */
export const TECH_FILTERS = [
  { id: 'js', label: 'TypeScript / JavaScript', match: ['TypeScript', 'JavaScript', 'React'] },
  { id: 'python', label: 'Python', match: ['Python', 'FastAPI', 'Django', 'Pyodide'] },
  { id: 'go', label: 'Go', match: ['Go'] },
  { id: 'java', label: 'Java', match: ['Java'] },
  { id: 'movil', label: 'React Native', match: ['React Native'] },
  { id: 'nube', label: 'AWS / Azure', match: ['AWS', 'Azure Functions'] },
  { id: 'net', label: 'C# / .NET', match: ['C#', '.NET'] },
  { id: 'sql', label: 'PostgreSQL / MySQL / Oracle', match: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'Oracle'] },
  { id: '3d', label: '3D', match: ['three.js', 'glTF', 'Blender'] },
  { id: 'lua', label: 'Luau / Lua', match: ['Luau', 'Lua'] },
  { id: 'graficos2d', label: 'Canvas / SVG', match: ['Canvas', 'SVG'] },
];

export const techIds = (project) =>
  TECH_FILTERS.filter((f) => project.stack.some((s) => f.match.includes(s))).map((f) => f.id);
