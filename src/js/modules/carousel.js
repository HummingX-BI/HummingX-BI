/**
 * ================================================================
 * MÓDULO: Carrusel de testimonios
 * - Celular: se desliza con el pulgar (scroll-snap) + puntos.
 * - Escritorio: avanza solo cada 6 s y se detiene con el cursor
 *   o el foco encima. Sin autoavance con movimiento reducido.
 * ================================================================
 */
import { prefersReducedMotion } from '../utils/reducedMotion.js';

const AUTOPLAY_MS = 6000;

export const TestimonialsCarouselModule = {
  init() {
    const root = document.querySelector('[data-testimonials]');
    if (!root) return;
    const track = root.querySelector('[data-testimonials-track]');
    const slides = [...root.querySelectorAll('[data-testimonial]')];
    const dots = [...root.querySelectorAll('[data-testimonial-dot]')];
    if (slides.length < 2) {
      dots.forEach((dot) => dot.remove());
      return;
    }

    let index = 0;
    const setCurrent = (i) => {
      index = i;
      dots.forEach((dot, k) => {
        if (k === i) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };
    const goTo = (i) => {
      const next = (i + slides.length) % slides.length;
      track.scrollTo({ left: next * track.clientWidth });
      setCurrent(next);
    };

    let scrollTick = false;
    track.addEventListener(
      'scroll',
      () => {
        if (scrollTick) return;
        scrollTick = true;
        requestAnimationFrame(() => {
          scrollTick = false;
          setCurrent(Math.round(track.scrollLeft / track.clientWidth));
        });
      },
      { passive: true }
    );

    dots.forEach((dot) => dot.addEventListener('click', () => goTo(Number(dot.dataset.testimonialDot))));

    track.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') goTo(index + 1);
      if (event.key === 'ArrowLeft') goTo(index - 1);
    });

    /* ── Autoavance solo en escritorio ──────────────────────────── */
    const desktop = window.matchMedia('(min-width: 768px)');
    let timer = null;
    let hovered = false;
    let visible = false;

    const stop = () => {
      clearInterval(timer);
      timer = null;
    };
    const start = () => {
      stop();
      if (!desktop.matches || prefersReducedMotion() || hovered || !visible) return;
      timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
    };

    root.addEventListener('mouseenter', () => {
      hovered = true;
      stop();
    });
    root.addEventListener('mouseleave', () => {
      hovered = false;
      start();
    });
    root.addEventListener('focusin', () => {
      hovered = true;
      stop();
    });
    root.addEventListener('focusout', () => {
      hovered = false;
      start();
    });
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    }).observe(root);
    desktop.addEventListener('change', start);
  },
};
