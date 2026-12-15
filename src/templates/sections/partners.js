/** #socios — Red de Socios HummingX (tono de exclusividad), explicada aquí mismo:
 *  recorrido de 4 pasos y niveles en escalera. Cada nivel tiene su colibrí:
 *  la misma marca en otro color, una familia. */
import { accentText, esc, tone } from '../html.js';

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
  const steps = p.how
    .map(
      (st) => `<li class="journey__step" data-journey-step>
          <span class="journey__dot" aria-hidden="true">${esc(st.number)}</span>
          <h4 class="journey__title">${esc(st.title)}</h4>
          <p class="journey__detail">${esc(st.detail)}</p>
        </li>`
    )
    .join('\n');

  return `<section class="partners section section--alt" id="socios" aria-labelledby="partners-title" data-partners>
  <div class="container">
    <div class="partners__head">
      <div class="partners__intro">
        <h2 class="type-h2 partners__title" id="partners-title">${accentText(p.headline)}</h2>
        <p class="type-lead partners__support">${esc(p.support)}</p>
      </div>
      ${flock()}
    </div>

    <div class="partners__block">
      <h3 class="partners__subtitle">${esc(p.howTitle)}</h3>
      <div class="journey" data-journey>
        <span class="journey__line" aria-hidden="true"><span class="journey__fill" data-journey-fill></span></span>
        <ol class="journey__steps">
${steps}
        </ol>
      </div>
    </div>

    <div class="partners__block">
      <h3 class="partners__subtitle">${esc(p.tiersTitle)}</h3>
      <ol class="tiers tiers--climb">
${partnerTiers(p.tiers, { withLevel: true })}
      </ol>
      <p class="type-support partners__conditions">${esc(p.conditions)}</p>
    </div>
  </div>
</section>`;
}
