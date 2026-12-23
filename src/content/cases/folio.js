/**
 * Caso completo de Folio. Todo sale del repositorio (src/core/, scripts/ y README) o de una medición:
 * - 34 hojas: scripts/xslt/. 13 pruebas y tres facturas de muestra: src/core/__pruebas__/ y pruebas/muestras/.
 * - El acertijo es public/ejemplos/2026-12-proveedor-IIA.xml con 20 piezas en lugar de 12 y sus sumas rehechas.
 *   Folio solo le encuentra un error: el sello. Las huellas son el principio del SHA-256 de cada cadena original.
 * - 1 s: mil facturas (las de ejemplo, repetidas) revisadas con el motor en Node; 1,041 ms.
 */
export default {
  id: 'folio',
  file: 'caso-folio.html',
  title: {
    es: 'Saber si una factura cambió después de firmarse',
    en: 'Telling whether an invoice changed after it was signed',
  },
  description: {
    es: 'Caso completo de Folio: verifica el sello digital de una factura CFDI 4.0 con las reglas oficiales del SAT, dentro del navegador y sin subirla.',
    en: 'Full case study of Folio: it verifies the digital seal of a Mexican CFDI 4.0 invoice with the tax authority’s official rules, in the browser and with no upload.',
  },
  lead: {
    es: 'Las facturas electrónicas de México llevan una firma digital. Folio la comprueba, revisa las cuentas y arma el resumen del mes para Excel. Todo pasa en el navegador: las facturas nunca se suben.',
    en: 'Mexican electronic invoices carry a digital signature. Folio checks it, reviews the math and builds the monthly summary for Excel. It all happens in the browser: invoices are never uploaded.',
  },
  facts: [
    { n: '34', label: { es: 'hojas de reglas oficiales del SAT', en: 'official rule sheets from the tax authority' } },
    { n: '1 s', label: { es: 'para revisar mil facturas', en: 'to check one thousand invoices' } },
    { n: '0', label: { es: 'facturas que salen de tu computadora', en: 'invoices leaving your computer' } },
  ],

  problem: {
    kind: 'seal',
    title: { es: 'El problema', en: 'The problem' },
    text: [
      {
        es: 'Una factura electrónica es un archivo de texto, y cualquiera puede abrirlo y cambiarle un número. Si además corrige las sumas, el resultado se ve perfecto.',
        en: 'An electronic invoice is a text file, and anyone can open it and change a number. If they fix the totals too, the result looks perfect.',
      },
      {
        es: 'Estas dos dicen ser la misma factura, la F‑2305 de un proveedor de papelería. Una se modificó después de firmarse:',
        en: 'These two claim to be the same invoice, F‑2305 from a stationery supplier. One was changed after it was signed:',
      },
    ],
    rows: [
      { es: 'Piezas', en: 'Units' },
      { es: 'Precio por pieza', en: 'Unit price' },
      { es: 'Subtotal', en: 'Subtotal' },
      { es: 'IVA, 16 %', en: 'VAT, 16%' },
      { es: 'Total', en: 'Total' },
    ],
    invoices: [
      { name: { es: 'Factura A', en: 'Invoice A' }, values: ['20', '$189.50', '$3,790.00', '$606.40', '$4,396.40'], own: 'ed1417bf…', ok: false },
      { name: { es: 'Factura B', en: 'Invoice B' }, values: ['12', '$189.50', '$2,274.00', '$363.84', '$2,637.84'], own: '920aa152…', ok: true },
    ],
    signed: '920aa152…',
    signedLabel: { es: 'Huella firmada', en: 'Signed fingerprint' },
    ownLabel: { es: 'Huella actual', en: 'Current fingerprint' },
    valid: { es: 'Coinciden: no ha cambiado', en: 'They match: it has not changed' },
    invalid: { es: 'No coinciden: se modificó', en: 'They differ: it was changed' },
    ask: { es: 'Las cuentas cuadran en las dos. ¿Cuál es la modificada?', en: 'The math adds up in both. Which one was changed?' },
    answer: {
      es: 'La A. Alguien cambió 12 piezas por 20 y rehízo las sumas, pero no puede rehacer la firma sin la llave privada del proveedor.',
      en: 'Invoice A. Someone changed 12 units to 20 and redid the totals, but they cannot redo the signature without the supplier’s private key.',
    },
    show: { es: 'Comprueba las firmas', en: 'Check the signatures' },
    hide: { es: 'Ocultar las firmas', en: 'Hide the signatures' },
  },

  decision: {
    title: { es: 'La decisión difícil', en: 'The hard decision' },
    text: {
      es: 'La firma no cubre el archivo tal cual, sino un texto que se arma con sus datos en un orden exacto. Si ese texto sale con un solo carácter distinto, una factura buena parece falsa. Había tres formas de armarlo:',
      en: 'The signature does not cover the file as it is, but a text built from its data in an exact order. If that text is off by a single character, a good invoice looks fake. There were three ways to build it:',
    },
    options: [
      {
        title: { es: 'Un servidor', en: 'A server' },
        text: { es: 'Ahí hay programas que ya leen las hojas del SAT. Pero cada factura, con sus precios y clientes, tendría que salir de la computadora.', en: 'Programs that read the official sheets already exist there. But every invoice, with its prices and customers, would have to leave the computer.' },
      },
      {
        title: { es: 'Copiar las reglas a mano', en: 'Copying the rules by hand' },
        text: { es: 'Es lo más directo para una factura sencilla. Con 34 hojas y todos sus complementos, un descuido acusaría a una factura buena.', en: 'It is the quickest way for a simple invoice. With 34 sheets and all their add-ons, one slip would accuse a good invoice.' },
      },
      {
        chosen: true,
        title: { es: 'Traducir las hojas oficiales', en: 'Translating the official sheets' },
        text: { es: 'Un script convierte las hojas del SAT en datos, y un intérprete pequeño los sigue en el navegador. Las reglas son las oficiales, no mi versión de ellas.', en: 'A script turns the official sheets into data, and a small interpreter follows them in the browser. The rules are the official ones, not my version of them.' },
      },
    ],
    chosen: { es: 'Lo que elegí', en: 'What I chose' },
    cost: {
      es: 'Tiene un costo: si el SAT publica una hoja nueva, hay que traducirla y publicar otra vez. Y si trae algo que el script no conoce, se detiene en lugar de adivinar.',
      en: 'It has a cost: when a new official sheet comes out, it has to be translated and released again. And if it holds something the script does not know, the script stops instead of guessing.',
    },
  },

  diagram: {
    title: { es: 'Cómo está armado', en: 'How it fits together' },
    lead: { es: 'Entran archivos sueltos o la descarga masiva, y sale un solo reporte.', en: 'Single files or the bulk download go in, and a single report comes out.' },
    here: { es: 'Todo esto pasa en el navegador: las facturas no se suben', en: 'All of this happens in the browser: invoices are not uploaded' },
    inputs: [
      { title: { es: 'Facturas XML', en: 'XML invoices' }, text: { es: 'Una o muchas a la vez', en: 'One or many at a time' } },
      { title: { es: 'ZIP del SAT', en: 'Tax authority ZIP' }, text: { es: 'La descarga masiva, aunque traiga otros ZIP dentro', en: 'The bulk download, even with other ZIPs inside' } },
    ],
    engine: {
      title: { es: 'Firma y revisión', en: 'Signature and checks' },
      text: { es: 'TypeScript: arma el texto que se firmó y lo comprueba con WebCrypto, el cifrado del propio navegador', en: 'TypeScript: builds the text that was signed and checks it with WebCrypto, the browser’s own cryptography' },
    },
    report: {
      title: { es: 'Resumen y Excel', en: 'Summary and Excel' },
      text: { es: 'Lo que falla en cada factura y los totales por mes, cliente y proveedor', en: 'What is wrong with each invoice, plus totals by month, customer and supplier' },
    },
    source: {
      title: { es: '34 hojas del SAT', en: '34 official sheets' },
      text: { es: 'Un script las traduce a datos que quedan dentro de la página', en: 'A script translates them into data built into the page' },
    },
    before: { es: 'Antes de publicar', en: 'Before release' },
  },

  steps: {
    title: { es: 'Cómo comprueba una firma', en: 'How it checks a signature' },
    lead: { es: 'Cinco pasos, y cada uno puede señalar un problema distinto.', en: 'Five steps, and each one can point to a different problem.' },
    items: [
      { title: { es: 'Armar el texto', en: 'Build the text' }, text: { es: 'Junta los datos en el orden que mandan las hojas del SAT.', en: 'Joins the data in the order set by the official sheets.' } },
      { title: { es: 'Abrir el certificado', en: 'Open the certificate' }, text: { es: 'Viene dentro de la factura y trae la llave pública de quien la emitió.', en: 'It comes inside the invoice and holds the issuer’s public key.' } },
      { title: { es: 'Comparar', en: 'Compare' }, text: { es: 'Comprueba que la firma corresponda a ese texto y a esa llave.', en: 'Checks that the signature belongs to that text and that key.' } },
      { title: { es: 'Revisar quién firmó', en: 'Check who signed' }, text: { es: '¿El certificado es del emisor y estaba vigente ese día?', en: 'Does the certificate belong to the issuer, and was it valid that day?' } },
      { title: { es: 'Rehacer las cuentas', en: 'Redo the math' }, text: { es: 'Conceptos, impuestos y total, con el redondeo que permite el SAT.', en: 'Items, taxes and total, with the rounding the tax authority allows.' } },
    ],
    caption: { es: 'Las 36 facturas de ejemplo en Folio. El aviso amarillo recuerda que sus certificados no son reales.', en: 'The 36 sample invoices in Folio. The yellow mark is a reminder that their certificates are not real.' },
  },

  proof: {
    title: { es: 'Cómo se comprobó', en: 'How it was tested' },
    items: [
      { title: { es: 'Contra firmas ajenas', en: 'Against signatures made elsewhere' }, text: { es: 'Tres facturas de muestra de CfdiUtils, un proyecto abierto, deben salir válidas. Una de ellas es de pagos.', en: 'Three sample invoices from CfdiUtils, an open source project, must come out valid. One of them is a payment receipt.' } },
      { title: { es: 'Un solo carácter', en: 'A single character' }, text: { es: 'A cada una se le cambia un carácter, y entonces su firma debe fallar.', en: 'One character is changed in each of them, and its signature must then fail.' } },
      { title: { es: 'Solo las que están mal', en: 'Only the wrong ones' }, text: { es: 'De las 36 facturas de ejemplo, dos traen errores a propósito. Deben fallar esas dos y ninguna más.', en: 'Two of the 36 sample invoices have errors on purpose. Those two must fail, and no others.' } },
      { title: { es: 'Velocidad', en: 'Speed' }, text: { es: 'Mil facturas en 1 segundo. Lo medí en mi computadora, con el motor fuera del navegador; en otra puede variar.', en: 'One thousand invoices in 1 second. Measured on my computer with the engine outside the browser; yours may differ.' } },
    ],
  },

  limits: {
    title: { es: 'Lo que no hace', en: 'What it does not do' },
    items: [
      { es: 'No consulta al SAT, así que no sabe si una factura fue cancelada. Para eso está su verificador oficial.', en: 'It does not query the tax authority, so it cannot tell whether an invoice was cancelled. Their official checker does that.' },
      { es: 'No comprueba la segunda firma, la que el SAT agrega al timbrar.', en: 'It does not check the second signature, the one the tax authority adds when it registers the invoice.' },
      { es: 'No sustituye a un contador: el resumen ayuda a revisar, pero no es una declaración.', en: 'It does not replace an accountant: the summary helps you review, but it is not a tax return.' },
    ],
    doubtTitle: { es: 'Una firma válida no lo dice todo', en: 'A valid signature does not say it all' },
    doubt: {
      es: 'Cualquiera puede crear un certificado propio y firmar con él. Folio lee qué autoridad aparece en el certificado y avisa si no es el SAT, pero no comprueba que el SAT lo haya emitido de verdad.',
      en: 'Anyone can create their own certificate and sign with it. Folio reads which authority the certificate names and warns if it is not the tax authority, but it does not verify that they really issued it.',
    },
  },

  origin: {
    es: 'Folio es un proyecto propio, sin relación con el SAT. Las facturas de ejemplo son inventadas: las de la escuela se firmaron con el certificado de pruebas que publica el SAT.',
    en: 'Folio is a personal project, not affiliated with the tax authority. The sample invoices are made up: the school’s were signed with the test certificate that the authority publishes.',
  },
};
