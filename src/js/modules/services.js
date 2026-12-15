/**
 * ================================================================
 * MÓDULO: #servicios
 * - Celular: paneles apilados (sticky); el de abajo se escala a 0.95
 *   y se oscurece un poco cuando el siguiente sube.
 * - Escritorio ancho: recorrido horizontal fijo (máx. 1.5 pantallas)
 *   con barra de avance de 4 tramos.
 * - En cada panel entra el mensaje principal y luego se tacha el "Antes".
 * ================================================================
 */
import { gsap, onMotion, ScrollTrigger } from '../utils/motion.js';

const clamp01 = (n) => Math.min(1, Math.max(0, n));

export const ServicesModule = {
  init() {
    const section = document.querySelector('[data-services]');
    if (!section) return;
    const panels = [...section.querySelectorAll('[data-service-panel]')];
    const track = section.querySelector('[data-services-track]');
    const fills = [...section.querySelectorAll('[data-services-fill]')];

    /** Entra el mensaje principal y se tacha el "Antes"; se revierte al regresar. */
    const reveal = (panel, triggerVars) => {
      const tl = gsap
        .timeline({ paused: true })
        .from(panel.querySelector('[data-service-after]'), { opacity: 0, y: 20, duration: 0.55 })
        .from(panel.querySelector('[data-service-strike]'), { scaleX: 0, duration: 0.5, ease: 'power2.inOut' }, '-=0.2');
      ScrollTrigger.create({
        trigger: panel,
        ...triggerVars,
        onEnter: () => tl.play(),
        onLeaveBack: () => tl.reverse(),
      });
    };

    onMotion(({ isMobile, isWide }) => {
      if (isMobile) {
        section.classList.add('services--stack');
        panels.forEach((panel, i) => {
          reveal(panel, { start: 'top 55%' });
          const next = panels[i + 1];
          if (!next) return;
          gsap
            .timeline({
              defaults: { ease: 'none' },
              scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top+=16', scrub: true },
            })
            .to(panel.querySelector('.service-panel__card'), { scale: 0.95 }, 0)
            .to(panel.querySelector('[data-service-shade]'), { opacity: 0.12 }, 0);
        });
        return () => section.classList.remove('services--stack');
      }

      if (isWide) {
        section.classList.add('services--horizontal');
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const horizontal = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round(Math.min(distance(), window.innerHeight * 1.5))}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              fills.forEach((fill, k) => {
                fill.style.transform = `scaleX(${clamp01(self.progress * fills.length - k)})`;
              });
            },
          },
        });
        panels.forEach((panel, i) => {
          if (i === 0) reveal(panel, { trigger: section, start: 'top 40%' });
          else reveal(panel, { containerAnimation: horizontal, start: 'left 65%' });
        });
        return () => {
          section.classList.remove('services--horizontal');
          fills.forEach((fill) => fill.style.removeProperty('transform'));
        };
      }

      // Tableta: lista vertical con el mismo tachado al llegar al centro.
      panels.forEach((panel) => reveal(panel, { start: 'top 55%' }));
      return undefined;
    });
  },
};
