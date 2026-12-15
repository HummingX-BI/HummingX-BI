/**
 * ================================================================
 * MÓDULO: Formulario de contacto → WhatsApp
 * Valida, arma el mensaje y abre https://wa.me/...?text=...
 * No se guarda nada en servidor. La opción elegida en #frenos
 * llega preseleccionada (?necesidad= o evento compartido).
 * ================================================================
 */
import { gsap, onMotion } from '../utils/motion.js';
import { getNeed, onNeedChange } from '../utils/needState.js';

const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

export const ContactFormModule = {
  init() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;
    const status = form.querySelector('[data-form-status]');
    const required = [form.elements.nombre, form.elements.empresa];

    /* ── Preselección desde #frenos ─────────────────────────────── */
    const preselect = (id) => {
      if (!id) return;
      const radio = [...form.querySelectorAll('input[name="necesidad"]')].find((r) => r.value === id);
      if (radio) radio.checked = true;
    };
    preselect(getNeed());
    onNeedChange(preselect);

    /* ── Vista previa del mensaje (decorativa, se arma al escribir) ── */
    const preview = document.querySelector('[data-form-preview]');
    const buildText = (forPreview = false) => {
      const need = form.querySelector('input[name="necesidad"]:checked');
      const message = form.elements.mensaje.value.trim();
      const nombre = form.elements.nombre.value.trim();
      const empresa = form.elements.empresa.value.trim();
      return fill(form.dataset.template, {
        nombre: nombre || (forPreview ? preview.dataset.name : ''),
        empresa: empresa || (forPreview ? preview.dataset.company : ''),
        opcion: need ? fill(form.dataset.needTemplate, { opcion: need.dataset.label }) : '',
        mensaje: message ? ` ${message}` : '',
      });
    };
    if (preview) {
      const update = () => {
        preview.textContent = buildText(true);
      };
      form.addEventListener('input', update);
      form.addEventListener('change', update);
      onNeedChange(update);
      update();
    }

    /* ── Validación ─────────────────────────────────────────────── */
    const showError = (input, show) => {
      const error = document.getElementById(input.getAttribute('aria-describedby'));
      input.setAttribute('aria-invalid', String(show));
      error.textContent = show ? error.dataset.error : '';
      error.hidden = !show;
    };

    required.forEach((input) => {
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true' && input.value.trim()) showError(input, false);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = required.filter((input) => !input.value.trim());
      required.forEach((input) => showError(input, invalid.includes(input)));
      if (invalid.length) {
        status.textContent = form.dataset.errorSummary;
        status.classList.add('is-error');
        invalid[0].focus();
        return;
      }

      const text = buildText();
      const url = `${form.dataset.waUrl}?text=${encodeURIComponent(text)}`;

      status.classList.remove('is-error');
      status.textContent = form.dataset.opened;
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url;
    });

    /* ── Los campos aparecen uno por uno ────────────────────────── */
    onMotion(() => {
      gsap.from(form.querySelectorAll('[data-field]'), {
        opacity: 0,
        y: 18,
        duration: 0.45,
        stagger: 0.1,
        scrollTrigger: { trigger: form, start: 'top 85%', once: true },
      });
    });
  },
};
