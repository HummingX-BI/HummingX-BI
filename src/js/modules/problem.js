/**
 * ================================================================
 * MÓDULO: #problema
 * La sección se fija (máx. 1.5 pantallas). Primero la frase se
 * "enciende" palabra por palabra (scrub); después entra cada tarjeta:
 * su línea de "hoy" se tacha y aparece la frase "con HummingX".
 * En celular las tarjetas se apilan como un mazo.
 * Solo se anima opacity/transform (la palabra encendida es una capa
 * encima de la apagada). Sin movimiento: tarjetas completas.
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
        const strike = row.querySelector('[data-problem-strike]');
        const withUs = row.querySelector('.problem__withus');
        if (isMobile && i > 0) {
          // Mazo: la tarjeta nueva sube y la anterior se hace un poco atrás
          tl.from(row, { yPercent: 115, opacity: 0, duration: 0.4, ease: 'power2.out' }).to(
            rows[i - 1],
            { scale: 0.94, y: -14, duration: 0.4 },
            '<'
          );
        } else {
          tl.from(row, { opacity: 0, y: 28, scale: 0.97, duration: 0.3, ease: 'power2.out' });
        }
        tl.from(strike, { scaleX: 0, duration: 0.3 }).from(withUs, { opacity: 0, y: 14, duration: 0.3, ease: 'power2.out' });
      });
      tl.to({}, { duration: 0.3 }); // respiro final antes de soltar la sección

      return () => section.classList.remove('is-animated', 'is-dimmed');
    });
  },
};
