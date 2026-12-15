/**
 * ================================================================
 * MÓDULO: #frenos — elegir un problema y ver cómo lo resolvemos
 * - Renglones = botones reales con aria-pressed; una opción activa.
 * - La respuesta aparece con transición de altura + opacidad (CSS).
 * - "Quiero resolver esto" lleva a #contacto con la opción
 *   preseleccionada (?necesidad=).
 * ================================================================
 */
import { gsap, onMotion } from '../utils/motion.js';
import { setNeed } from '../utils/needState.js';

export const BlockersModule = {
  init() {
    const section = document.querySelector('[data-blockers]');
    if (!section) return;
    const tiles = [...section.querySelectorAll('[data-need]')];
    const answer = section.querySelector('[data-blockers-answer]');
    const inner = answer.querySelector('.collapse__inner');
    const panels = [...section.querySelectorAll('[data-need-panel]')];
    const cta = section.querySelector('[data-blockers-cta]');
    let current = null;

    inner.inert = true;

    const select = (id) => {
      current = id;
      tiles.forEach((tile) => tile.setAttribute('aria-pressed', String(tile.dataset.need === id)));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.needPanel !== id;
      });
      answer.classList.add('is-open');
      inner.inert = false;
    };

    tiles.forEach((tile) => {
      tile.addEventListener('click', () => select(tile.dataset.need));
    });

    cta.addEventListener('click', () => {
      if (current) setNeed(current);
    });

    onMotion(() => {
      // Los renglones entran desde la izquierda, uno tras otro
      gsap.from(tiles, {
        opacity: 0,
        x: -40,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: section.querySelector('[data-blockers-tiles]'), start: 'top 85%', once: true },
      });
    });
  },
};
