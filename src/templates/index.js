/**
 * Ensambla las páginas a partir del contenido (src/content) al construir.
 * El HTML de entrada (index.html, socios/index.html) tiene marcadores
 * {{hx:nombre}} que se reemplazan aquí. Lo usa el plugin de vite.config.mjs.
 */
import { getContent } from '../content/index.js';
import { head, progressBar, siteFooter, siteHeader, skipLink, whatsappFloat } from './layout.js';
import { sociosPage } from './pages/socios.js';
import { blockers } from './sections/blockers.js';
import { cases } from './sections/cases.js';
import { hero } from './sections/hero.js';
import { method } from './sections/method.js';
import { partners } from './sections/partners.js';
import { problem } from './sections/problem.js';
import { services } from './sections/services.js';
import { testimonials } from './sections/testimonials.js';
import { trust } from './sections/trust.js';

/* Secciones aún sin construir: contenedor vacío con su id (esqueleto). */
const stub = (id) => () => `<section id="${id}" class="section" aria-label="${id}"></section>`;

/* Orden de la landing: inicio, problema, frenos, servicios, confianza,
   casos, metodo, testimonios, socios, faq, contacto. */
const LANDING_SECTIONS = [hero, problem, blockers, services, trust, cases, method, testimonials, partners, stub('faq'), stub('contacto')];

function chrome(c, main, opts = {}) {
  return [
    skipLink(c),
    progressBar(),
    siteHeader(c, opts),
    `<main id="contenido" tabindex="-1">\n${main}\n</main>`,
    siteFooter(c),
    whatsappFloat(c),
  ].join('\n');
}

const PAGES = {
  landing: (c) => ({
    head: head(c),
    body: chrome(c, LANDING_SECTIONS.map((section) => section(c)).join('\n')),
  }),
  socios: (c) => ({
    head: head(c, { title: c.partnersPage.meta.title, description: c.partnersPage.meta.description, path: '/socios/' }),
    body: chrome(c, sociosPage(c), { base: '/' }),
  }),
};

/** Reemplaza los marcadores {{hx:lang}}, {{hx:head}} y {{hx:body}} de la página indicada. */
export function renderPage(html) {
  const match = html.match(/\{\{hx:page:(\w+)\}\}/);
  if (!match) return html;
  const c = getContent();
  const page = PAGES[match[1]];
  if (!page) throw new Error(`Página desconocida: ${match[1]}`);
  const { head: headHtml, body } = page(c);
  return html
    .replace(match[0], '')
    .replace('{{hx:lang}}', c.meta.lang)
    .replace('{{hx:head}}', headHtml)
    .replace('{{hx:body}}', body);
}
