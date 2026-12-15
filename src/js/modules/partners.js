/**
 * ================================================================
 * MÓDULO: Red de Socios (en #socios y en la página /socios/)
 * - "Cómo funciona": la línea se llena al bajar y el círculo de cada paso
 *   se enciende al llegar (el texto siempre es legible).
 * - Niveles: suben escalonados, como escalones.
 * ================================================================
 */
import { gsap, onMotion, ScrollTrigger } from '../utils/motion.js';

export const PartnersModule = {
  init() {
    const groups = document.querySelectorAll('[data-partners]');
    if (!groups.length) return;

    onMotion(({ isDesktop, isWide }) => {
      const journeys = [];
      groups.forEach((group) => {
        const journey = group.querySelector('[data-journey]');
        if (journey) {
          const horizontal = isWide;
          gsap.from(journey.querySelector('[data-journey-fill]'), {
            [horizontal ? 'scaleX' : 'scaleY']: 0,
            ease: 'none',
            scrollTrigger: { trigger: journey, start: 'top 75%', end: horizontal ? 'top 35%' : 'bottom 60%', scrub: true },
          });
          // Cada paso se enciende (círculo de color) cuando la línea llega a él.
          journey.classList.add('journey--motion');
          journeys.push(journey);
          journey.querySelectorAll('[data-journey-step]').forEach((step, i) => {
            ScrollTrigger.create({
              trigger: horizontal ? journey : step,
              start: horizontal ? `top ${75 - i * 12}%` : 'top 70%',
              toggleClass: { targets: step, className: 'is-on' },
            });
          });
        }

        const tiers = group.querySelectorAll('[data-tier]');
        gsap.from(tiers, {
          opacity: 0,
          y: isDesktop ? 80 : 32,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: group.querySelector('.tiers'), start: 'top 85%', once: true },
        });
      });
      return () => journeys.forEach((j) => j.classList.remove('journey--motion'));
    });
  },
};
