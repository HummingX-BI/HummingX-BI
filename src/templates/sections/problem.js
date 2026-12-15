/** #problema — la frase se "enciende" palabra por palabra y "hoy" se convierte en "con HummingX". */
import { esc } from '../html.js';
import { icons } from '../icons.js';

/** Parte la frase en palabras y marca las que pertenecen a los fragmentos de acento. */
function words(headline) {
  const { text, accent = [] } = headline;
  const ranges = accent
    .map((frag) => {
      const start = text.indexOf(frag);
      return start === -1 ? null : [start, start + frag.length];
    })
    .filter(Boolean);

  const out = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(text))) {
    const start = m.index;
    const end = start + m[0].length;
    const isAccent = ranges.some(([a, b]) => start < b && end > a);
    out.push({ word: m[0], isAccent });
  }
  return out;
}

export function problem(c) {
  const p = c.problem;
  const title = words(p.headline)
    .map(
      ({ word, isAccent }) =>
        `<span class="problem__word${isAccent ? ' problem__word--accent' : ''}" data-text="${esc(word)}">${esc(word)}</span>`
    )
    .join(' ');

  const TONES = ['teal', 'blue', 'green', 'ruby'];
  const rows = p.rows
    .map(
      (r, i) => `<li class="problem-row problem-row--${TONES[i % TONES.length]}" data-problem-row>
        <span class="problem-row__rule" aria-hidden="true" data-problem-rule></span>
        <p class="problem-row__number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
        <div class="problem-row__body">
          <p class="problem__today"><span class="problem-row__label">${esc(p.todayTitle)}<span class="sr-only">:</span></span>
            <span class="problem__today-text">${esc(r.today)}<span class="problem__strike" aria-hidden="true" data-problem-strike></span></span></p>
          <p class="problem__withus"><span class="sr-only">${esc(p.withUsTitle)}: </span><span class="problem-row__arrow" aria-hidden="true">${icons.arrow}</span>
            <span class="problem__withus-text">${esc(r.withUs)}</span></p>
        </div>
      </li>`
    )
    .join('\n');

  return `<section class="problem" id="problema" aria-labelledby="problem-title" data-problem>
  <div class="container problem__inner">
    <h2 class="problem__title type-h2" id="problem-title" aria-label="${esc(p.headline.text)}">
      <span aria-hidden="true">${title}</span>
    </h2>
    <ol class="problem__list">
${rows}
    </ol>
  </div>
</section>`;
}
