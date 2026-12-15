/** #casos — casos destacados (una pantalla cada uno) y casos cortos. */
import { accentText, esc, isPending, tone } from '../html.js';
import { logoMark, mediaPlaceholder } from '../parts.js';

function device(shot, index, pendingText) {
  const content = shot
    ? `<img class="device__img" src="${esc(shot.src)}" alt="${esc(shot.alt)}" width="${shot.width}" height="${
        shot.height
      }" loading="lazy" decoding="async" />`
    : mediaPlaceholder(pendingText, { className: 'device__placeholder' });
  return `<figure class="device device--${index + 1}" data-parallax="${[0.6, 1, 1.4][index] ?? 1}">${content}</figure>`;
}

function featured(cs, labels, pendingLogo) {
  const t = tone(cs.tone);
  const numeric = /^\d+(\.\d+)?$/.test(String(cs.result.value).replace(/[,%+]/g, ''));
  const lines = cs.whatWeDid.map((line) => `<li class="case__line">${esc(line)}</li>`).join('');
  return `<article class="case case--${t}" aria-labelledby="case-${esc(cs.id)}" data-case>
    <div class="case__text">
      <div class="case__client">
        ${logoMark({ name: cs.client, src: cs.logo }, pendingLogo, { className: 'case__logo' })}
        <p class="case__industry">${esc(cs.industry)}</p>
      </div>
      <h3 class="case__title type-h3" id="case-${esc(cs.id)}">${esc(cs.headline)}</h3>
      <div class="case__did">
        <p class="case__label">${esc(labels.whatWeDidLabel)}</p>
        <ul class="case__lines">${lines}</ul>
      </div>
      <div class="case__result">
        <p class="case__label">${esc(labels.resultLabel)}</p>
        <p class="case__result-value${isPending(cs.result.value) ? ' case__result-value--pending' : ''}"${
    numeric ? ` data-count-to="${esc(cs.result.value)}"` : ''
  }>${esc(cs.result.value)}</p>
        <p class="case__result-label">${esc(cs.result.label)}</p>
      </div>
    </div>
    <div class="case__media" aria-hidden="${cs.screenshots.every((s) => !s) ? 'true' : 'false'}">
      ${cs.screenshots.map((shot, i) => device(shot, i, labels.screenshotPending)).join('\n')}
    </div>
  </article>`;
}

export function cases(c) {
  const k = c.cases;
  const short = k.short
    .filter((s) => !s.pending)
    .map(
      (s) => `<li class="case-short">
        ${logoMark({ name: s.client, src: s.logo }, c.trust.logoPending, { className: 'case-short__logo' })}
        <div class="case-short__body">
          <p class="case-short__client">${esc(s.client)}${s.industry ? ` <span class="case-short__industry">· ${esc(s.industry)}</span>` : ''}</p>
          <p class="case-short__summary">${esc(s.summary)}</p>
        </div>
      </li>`
    )
    .join('\n');

  return `<section class="cases section" id="casos" aria-labelledby="cases-title">
  <div class="container">
    <h2 class="type-h2 cases__title" id="cases-title">${accentText(k.headline)}</h2>
  </div>
  <div class="container cases__list">
    ${k.featured.map((cs) => featured(cs, k, c.trust.logoPending)).join('\n')}
    <ul class="cases__short">
${short}
    </ul>
  </div>
</section>`;
}
