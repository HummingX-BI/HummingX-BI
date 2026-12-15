/**
 * ================================================================
 * MÓDULO: Red de Socios (en #socios y en la página /socios/)
 * - "Cómo funciona": la línea se llena al bajar y el círculo de cada paso
 *   se enciende al llegar (el texto siempre es legible).
 * - Niveles (/socios): suben escalonados, como escalones.
 * - Niveles (landing): las barras del podio crecen una tras otra
 *   (de lado en celular, hacia arriba en escritorio), los Créditos HX
 *   cuentan hasta su cifra, los extras aparecen uno a uno y el colibrí
 *   VIP flota.
 * ================================================================
 */
import { countUp } from '../utils/countUp.js';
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

        const ladder = group.querySelector('[data-ladder]');
        if (ladder) {
          const tiersL = ladder.querySelectorAll('[data-ladder-tier]');
          const vertical = isDesktop;
          const tl = gsap.timeline({ scrollTrigger: { trigger: ladder, start: 'top 80%', once: true } });
          tiersL.forEach((tier, i) => {
            tl.from(
              tier.querySelector('.ladder__head'),
              { opacity: 0, y: 24, duration: 0.5, ease: 'power3.out' },
              i * 0.25
            )
              .from(
                tier.querySelector('[data-ladder-fill]'),
                { [vertical ? 'scaleY' : 'scaleX']: 0, duration: 0.9, ease: 'power3.out' },
                i * 0.25 + 0.1
              )
              .from(
                tier.querySelectorAll('.tier-info__range, .tier-info__credits, .tier-info__perk'),
                { opacity: 0, x: -12, duration: 0.35, stagger: 0.06, ease: 'power2.out' },
                '<0.2'
              );
          });
          const vip = tiersL[tiersL.length - 1]?.querySelector('.ladder__bird');
          if (vip) gsap.to(vip, { y: -8, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }

        group.querySelectorAll('.tier-info__number[data-count-to]').forEach((el) => countUp(el, { duration: 1.4 }));

        const tiers = group.querySelectorAll('[data-tier]');
        if (tiers.length)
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
