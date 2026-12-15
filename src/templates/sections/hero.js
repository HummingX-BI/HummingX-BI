/** #inicio — titular + escena de producto (tablero, pedido por WhatsApp y corte de caja). */
import { accentText, esc } from '../html.js';
import { icons } from '../icons.js';
import { heroScene } from '../illustrations.js';
import { logoMark, marquee } from '../parts.js';

export function hero(c) {
  const h = c.hero;
  const logos = h.trust.logos.map((logo) => logoMark(logo, h.trust.logoPending));
  logos.push(`<span class="logo-mark logo-mark--more">${icons.plus}<span>${esc(h.trust.more)}</span></span>`);
  const points = h.trust.points.map((p) => `<li class="hero__point">${esc(p)}</li>`).join('');

  return `<section class="hero" id="inicio" aria-labelledby="hero-title" data-hero>
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="hero__label type-label">${esc(h.label)}</p>
      <h1 class="hero__title type-display" id="hero-title" data-hero-title>${accentText(h.headline)}</h1>
      <p class="hero__support type-lead">${esc(h.support)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="${esc(h.primaryCta.href)}"><span>${esc(h.primaryCta.label)}</span>${icons.arrow}</a>
        <a class="btn btn--text" href="${esc(h.secondaryCta.href)}"><span>${esc(h.secondaryCta.label)}</span>${icons.arrow}</a>
      </div>
      <ul class="hero__points">${points}</ul>
    </div>
    <div class="hero__visual" data-hero-visual>
      ${heroScene(c)}
    </div>
  </div>
  <div class="hero__trust">
    <div class="container">
      <p class="hero__trust-label" id="hero-trust-label">${esc(h.trust.label)}</p>
    </div>
    ${marquee(logos, { label: h.trust.label, className: 'hero__logos' })}
  </div>
</section>`;
}
