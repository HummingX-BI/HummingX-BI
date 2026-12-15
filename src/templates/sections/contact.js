/** #contacto — formulario corto que arma el mensaje y abre WhatsApp. Nada se guarda en servidor. */
import { accentText, esc } from '../html.js';
import { icons } from '../icons.js';

export function contact(c) {
  const k = c.contact;
  const f = k.form;
  const chips = c.blockers.options
    .map(
      (o) => `<li><label class="chip chip--radio">
          <input class="chip__input" type="radio" name="necesidad" value="${esc(o.id)}" data-label="${esc(o.label)}" />
          <span class="chip__text">${esc(o.label)}</span>
        </label></li>`
    )
    .join('\n');

  return `<section class="contact section section--alt" id="contacto" aria-labelledby="contact-title">
  <div class="container contact__inner">
    <div class="contact__head">
      <h2 class="type-h2 contact__title" id="contact-title">${accentText(k.headline)}</h2>
      <p class="type-lead contact__support">${esc(k.support)}</p>
    </div>
    <form class="contact-form" novalidate aria-label="${esc(f.ariaLabel)}" data-contact-form
      data-wa-url="${esc(c.brand.whatsappUrl)}"
      data-template="${esc(f.messageTemplate)}"
      data-need-template="${esc(f.needTemplate)}"
      data-opened="${esc(f.opened)}"
      data-error-summary="${esc(f.errorSummary)}">
      <div class="field" data-field>
        <label class="field__label" for="cf-nombre">${esc(f.name.label)} <span class="field__hint">${esc(f.required)}</span></label>
        <input class="field__input" id="cf-nombre" name="nombre" type="text" required autocomplete="name"
          placeholder="${esc(f.name.placeholder)}" aria-describedby="cf-nombre-error" />
        <p class="field__error" id="cf-nombre-error" data-error="${esc(f.name.error)}" hidden></p>
      </div>
      <div class="field" data-field>
        <label class="field__label" for="cf-empresa">${esc(f.company.label)} <span class="field__hint">${esc(f.required)}</span></label>
        <input class="field__input" id="cf-empresa" name="empresa" type="text" required autocomplete="organization"
          placeholder="${esc(f.company.placeholder)}" aria-describedby="cf-empresa-error" />
        <p class="field__error" id="cf-empresa-error" data-error="${esc(f.company.error)}" hidden></p>
      </div>
      <fieldset class="field field--group" data-field>
        <legend class="field__label">${esc(f.need.legend)}</legend>
        <ul class="contact-form__chips">
${chips}
        </ul>
      </fieldset>
      <div class="field" data-field>
        <label class="field__label" for="cf-mensaje">${esc(f.message.label)} <span class="field__hint">${esc(f.message.optional)}</span></label>
        <textarea class="field__input field__input--area" id="cf-mensaje" name="mensaje" rows="3"
          placeholder="${esc(f.message.placeholder)}"></textarea>
      </div>
      <div class="field contact-form__actions" data-field>
        <button class="btn btn--whatsapp btn--lg btn--block" type="submit">${icons.whatsapp}<span>${esc(f.submit)}</span></button>
        <p class="contact-form__privacy">${esc(f.privacy.before)}<a href="${esc(f.privacy.href)}">${esc(f.privacy.link)}</a></p>
        <p class="contact-form__status" role="status" data-form-status></p>
      </div>
    </form>
  </div>
</section>`;
}
