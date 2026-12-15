/** #frenos — el visitante elige su problema y ve cómo lo resolvemos. */
import { accentText, esc } from '../html.js';
import { icons } from '../icons.js';

export function blockers(c) {
  const b = c.blockers;
  const chips = b.options
    .map(
      (o) =>
        `<li><button class="chip" type="button" aria-pressed="false" aria-controls="blockers-answer" data-need="${esc(
          o.id
        )}">${esc(o.label)}</button></li>`
    )
    .join('\n');

  const panels = b.options
    .map(
      (o) => `<div class="blockers__panel" data-need-panel="${esc(o.id)}" hidden>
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
    <h2 class="type-h2 blockers__title" id="blockers-title">${accentText(b.headline)}</h2>
    <p class="type-support blockers__support">${esc(b.support)}</p>
    <ul class="blockers__chips" role="list" aria-label="${esc(b.groupLabel)}" data-blockers-chips>
${chips}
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
</section>`;
}
