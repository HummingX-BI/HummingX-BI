/** #confianza — logos reales, cifras con contador e industrias. */
import { accentText, esc } from '../html.js';
import { logoMark, marquee } from '../parts.js';

export function trust(c) {
  const t = c.trust;
  const logos = t.logos.map((logo) => `<li class="trust__logo" data-trust-logo>${logoMark(logo, t.logoPending)}</li>`).join('\n');
  const stats = t.stats
    .map(
      (s) => `<li class="trust__stat">
        <span class="trust__stat-value" data-count-to="${esc(s.value)}">${esc(s.value)}</span>
        <span class="trust__stat-label">${esc(s.label)}</span>
        ${s.note ? `<span class="trust__stat-note">${esc(s.note)}</span>` : ''}
      </li>`
    )
    .join('\n');
  const tags = t.industries.map((name) => `<span class="tag">${esc(name)}</span>`);

  return `<section class="trust section section--alt" id="confianza" aria-labelledby="trust-title" data-trust>
  <div class="container">
    <h2 class="type-h2 trust__title" id="trust-title">${accentText(t.headline)}</h2>
    <ul class="trust__logos" aria-label="${esc(t.logosLabel)}">
${logos}
    </ul>
    <ul class="trust__stats">
${stats}
    </ul>
    <p class="trust__location">${esc(t.location)}</p>
  </div>
  <h3 class="sr-only">${esc(t.industriesLabel)}</h3>
  ${marquee(tags, { reverse: true, className: 'trust__industries' })}
</section>`;
}
