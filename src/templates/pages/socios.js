/** Página /socios/ — explicación completa de la Red de Socios HummingX. */
import { accentText, esc } from '../html.js';
import { icons } from '../icons.js';
import { flock, partnerTiers } from '../sections/partners.js';

export function sociosPage(c) {
  const p = c.partnersPage;
  const how = p.how
    .map(
      (s) => `<li class="socios-step">
        <p class="socios-step__number" aria-hidden="true">${esc(s.number)}</p>
        <h3 class="socios-step__title">${esc(s.title)}</h3>
        <p class="socios-step__detail">${esc(s.detail)}</p>
      </li>`
    )
    .join('\n');

  return `<section class="socios-hero section" aria-labelledby="socios-title">
  <div class="container">
    <a class="btn btn--text socios-hero__back" href="/">${icons.arrowLeft}<span>${esc(p.back)}</span></a>
    <div class="socios-hero__inner">
      <div>
        <p class="type-label socios-hero__label">${esc(p.label)}</p>
        <h1 class="type-display socios-hero__title" id="socios-title">${accentText(p.headline)}</h1>
        <p class="type-lead socios-hero__intro">${esc(p.intro)}</p>
      </div>
      ${flock()}
    </div>
  </div>
</section>
<section class="socios-how section section--alt" aria-labelledby="socios-how-title">
  <div class="container">
    <h2 class="type-h3" id="socios-how-title">${esc(p.howTitle)}</h2>
    <ol class="socios-how__list">
${how}
    </ol>
  </div>
</section>
<section class="socios-tiers section" aria-labelledby="socios-tiers-title" data-partners>
  <div class="container">
    <h2 class="type-h3" id="socios-tiers-title">${esc(p.tiersTitle)}</h2>
    <ul class="tiers">
${partnerTiers(p.tiers, p.tierText, { withLevel: true })}
    </ul>
    <p class="type-support socios-tiers__conditions">${esc(p.conditions)}</p>
  </div>
</section>
<section class="socios-portal section section--alt" aria-labelledby="socios-portal-title">
  <div class="container socios-portal__inner">
    <h2 class="type-h3" id="socios-portal-title">${esc(p.portal.title)}</h2>
    <div class="socios-portal__actions">
      <a class="btn btn--primary btn--lg" href="${esc(p.portal.href)}" target="_blank" rel="noopener noreferrer"><span>${esc(
    p.portal.label
  )}</span>${icons.arrow}<span class="sr-only"> ${esc(c.nav.newTab)}</span></a>
      <a class="btn btn--whatsapp btn--lg" href="${esc(p.contact.href)}" target="_blank" rel="noopener noreferrer">${
    icons.whatsapp
  }<span>${esc(p.contact.label)}</span><span class="sr-only"> ${esc(c.nav.newTab)}</span></a>
    </div>
  </div>
</section>`;
}
