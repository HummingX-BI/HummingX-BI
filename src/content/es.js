/**
 * Contenido de la landing — Español (idioma por defecto).
 *
 * TODOS los textos de la landing viven aquí, agrupados por sección.
 * Los componentes leen de este objeto; nunca escriben texto directo.
 *
 * Para agregar inglés: copia este archivo como en.js con las MISMAS
 * llaves, traduce los valores y regístralo en ./index.js.
 *
 * Reglas (docs/landing-brief.md):
 *  - Nada inventado. Cifras, testimonios y logos: solo reales.
 *  - Lo que falte va como "[PENDIENTE: ...]".
 *  - InariMex es confidencial y no aparece.
 *
 * Frases protagonistas: { text, accent: ['palabra'], tone }
 *  - accent: 1 o 2 palabras de `text` que se pintan en color de acento.
 *  - tone: 'teal' | 'blue' | 'green' | 'ruby' (opcional, por defecto teal).
 */

const es = {
  meta: {
    lang: 'es',
    title: 'HummingX BI | [PENDIENTE: título SEO]',
    description: '[PENDIENTE: descripción SEO de 150–160 caracteres]',
  },

  brand: {
    name: 'HummingX BI',
    logoAlt: 'Logotipo de HummingX BI',
    coverage: 'CDMX y Estado de México',
  },

  nav: {
    ariaLabel: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    links: [
      { id: 'problema', label: '[PENDIENTE: etiqueta]' },
      { id: 'metodo', label: 'Método' },
      { id: 'servicios', label: 'Servicios' },
      { id: 'casos', label: 'Casos' },
      { id: 'preguntas', label: 'Preguntas' },
    ],
    cta: { label: 'Contacto', href: '#contacto' },
    portal: { label: 'Portal de clientes', href: 'https://portal.hummingxbi.com' },
  },

  hero: {
    label: '[PENDIENTE: etiqueta corta]',
    headline: { text: '[PENDIENTE: titular con el dolor del cliente]', accent: [] },
    support: '[PENDIENTE: línea de apoyo]',
    primaryCta: { label: '[PENDIENTE: llamado a la acción]', href: '#contacto' },
    stats: [
      // { value: '', label: '' } — solo cifras reales
      { value: '[PENDIENTE: cifra real]', label: '[PENDIENTE: qué mide]' },
    ],
    logos: {
      label: '[PENDIENTE: texto sobre los logos]',
      items: [
        // { name: '', src: '' } — solo clientes reales con permiso (sin InariMex)
      ],
    },
  },

  // "Así trabajas hoy" contra "con nosotros"
  contrast: {
    headline: { text: '[PENDIENTE: frase protagonista]', accent: [] },
    todayTitle: 'Así trabajas hoy',
    withUsTitle: 'Con nosotros',
    rows: [
      { today: '[PENDIENTE]', withUs: '[PENDIENTE]' },
    ],
    support: '[PENDIENTE: línea de apoyo]',
  },

  // "¿Qué te está frenando?"
  blockers: {
    headline: { text: '¿Qué te está frenando?', accent: ['frenando'] },
    items: [
      { title: '[PENDIENTE]', detail: '[PENDIENTE]' },
    ],
    support: '[PENDIENTE: línea de apoyo]',
  },

  // Método con nombre propio, revelado con el scroll
  method: {
    name: '[PENDIENTE: nombre del método]',
    headline: { text: '[PENDIENTE: frase protagonista]', accent: [] },
    steps: [
      { number: '01', title: '[PENDIENTE]', detail: '[PENDIENTE]' },
    ],
    support: '[PENDIENTE: línea de apoyo]',
  },

  services: {
    headline: { text: '[PENDIENTE: frase protagonista]', accent: [] },
    items: [
      { id: 'software-integral', title: 'Software integral', detail: '[PENDIENTE]' },
      { id: 'agentes-ia', title: 'Agentes IA y automatización', detail: '[PENDIENTE]' },
      { id: 'ecosistemas-web', title: 'Ecosistemas web', detail: '[PENDIENTE]' },
      { id: 'digital-signage', title: 'Digital signage', detail: '[PENDIENTE]' },
      { id: 'nfc-lealtad', title: 'NFC y lealtad', detail: '[PENDIENTE]' },
      { id: 'business-intelligence', title: 'Business Intelligence', detail: '[PENDIENTE]' },
      { id: 'software-a-la-medida', title: 'Software a la medida', detail: '[PENDIENTE]' },
    ],
    support: '[PENDIENTE: línea de apoyo]',
  },

  // Casos con números (solo reales; InariMex no aparece)
  cases: {
    headline: { text: '[PENDIENTE: frase protagonista]', accent: [] },
    items: [
      {
        client: '[PENDIENTE: cliente real con permiso]',
        result: { value: '[PENDIENTE: cifra real]', label: '[PENDIENTE]' },
        summary: '[PENDIENTE]',
      },
    ],
    testimonials: [
      // { quote: '', author: '', role: '' } — solo testimonios reales
    ],
  },

  faq: {
    headline: { text: '[PENDIENTE: frase protagonista]', accent: [] },
    items: [
      { question: '[PENDIENTE]', answer: '[PENDIENTE]' },
    ],
  },

  contact: {
    headline: { text: '[PENDIENTE: frase protagonista]', accent: [] },
    support: '[PENDIENTE: línea de apoyo]',
    email: 'hummingxbi@gmail.com',
    whatsapp: { label: 'WhatsApp', href: 'https://wa.me/525575084267' },
    form: {
      // [PENDIENTE: campos del formulario]
      submit: 'Enviar',
    },
  },

  footer: {
    tagline: '[PENDIENTE: frase de cierre]',
    social: [
      { label: 'Instagram', href: 'https://www.instagram.com/hummingx.bi/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/hummingx-bi/' },
    ],
    legal: [
      { label: 'Aviso de privacidad', href: 'aviso-de-privacidad.html' },
      { label: 'Términos y condiciones', href: 'terminos-y-condiciones.html' },
    ],
    copyright: '© {year} HummingX BI. Todos los derechos reservados.',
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
