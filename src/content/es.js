/**
 * Contenido de la landing — Español (México), idioma por defecto.
 *
 * TODOS los textos de la landing viven aquí, agrupados por sección.
 * Las plantillas (src/templates) leen de este objeto al construir el HTML;
 * ningún texto se escribe directo en el marcado.
 *
 * Para agregar inglés: copia este archivo como en.js con las MISMAS
 * llaves, traduce los valores y regístralo en ./index.js.
 *
 * Reglas (docs/landing-brief.md):
 *  - Nada inventado. Cifras, testimonios y logos: solo reales.
 *  - Lo que falte va como "[PENDIENTE: ...]" (lista en docs/pendientes.md).
 *  - El cliente confidencial no aparece en ningún lado.
 *  - En la landing no se usan "recomienda", "recomendaciones", "refiere"
 *    ni "gana créditos".
 *
 * Frases protagonistas: { text, accent: ['palabra'], tone }
 *  - accent: 1 o 2 fragmentos de `text` que se pintan en color de acento.
 *  - tone: 'teal' | 'blue' | 'green' | 'ruby' (por defecto teal).
 */

const WHATSAPP_NUMBER = '525575084267';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const PORTAL_URL = 'https://portal.hummingxbi.com';

/* Opciones de "¿Qué te está frenando?" — se reutilizan en el formulario. */
const NEEDS = [
  {
    id: 'papel',
    icon: 'paper',
    tone: 'teal',
    label: 'Todo está en papel',
    answer: 'Lo pasamos a un sistema donde se captura una vez y queda guardado.',
    service: 'Software a la medida',
  },
  {
    id: 'excel',
    icon: 'sheet',
    tone: 'blue',
    label: 'Vivo en Excel',
    answer: 'Convertimos tus hojas en un sistema con reportes que se generan solos.',
    service: 'Datos e inteligencia de negocios',
  },
  {
    id: 'whatsapp',
    icon: 'chat',
    tone: 'green',
    label: 'Los pedidos llegan por WhatsApp y se pierden',
    answer: 'Un flujo que recibe, ordena y avisa, con un asistente que responde por ti.',
    service: 'Automatización e IA',
  },
  {
    id: 'utilidad',
    icon: 'chart',
    tone: 'ruby',
    label: 'No sé cuánto gano realmente',
    answer: 'Un tablero con tus ventas, costos y utilidad en tiempo real.',
    service: 'Datos e inteligencia de negocios',
  },
  {
    id: 'en-linea',
    icon: 'globe',
    tone: 'teal',
    label: 'Mis clientes no me encuentran en línea',
    answer: 'Página, reservas o pedidos en línea conectados a tu operación.',
    service: 'Presencia digital',
  },
  {
    id: 'otra',
    icon: 'dots',
    tone: 'blue',
    label: 'Otra cosa',
    answer: 'Cuéntanos en el diagnóstico sin costo.',
    service: null,
  },
];

/* Clientes autorizados por contrato (el cliente confidencial NO aparece).
   Orden acordado. Pupilentes AGO, SAV Medical e Il Preciso Beauty van solo
   como logo (sin caso ni descripción) hasta nuevo aviso. */
/* Archivos de logo de los 9 clientes (vectores en public/clients/, entregados
   el 15/12/2026). width/height = proporción del dibujo; la altura en pantalla la
   pone el CSS. "tall" = logo casi cuadrado, se muestra un poco más alto para
   que pese lo mismo que los horizontales. */
const LOGO = {
  eden: { src: '/clients/eden.svg', width: 1535, height: 960 }, // fondo verde, recortado al contenido
  piramide: { src: '/clients/tlapaleria-piramide.svg', width: 349, height: 185 }, // versión verde #0F766E, sin fondo
  // Zammir: versión adaptada por HummingX (verde, sin texto). [PENDIENTE: el original café con texto no llegó]
  zammir: { src: '/clients/zammir.svg', width: 926, height: 898, tall: true },
  jm: { src: '/clients/jm-nutriologo.svg', width: 1243, height: 568 },
  maleta: { src: '/clients/repara-tu-maleta.svg', width: 350, height: 265 }, // fondo amarillo, recortado al texto
  soka: { src: '/clients/soka-sushi.svg', width: 696, height: 235 },
  ago: { src: '/clients/pupilentes-ago.svg', width: 402, height: 394, tall: true },
  sav: { src: '/clients/sav-medical.svg', width: 1360, height: 680 },
  ip: { src: '/clients/il-preciso-beauty.svg', width: 661, height: 716, tall: true },
};

const CLIENT_LOGOS = [
  { name: 'Edén', ...LOGO.eden },
  { name: 'Tlapalería Pirámide', ...LOGO.piramide },
  { name: 'JM Nutriólogo', ...LOGO.jm },
  { name: 'Soluciones en Vidrio Zammir', ...LOGO.zammir },
  { name: 'Repara tu Maleta', ...LOGO.maleta },
  { name: 'Soka Sushi & Bowls', ...LOGO.soka },
  { name: 'Pupilentes AGO', ...LOGO.ago },
  { name: 'SAV Medical', ...LOGO.sav },
  { name: 'Il Preciso Beauty', ...LOGO.ip },
];

// Red de Socios: los mismos pasos y niveles en #socios y en /socios/.
const PARTNER_STEPS = [
  {
    number: '01',
    title: 'Tu proyecto te da acceso',
    detail: 'Al tener un proyecto activo con HummingX, tu empresa forma parte de la Red de Socios.',
  },
  {
    number: '02',
    title: 'Tu nivel crece contigo',
    detail:
      'Subes de nivel según las empresas que se suman a HummingX por medio de ti: Member hasta 5, Partner de 6 a 10 y VIP desde 11.',
  },
  {
    number: '03',
    title: 'Créditos HX',
    detail:
      'Por cada empresa que se suma recibes Créditos HX según tu nivel, para usar en servicios HummingX elegibles.',
  },
  {
    number: '04',
    title: 'Sigue creciendo',
    detail: 'Usa tus beneficios para seguir mejorando la tecnología de tu empresa.',
  },
];

// Niveles confirmados el 15/12/2026: rango de empresas que se suman, Créditos HX
// por cada empresa y extras (de menos a más; VIP lo tiene todo).
const PARTNER_TIERS = [
  {
    name: 'Member',
    level: 'Nivel 1',
    tone: 'teal',
    range: 'Hasta 5 empresas',
    credits: 1500,
    perks: ['Acceso anticipado a nuevas funciones'],
  },
  {
    name: 'Partner',
    level: 'Nivel 2',
    tone: 'blue',
    range: 'De 6 a 10 empresas',
    credits: 3000,
    perks: ['Atención personalizada', 'Prioridad en soporte', 'Acceso anticipado a nuevas funciones'],
  },
  {
    name: 'VIP',
    level: 'Nivel 3',
    tone: 'ruby',
    range: '11 empresas o más',
    credits: 4500,
    perks: [
      'Atención exclusiva y personalizada',
      'Prioridad en soporte',
      'Sesiones estratégicas para tu empresa',
      'Acceso anticipado a nuevas funciones',
    ],
  },
];

// Textos comunes de cada nivel (landing y /socios)
const TIER_TEXT = {
  creditsUnit: 'Créditos HX',
  creditsPer: 'por cada empresa que se suma',
  perksLabel: 'Además',
};

const es = {
  meta: {
    lang: 'es-MX',
    locale: 'es_MX',
    siteUrl: 'https://hummingxbi.com',
    title: 'HummingX BI | Software a la medida, automatización e IA para empresas',
    description:
      'Software a la medida, automatización, inteligencia de negocios y agentes de IA para empresas en CDMX y Estado de México. Diagnóstico sin costo.',
    ogImage: '/brand/og-hummingx.png', // [PENDIENTE: imagen OG final 1200x630 con el logo sobre fondo claro]
    ogImageAlt: 'Logotipo de HummingX BI sobre fondo claro',
    themeColor: '#FCFCFB',
  },

  brand: {
    name: 'HummingX BI',
    logoAlt: 'HummingX BI',
    coverage: 'CDMX y Estado de México',
    whatsappUrl: WHATSAPP_URL,
    portalUrl: PORTAL_URL,
    email: 'hummingxbi@gmail.com',
  },

  a11y: {
    skipToContent: 'Saltar al contenido',
    progress: 'Progreso de lectura',
  },

  nav: {
    ariaLabel: 'Navegación principal',
    homeLabel: 'HummingX BI, ir al inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menuLabel: 'Menú',
    links: [
      { href: '#servicios', label: 'Servicios' },
      { href: '#casos', label: 'Casos' },
      { href: '#metodo', label: 'Método' },
      { href: '#socios', label: 'Socios' },
      { href: '#contacto', label: 'Contacto' },
    ],
    whatsapp: { label: 'Escríbenos por WhatsApp', href: WHATSAPP_URL },
    whatsappFloatLabel: 'Escríbenos por WhatsApp',
    newTab: '(se abre en una pestaña nueva)',
  },

  // Ilustraciones de producto (decorativas). Sin cifras: nada inventado.
  illustrations: {
    dashboard: { title: 'Tablero del negocio', kpis: ['Ventas', 'Pedidos', 'Inventario'], chart: 'Ventas por semana' },
    order: {
      contact: 'Cliente',
      message: 'Hola, quiero hacer un pedido para recoger.',
      reply: 'Recibido. Te avisamos cuando esté listo.',
      status: 'Pedido registrado',
    },
    ticket: { title: 'Corte de caja', status: 'Cuadrado' },
    flow: { steps: ['Llega un mensaje', 'Se registra solo', 'Te avisa'] },
    web: { title: 'Tu negocio', search: 'Apareces en Google', cta: 'Escríbenos por WhatsApp' },
    pos: { title: 'Punto de venta', cta: 'Cobrar', offline: 'Sin internet' },
  },

  // Fotos ilustrativas generadas con IA (no son clientes reales: sin nombres ni
  // pies de foto que lo sugieran). Archivos en public/photos/.
  photos: {
    paper: { name: 'mostrador-papeles', ratio: [16, 9], alt: 'Dueño de una ferretería revisando libretas y notas de papel en su mostrador.' },
    meeting: { name: 'diagnostico', ratio: [16, 9], alt: 'Consultor mostrando un sistema en la laptop a la dueña de un negocio.' },
    workshop: { name: 'taller-tableta', ratio: [16, 9], alt: 'Dueño de un taller de vidrio y aluminio revisando gráficas en una tableta.' },
    owner: { name: 'negocio-whatsapp', ratio: [16, 9], alt: 'Dueña de un puesto de jugos escribiendo un mensaje en su celular.' },
  },

  // #inicio
  hero: {
    headline: {
      text: 'Tu negocio, sin papel, sin Excel y sin perseguir pendientes por WhatsApp.',
      accent: ['sin papel'],
      tone: 'teal',
    },
    // Hero ligero: titular, una línea de apoyo y un solo botón (15/12/2026).
    support: 'Diseñamos el sistema a la medida de tu operación.',
    primaryCta: { label: 'Diagnóstico sin costo', href: '#contacto' },
    trust: {
      label: 'Algunas de las empresas que ya trabajan con nosotros',
      logos: CLIENT_LOGOS,
      logoPending: '[PENDIENTE: logo]',
      more: 'negocios',
    },
  },

  // Pantalla de entrada (menos de 1 s; no aparece con movimiento reducido)
  intro: { label: 'HummingX BI' },

  // #problema — "Así trabajas hoy" contra "Con HummingX"
  problem: {
    headline: {
      text: 'Tu negocio no es el problema. Todo lo que se hace a mano alrededor de él, sí.',
      accent: ['a mano'],
      tone: 'ruby',
    },
    todayTitle: 'Así trabajas hoy',
    withUsTitle: 'Con HummingX',
    rows: [
      { today: 'Anotas en libreta o en papel.', withUs: 'Se registra una sola vez.' },
      { today: 'Lo pasas a Excel al final del día.', withUs: 'Se guarda solo, sin recapturar.' },
      { today: 'Preguntas por WhatsApp qué se vendió o qué falta.', withUs: 'Lo consultas desde tu celular.' },
      { today: 'Cuadras números a fin de mes, a mano.', withUs: 'Los reportes se generan solos.' },
    ],
  },

  // #frenos — interactivo
  blockers: {
    headline: { text: '¿Qué te está frenando hoy?', accent: ['frenando'], tone: 'ruby' },
    support: 'Toca la que más se parezca a tu día a día.',
    options: NEEDS,
    serviceLabel: 'Servicio',
    cta: 'Quiero resolver esto',
    groupLabel: 'Elige lo que te está frenando',
  },

  // #servicios — cuatro paneles
  services: {
    headline: { text: 'Cuatro formas de hacer que tu negocio trabaje por ti.', accent: ['trabaje por ti'], tone: 'teal' },
    beforeLabel: 'Antes',
    progressLabel: 'Avance de servicios',
    items: [
      {
        id: 'software',
        illustration: 'pos', // ilustración mientras llega la captura real
        number: '01',
        tone: 'teal',
        title: 'Software a la medida',
        // Mensaje principal (lo único grande) + complemento + el "antes" pequeño
        promise: 'Un sistema hecho para cómo trabajas tú.',
        detail: 'Punto de venta, inventario, cotizaciones, portales y apps.',
        before: 'Procesos en papel y sistemas que no se adaptan a ti.',
        image: null, // [PENDIENTE: captura real de un sistema]
      },
      {
        id: 'datos',
        illustration: 'dashboard', // ilustración mientras llega la captura real
        number: '02',
        tone: 'blue',
        title: 'Datos e inteligencia de negocios',
        promise: 'Tus números, en tiempo real.',
        detail: 'Tableros a la vista y reportes que se generan solos.',
        before: 'Decisiones por intuición y reportes que tardan días.',
        image: null, // [PENDIENTE: captura real de un tablero]
      },
      {
        id: 'automatizacion',
        illustration: 'flow', // ilustración mientras llega la captura real
        number: '03',
        tone: 'green',
        title: 'Automatización e IA',
        promise: 'Lo repetitivo se hace solo.',
        detail: 'Flujos automáticos y agentes de IA que atienden, registran y avisan por ti.',
        before: 'Tareas repetitivas y mensajes que nadie contesta a tiempo.',
        image: null, // [PENDIENTE: captura real de un flujo o agente]
      },
      {
        id: 'presencia',
        illustration: 'web', // ilustración mientras llega la captura real
        number: '04',
        tone: 'ruby',
        title: 'Presencia digital',
        promise: 'Que te encuentren y te pidan en línea.',
        detail: 'Páginas, reservas, menús digitales y pantallas para tu local, conectadas a tu sistema.',
        before: 'Clientes que no te encuentran o no pueden pedirte en línea.',
        image: null, // [PENDIENTE: captura real de una página o pantalla]
      },
    ],
  },

  // #confianza
  trust: {
    headline: { text: 'Empresas reales, sistemas funcionando hoy.', accent: ['funcionando hoy'], tone: 'green' },
    logosLabel: 'Clientes de HummingX BI',
    logos: CLIENT_LOGOS,
    logoPending: '[PENDIENTE: logo]',
    more: 'negocios',
    // Sin número de clientes ni de estados (decisión del 14/12/2026).
    location:
      'Trabajamos con empresas en Lindavista, Gustavo A. Madero, Tláhuac, Nezahualcóyotl, Cuautitlán Izcalli, Otumba, Teotihuacán y más.',
    industriesTitle: { text: 'Industrias donde ya trabajamos.', accent: ['ya trabajamos'], tone: 'teal' },
    industriesLabel: 'Industrias',
    // Descripciones basadas en proyectos reales. Belleza y Comercio en línea
    // no tienen caso publicado: [PENDIENTE: validar descripción].
    industries: [
      {
        name: 'Restaurantes',
        icon: 'food',
        tone: 'ruby',
        detail: 'Menú digital, pedidos desde el celular, puntos para los clientes que regresan y pantallas en el local.',
      },
      {
        name: 'Ferreterías y comercio',
        icon: 'tool',
        tone: 'teal',
        detail: 'Punto de venta que funciona sin internet, cotizaciones, inventario y corte de caja.',
      },
      {
        name: 'Salud y nutrición',
        icon: 'pulse',
        tone: 'green',
        detail: 'Agenda en línea que no choca entre sedes, expediente y seguimiento de cada paciente.',
      },
      {
        name: 'Vidrio y aluminio',
        icon: 'window',
        tone: 'blue',
        detail: 'Cotizaciones en casa del cliente con PDF por WhatsApp y órdenes de trabajo con anticipo y fecha.',
      },
      {
        name: 'Belleza',
        icon: 'sparkle',
        tone: 'ruby',
        detail: 'Agenda de citas, clientes frecuentes y presencia en Google.',
      },
      {
        name: 'Comercio en línea',
        icon: 'bag',
        tone: 'teal',
        detail: 'Tienda en línea y pedidos conectados a tu operación.',
      },
      {
        name: 'Servicios',
        icon: 'pin',
        tone: 'green',
        detail: 'Página con botón para cotizar por WhatsApp, llamada directa y fotos de antes y después.',
      },
    ],
    otherIndustry: { title: '¿Tu industria no está aquí?', detail: 'Cuéntanos cómo trabajas hoy.', href: '#contacto' },
  },

  // #casos — cada caso abre con "Si tu negocio es…", sigue con lo que el
  // visitante podría hacer y deja lo técnico al final, en gris.
  // No inventar cifras, testimonios ni funciones.
  cases: {
    headline: { text: 'Lo que ya construimos.', accent: ['construimos'], tone: 'teal' },
    fitLead: 'Si tu negocio es',
    canDoLabel: 'Lo que podrías hacer',
    resultLabel: 'Resultado',
    techLabel: 'Lo que construimos', // solo para lectores de pantalla
    clientLabel: 'Caso real',
    clientFactLabel: 'Dato del cliente',
    screenshotPending: '[PENDIENTE: capturas]',
    // Casos destacados elegidos el 14/12/2026: JM Nutriólogo, Edén y Repara tu Maleta.
    featured: [
      {
        id: 'jm',
        client: 'JM Nutriólogo',
        industry: 'Consultorio de nutrición · dos sedes',
        tone: 'green',
        logo: LOGO.jm,
        fit: 'un consultorio, clínica o cualquier negocio que vive de citas.',
        headline: 'Tus pacientes agendan solos y tu agenda no choca, aunque tengas dos sedes.',
        canDo: [
          'Que el paciente agende solo.',
          'Que la agenda no se cruce entre sedes.',
          'Que cada paciente reciba su seguimiento sin capturar todo a mano.',
        ],
        tech: [
          'Landing',
          'Portales del nutriólogo y su asistente',
          'Agenda conectada a Google Calendar',
          'Historia clínica y reporte por link',
          'Lectura automática de reportes InBody',
          'Tienda de suplementos para apartar',
        ],
        // Dato real confirmado por el cliente.
        result: { prefix: '~', value: 598, label: 'citas migradas desde Google Calendar el día del arranque.' },
        // Capturas del sistema con datos de demostración (15/12/2026).
        screenshots: [
          {
            src: '/cases/jm-1-agenda-paciente-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Pantalla donde el paciente elige sede, día y hora de su cita antes de confirmarla.',
          },
          {
            src: '/cases/jm-2-agenda-sedes-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Calendario semanal del nutriólogo con las citas de las dos sedes; las de la Sede 2 llevan una franja azul.',
          },
          {
            src: '/cases/jm-3-reporte-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Recap personal del paciente con su puntuación InBody, masa grasa y gasto en reposo.',
          },
        ],
      },
      {
        id: 'eden',
        client: 'Edén',
        industry: 'Barra de ensaladas y jugos',
        tone: 'ruby',
        logo: LOGO.eden,
        fit: 'un restaurante, cafetería o barra de comida.',
        headline: 'Tus clientes piden desde su celular y regresan por sus puntos.',
        canDo: [
          'Recibir pedidos desde el celular del cliente.',
          'Premiar a los que regresan.',
          'Tener las comandas en orden.',
          'Vender con pantallas en el local.',
        ],
        tech: [
          'Menú digital',
          'Pedidos para recoger, comer ahí o a domicilio',
          'Lealtad Edén Pass con QR',
          'Integración con Loyverse y Google Maps',
          'Panel de comandas',
          '3 pantallas de 32"',
          'Llaveros NFC',
        ],
        // Dato real de la base de producción, consultado el 15/12/2026: solo clientes
        // reales y pedidos entregados (sin dueño, cajeros, cancelados ni incompletos).
        // 56 de 163 clientes con compra hicieron 2 o más pedidos (34.4%).
        result: {
          value: 56,
          label: 'de los 163 clientes que compraron ya regresaron por otro pedido (34%), de julio a diciembre de 2026.',
        },
        screenshots: [
          {
            src: '/cases/eden-1-menu-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Menú digital de Edén con sus categorías (ensaladas, wraps, jugos, smoothies, bowls y embotellados) y los platillos con foto y precio.',
          },
          {
            src: '/cases/eden-2-pedido-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Carrito de un pedido desde el celular: el cliente elige recoger, comer ahí o envío, y ve los puntos que suma en su Edén Pass.',
          },
          {
            src: '/cases/eden-3-lealtad-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Programa de lealtad Edén Pass: credencial de socio con QR, cómo se acumulan puntos y los niveles Estándar, Plata, Oro y Diamante.',
          },
        ],
      },
      {
        id: 'maleta',
        client: 'Repara tu Maleta',
        industry: 'Reparación de maletas',
        tone: 'blue',
        logo: LOGO.maleta,
        fit: 'un taller o servicio local.',
        // Sin "apareces en Google": no se pudo confirmar (revisión del 15/12/2026).
        headline: 'Tus clientes cotizan por WhatsApp desde tu página y ven tu trabajo antes de llamarte.',
        canDo: [
          'Que cada cliente cotice su reparación por WhatsApp.',
          'Mostrar tu trabajo con fotos de antes y después.',
        ],
        // Confirmado en el sitio en producción y en su código (15/12/2026).
        tech: [
          'Sitio web con dominio propio',
          'Botón para cotizar cada tipo de reparación',
          'Llamada directa al taller',
          'Galería interactiva de antes y después',
          'Video animado de la marca',
          'Ubicación del taller en Google Maps',
          'Perfiles de Facebook y TikTok',
        ],
        // Dato del negocio del cliente (no es un resultado nuestro).
        result: { value: 'Más de 10,000', label: 'maletas reparadas.', kind: 'client' },
        // Capturas del sitio público reparatumaleta.com (15/12/2026).
        screenshots: [
          {
            src: '/cases/maleta-1-portada-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Portada de reparatumaleta.com: "tu maleta tiene otro viaje", reparación de maletas en CDMX y Estado de México, con botón para cotizar por WhatsApp.',
          },
          {
            src: '/cases/maleta-2-servicios-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Sección "¿qué le pasó a tu maleta?" con los servicios: ruedas, bastón, roturas, cierres y asas, cada uno con su botón para cotizar.',
          },
          {
            src: '/cases/maleta-3-whatsapp-1280.webp',
            width: 1280,
            height: 800,
            alt: 'Sección de contacto "escríbenos y empezamos" con los botones de WhatsApp y llamada, horario, taller y cobertura.',
          },
        ],
      },
    ],
    // Otros proyectos: una línea cada uno, con logo. El texto completo de
    // Tlapalería Pirámide y Zammir está en el commit 88f71.
    moreLabel: 'También construimos',
    more: [
      {
        id: 'piramide',
        client: 'Tlapalería Pirámide',
        logo: LOGO.piramide,
        line: 'Si tienes una ferretería o comercio de mostrador: vendes, cotizas y cierras caja aunque se caiga el internet.',
      },
      {
        // PROHIBIDO publicar números de uso o decir que factura, lleva
        // inventario, tiene portal para clientes o imprime tickets.
        id: 'zammir',
        client: 'Soluciones en Vidrio Zammir',
        logo: LOGO.zammir,
        line: 'Si mides, fabricas e instalas: cotizas en casa del cliente y le mandas el PDF por WhatsApp antes de irte.',
      },
      {
        id: 'soka',
        client: 'Soka Sushi & Bowls',
        logo: LOGO.soka,
        line: 'Si tienes un restaurante: tu menú y tu marca en línea, y reseñas con solo acercar el celular a una base en la mesa.',
      },
    ],
    // Último renglón de "También construimos": invita a llenar el formulario
    moreInvite: {
      title: '¿Tienes otra empresa?',
      line: 'Si tienes otra empresa y quieres que trabaje así, cuéntanos cómo la llevas hoy y te decimos qué podríamos construir.',
      cta: 'Cuéntanos de tu empresa',
      href: '#contacto',
    },
  },

  // #metodo
  method: {
    headline: {
      text: 'Método HummingX: empieza sin riesgo, termina con un sistema funcionando.',
      accent: ['sin riesgo'],
      tone: 'teal',
    },
    receivesLabel: 'Recibes',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico sin costo',
        detail: 'Te enviamos un cuestionario hecho para tu negocio y lo revisamos contigo.',
        receives: 'Mapa de lo que te está frenando.',
        note: 'Firmamos confidencialidad antes del diagnóstico. El código de tu sistema es tuyo.',
      },
      {
        number: '02',
        title: 'Propuesta',
        detail: 'Alcance, tiempos y precio claros antes de empezar.',
        receives: 'Propuesta por escrito.',
      },
      {
        number: '03',
        title: 'Diseño',
        detail: 'Ves y apruebas las pantallas antes de programar.',
        receives: 'Prototipo navegable.',
      },
      {
        number: '04',
        title: 'Desarrollo',
        detail: 'Construimos por etapas y te mostramos avances reales.',
        receives: 'Demos de avance.',
      },
      {
        number: '05',
        title: 'Lanzamiento',
        detail: 'Lo ponemos a funcionar y capacitamos a tu equipo.',
        receives: 'Sistema en marcha.',
      },
      {
        number: '06',
        title: 'Acompañamiento',
        detail: 'Mantenimiento y mejoras mientras tu negocio crece.',
        receives: 'Soporte continuo.',
      },
    ],
  },

  // #testimonios — SOLO comentarios reales, sin cambiar sus palabras.
  testimonials: {
    headline: { text: 'Lo que dicen quienes ya trabajan con nosotros.', accent: ['ya trabajan'], tone: 'teal' },
    regionLabel: 'Testimonios de clientes',
    slideLabel: 'Testimonio {n} de {total}',
    goTo: 'Ir al testimonio {n}',
    // Comentarios reales que los clientes mandaron por WhatsApp (capturas del
    // 15/12/2026). Solo se corrigieron acentos y puntuación. Se firman con el
    // negocio real y sin nombre de persona (decisión del 15/12/2026).
    // Comentarios reales que los clientes mandaron por WhatsApp (capturas del
    // 15/12/2026), con sus palabras; solo se corrigieron acentos y puntuación.
    // Se publican de forma anónima (decisión del 15/12/2026). `source` es solo
    // para control interno: NO se muestra en la página.
    author: 'Cliente de HummingX BI',
    items: [
      { source: 'JM Nutriólogo', quote: 'Es que realmente es algo bueno. Muy contento con su trabajo, en verdad.' },
      { source: 'Edén', quote: 'Quedó muy padre la página. Me encantó.' },
      {
        source: 'JM Nutriólogo', // mensajes seguidos del mismo chat, sin cambiar sus palabras
        quote:
          'Si existe algún costo para que no ofrezcas lo que a mí me ofreciste, estoy dispuesto a pagarlo para que no se ofrezca a otro nutriólogo.',
      },
      { source: 'Repara tu Maleta', quote: 'No manches. ¡Quedó padrísima!' },
      { source: 'Edén', quote: 'Les quedó bien, bro.' },
    ],
  },

  // #socios — Red de Socios (sustituye a "Afíliate")
  partners: {
    headline: { text: 'Red de Socios HummingX.', accent: ['Red de Socios'], tone: 'blue' },
    support:
      'Un programa exclusivo para empresarios que ya trabajan con nosotros y quieren crecer junto a HummingX.',
    // Sin botón: el programa se explica aquí mismo (15/12/2026).
    howTitle: 'Cómo funciona',
    how: PARTNER_STEPS,
    tiersTitle: 'Niveles',
    tiers: PARTNER_TIERS,
    tierText: TIER_TEXT,
    conditions:
      'Los beneficios dependen de tu nivel, del tipo de servicio y de las condiciones vigentes del programa. [PENDIENTE: enlace a condiciones del programa]',
  },

  // #faq
  faq: {
    headline: { text: 'Preguntas frecuentes.', accent: ['frecuentes'], tone: 'teal' },
    items: [
      {
        question: '¿Cuánto cuesta un sistema?',
        answer:
          'Depende de lo que necesites. Después del diagnóstico sin costo recibes una propuesta con alcance, tiempos y precio por escrito.',
      },
      {
        question: '¿Trabajan con negocios pequeños?',
        answer:
          'Sí. Trabajamos con PyMEs y negocios locales, desde un restaurante hasta una empresa con varias sedes.',
      },
      {
        question: '¿Se conecta con lo que ya uso?',
        answer: 'En la mayoría de los casos sí: lo revisamos en el diagnóstico.',
      },
      {
        question: '¿Cuánto tardan?',
        answer: '[PENDIENTE: rango real de entrega por tipo de proyecto]',
      },
      {
        question: '¿Qué pasa después de entregarlo?',
        answer: 'Ofrecemos mantenimiento y mejoras con un plan mensual.',
      },
      {
        question: '¿El sistema es mío?',
        answer: 'Sí. El código y los datos son de tu empresa, y firmamos confidencialidad desde el diagnóstico.',
      },
    ],
  },

  // #contacto
  contact: {
    headline: { text: 'Cuéntanos qué te está frenando.', accent: ['frenando'], tone: 'ruby' },
    support: 'Te respondemos por WhatsApp en menos de 24 horas. El diagnóstico no tiene costo.',
    // Apoyo visual: qué pasa después y vista previa del mensaje (se arma al escribir).
    nextTitle: 'Qué pasa después',
    next: ['Te respondemos por WhatsApp en menos de 24 horas.', 'Agendamos tu diagnóstico sin costo.', 'Recibes una propuesta por escrito.'],
    // Datos ficticios de ejemplo; al escribir se reemplazan por los del visitante.
    preview: { title: 'Así llega tu mensaje', contact: 'HummingX BI', name: 'Laura', company: 'Jugos La Huerta' },
    form: {
      ariaLabel: 'Formulario de contacto por WhatsApp',
      name: { label: 'Nombre', placeholder: 'Tu nombre', error: 'Escribe tu nombre.' },
      company: { label: 'Empresa', placeholder: 'Nombre de tu empresa', error: 'Escribe el nombre de tu empresa.' },
      need: { legend: '¿Qué quieres resolver?' },
      message: { label: 'Cuéntanos más', optional: '(opcional)', placeholder: 'Lo que quieras contarnos de tu operación' },
      required: '(obligatorio)',
      submit: 'Enviar por WhatsApp',
      privacy: { before: 'Al enviar aceptas nuestro ', link: 'Aviso de Privacidad', href: '/aviso-de-privacidad.html' },
      // {nombre}, {empresa}, {opcion}, {mensaje} se sustituyen al enviar.
      messageTemplate: 'Hola HummingX, soy {nombre} de {empresa}.{opcion}{mensaje}',
      needTemplate: ' Quiero resolver: {opcion}.',
      opened: 'Abrimos WhatsApp con tu mensaje listo para enviar.',
      errorSummary: 'Revisa los campos marcados.',
    },
  },

  footer: {
    tagline: 'Software a la medida, automatización e IA para empresas',
    location: 'CDMX y Estado de México',
    contactTitle: 'Contacto',
    linksTitle: 'Navegación',
    socialTitle: 'Redes',
    links: [
      { href: '/#servicios', label: 'Servicios' },
      { href: '/#casos', label: 'Casos' },
      { href: '/#metodo', label: 'Método' },
      { href: '/socios/', label: 'Red de Socios' },
      { href: PORTAL_URL, label: 'Portal de clientes', external: true },
      { href: '/aviso-de-privacidad.html', label: 'Aviso de Privacidad' },
      { href: '/terminos-y-condiciones.html', label: 'Términos' },
    ],
    social: [
      { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/hummingx.bi/' },
      { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/hummingx-bi/' },
      { id: 'facebook', label: 'Facebook', href: null }, // [PENDIENTE: enlace de Facebook]
      { id: 'tiktok', label: 'TikTok', href: null }, // [PENDIENTE: enlace de TikTok]
    ],
    socialPending: '[PENDIENTE: enlace]',
    whatsappLabel: 'WhatsApp',
    copyright: '© {year} HummingX BI. Todos los derechos reservados.',
  },

  // Página /socios — explicación completa de la Red de Socios
  partnersPage: {
    meta: {
      title: 'Red de Socios HummingX | HummingX BI',
      description:
        'Red de Socios HummingX: un programa exclusivo para empresarios que ya trabajan con HummingX BI. Niveles Member, Partner y VIP.',
    },
    back: 'Volver al inicio',
    label: 'Programa exclusivo',
    headline: { text: 'Red de Socios HummingX.', accent: ['Red de Socios'], tone: 'blue' },
    intro:
      'Un programa exclusivo para empresarios que ya trabajan con nosotros y quieren crecer junto a HummingX.',
    howTitle: 'Cómo funciona',
    how: PARTNER_STEPS,
    tiersTitle: 'Niveles',
    tiers: PARTNER_TIERS,
    tierText: TIER_TEXT,
    conditions:
      'Los beneficios dependen de tu nivel, del tipo de servicio y de las condiciones vigentes del programa. [PENDIENTE: enlace a condiciones del programa]',
    portal: {
      title: '¿Ya tienes un proyecto con nosotros?',
      label: 'Ingresa al portal',
      href: `${PORTAL_URL}/login`,
    },
    contact: { label: 'Escríbenos por WhatsApp', href: WHATSAPP_URL },
  },

  // Página interna de prueba del sistema de diseño (/design-preview/)
  designPreview: {
    title: 'Sistema de diseño · HummingX BI',
    intro: 'Página de prueba interna: paleta, tipografía y jerarquía del rediseño.',
    paletteTitle: 'Paleta',
    groups: [
      {
        title: 'Fondos, texto y líneas',
        swatches: [
          { token: '--color-bg', name: 'Fondo principal' },
          { token: '--color-bg-alt', name: 'Fondo secundario' },
          { token: '--color-ink', name: 'Tinta' },
          { token: '--color-text-secondary', name: 'Texto secundario' },
          { token: '--color-text-support', name: 'Gris de apoyo' },
          { token: '--color-line', name: 'Líneas' },
        ],
      },
      {
        title: 'Acentos del colibrí',
        swatches: [
          { token: '--color-accent-teal', name: 'Turquesa' },
          { token: '--color-accent-blue', name: 'Azul' },
          { token: '--color-accent-green', name: 'Verde' },
          { token: '--color-accent-ruby', name: 'Rubí' },
        ],
      },
    ],
    typeTitle: 'Tipografía · Poppins',
    typeNote: 'Escritorio 64 / 48 / 32 / 24 / 18 / 16 px · celular: titular principal 42 px.',
    typeScale: [
      { className: 'type-display', token: '--fs-display', sample: 'Titular principal' },
      { className: 'type-h2', token: '--fs-h2', sample: 'Frase protagonista de bloque' },
      { className: 'type-h3', token: '--fs-h3', sample: 'Subtítulo de bloque' },
      { className: 'type-h4', token: '--fs-h4', sample: 'Título de tarjeta o paso' },
      { className: 'type-lead', token: '--fs-lead', sample: 'Texto destacado y líneas de apoyo largas.' },
      { className: 'type-body', token: '--fs-body', sample: 'Texto de cuerpo para detalles breves.' },
    ],
    weightsTitle: 'Pesos',
    weights: [
      { value: 300, name: 'Light' },
      { value: 400, name: 'Regular' },
      { value: 500, name: 'Medium' },
      { value: 600, name: 'SemiBold' },
      { value: 700, name: 'Bold' },
    ],
    weightSample: 'Inteligencia de negocios para PyMEs',
    hierarchyTitle: 'Jerarquía de un bloque',
    hierarchyExamples: [
      {
        tone: 'teal',
        label: 'Ejemplo · acento turquesa',
        headline: { text: 'Una sola frase protagonista con acento', accent: ['protagonista'] },
        figure: '[PENDIENTE: dato real]',
        support: 'Una línea de apoyo en gris, sin párrafos largos.',
      },
      {
        tone: 'ruby',
        label: 'Ejemplo · acento rubí',
        headline: { text: 'Otra frase grande con dos palabras clave', accent: ['dos', 'palabras'] },
        figure: '[PENDIENTE: dato real]',
        support: 'El acento cambia de color, la estructura se mantiene.',
      },
    ],
  },
};

export default es;
