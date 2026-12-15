/** #confianza — logos reales ("+ negocios") e industrias con lo que construimos en cada una. */
import { accentText, esc, tone } from '../html.js';
import { icons } from '../icons.js';
import { logoMark, marquee, photo } from '../parts.js';

export function trust(c) {
  const t = c.trust;
  const logos = t.logos.map((logo) => `<li class="trust__logo" data-trust-logo>${logoMark(logo, t.logoPending)}</li>`);
  logos.push(
    `<li class="trust__logo trust__logo--more" data-trust-logo><span class="logo-mark logo-mark--more">${icons.plus}<span>${esc(
      t.more
    )}</span></span></li>`
  );

  // Franja grande de nombres (decorativa: la lista accesible son las tarjetas)
  const band = t.industries.map(
    (ind) => `<span class="industry-band__item industry-band__item--${tone(ind.tone)}">${icons[ind.icon] ?? ''}${esc(ind.name)}</span>`
  );

  const cards = t.industries
    .map(
      (ind) => `<li class="industry industry--${tone(ind.tone)}" data-industry>
        <span class="industry__icon">${icons[ind.icon] ?? ''}</span>
        <h4 class="industry__name">${esc(ind.name)}</h4>
        <p class="industry__detail">${esc(ind.detail)}</p>
        ${
          ind.clients.length
            ? `<p class="industry__clients"><span class="sr-only">${esc(t.clientsLabel)}: </span>${ind.clients.map(esc).join(' · ')}</p>`
            : ''
        }
      </li>`
    )
    .join('\n');

  return `<section class="trust section section--alt" id="confianza" aria-labelledby="trust-title" data-trust>
  <div class="container">
    <h2 class="type-h2 trust__title" id="trust-title">${accentText(t.headline)}</h2>
    <ul class="trust__logos" aria-label="${esc(t.logosLabel)}">
${logos.join('\n')}
    </ul>
    <p class="trust__location">${esc(t.location)}</p>
  </div>
  <div class="trust__industries">
    <div aria-hidden="true">${marquee(band, { className: 'industry-band' })}</div>
    <div class="container">
      <div class="trust__industries-head">
        <h3 class="type-h3 trust__industries-title">${accentText(t.industriesTitle)}</h3>
        <figure class="trust__photo">${photo(c.photos.workshop, { sizes: '(min-width: 1024px) 560px, 100vw' })}</figure>
      </div>
      <ul class="industries" aria-label="${esc(t.industriesLabel)}" data-industries>
${cards}
        <li class="industry industry--other">
          <a class="industry__link" href="${esc(t.otherIndustry.href)}">
            <span class="industry__name">${esc(t.otherIndustry.title)}</span>
            <span class="industry__detail">${esc(t.otherIndustry.detail)}</span>
            <span class="industry__arrow">${icons.arrow}</span>
          </a>
        </li>
      </ul>
      <div class="industries__nav" aria-hidden="true">
        <span class="industries__hint">${esc(t.swipeHint)}${icons.arrow}</span>
        <span class="industries__dots">${'<span class="industries__dot" data-industries-dot></span>'.repeat(t.industries.length + 1)}</span>
      </div>
    </div>
  </div>
</section>`;
}
