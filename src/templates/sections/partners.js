/** #socios — Red de Socios HummingX (tono de exclusividad). */
import { accentText, esc, tone } from '../html.js';
import { icons } from '../icons.js';

export function partnerTiers(tiers, { withLevel = false } = {}) {
  return tiers
    .map(
      (t) => `<li class="tier tier--${tone(t.tone)}" data-tier>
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
    <h2 class="type-h2 partners__title" id="partners-title">${accentText(p.headline)}</h2>
    <p class="type-lead partners__support">${esc(p.support)}</p>
    <ul class="tiers">
${partnerTiers(p.tiers)}
    </ul>
    <a class="btn btn--primary btn--lg partners__cta" href="${esc(p.cta.href)}"><span>${esc(p.cta.label)}</span>${icons.arrow}</a>
  </div>
</section>`;
}
