/** #socios — Red de Socios HummingX (tono de exclusividad).
 *  Cada nivel tiene su colibrí: la misma marca en otro color, una familia. */
import { accentText, esc, tone } from '../html.js';
import { icons } from '../icons.js';

/** Colibrí de la familia HummingX en el tono indicado (decorativo). */
export function familyBird(toneName, { size = 96, className = '' } = {}) {
  const t = tone(toneName);
  return `<img class="${className}" src="/brand/colibri-${t}-160.webp" srcset="/brand/colibri-${t}-160.webp 160w, /brand/colibri-${t}-320.webp 320w"
    sizes="${size}px" width="${size}" height="${size}" alt="" loading="lazy" decoding="async" />`;
}

/** Bandada: los cuatro colibríes de la familia (decorativa). */
export function flock() {
  return `<div class="flock" aria-hidden="true">
    ${['green', 'teal', 'blue', 'ruby'].map((t, i) => familyBird(t, { size: [96, 120, 150, 190][i], className: `flock__bird flock__bird--${t}` })).join('\n    ')}
  </div>`;
}

export function partnerTiers(tiers, { withLevel = false } = {}) {
  return tiers
    .map(
      (t) => `<li class="tier tier--${tone(t.tone)}" data-tier>
        ${familyBird(t.tone, { size: 88, className: 'tier__bird' })}
        ${withLevel && t.level ? `<p class="tier__level">${esc(t.level)}</p>` : ''}
        <p class="tier__name">${esc(t.name)}</p>
        <p class="tier__benefit">${esc(t.benefit)}</p>
      </li>`
    )
    .join('\n');
}

export function partners(c) {
  const p = c.partners;
  return `<section class="partners section section--alt" id="socios" aria-labelledby="partners-title" data-partners>
  <div class="container">
    <div class="partners__head">
      <div class="partners__intro">
        <h2 class="type-h2 partners__title" id="partners-title">${accentText(p.headline)}</h2>
        <p class="type-lead partners__support">${esc(p.support)}</p>
        <a class="btn btn--primary btn--lg partners__cta" href="${esc(p.cta.href)}"><span>${esc(p.cta.label)}</span>${icons.arrow}</a>
      </div>
      ${flock()}
    </div>
    <ul class="tiers">
${partnerTiers(p.tiers)}
    </ul>
  </div>
</section>`;
}
