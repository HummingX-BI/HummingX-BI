/**
 * ================================================================
 * MÓDULO: Botón flotante de WhatsApp (solo celular, vía CSS)
 * Aparece después del hero y se oculta cuando el formulario
 * de contacto está en pantalla.
 * ================================================================
 */
export const WhatsappFloatModule = {
  init() {
    const button = document.querySelector('[data-wa-float]');
    if (!button) return;
    const hero = document.querySelector('[data-hero]');
    const form = document.querySelector('[data-contact-form]');

    // En páginas sin hero (p. ej. /socios) el botón está visible desde el inicio.
    let heroVisible = Boolean(hero);
    let formVisible = false;
    const update = () => button.classList.toggle('is-visible', !heroVisible && !formVisible);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) heroVisible = entry.isIntersecting;
        if (entry.target === form) formVisible = entry.isIntersecting;
      });
      update();
    });
    if (hero) observer.observe(hero);
    if (form) observer.observe(form);
    update();
  },
};
