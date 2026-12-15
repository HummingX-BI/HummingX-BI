/**
 * Ilustraciones de producto hechas con HTML + CSS (sin imágenes, ligeras).
 * Son decorativas (aria-hidden) y no muestran cifras: nada inventado.
 * Los textos vienen de c.illustrations (src/content/es.js).
 */
import { esc } from './html.js';
import { icons } from './icons.js';

const check = `<svg class="ill__check" viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m3.5 8.5 3 3 6-7"/></svg>`;

/** Líneas grises que sustituyen texto (no se leen, solo dan forma; anchos en CSS). */
const lines = (n, cls = '') => Array.from({ length: n }, () => `<span class="ill__line ${cls}"></span>`).join('');

/** Tablero: indicadores sin número y gráfica de barras sin ejes. */
export function dashboard(t, { className = '' } = {}) {
  const bars = '<span class="ill__bar"></span>'.repeat(8);
  const kpis = t.kpis
    .map(
      (k, i) => `<div class="ill__kpi ill__kpi--${['teal', 'blue', 'green'][i % 3]}">
        <span class="ill__kpi-label">${esc(k)}</span>
        <span class="ill__kpi-meter"><span class="ill__kpi-fill"></span></span>
      </div>`
    )
    .join('');
  return `<div class="ill ill-window ${className}" aria-hidden="true">
    <div class="ill-window__bar"><span></span><span></span><span></span><b>${esc(t.title)}</b></div>
    <div class="ill-window__body">
      <div class="ill-dash__side">${lines(5, 'ill__line--side')}</div>
      <div class="ill-dash__main">
        <div class="ill-dash__kpis">${kpis}</div>
        <div class="ill-dash__chart">
          <span class="ill-dash__chart-title">${esc(t.chart)}</span>
          <div class="ill-dash__bars">${bars}</div>
        </div>
      </div>
    </div>
  </div>`;
}

/** Celular con un pedido que entra por mensaje y queda registrado. */
export function phoneOrder(t, { className = '' } = {}) {
  return `<div class="ill ill-phone ${className}" aria-hidden="true">
    <div class="ill-phone__notch"></div>
    <div class="ill-phone__head">${icons.whatsapp}<span>${esc(t.contact)}</span></div>
    <div class="ill-phone__chat">
      <p class="ill-bubble ill-bubble--in">${esc(t.message)}</p>
      <p class="ill-bubble ill-bubble--out">${esc(t.reply)}</p>
      <p class="ill-chip">${check}${esc(t.status)}</p>
    </div>
  </div>`;
}

/** Ticket de corte de caja. */
export function ticket(t, { className = '' } = {}) {
  return `<div class="ill ill-ticket ${className}" aria-hidden="true">
    <span class="ill-ticket__title">${esc(t.title)}</span>
    ${lines(3)}
    <span class="ill-ticket__status">${check}${esc(t.status)}</span>
  </div>`;
}

/** Flujo automático: mensaje → sistema → aviso. */
export function flow(t, { className = '' } = {}) {
  const tones = ['teal', 'blue', 'green'];
  const steps = t.steps
    .map(
      (s, i) => `<li class="ill-flow__step ill-flow__step--${tones[i % 3]}">
        <span class="ill-flow__dot">${i === 0 ? icons.whatsapp : check}</span>
        <span class="ill-flow__label">${esc(s)}</span>
      </li>`
    )
    .join('');
  return `<div class="ill ill-flow ${className}" aria-hidden="true"><ol class="ill-flow__steps">${steps}</ol></div>`;
}

/** Página en el celular: búsqueda en Google + botón de WhatsApp. */
export function webPage(t, { className = '' } = {}) {
  return `<div class="ill ill-phone ill-phone--web ${className}" aria-hidden="true">
    <div class="ill-phone__notch"></div>
    <div class="ill-web__search"><span class="ill-web__pin"></span>${esc(t.search)}</div>
    <div class="ill-web__hero"><b>${esc(t.title)}</b>${lines(2)}</div>
    <div class="ill-web__grid"><span></span><span></span><span></span><span></span></div>
    <span class="ill-web__cta">${icons.whatsapp}${esc(t.cta)}</span>
  </div>`;
}

/** Punto de venta: lista de productos y botón de cobro, aun sin internet. */
export function pos(t, { className = '' } = {}) {
  const rows = [1, 2, 3, 4]
    .map(() => `<div class="ill-pos__row"><span class="ill-pos__thumb"></span>${lines(1)}<span class="ill-pos__qty"></span></div>`)
    .join('');
  return `<div class="ill ill-window ill-pos ${className}" aria-hidden="true">
    <div class="ill-window__bar"><span></span><span></span><span></span><b>${esc(t.title)}</b><em class="ill-pos__offline">${esc(t.offline)}</em></div>
    <div class="ill-pos__body">
      <div class="ill-pos__list">${rows}</div>
      <div class="ill-pos__total">${lines(2)}<span class="ill-pos__cta">${esc(t.cta)}</span></div>
    </div>
  </div>`;
}

/** Composición del hero: tablero + pedido por celular + corte de caja. */
export function heroScene(c) {
  const t = c.illustrations;
  return `<div class="hero-scene" aria-hidden="true">
    ${dashboard(t.dashboard, { className: 'hero-scene__dash' })}
    ${phoneOrder(t.order, { className: 'hero-scene__phone' })}
    ${ticket(t.ticket, { className: 'hero-scene__ticket' })}
  </div>`;
}

/** Ilustración por servicio (cuando todavía no hay captura real). */
export function serviceIllustration(kind, c) {
  const t = c.illustrations;
  const map = {
    pos: () => pos(t.pos),
    dashboard: () => dashboard(t.dashboard),
    flow: () => flow(t.flow),
    web: () => webPage(t.web),
  };
  return (map[kind] || map.dashboard)();
}
