/** #servicios — cuatro paneles grandes (apilados en celular, horizontal en escritorio).
 *  Mientras no hay capturas reales, cada panel muestra una ilustración del producto. */
import { accentText, esc, tone } from '../html.js';
import { serviceIllustration } from '../illustrations.js';

export function services(c) {
  const s = c.services;
  const panels = s.items
    .map((item) => {
      const t = tone(item.tone);
      const media = item.image
        ? `<img class="service-panel__img" src="${esc(item.image.src)}" alt="${esc(item.image.alt)}" width="${
            item.image.width
          }" height="${item.image.height}" loading="lazy" decoding="async" />`
        : serviceIllustration(item.illustration, c);
      return `<li class="service-panel service-panel--${t}" data-service-panel>
        <article class="service-panel__card" aria-labelledby="service-${esc(item.id)}">
          <div class="service-panel__text">
            <p class="service-panel__eyebrow"><span class="service-panel__number" aria-hidden="true">${esc(item.number)}<span class="service-panel__total">/${String(
              s.items.length
            ).padStart(2, '0')}</span></span><span class="service-panel__name">${esc(item.title)}</span></p>
            <h3 class="service-panel__promise" id="service-${esc(item.id)}" data-service-after>${esc(item.promise)}</h3>
            <p class="service-panel__detail">${esc(item.detail)}</p>
            <p class="service-panel__before">
              <span class="service-panel__tag">${esc(s.beforeLabel)}</span>
              <span class="service-panel__before-text">${esc(item.before)}<span class="service-panel__strike" aria-hidden="true" data-service-strike></span></span>
            </p>
          </div>
          <figure class="service-panel__media">${media}</figure>
          <span class="service-panel__shade" aria-hidden="true" data-service-shade></span>
        </article>
      </li>`;
    })
    .join('\n');

  const segments = s.items
    .map((item) => `<span class="services__progress-seg services__progress-seg--${tone(item.tone)}"><span class="services__progress-fill" data-services-fill></span></span>`)
    .join('');

  return `<section class="services" id="servicios" aria-labelledby="services-title" data-services>
  <div class="services__pin" data-services-pin>
    <div class="container services__head">
      <h2 class="type-h2 services__title" id="services-title">${accentText(s.headline)}</h2>
      <div class="services__progress" aria-hidden="true" data-services-progress>${segments}</div>
    </div>
    <div class="services__viewport">
      <ol class="services__track" data-services-track>
${panels}
      </ol>
    </div>
  </div>
</section>`;
}
