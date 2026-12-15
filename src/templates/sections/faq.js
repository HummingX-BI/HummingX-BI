/** #faq — acordeón, una pregunta abierta a la vez. */
import { accentText, esc } from '../html.js';
import { icons } from '../icons.js';

export function faq(c) {
  const f = c.faq;
  const items = f.items
    .map(
      (item, i) => `<li class="faq__item" data-faq-item>
        <h3 class="faq__question">
          <button class="faq__trigger" type="button" id="faq-q-${i + 1}" aria-expanded="false" aria-controls="faq-a-${i + 1}" data-faq-trigger>
            <span>${esc(item.question)}</span>
            <span class="faq__icon" aria-hidden="true">${icons.plus}</span>
          </button>
        </h3>
        <div class="collapse faq__answer" id="faq-a-${i + 1}" role="region" aria-labelledby="faq-q-${i + 1}" data-faq-panel>
          <div class="collapse__inner"><p class="faq__answer-text">${esc(item.answer)}</p></div>
        </div>
      </li>`
    )
    .join('\n');

  return `<section class="faq section" id="faq" aria-labelledby="faq-title" data-faq>
  <div class="container faq__inner">
    <h2 class="type-h2 faq__title" id="faq-title">${accentText(f.headline)}</h2>
    <ul class="faq__list">
${items}
    </ul>
  </div>
</section>`;
}
