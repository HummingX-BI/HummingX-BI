/**
 * ================================================================
 * MÓDULO: #inicio
 * El contenido es visible desde el primer pintado (sin loader);
 * la entrada es solo un plus: el titular sube palabra por palabra
 * (<1 s) y el colibrí aparece en 1.2 s.
 * ================================================================
 */
import { gsap, onMotion, SplitText } from '../utils/motion.js';

export const HeroModule = {
  init() {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return;
    const title = hero.querySelector('[data-hero-title]');
    const bird = hero.querySelector('[data-hero-visual]');

    onMotion(() => {
      const split = SplitText.create(title, { type: 'words', wordsClass: 'hero__word' });
      gsap
        .timeline()
        // 12 palabras: 0.45 s + 11 × 0.035 s ≈ 0.84 s
        .from(split.words, { yPercent: 35, opacity: 0, duration: 0.45, stagger: 0.035 })
        .from(bird, { opacity: 0, scale: 0.9, rotate: -4, duration: 1.2, ease: 'power2.out' }, 0);
      return () => split.revert();
    });
  },
};
