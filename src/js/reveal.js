// Revelado dinámico al hacer scroll (GSAP + IntersectionObserver).
// Cada elemento con [data-reveal] entra con fundido + desplazamiento cuando aparece
// en pantalla; el stepper de Afíliate ([data-hx-steps]) dispara su animación CSS.
// Robusto: si el JS no corre, el contenido queda visible (el ocultado vive en .js-reveal).
import gsap from 'gsap';

export function initReveal() {
  const steps = document.querySelector('[data-hx-steps]');
  const els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  if (reduce) {
    if (steps) steps.classList.add('is-in');
    return;
  }

  // Solo ocultamos cuando el JS está activo, para no esconder contenido si algo falla.
  document.documentElement.classList.add('js-reveal');

  // Consultoría: inclinación 3D del dashboard que sigue al cursor (más dinámico).
  initTilt();

  const show = (el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
  };

  if (!('IntersectionObserver' in window)) {
    els.forEach(show);
    if (steps) steps.classList.add('is-in');
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target === steps) steps.classList.add('is-in');
      else show(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

  els.forEach((el) => io.observe(el));
  if (steps) io.observe(steps);

  // Red de seguridad: si algo quedó sin revelar tras cargar del todo, mostrarlo.
  window.addEventListener('load', () => {
    setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && getComputedStyle(el).opacity === '0') show(el);
      });
    }, 400);
  });
}

// Inclinación 3D sutil del dashboard de Consultoría siguiendo al puntero.
// Solo afecta rotationX/Y, así no interfiere con el fundido (opacity/y) de [data-reveal].
function initTilt() {
  const zone = document.querySelector('[data-tilt]');
  const card = zone && zone.querySelector('[data-tilt-card]');
  if (!zone || !card) return;
  // Sin puntero fino (móvil/touch) no se activa; se deja plano.
  if (!(window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches)) return;

  const MAX = 7; // grados máximos de inclinación
  const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
  const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });

  zone.addEventListener('mousemove', (e) => {
    const r = zone.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;  // -0.5 .. 0.5
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotY(px * 2 * MAX);
    rotX(-py * 2 * MAX);
  });
  zone.addEventListener('mouseleave', () => { rotY(0); rotX(0); });
}
