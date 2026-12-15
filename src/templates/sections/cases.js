/**
 * #casos — casos destacados (una pantalla cada uno) y otros proyectos en una línea.
 * Orden de lectura de cada caso: "Si tu negocio es…" → titular → lo que podrías
 * hacer → resultado (si hay) → cliente y detalle técnico al final, en gris.
 */
import { accentText, esc, isPending, tone } from '../html.js';
import { logoMark, mediaPlaceholder } from '../parts.js';
import { icons } from '../icons.js';

function device(shot, index, pendingText) {
  const content = shot
    ? `<img class="device__img" src="${esc(shot.src)}" alt="${esc(shot.alt)}" width="${shot.width}" height="${
        shot.height
      }" loading="lazy" decoding="async" />`
    : mediaPlaceholder(pendingText, { className: 'device__placeholder' });
  return `<figure class="device device--${index + 1}" data-parallax="${[0.6, 1, 1.4][index] ?? 1}">${content}</figure>`;
}

/**
 * Resultado: cifra real (se anima si es número) o marcador pendiente. Sin resultado, no se pinta.
 * kind: 'client' = dato del negocio del cliente (no un resultado nuestro).
 */
function result(res, k) {
  if (!res) return '';
  const label = res.kind === 'client' ? k.clientFactLabel : k.resultLabel;
  const numeric = typeof res.value === 'number';
  const value = numeric
    ? `${res.prefix ? `<span class="case__result-prefix">${esc(res.prefix)}</span>` : ''}<span data-count-to="${res.value}">${res.value.toLocaleString('es-MX')}</span>`
    : esc(res.value);
  return `<div class="case__result">
        <p class="case__label">${esc(label)}</p>
        <p class="case__result-value${isPending(res.value) ? ' case__result-value--pending' : ''}">${value}</p>
        ${res.label ? `<p class="case__result-label">${esc(res.label)}</p>` : ''}
      </div>`;
}

function featured(cs, k, pendingLogo) {
  const t = tone(cs.tone);
  const lines = cs.canDo.map((line) => `<li class="case__line">${esc(line)}</li>`).join('');
  return `<article class="case case--${t}" aria-labelledby="case-${esc(cs.id)}" data-case>
    <div class="case__text">
      <p class="case__fit">${esc(k.fitLead)} <strong class="case__fit-what">${esc(cs.fit)}</strong></p>
      <h3 class="case__title type-h3" id="case-${esc(cs.id)}">${esc(cs.headline)}</h3>
      <div class="case__can">
        <p class="case__label">${esc(k.canDoLabel)}</p>
        <ul class="case__lines">${lines}</ul>
      </div>
      ${result(cs.result, k)}
      <div class="case__tech">
        <div class="case__client">
          ${logoMark({ name: cs.client, ...cs.logo }, pendingLogo, { className: 'case__logo' })}
          <p class="case__industry"><span class="sr-only">${esc(k.clientLabel)}: ${esc(cs.client)}. </span>${esc(cs.industry)}</p>
        </div>
        ${builtList(cs.tech, k)}
      </div>
    </div>
    <div class="case__media" aria-hidden="${cs.screenshots.every((s) => !s) ? 'true' : 'false'}">
      ${cs.screenshots.map((shot, i) => device(shot, i, k.screenshotPending)).join('\n')}
    </div>
  </article>`;
}

/** Lo que construimos: piezas cortas en una línea ligera, sin etiqueta visible. */
function builtList(tech, k) {
  const items = Array.isArray(tech) ? tech : [tech];
  return `<ul class="case__built" aria-label="${esc(k.techLabel)}">${items
    .map((t) => `<li class="case__built-item">${esc(t)}</li>`)
    .join('')}</ul>`;
}

function more(d, pendingLogo) {
  return `<li class="case-mini">
        ${logoMark({ name: d.client, ...d.logo }, pendingLogo, { className: 'case-mini__logo' })}
        <p class="case-mini__line">${esc(d.line)}</p>
      </li>`;
}

export function cases(c) {
  const k = c.cases;
  return `<section class="cases section" id="casos" aria-labelledby="cases-title">
  <div class="container">
    <h2 class="type-h2 cases__title" id="cases-title">${accentText(k.headline)}</h2>
  </div>
  <div class="container cases__list">
    ${k.featured.map((cs) => featured(cs, k, c.trust.logoPending)).join('\n')}
  </div>
  <div class="container cases__more">
    <h3 class="cases__more-title">${esc(k.moreLabel)}</h3>
    <ul class="cases__minis">
${k.more.map((d) => more(d, c.trust.logoPending)).join('\n')}
      <li class="case-mini case-mini--invite">
        <span class="case-mini__plus" aria-hidden="true">${icons.plus}</span>
        <div class="case-mini__invite">
          <p class="case-mini__invite-title">${esc(k.moreInvite.title)}</p>
          <p class="case-mini__line">${esc(k.moreInvite.line)}</p>
          <a class="btn btn--primary case-mini__cta" href="${esc(k.moreInvite.href)}"><span>${esc(k.moreInvite.cta)}</span>${icons.arrow}</a>
        </div>
      </li>
    </ul>
  </div>
</section>`;
}
