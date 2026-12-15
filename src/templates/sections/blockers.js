/** #frenos — el visitante elige su problema (renglones grandes) y ve abajo cómo lo resolvemos. */
import { accentText, esc, tone } from '../html.js';
import { icons } from '../icons.js';
import { photo } from '../parts.js';

export function blockers(c) {
  const b = c.blockers;
  // Renglones grandes (no mosaicos): número, frase, ícono y flecha.
  const lines = b.options
    .map(
      (o, i) => `<li class="blockers__item">
        <button class="need-line need-line--${tone(o.tone)}" type="button" aria-pressed="false" aria-controls="blockers-answer" data-need="${esc(o.id)}">
          <span class="need-line__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="need-line__label">${esc(o.label)}</span>
          <span class="need-line__icon" aria-hidden="true">${icons[o.icon] ?? icons.dots}</span>
          <span class="need-line__go" aria-hidden="true">${icons.arrow}</span>
        </button>
      </li>`
    )
    .join('\n');

  const panels = b.options
    .map(
      (o) => `<div class="blockers__panel blockers__panel--${tone(o.tone)}" data-need-panel="${esc(o.id)}" hidden>
          <p class="blockers__answer-text">${esc(o.answer)}</p>
          ${
            o.service
              ? `<p class="blockers__service"><span class="blockers__service-label">${esc(b.serviceLabel)}</span> ${esc(o.service)}</p>`
              : ''
          }
        </div>`
    )
    .join('\n');

  return `<section class="blockers section" id="frenos" aria-labelledby="blockers-title" data-blockers>
  <div class="container blockers__inner">
    <figure class="blockers__photo">
      ${photo(c.photos.paper, { sizes: '(min-width: 1024px) 1024px, 100vw' })}
      <figcaption class="blockers__photo-tag" aria-hidden="true">${esc(c.problem.todayTitle)}</figcaption>
    </figure>
    <div class="blockers__main">
    <h2 class="type-h2 blockers__title" id="blockers-title">${accentText(b.headline)}</h2>
    <p class="type-support blockers__support">${esc(b.support)}</p>
    <ul class="blockers__lines" role="list" aria-label="${esc(b.groupLabel)}" data-blockers-tiles>
${lines}
    </ul>
    <div class="collapse blockers__answer" id="blockers-answer" data-blockers-answer aria-live="polite">
      <div class="collapse__inner">
        <div class="blockers__answer-body">
${panels}
          <a class="btn btn--primary btn--lg blockers__cta" href="#contacto" data-blockers-cta><span>${esc(b.cta)}</span>${
    icons.arrow
  }</a>
        </div>
      </div>
    </div>
    </div>
  </div>
</section>`;
}
