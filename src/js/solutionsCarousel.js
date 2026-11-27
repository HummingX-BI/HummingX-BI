/* =========================================================================
   HummingX BI — Carrusel de soluciones (Consultoría).
   Bucle horizontal continuo con GSAP: tira de tarjetas que se repite sin
   costura. Pausa al pasar el cursor y permite arrastrar. Respeta
   prefers-reduced-motion (queda como scroll horizontal nativo).
   ========================================================================= */
import gsap from 'gsap';

export function initSolutionsCarousel() {
  const wrap = document.querySelector('[data-sol-wrap]');
  const track = wrap && wrap.querySelector('[data-sol-track]');
  if (!track || !track.children.length) return;

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Duplicamos las tarjetas para un bucle sin costura.
  Array.prototype.slice.call(track.children).forEach((n) => {
    const c = n.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.setAttribute('tabindex', '-1');
    track.appendChild(c);
  });

  if (reduce) { wrap.style.overflowX = 'auto'; return; }

  let half = 1, tween = null, wrapX = (v) => v;
  function build() {
    if (tween) tween.kill();
    gsap.set(track, { x: 0 });
    half = track.scrollWidth / 2 || 1;
    wrapX = gsap.utils.wrap(-half, 0);
    tween = gsap.to(track, {
      x: '-=' + half,
      duration: half / 55,            // ~55 px/s
      ease: 'none',
      repeat: -1,
      modifiers: { x: (x) => wrapX(parseFloat(x)) + 'px' },
    });
  }
  requestAnimationFrame(build);

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });

  wrap.addEventListener('mouseenter', () => tween && tween.pause());
  wrap.addEventListener('mouseleave', () => tween && tween.resume());

  // Arrastre (touch / mouse).
  let down = false, sx = 0, base = 0, moved = false;
  wrap.addEventListener('pointerdown', (e) => {
    down = true; moved = false; sx = e.clientX; base = parseFloat(gsap.getProperty(track, 'x')) || 0;
    tween && tween.pause(); wrap.classList.add('is-grabbing');
    try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
  });
  wrap.addEventListener('pointermove', (e) => {
    if (!down) return;
    if (Math.abs(e.clientX - sx) > 4) moved = true;
    gsap.set(track, { x: wrapX(base + (e.clientX - sx)) });
  });
  const up = () => { if (!down) return; down = false; wrap.classList.remove('is-grabbing'); tween && tween.resume(); };
  wrap.addEventListener('pointerup', up);
  wrap.addEventListener('pointercancel', up);
  // Evita que un arrastre dispare el click de un enlace dentro de una tarjeta.
  wrap.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
}
