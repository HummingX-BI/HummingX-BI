/**
 * ================================================================
 * MÓDULO: #problema
 * La sección se fija (máx. 1.5 pantallas). Primero la frase se
 * "enciende" palabra por palabra (scrub); después entra cada renglón:
 * se dibuja su raya de color, su línea de "hoy" se tacha y entra la
 * frase "con HummingX" con su flecha.
 * En celular cada renglón toma el lugar del anterior.
 * Solo se anima opacity/transform (la palabra encendida es una capa
 * encima de la apagada). Sin movimiento: la lista completa.
 * ================================================================
 */
import { gsap, onMotion, ScrollTrigger } from '../utils/motion.js';

export const ProblemModule = {
  init() {
    const section = document.querySelector('[data-problem]');
    if (!section) return;
    const words = section.querySelectorAll('.problem__word');
    const rows = section.querySelectorAll('[data-problem-row]');

    onMotion(({ isMobile }) => {
      section.classList.add('is-animated');

      // Las palabras se apagan solo cuando la sección está por entrar:
      // mientras tanto el texto queda en tinta (contraste completo).
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        onEnter: () => section.classList.add('is-dimmed'),
        onLeaveBack: () => section.classList.remove('is-dimmed'),
      });

      gsap.set(words, { '--lit': 0 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.5)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(words, { '--lit': 1, duration: 0.25, stagger: 0.08 });

      rows.forEach((row, i) => {
        const rule = row.querySelector('[data-problem-rule]');
        const head = row.querySelectorAll('.problem-row__number, .problem__today');
        const strike = row.querySelector('[data-problem-strike]');
        const withUs = row.querySelector('.problem__withus');
        if (isMobile && i > 0) {
          // El renglón anterior sale hacia arriba y el nuevo ocupa su lugar
          tl.to(rows[i - 1], { opacity: 0, y: -32, duration: 0.3 }).from(
            row,
            { opacity: 0, y: 48, duration: 0.4, ease: 'power2.out' },
            '<0.1'
          );
        } else if (isMobile) {
          tl.from(row, { opacity: 0, y: 28, duration: 0.3, ease: 'power2.out' });
        }
        tl.from(rule, { scaleX: 0, duration: 0.3 })
          .from(head, { opacity: 0, y: 16, duration: 0.25, stagger: 0.06, ease: 'power2.out' }, '<0.1')
          .from(strike, { scaleX: 0, duration: 0.3 })
          .from(withUs, { opacity: 0, x: -28, duration: 0.3, ease: 'power2.out' });
      });
      tl.to({}, { duration: 0.3 }); // respiro final antes de soltar la sección

      return () => section.classList.remove('is-animated', 'is-dimmed');
    });
  },
};
