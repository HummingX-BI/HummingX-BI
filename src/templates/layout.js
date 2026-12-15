/**
 * Piezas comunes de página: <head>, barra de progreso, navegación,
 * menú móvil, botón flotante de WhatsApp y footer.
 */
import { esc, fill, join } from './html.js';
import { icons } from './icons.js';

/** Logo optimizado (WebP) con tamaño fijo para evitar saltos de diseño. */
export function logoImg({ size, alt = '', className = '', priority = false }) {
  const src1x = size <= 64 ? '/brand/logo-64.webp' : size <= 128 ? '/brand/logo-128.webp' : '/brand/logo-320.webp';
  const src2x = size <= 64 ? '/brand/logo-128.webp' : size <= 160 ? '/brand/logo-320.webp' : '/brand/logo-640.webp';
  return `<img class="${className}" src="${src1x}" srcset="${src1x} 1x, ${src2x} 2x" width="${size}" height="${size}" alt="${esc(alt)}"${
    priority ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'
  } />`;
}

/** Enlace externo seguro con aviso para lectores de pantalla. */
function externalAttrs() {
  return 'target="_blank" rel="noopener noreferrer"';
}

export function head(c, { title, description, path = '/' } = {}) {
  const m = c.meta;
  const t = title ?? m.title;
  const d = description ?? m.description;
  const url = `${m.siteUrl}${path}`;
  const image = `${m.siteUrl}${m.ogImage}`;
  return join([
    `<title>${esc(t)}</title>`,
    `<meta name="description" content="${esc(d)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta name="theme-color" content="${esc(m.themeColor)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${esc(m.locale)}" />`,
    `<meta property="og:site_name" content="${esc(c.brand.name)}" />`,
    `<meta property="og:title" content="${esc(t)}" />`,
    `<meta property="og:description" content="${esc(d)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(t)}" />`,
    `<meta name="twitter:description" content="${esc(d)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    `<meta name="twitter:image:alt" content="${esc(m.ogImageAlt)}" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />`,
    `<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png" />`,
    `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    path === '/' ? structuredData(c) : '',
  ]);
}

/** Datos del negocio para buscadores (JSON-LD). Solo datos reales del contenido. */
function structuredData(c) {
  const m = c.meta;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: c.brand.name,
    url: `${m.siteUrl}/`,
    logo: `${m.siteUrl}/brand/logo-180.png`,
    image: `${m.siteUrl}${m.ogImage}`,
    description: m.description,
    email: c.brand.email,
    telephone: `+${c.brand.whatsappNumber}`,
    areaServed: c.brand.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
    sameAs: c.footer.social.filter((s) => s.href).map((s) => s.href),
  };
  // Escapar "<" evita cerrar la etiqueta <script> desde el contenido.
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

/**
 * Pantalla de entrada: el colibrí y la marca por menos de un segundo.
 * Solo CSS (se desvanece sola, sin JS); no aparece con movimiento reducido.
 */
export function introScreen(c) {
  const segments = ['teal', 'blue', 'green', 'ruby'].map((t) => `<span class="intro__seg intro__seg--${t}"></span>`).join('');
  return `<div class="intro" aria-hidden="true">
  <div class="intro__mark">
    <span class="intro__flight">${logoImg({ size: 80, className: 'intro__bird', priority: true })}</span>
    <span class="intro__name">${esc(c.intro.label)}</span>
    <span class="intro__bar">${segments}</span>
  </div>
</div>`;
}

export function skipLink(c) {
  return `<a class="skip-link" href="#contenido">${esc(c.a11y.skipToContent)}</a>`;
}

export function progressBar() {
  return `<div class="reading-progress" aria-hidden="true">
  <div class="reading-progress__bar" data-progress-bar>
    <span class="reading-progress__seg reading-progress__seg--teal"></span>
    <span class="reading-progress__seg reading-progress__seg--blue"></span>
    <span class="reading-progress__seg reading-progress__seg--green"></span>
    <span class="reading-progress__seg reading-progress__seg--ruby"></span>
  </div>
</div>`;
}

/** Navegación. `base` permite enlazar a la landing desde otras páginas ('/'). */
export function siteHeader(c, { base = '' } = {}) {
  const n = c.nav;
  const links = n.links
    .map((l) => `<li><a class="site-nav__link" href="${esc(base + l.href)}">${esc(l.label)}</a></li>`)
    .join('\n');
  const menuLinks = n.links
    .map((l) => `<li><a class="mobile-menu__link" href="${esc(base + l.href)}" data-menu-link>${esc(l.label)}</a></li>`)
    .join('\n');

  return `<header class="site-header" data-site-header>
  <div class="site-header__inner container">
    <a class="site-header__brand" href="${base}#inicio" aria-label="${esc(n.homeLabel)}">
      ${logoImg({ size: 40, className: 'site-header__logo', priority: true })}
      <span class="site-header__name">${esc(c.brand.name)}</span>
    </a>
    <nav class="site-nav" aria-label="${esc(n.ariaLabel)}">
      <ul class="site-nav__list">
${links}
      </ul>
    </nav>
    <a class="btn btn--whatsapp btn--sm site-header__cta" href="${esc(n.whatsapp.href)}" ${externalAttrs()}>
      ${icons.whatsapp}<span>${esc(n.whatsapp.label)}</span><span class="sr-only"> ${esc(n.newTab)}</span>
    </a>
    <button class="site-header__toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"
      data-menu-toggle data-label-open="${esc(n.openMenu)}" data-label-close="${esc(n.closeMenu)}">
      <span class="sr-only" data-menu-toggle-label>${esc(n.openMenu)}</span>
      <span class="site-header__toggle-line" aria-hidden="true"></span>
      <span class="site-header__toggle-line" aria-hidden="true"></span>
    </button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" data-mobile-menu aria-label="${esc(n.menuLabel)}" role="dialog" aria-modal="true" hidden>
  <nav class="mobile-menu__nav" aria-label="${esc(n.ariaLabel)}">
    <ul class="mobile-menu__list">
${menuLinks}
    </ul>
  </nav>
  <a class="btn btn--whatsapp btn--block mobile-menu__cta" href="${esc(n.whatsapp.href)}" ${externalAttrs()}>
    ${icons.whatsapp}<span>${esc(n.whatsapp.label)}</span><span class="sr-only"> ${esc(n.newTab)}</span>
  </a>
</div>`;
}

export function whatsappFloat(c) {
  return `<a class="wa-float" href="${esc(c.brand.whatsappUrl)}" ${externalAttrs()} data-wa-float
  aria-label="${esc(c.nav.whatsappFloatLabel)} ${esc(c.nav.newTab)}">${icons.whatsapp}</a>`;
}

export function siteFooter(c) {
  const f = c.footer;
  const year = new Date().getFullYear();
  const links = f.links
    .map(
      (l) =>
        `<li><a class="site-footer__link" href="${esc(l.href)}"${l.external ? ` ${externalAttrs()}` : ''}>${esc(l.label)}${
          l.external ? `<span class="sr-only"> ${esc(c.nav.newTab)}</span>` : ''
        }</a></li>`
    )
    .join('\n');
  const social = f.social
    .filter((s) => s.href)
    .map(
      (s) =>
        `<li><a class="site-footer__social" href="${esc(s.href)}" ${externalAttrs()} aria-label="${esc(s.label)} ${esc(
          c.nav.newTab
        )}">${icons[s.id] ?? ''}</a></li>`
    )
    .join('\n');

  return `<footer class="site-footer">
  <div class="container site-footer__inner">
    <div class="site-footer__brand">
      <a class="site-footer__logo-link" href="/" aria-label="${esc(c.nav.homeLabel)}">
        ${logoImg({ size: 48, className: 'site-footer__logo' })}
        <span class="site-footer__name">${esc(c.brand.name)}</span>
      </a>
      <p class="site-footer__tagline">${esc(f.tagline)}</p>
      <p class="site-footer__location">${esc(f.location)}</p>
    </div>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${esc(f.linksTitle)}</h2>
      <ul class="site-footer__list">
${links}
      </ul>
    </div>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${esc(f.contactTitle)}</h2>
      <ul class="site-footer__list">
        <li><a class="site-footer__link site-footer__link--icon" href="mailto:${esc(c.brand.email)}">${icons.mail}<span>${esc(
          c.brand.email
        )}</span></a></li>
        <li><a class="site-footer__link site-footer__link--icon" href="${esc(c.brand.whatsappUrl)}" ${externalAttrs()}>${
          icons.whatsapp
        }<span>${esc(f.whatsappLabel)}</span><span class="sr-only"> ${esc(c.nav.newTab)}</span></a></li>
      </ul>
      <h2 class="site-footer__title site-footer__title--spaced">${esc(f.socialTitle)}</h2>
      <ul class="site-footer__socials">
${social}
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>${esc(fill(f.copyright, { year }))}</p>
  </div>
</footer>`;
}
