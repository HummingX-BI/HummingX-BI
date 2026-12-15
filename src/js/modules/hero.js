/**
 * ================================================================
 * MÓDULO: #inicio
 * El contenido es visible desde el primer pintado. La entrada es
 * solo un plus y arranca cuando se va la pantalla de entrada:
 * el titular sube palabra por palabra y la escena de producto se
 * arma (tablero, barras, celular y ticket) en ~1.4 s.
 * ================================================================
 */
import { gsap, onMotion, SplitText } from '../utils/motion.js';

// Coincide con el telón de .intro (src/css/components/intro.css); sin pantalla
// de entrada (ya vista en esta sesión) la entrada del hero arranca de inmediato.
const INTRO_DELAY = document.documentElement.classList.contains('intro-seen') ? 0 : 1.15;

export const HeroModule = {
  init() {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return;
    const title = hero.querySelector('[data-hero-title]');
    const scene = hero.querySelector('.hero-scene');
    const q = (sel) => (scene ? scene.querySelectorAll(sel) : []);

    onMotion(() => {
      const split = SplitText.create(title, { type: 'words', wordsClass: 'hero__word' });
      gsap
        .timeline({ delay: INTRO_DELAY })
        .from(split.words, { yPercent: 35, opacity: 0, duration: 0.45, stagger: 0.035 })
        .from(q('.hero-scene__dash'), { y: 32, opacity: 0, duration: 0.7 }, 0.1)
        .from(q('.ill__bar'), { scaleY: 0, duration: 0.6, stagger: 0.05 }, 0.45)
        .from(q('.ill__kpi-fill'), { scaleX: 0, duration: 0.7, stagger: 0.08 }, 0.5)
        .from(q('.hero-scene__phone'), { y: 48, opacity: 0, duration: 0.7 }, 0.55)
        .from(q('.ill-bubble, .ill-chip'), { y: 10, opacity: 0, duration: 0.35, stagger: 0.18 }, 0.95)
        .from(q('.hero-scene__ticket'), { y: 24, opacity: 0, rotate: -4, duration: 0.6 }, 0.8);
      return () => split.revert();
    });
  },
};
