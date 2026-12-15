/**
 * ================================================================
 * MÓDULO: Preguntas frecuentes — acordeón, una abierta a la vez.
 * La altura se anima en CSS (.collapse); las cerradas quedan inert
 * para que el teclado no entre en ellas.
 * ================================================================
 */
export const FaqModule = {
  init() {
    const root = document.querySelector('[data-faq]');
    if (!root) return;
    const items = [...root.querySelectorAll('[data-faq-item]')].map((item) => ({
      trigger: item.querySelector('[data-faq-trigger]'),
      panel: item.querySelector('[data-faq-panel]'),
    }));

    const setOpen = (target, open) => {
      target.trigger.setAttribute('aria-expanded', String(open));
      target.panel.classList.toggle('is-open', open);
      target.panel.querySelector('.collapse__inner').inert = !open;
    };

    items.forEach((item) => setOpen(item, false));

    items.forEach((item) => {
      item.trigger.addEventListener('click', () => {
        const willOpen = item.trigger.getAttribute('aria-expanded') !== 'true';
        items.forEach((other) => setOpen(other, false));
        if (willOpen) setOpen(item, true);
      });
    });
  },
};
