/**
 * ================================================================
 * MÓDULO: Scroll suavizado (Lenis) — SOLO escritorio
 * En celular y con movimiento reducido se respeta el scroll nativo.
 * Se sincroniza con ScrollTrigger y con el reloj de GSAP.
 * ================================================================
 */
import Lenis from 'lenis';
import { gsap, onMotion, ScrollTrigger } from '../utils/motion.js';

let lenis = null;

/** Instancia activa (null en celular). Úsala para pausar el scroll o ir a un ancla. */
export function getLenis() {
  return lenis;
}

export const SmoothScrollModule = {
  init() {
    onMotion(({ isDesktop }) => {
      if (!isDesktop) return undefined;

      lenis = new Lenis({ lerp: 0.12, anchors: true, autoRaf: false });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenis = null;
      };
    });
  },
};
