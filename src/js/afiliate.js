import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* =========================================================================
   Afíliate — dinamismo GSAP para las tarjetas de Beneficios y Niveles.
   · Beneficios: entrada escalonada (fade + rise + scale) con pop del icono.
   · Niveles: slide-in escalonado desde la izquierda.
   · Lift sutil en hover (solo puntero fino). ScrollTrigger con once:true.
   · Respeta prefers-reduced-motion (deja todo visible, sin animación).
   ========================================================================= */
export function initAfiliate() {
  const benefits = document.querySelector('[data-aff-benefits]');
  const tiers = document.querySelector('[data-aff-tiers]');
  if (!benefits && !tiers) return;

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  if (reduce) {
    [benefits, tiers].forEach((c) => c && gsap.set(Array.prototype.slice.call(c.children), { clearProps: 'all' }));
    return;
  }

  gsap.context(() => {
    if (benefits) {
      const cards = Array.prototype.slice.call(benefits.children);
      const icons = cards.map((c) => c.querySelector('span'));
      gsap.set(cards, { opacity: 0, y: 32, scale: 0.96 });
      gsap.set(icons, { scale: 0.5, opacity: 0, transformOrigin: '50% 50%' });
      gsap.timeline({ scrollTrigger: { trigger: benefits, start: 'top 82%', once: true } })
        .to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', stagger: 0.09 })
        .to(icons, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.09 }, '-=0.45');
      if (fine) hoverLift(cards, -7, 1.025, 0);
    }

    if (tiers) {
      const cards = Array.prototype.slice.call(tiers.children);
      gsap.set(cards, { opacity: 0, x: -36 });
      gsap.to(cards, {
        opacity: 1, x: 0, duration: 0.65, ease: 'power3.out', stagger: 0.13,
        scrollTrigger: { trigger: tiers, start: 'top 84%', once: true },
      });
      if (fine) hoverLift(cards, -4, 1.015, 6);
    }
  });

  // Red de seguridad: si algo quedó oculto tras cargar del todo, mostrarlo.
  window.addEventListener('load', () => setTimeout(() => {
    [benefits, tiers].forEach((c) => {
      if (!c) return;
      Array.prototype.slice.call(c.children).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && getComputedStyle(el).opacity === '0') {
          gsap.to(el, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.5, overwrite: 'auto' });
          const ic = el.querySelector('span'); if (ic) gsap.set(ic, { opacity: 1, scale: 1 });
        }
      });
    });
  }, 500));
}

function hoverLift(cards, y, scale, x) {
  cards.forEach((c) => {
    const yTo = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3.out' });
    const sTo = gsap.quickTo(c, 'scale', { duration: 0.35, ease: 'power3.out' });
    const xTo = x ? gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3.out' }) : null;
    c.addEventListener('mouseenter', () => { yTo(y); sTo(scale); if (xTo) xTo(x); });
    c.addEventListener('mouseleave', () => { yTo(0); sTo(1); if (xTo) xTo(0); });
  });
}
