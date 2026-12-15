/**
 * ================================================================
 * MÓDULO: #confianza — logos escalonados y cifras que cuentan
 * (la franja de industrias es solo CSS).
 * ================================================================
 */
import { countUp } from '../utils/countUp.js';
import { gsap, onMotion } from '../utils/motion.js';

export const TrustModule = {
  init() {
    const section = document.querySelector('[data-trust]');
    if (!section) return;
    const logos = section.querySelectorAll('[data-trust-logo]');
    const counters = section.querySelectorAll('[data-count-to]');

    onMotion(() => {
      gsap.from(logos, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.06,
        scrollTrigger: { trigger: section.querySelector('.trust__logos'), start: 'top 85%', once: true },
      });
      counters.forEach((el) => countUp(el, { duration: 1.2 }));
    });
  },
};
