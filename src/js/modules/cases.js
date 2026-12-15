/**
 * ================================================================
 * MÓDULO: #casos — capturas en diagonal (parallax) y resultado que cuenta
 * El texto se queda quieto; cada captura avanza a distinta velocidad
 * en x e y mientras el scroll sigue siendo vertical.
 * ================================================================
 */
import { countUp } from '../utils/countUp.js';
import { gsap, onMotion } from '../utils/motion.js';

export const CasesModule = {
  init() {
    const cases = document.querySelectorAll('[data-case]');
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
    });
  },
};
