/** #inicio */
import { accentText, esc } from '../html.js';
import { icons } from '../icons.js';
import { logoMark, marquee } from '../parts.js';

export function hero(c) {
  const h = c.hero;
  const logos = h.trust.logos.map((logo) => logoMark(logo, h.trust.logoPending));
  const stats = h.trust.stats
    .map(
      (s) =>
        `<li class="hero__stat"><span class="hero__stat-value">${esc(s.value)}</span>${
          s.label ? ` <span class="hero__stat-label">${esc(s.label)}</span>` : ''
        }</li>`
    )
    .join('');

  return `<section class="hero" id="inicio" aria-labelledby="hero-title" data-hero>
  <div class="container hero__inner">
    <div class="hero__visual" data-hero-visual>
      <img class="hero__bird" src="/brand/logo-320.webp"
        srcset="/brand/logo-128.webp 128w, /brand/logo-320.webp 320w, /brand/logo-640.webp 640w"
        sizes="(min-width: 1024px) 420px, (min-width: 768px) 160px, 88px"
        width="420" height="420" alt="${esc(h.visualAlt)}" fetchpriority="high" decoding="async" />
    </div>
    <div class="hero__content">
      <p class="hero__label type-label">${esc(h.label)}</p>
      <h1 class="hero__title type-display" id="hero-title" data-hero-title>${accentText(h.headline)}</h1>
      <p class="hero__support type-lead">${esc(h.support)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="${esc(h.primaryCta.href)}"><span>${esc(h.primaryCta.label)}</span>${icons.arrow}</a>
        <a class="btn btn--text" href="${esc(h.secondaryCta.href)}"><span>${esc(h.secondaryCta.label)}</span>${icons.arrow}</a>
      </div>
    </div>
  </div>
  <div class="hero__trust">
    <div class="container">
      <p class="hero__trust-label" id="hero-trust-label">${esc(h.trust.label)}</p>
    </div>
    ${marquee(logos, { label: h.trust.label, className: 'hero__logos' })}
    <div class="container">
      <ul class="hero__stats">${stats}</ul>
    </div>
  </div>
</section>`;
}
