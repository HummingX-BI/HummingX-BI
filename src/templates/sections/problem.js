/** #problema — la frase se "enciende" palabra por palabra y "hoy" se convierte en "con HummingX". */
import { esc } from '../html.js';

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

  const rows = p.rows
    .map(
      (r) => `<li class="problem__row" data-problem-row>
        <p class="problem__today"><span class="sr-only">${esc(p.todayTitle)}: </span><span class="problem__today-text">${esc(
        r.today
      )}<span class="problem__strike" aria-hidden="true" data-problem-strike></span></span></p>
        <p class="problem__withus"><span class="sr-only">${esc(p.withUsTitle)}: </span>${esc(r.withUs)}</p>
      </li>`
    )
    .join('\n');

  return `<section class="problem" id="problema" aria-labelledby="problem-title" data-problem>
  <div class="container problem__inner">
    <h2 class="problem__title type-h2" id="problem-title" aria-label="${esc(p.headline.text)}">
      <span aria-hidden="true">${title}</span>
    </h2>
    <div class="problem__compare">
      <div class="problem__heads" aria-hidden="true">
        <p class="problem__head problem__head--today">${esc(p.todayTitle)}</p>
        <p class="problem__head problem__head--withus">${esc(p.withUsTitle)}</p>
      </div>
      <ol class="problem__rows">
${rows}
      </ol>
    </div>
  </div>
</section>`;
}
