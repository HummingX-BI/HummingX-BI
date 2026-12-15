/**
 * ================================================================
 * MÓDULO: Red de Socios — los tres niveles aparecen escalonados
 * (en #socios y en la página /socios/).
 * ================================================================
 */
import { gsap, onMotion } from '../utils/motion.js';

export const PartnersModule = {
  init() {
    const groups = document.querySelectorAll('[data-partners]');
    if (!groups.length) return;

    onMotion(() => {
      groups.forEach((group) => {
        gsap.from(group.querySelectorAll('[data-tier]'), {
          opacity: 0,
          y: 24,
          duration: 0.5,
          stagger: 0.12,
          scrollTrigger: { trigger: group.querySelector('.tiers'), start: 'top 85%', once: true },
        });
      });
    });
  },
};
