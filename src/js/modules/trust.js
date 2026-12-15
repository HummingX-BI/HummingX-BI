/**
 * ================================================================
 * MÓDULO: #confianza — logos y tarjetas de industria escalonados
 * (la franja grande de industrias es solo CSS).
 * ================================================================
 */
import { gsap, onMotion } from '../utils/motion.js';

export const TrustModule = {
  init() {
    const section = document.querySelector('[data-trust]');
    if (!section) return;
    const logos = section.querySelectorAll('[data-trust-logo]');
    const cards = section.querySelectorAll('[data-industries] > li');

    onMotion(({ isMobile }) => {
      gsap.from(logos, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.06,
        scrollTrigger: { trigger: section.querySelector('.trust__logos'), start: 'top 85%', once: true },
      });
      // En celular las tarjetas se deslizan de lado: solo un fundido corto.
      gsap.from(cards, {
        opacity: 0,
        y: isMobile ? 0 : 24,
        duration: 0.5,
        stagger: isMobile ? 0.04 : 0.07,
        scrollTrigger: { trigger: section.querySelector('[data-industries]'), start: 'top 85%', once: true },
      });
    });
  },
};
