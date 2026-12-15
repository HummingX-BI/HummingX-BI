/**
 * ================================================================
 * MÓDULO: #confianza — logos escalonados e industrias que se
 * "encienden" al pasar por el centro de la pantalla (la franja grande
 * de industrias es solo CSS). Sin movimiento: todo encendido.
 * ================================================================
 */
import { gsap, onMotion, ScrollTrigger } from '../utils/motion.js';

export const TrustModule = {
  init() {
    const section = document.querySelector('[data-trust]');
    if (!section) return;
    const logos = section.querySelectorAll('[data-trust-logo]');
    const list = section.querySelector('[data-industries]');
    const rows = section.querySelectorAll('[data-industry]');

    onMotion(() => {
      gsap.from(logos, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.06,
        scrollTrigger: { trigger: section.querySelector('.trust__logos'), start: 'top 85%', once: true },
      });

      if (!list) return undefined;
      list.classList.add('is-scrolling');
      // Entrada: los renglones suben uno tras otro
      gsap.from(rows, {
        opacity: 0,
        y: 32,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: list, start: 'top 85%', once: true },
      });
      // Cada renglón se enciende en la franja central de la pantalla
      const triggers = [...rows].map((row) =>
        ScrollTrigger.create({ trigger: row, start: 'top 62%', end: 'bottom 38%', toggleClass: 'is-on' })
      );
      return () => {
        list.classList.remove('is-scrolling');
        triggers.forEach((t) => t.kill());
        rows.forEach((row) => row.classList.remove('is-on'));
      };
    });
  },
};
