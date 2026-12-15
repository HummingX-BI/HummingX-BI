/** #metodo — línea vertical que se dibuja con el scroll y seis pasos. */
import { accentText, esc } from '../html.js';
import { photo } from '../parts.js';

const TONES = ['teal', 'blue', 'green', 'ruby'];

export function method(c) {
  const m = c.method;
  const steps = m.steps
    .map(
      (s, i) => `<li class="method-step method-step--${TONES[i % TONES.length]}${i % 2 ? ' method-step--right' : ''}" data-method-step>
        <span class="method-step__dot" aria-hidden="true"><span class="method-step__dot-fill" data-method-dot></span></span>
        <div class="method-step__body" data-method-body>
          <p class="method-step__number" aria-hidden="true">${esc(s.number)}</p>
          <h3 class="method-step__title">${esc(s.title)}</h3>
          <p class="method-step__detail">${esc(s.detail)}</p>
          <p class="method-step__receives"><span class="method-step__receives-label">${esc(m.receivesLabel)}<span class="sr-only">:</span></span> ${esc(
        s.receives
      )}</p>
          ${s.note ? `<p class="method-step__note">${esc(s.note)}</p>` : ''}
        </div>
      </li>`
    )
    .join('\n');

  return `<section class="method section" id="metodo" aria-labelledby="method-title" data-method>
  <div class="container">
    <h2 class="type-h2 method__title" id="method-title">${accentText(m.headline)}</h2>
    <figure class="method__photo">${photo(c.photos.meeting, { sizes: '(min-width: 1280px) 1184px, 100vw' })}</figure>
    <div class="method__timeline" data-method-timeline>
      <span class="method__line" aria-hidden="true"><span class="method__line-fill" data-method-line></span></span>
      <ol class="method__steps">
${steps}
      </ol>
    </div>
  </div>
</section>`;
}
