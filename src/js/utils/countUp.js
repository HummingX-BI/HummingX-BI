/**
 * ================================================================
 * UTIL: Contador que sube de 0 a su valor una sola vez al aparecer.
 * Llamar SOLO dentro de onMotion(): sin movimiento, el número ya
 * está escrito en el HTML con su valor final.
 * ================================================================
 */
import { gsap } from './motion.js';

export function countUp(el, { duration = 1.2, start = 'top 85%' } = {}) {
  const target = Number(el.dataset.countTo);
  if (!Number.isFinite(target)) return;
  const counter = { value: 0 };
  el.textContent = '0';
  gsap.to(counter, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = Math.round(counter.value).toLocaleString('es-MX');
    },
    scrollTrigger: { trigger: el, start, once: true },
  });
}
