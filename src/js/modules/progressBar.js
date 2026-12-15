/**
 * ================================================================
 * MÓDULO: Barra de progreso de lectura (3px, cuatro acentos)
 * Sigue el scroll directamente (no es una animación decorativa);
 * solo cambia transform: scaleX.
 * ================================================================
 */
export const ProgressBarModule = {
  init() {
    const bar = document.querySelector('[data-progress-bar]');
    if (!bar) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    update();
  },
};
