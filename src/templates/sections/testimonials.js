/** #testimonios — una cita grande a la vez (solo comentarios reales, firmados con el negocio). */
import { accentText, esc, fill } from '../html.js';
import { logoMark } from '../parts.js';

export function testimonials(c) {
  const t = c.testimonials;
  const total = t.items.length;
  const slides = t.items
    .map(
      (item, i) => `<div class="testimonial" id="testimonio-${i + 1}" role="group" aria-roledescription="testimonio"
        aria-label="${esc(fill(t.slideLabel, { n: i + 1, total }))}" data-testimonial>
        <figure class="testimonial__figure">
          <blockquote class="testimonial__quote">
            <span class="testimonial__mark" aria-hidden="true">“</span>
            <p>${esc(item.quote)}</p>
          </blockquote>
          <figcaption class="testimonial__caption">
            ${/* El nombre va justo al lado: el logo es decorativo (alt vacío) */ ''}
            ${logoMark({ name: item.logo ? '' : item.business, ...item.logo }, c.trust.logoPending, {
              className: 'testimonial__logo',
            })}
            <span class="testimonial__who">
              <span class="testimonial__author">${esc(item.business)}</span>
              ${item.detail ? `<span class="testimonial__business">${esc(item.detail)}</span>` : ''}
            </span>
          </figcaption>
        </figure>
      </div>`
    )
    .join('\n');
  const dots = t.items
    .map(
      (_, i) =>
        `<button class="testimonials__dot" type="button" aria-label="${esc(fill(t.goTo, { n: i + 1 }))}" aria-controls="testimonio-${
          i + 1
        }"${i === 0 ? ' aria-current="true"' : ''} data-testimonial-dot="${i}"><span aria-hidden="true"></span></button>`
    )
    .join('');

  return `<section class="testimonials section" id="testimonios" aria-labelledby="testimonials-title" data-testimonials>
  <div class="container">
    <h2 class="type-h2 testimonials__title" id="testimonials-title">${accentText(t.headline)}</h2>
    <div class="testimonials__carousel" role="region" aria-roledescription="carrusel" aria-label="${esc(t.regionLabel)}">
      <div class="testimonials__track" data-testimonials-track tabindex="0">
${slides}
      </div>
      <div class="testimonials__dots">${dots}</div>
    </div>
  </div>
</section>`;
}
