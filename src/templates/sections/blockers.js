/** #frenos — el visitante elige su problema y ve cómo lo resolvemos. */
import { accentText, esc, tone } from '../html.js';
import { icons } from '../icons.js';
import { optionTile, photo } from '../parts.js';

export function blockers(c) {
  const b = c.blockers;
  const tiles = b.options
    .map((o) => `<li>${optionTile(o, { attrs: `aria-controls="blockers-answer" data-need="${esc(o.id)}"` })}</li>`)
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
    <ul class="tiles blockers__tiles" role="list" aria-label="${esc(b.groupLabel)}" data-blockers-tiles>
${tiles}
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
