/**
 * ================================================================
 * MÓDULO: #metodo — la línea se dibuja con el scroll (scrub)
 * Cuando alcanza un paso, su punto se llena con su acento y el texto
 * sube; el número del paso activo se enciende y los demás quedan tenues.
 * ================================================================
 */
import { gsap, onMotion } from '../utils/motion.js';

const LINE_AT = 'top 60%';

export const MethodModule = {
  init() {
    const section = document.querySelector('[data-method]');
    if (!section) return;
    const timeline = section.querySelector('[data-method-timeline]');
    const line = section.querySelector('[data-method-line]');
    const steps = [...section.querySelectorAll('[data-method-step]')];

    onMotion(() => {
      section.classList.add('is-animated');

      const setActive = (index) => {
        steps.forEach((step, i) => step.classList.toggle('is-active', i === index));
      };

      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: timeline, start: LINE_AT, end: 'bottom 60%', scrub: 0.4 },
        }
      );

      steps.forEach((step, i) => {
        // El punto se llena y el texto sube cuando la línea lo alcanza;
        // al regresar con el scroll, se revierte.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: step.querySelector('.method-step__dot'),
              start: LINE_AT,
              end: 'max',
              toggleActions: 'play none none reverse',
              onEnter: () => setActive(i),
              onLeaveBack: () => setActive(i - 1),
            },
          })
          .from(step.querySelector('[data-method-dot]'), { scale: 0, duration: 0.4, ease: 'back.out(2)' })
          .from(step.querySelector('[data-method-body]'), { opacity: 0, y: 20, duration: 0.5 }, '<');
      });

      return () => {
        section.classList.remove('is-animated');
        steps.forEach((step) => step.classList.remove('is-active'));
      };
    });
  },
};
