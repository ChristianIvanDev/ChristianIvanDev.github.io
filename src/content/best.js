/**
 * «Lo mejor»: los seis proyectos que abren la vista de desarrollador y salen en el CV.
 * Cada uno cuenta el problema, la decisión difícil y cómo se comprobó. Los números salen del repo de cada proyecto.
 */
export const BEST = [
  {
    id: 'plataforma-aduanera',
    proof: 'context',
    problem: {
      es: 'Los agentes aduanales de Lázaro Cárdenas necesitaban consultar sus datos y gestionar los servicios portuarios con más eficiencia.',
      en: 'Customs brokers in Lázaro Cárdenas needed a more efficient way to look up their data and manage port services.',
    },
    decision: {
      es: 'Primero hice las APIs REST con FastAPI para la consulta. Después, las aplicaciones web con Django y Tailwind para los servicios portuarios.',
      en: 'I first built the REST APIs for lookups with FastAPI, then the web apps for port services with Django and Tailwind.',
    },
    result: {
      es: 'Trabajo para la Asociación de Agentes Aduanales, de agosto de 2024 a octubre de 2025. El código y las pantallas son del cliente, por eso no se muestran.',
      en: 'Work for the local Customs Brokers Association, from August 2024 to October 2025. The code and screens belong to the client, so they are not shown.',
    },
  },
  {
    id: 'turno',
    page: 'caso-turno.html',
    problem: {
      es: 'Si dos personas piden la misma hora a la vez, preguntar «¿está libre?» y luego guardar deja dos citas encimadas.',
      en: 'When two people ask for the same slot at once, checking “is it free?” and then saving leaves two overlapping bookings.',
    },
    decision: {
      es: 'Decide la base de datos: una restricción de PostgreSQL sobre rangos de tiempo rechaza el empalme, venga de donde venga.',
      en: 'The database decides: a PostgreSQL constraint over time ranges rejects the overlap, wherever it comes from.',
    },
    result: {
      es: '39 pruebas contra un PostgreSQL real. Con cincuenta personas pidiendo la misma hora, queda una cita y 49 reciben un rechazo.',
      en: '39 tests against a real PostgreSQL. With fifty people asking for the same slot, one gets it and 49 are turned down.',
    },
  },
  {
    id: 'glosa',
    page: 'caso-glosa.html',
    problem: {
      es: 'Un error en el archivo de pedimentos detiene el trámite, y encontrarlo a mano entre cientos de campos es lento.',
      en: 'One mistake in a customs declaration file stops the process, and finding it by hand among hundreds of fields is slow.',
    },
    decision: {
      es: 'Escribí el motor de reglas en Go y lo compilé a WebAssembly: el mismo código corre en la terminal y en el navegador, sin subir el archivo.',
      en: 'I wrote the rules engine in Go and compiled it to WebAssembly: the same code runs in the terminal and in the browser, with no upload.',
    },
    result: {
      es: 'Las reglas salen de los lineamientos oficiales y de 14 catálogos del Anexo 22. Tiene pruebas del motor en Go y del motor ya compilado.',
      en: 'The rules come from the official guidelines and 14 Anexo 22 catalogs. Tests cover the Go engine and its compiled version.',
    },
  },
  {
    id: 'folio',
    page: 'caso-folio.html',
    problem: {
      es: 'Una factura modificada después de firmarse se ve igual que una buena, y subirla a un sitio ajeno expone datos fiscales.',
      en: 'An invoice changed after signing looks just like a valid one, and uploading it to someone else’s site exposes tax data.',
    },
    decision: {
      es: 'El navegador arma la cadena original con las 34 hojas de reglas del SAT y verifica la firma con WebCrypto. Nada se sube.',
      en: 'The browser builds the signed string from the tax authority’s 34 rule sheets and checks the signature with WebCrypto. Nothing is uploaded.',
    },
    result: {
      es: 'Las pruebas comprueban que los sellos auténticos coincidan y que una factura alterada falle.',
      en: 'Tests check that genuine seals match and that a tampered invoice fails.',
    },
  },
  {
    id: 'pacto',
    page: 'caso-pacto.html',
    problem: {
      es: 'Un cambio que parece pequeño en una API puede romper a quien ya la usa, y suele notarse cuando ya está publicado.',
      en: 'A change that looks small in an API can break the people already using it, and it is often noticed after release.',
    },
    decision: {
      es: 'Separa lo que manda el cliente de lo que devuelve la API, porque el mismo cambio puede romper de un lado y no del otro.',
      en: 'It separates what the client sends from what the API returns, because the same change can break one side and not the other.',
    },
    result: {
      es: '77 pruebas. Una API de 1,000 operaciones tardaba más de 90 segundos; ahora tarda menos de uno.',
      en: '77 tests. An API with 1,000 operations used to take over 90 seconds; now it takes less than one.',
    },
  },
  {
    id: 'rastro',
    page: 'caso-rastro.html',
    problem: {
      es: 'El plan de una consulta lenta trae promedios que engañan: el paso que parece caro muchas veces no lo es.',
      en: 'The plan of a slow query reports misleading averages: the step that looks expensive often isn’t.',
    },
    decision: {
      es: 'Recalcula el tiempo propio de cada paso, con sus repeticiones, sus procesos paralelos y las consultas WITH.',
      en: 'It works out each step’s own time, accounting for repeats, parallel processes and WITH queries.',
    },
    result: {
      es: '99 pruebas con 17 planes sacados de una base real. A las consultas sanas no les da consejos.',
      en: '99 tests on 17 plans taken from a real database. Healthy queries get no advice.',
    },
  },
];

export const BEST_IDS = BEST.map((b) => b.id);
