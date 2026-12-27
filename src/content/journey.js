import { DEV_JOBS } from './experience.js';

/**
 * El recorrido aduanal: seis tramos del viaje de un contenedor. Cada uno enseña el trabajo (`job`)
 * o las herramientas (`tools`) que resuelven ese paso. La escena 3D sigue el mismo orden.
 */
export const JOURNEY = [
  {
    id: 'origen',
    name: { es: 'Origen', en: 'Origin' },
    title: { es: 'Antes de que llegue el barco', en: 'Before the ship arrives' },
    text: {
      es: 'Una importación se decide lejos del puerto: qué fracción le toca a la mercancía, si aplica el T-MEC y cuánto va a costar de verdad.',
      en: 'An import is decided far from the port: which tariff code the goods fall under, whether USMCA applies and what it will really cost.',
    },
    tools: [
      { id: 'fraccion', does: { es: 'Encuentra la fracción arancelaria', en: 'Finds the tariff code' } },
      { id: 'origen', does: { es: 'Revisa la regla de origen del T-MEC', en: 'Checks the USMCA rule of origin' } },
      { id: 'costeo', does: { es: 'Compara cotizaciones por Incoterm', en: 'Compares quotes by Incoterm' } },
    ],
  },
  {
    id: 'arribo',
    name: { es: 'Arribo', en: 'Arrival' },
    title: { es: 'Llega a Lázaro Cárdenas', en: 'It reaches Lázaro Cárdenas' },
    text: {
      es: 'En este puerto empecé a programar para agentes aduanales. Mi primer encargo: que consultar los datos de aduana fuera más eficiente.',
      en: 'This port is where I started building software for customs brokers. My first job: making customs data more efficient to look up.',
    },
    job: DEV_JOBS[1],
    tools: [],
  },
  {
    id: 'puerto',
    name: { es: 'Puerto', en: 'Port' },
    title: { es: 'La grúa lo baja al muelle', en: 'The crane sets it on the dock' },
    text: {
      es: 'Después pasé a las pantallas con las que se gestionan los servicios portuarios. Aquí cada día de más cuesta, y por eso hice Demora.',
      en: 'Then I moved on to the screens used to manage port services. Every extra day costs money here, which is why I built Demora.',
    },
    job: DEV_JOBS[0],
    tools: [{ id: 'bahia', does: { es: 'Revisa el plano de estiba del buque', en: 'Checks the ship’s stowage plan' } }, { id: 'maniobra', does: { es: 'Pide y sigue las maniobras del contenedor', en: 'Requests and tracks container handling' } }, { id: 'acuse', does: { es: 'Revisa y contesta avisos EDIFACT', en: 'Checks and answers EDIFACT messages' } }, { id: 'demora', does: { es: 'Calcula almacenaje, demoras y abandono', en: 'Works out storage, demurrage and abandonment' } }],
  },
  {
    id: 'aduana',
    name: { es: 'Aduana', en: 'Customs' },
    title: { es: 'Luz verde en la aduana', en: 'Green light at customs' },
    text: {
      es: 'El pedimento tiene que cuadrar: los impuestos bien calculados y el archivo sin errores antes de enviarlo.',
      en: 'The customs declaration has to add up: taxes worked out correctly and a file with no mistakes before it is sent.',
    },
    tools: [
      { id: 'arancel', does: { es: 'Calcula los impuestos del pedimento', en: 'Works out import taxes' } },
      { id: 'glosa', does: { es: 'Encuentra errores en el archivo M', en: 'Finds mistakes in the declaration file' } },
    ],
  },
  {
    id: 'carretera',
    name: { es: 'Carretera', en: 'Road' },
    title: { es: 'Sale a carretera', en: 'Out on the road' },
    text: {
      es: 'Ya liberada, la carga viaja con su Carta Porte y bien acomodada, para que nada la detenga en el camino.',
      en: 'Once released, the cargo travels with its Carta Porte waybill and a proper load plan, so nothing stops it on the way.',
    },
    tools: [
      { id: 'porte', does: { es: 'Revisa la Carta Porte antes del timbrado', en: 'Checks the waybill before it is certified' } },
      { id: 'estiba', does: { es: 'Acomoda la carga en 3D', en: 'Plans the load in 3D' } },
      { id: 'escarcha', does: { es: 'Vigila la temperatura aunque no haya señal', en: 'Watches the temperature even without a signal' } },
    ],
  },
  {
    id: 'planta',
    name: { es: 'Planta', en: 'Plant' },
    title: { es: 'Llega a la planta', en: 'It reaches the plant' },
    text: {
      es: 'Si entró como importación temporal, el plazo ya está corriendo: hay que saber qué se usó, qué se exportó y qué está por vencer.',
      en: 'If it came in as a temporary import, the clock is already running: you need to know what was used, exported and about to expire.',
    },
    tools: [
      { id: 'cerca', does: { es: 'Mide cuánto esperó el camión en cada lugar', en: 'Measures how long the truck waited at each stop' } },
      { id: 'retorno', does: { es: 'Controla los saldos IMMEX', en: 'Tracks IMMEX balances' } },
    ],
    last: true,
  },
];
