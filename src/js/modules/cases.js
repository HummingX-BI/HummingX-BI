/**
 * ================================================================
 * MÓDULO: #casos — capturas en diagonal (parallax) y resultado que cuenta
 * El texto se queda quieto; cada captura avanza a distinta velocidad
 * en x e y mientras el scroll sigue siendo vertical.
 * "También construimos": los renglones entran uno tras otro y el "+"
 * final gira al aparecer.
 * ================================================================
 */
import { countUp } from '../utils/countUp.js';
import { gsap, onMotion } from '../utils/motion.js';

export const CasesModule = {
  init() {
    const cases = document.querySelectorAll('[data-case]');
    const minis = document.querySelectorAll('.case-mini');
    const plus = document.querySelector('.case-mini__plus');
    if (!cases.length) return;

    onMotion(({ isMobile }) => {
      const amp = isMobile ? 28 : 72;
      cases.forEach((cs) => {
        cs.querySelectorAll('[data-parallax]').forEach((device) => {
          const speed = Number(device.dataset.parallax) || 1;
          gsap.fromTo(
            device,
            { x: -amp * 0.5 * speed, y: amp * speed },
            {
              x: amp * 0.5 * speed,
              y: -amp * speed,
              ease: 'none',
              scrollTrigger: { trigger: cs, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });
        cs.querySelectorAll('[data-count-to]').forEach((el) => countUp(el));
      });

      if (minis.length) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: minis[0].parentElement, start: 'top 80%', once: true } });
        tl.from(minis, { opacity: 0, y: 32, duration: 0.6, ease: 'power3.out', stagger: 0.12 });
        if (plus) tl.from(plus, { rotate: -180, scale: 0.4, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.4');
      }
    });
  },
};
