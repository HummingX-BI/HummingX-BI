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

  // Franja grande de nombres (decorativa: la lista accesible son los renglones)
  const band = t.industries.map(
    (ind) =>
      `<span class="industry-band__item industry-band__item--${tone(ind.tone)}">${icons[ind.icon] ?? ''}${esc(ind.name)}</span>`
  );

  // Industrias como renglones (sin tarjetas ni nombres de clientes: los logos ya están arriba)
  const rows = t.industries
    .map(
      (ind, i) => `<li class="industry industry--${tone(ind.tone)}" data-industry>
        <span class="industry__rule" aria-hidden="true"></span>
        <span class="industry__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <span class="industry__icon" aria-hidden="true">${icons[ind.icon] ?? ''}</span>
        <h4 class="industry__name">${esc(ind.name)}</h4>
        <p class="industry__detail">${esc(ind.detail)}</p>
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
${rows}
      </ul>
      <a class="industries__other" href="${esc(t.otherIndustry.href)}">
        <span class="industries__other-text"><span class="industries__other-title">${esc(t.otherIndustry.title)}</span>
          <span class="industries__other-detail">${esc(t.otherIndustry.detail)}</span></span>
        <span class="industries__other-arrow" aria-hidden="true">${icons.arrow}</span>
      </a>
    </div>
  </div>
</section>`;
}
