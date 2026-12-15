/** #contacto — formulario corto que arma el mensaje y abre WhatsApp. Nada se guarda en servidor. */
import { accentText, esc, fill } from '../html.js';
import { icons } from '../icons.js';
import { optionTile, photo } from '../parts.js';

export function contact(c) {
  const k = c.contact;
  const f = k.form;
  const tiles = c.blockers.options
    .map((o) => `<li>${optionTile(o, { as: 'radio', attrs: `name="necesidad" value="${esc(o.id)}" data-label="${esc(o.label)}"` })}</li>`)
    .join('\n');

  const next = k.next.map((step, i) => `<li class="contact-next__step"><span class="contact-next__n" aria-hidden="true">${i + 1}</span>${esc(step)}</li>`).join('');
  const previewText = fill(f.messageTemplate, { nombre: k.preview.name, empresa: k.preview.company, opcion: '', mensaje: '' });

  return `<section class="contact section section--alt" id="contacto" aria-labelledby="contact-title">
  <div class="container contact__inner">
    <div class="contact__head">
      <h2 class="type-h2 contact__title" id="contact-title">${accentText(k.headline)}</h2>
      <p class="type-lead contact__support">${esc(k.support)}</p>
      <h3 class="contact-next__title">${esc(k.nextTitle)}</h3>
      <ol class="contact-next">${next}</ol>
      <div class="contact-visual">
      <figure class="contact__photo">${photo(c.photos.owner, { sizes: '(min-width: 1024px) 460px, 100vw' })}</figure>
      <div class="contact-preview" aria-hidden="true">
        <p class="contact-preview__title">${esc(k.preview.title)}</p>
        <div class="ill ill-phone contact-preview__phone">
          <div class="ill-phone__notch"></div>
          <div class="ill-phone__head">${icons.whatsapp}<span>${esc(k.preview.contact)}</span></div>
          <div class="ill-phone__chat">
            <p class="ill-bubble ill-bubble--out contact-preview__bubble" data-form-preview data-name="${esc(k.preview.name)}" data-company="${esc(
              k.preview.company
            )}">${esc(previewText)}</p>
          </div>
        </div>
      </div>
      </div>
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
        <ul class="tiles contact-form__tiles">
${tiles}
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
