/* =========================================================================
   HummingX BI — Intro de primera visita (solo el colibrí).
   1. Aparece en la oscuridad con un destello y despierta (brilla, aletea).
   2. Sale en espiral y da UNA vuelta con profundidad.
   3. Al terminar la vuelta, sin frenar, planea en curva directo a su lugar
      en el logo del hero mientras la página real se revela detrás.
   4. Se acomoda → círculo blanco + información del hero.
   La física del vuelo vive en src/js/birdFlight.js (compartida con la
   transición entre páginas).
   ========================================================================= */
import gsap from 'gsap';
import { createFlight, flightGeometry, hasTarget } from './birdFlight.js';

const RING_PX = 200; // tamaño CSS base de .hx-intro__ring

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* Arranca solo cuando la pestaña está visible. En una pestaña en segundo plano
   requestAnimationFrame (y con él el ticker de GSAP) queda pausado, así que la
   intro se congelaría en el velo negro sin revelar nunca la página. Si está
   oculta, esperamos a que el usuario la vea; si ya está visible, arrancamos. */
function startWhenVisible(run) {
  const go = () => requestAnimationFrame(() => requestAnimationFrame(run));
  if (!document.hidden) { go(); return; }
  const onVis = () => {
    if (document.hidden) return;
    document.removeEventListener('visibilitychange', onVis);
    go();
  };
  document.addEventListener('visibilitychange', onVis);
}

export function initIntro() {
  const root = document.documentElement;
  const intro = document.getElementById('hx-intro');
  if (!intro) return;
  if (!root.classList.contains('hx-intro-pending')) { intro.remove(); return; }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const imgs = [...intro.querySelectorAll('img'), document.querySelector('[data-hero-logo]')].filter(Boolean);
  const ready = Promise.all([
    document.fonts ? document.fonts.ready : null,
    ...imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null)),
  ]);
  // Nunca esperar más de ~1.2 s por recursos.
  Promise.race([ready, wait(1200)]).then(() => startWhenVisible(() => play(intro)));
}

function play(intro) {
  const root = document.documentElement;
  const heroPanel = document.querySelector('[data-panel]');
  const heroLogo = heroPanel && heroPanel.querySelector('[data-hero-logo]');
  const heroBadge = heroPanel && heroPanel.querySelector('[data-hero-badge]');
  const reveals = heroPanel ? [...heroPanel.querySelectorAll('[data-hero-reveal]')] : [];
  const veil = intro.querySelector('[data-intro-veil]');
  const ring = intro.querySelector('[data-intro-ring]');
  const bird = intro.querySelector('[data-intro-bird]');
  const flip = intro.querySelector('[data-intro-flip]');
  const wings = intro.querySelector('[data-intro-wings]');
  const skipBtn = intro.querySelector('[data-intro-skip]');
  // Interfaz que aparece al final (el botón del nav es #hx-nav-toggle, dentro de #hx-nav).
  const chrome = [...document.querySelectorAll('#hx-nav, .sp-nav, .sp-hint')];
  if (!heroPanel || !heroLogo || !bird || !flip || !wings) { bail(); return; }

  /* ── Geometría (escala con el viewport) ────────────────────────── */
  const G = flightGeometry();
  const { vw, C, W0, RX, RY } = G;
  const lr = heroLogo.getBoundingClientRect();
  const L = { x: lr.left + lr.width / 2, y: lr.top + lr.height / 2, w: lr.width };

  /* ── Vuelo ─────────────────────────────────────────────────────── */
  const flight = createFlight({ bird, flip, wings });
  Object.assign(flight.wk, { op: 0, size: 0.35, bright: 0.5, glow: 0 });
  flight.orbit({ C, RX, RY, W0, from: { x: C.x, y: C.y, w: W0 } });
  if (ring) gsap.set(ring, { x: C.x - RING_PX / 2, y: C.y - RING_PX / 2, scale: 0.2, opacity: 0 });
  flight.start();
  intro.classList.add('is-ready');
  const tl = gsap.timeline({ onComplete: done });
  const wk = flight.wk;

  // 1 · Aparece con un destello y despierta
  tl.to(wk, { op: 1, size: 1, duration: 0.6, ease: 'back.out(1.6)' }, 0.1)
    .to(wk, { bright: 1, duration: 0.45, ease: 'power2.out' }, 0.18)
    .to(wk, { glow: 24, duration: 0.22, ease: 'power2.out' }, 0.15)
    .to(wk, { glow: 6, duration: 0.5, ease: 'power2.inOut' }, 0.37)
    .to(wk, { keyframes: [
      { hop: -W0 * 0.12, rot: -9, duration: 0.12, ease: 'power2.out' },
      { hop: 0, rot: 3, duration: 0.12, ease: 'power2.in' },
      { hop: -W0 * 0.15, rot: -6, duration: 0.13, ease: 'power2.out' },
      { hop: 0, rot: 0, duration: 0.12, ease: 'power2.in' },
    ] }, 0.42)
    .call(flight.startFlap, null, 0.76);
  flight.wakeFlaps(tl, 0.38);
  if (ring) {
    tl.to(ring, { keyframes: [
      { opacity: 1, scale: 0.6, duration: 0.14, ease: 'power2.out' },
      { opacity: 0, scale: (W0 * 2.6) / RING_PX, duration: 0.6, ease: 'power2.out' },
    ] }, 0.1);
  }

  // 2 · Sale en espiral y da UNA vuelta (un solo trazo, sin frenar)
  const F = 3.0; // fin de la vuelta
  tl.to(flight.ph, { orbit: 1, duration: F - 0.92, ease: 'none' }, 0.92)
    .to(wk, { glow: 0, duration: 0.7 }, 1.3);

  // 3 · Al terminar la vuelta va directo a su lugar; la página se revela.
  //     Se desliza de lado mirando a la derecha (pose del logo).
  const SET = 1.05;
  tl.call(() => {
    flight.curve({
      to: L,
      c1: { x: flight.vb.x + RX * 0.55, y: flight.vb.y + RY * 0.15 },        // mantiene el impulso
      c2: { x: L.x + Math.max(L.w * 1.6, RX * 0.45), y: L.y + L.w * 0.5 },   // abre la curva y sube
      face: 'lock',
    });
  }, null, F)
    .to(flight.ph, { curve: 1, duration: SET, ease: 'sine.out' }, F)
    .call(() => { root.classList.add('hx-intro-reveal'); }, null, F + 0.05)
    .call(flight.restWings, null, F + SET - 0.22);
  if (veil) tl.to(veil, { opacity: 0, duration: 0.75, ease: 'power1.inOut' }, F + 0.1);

  // 4 · Se acomoda como logo: círculo blanco + información del hero
  const LAND = F + SET;
  tl.call(land, null, LAND);
  if (hasTarget(reveals)) tl.fromTo(reveals, { opacity: 0, y: 22, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, stagger: 0.13, ease: 'power3.out' }, LAND + 0.22);
  if (hasTarget(chrome)) tl.fromTo(chrome, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' }, LAND + 0.6);
  if (heroBadge) tl.fromTo(heroBadge, { '--badge-s': 0, '--badge-o': 1 }, { '--badge-s': 1, duration: 0.7, ease: 'back.out(1.8)' }, LAND);

  function land() {
    gsap.set(heroLogo, { opacity: 1 });
    flight.stop();
    intro.style.display = 'none';
  }

  let finished = false;
  function done() {
    if (finished) return;
    finished = true;
    clearTimeout(safety);
    tl.kill();
    flight.stop();
    if (heroBadge) gsap.set(heroBadge, { '--badge-s': 1, '--badge-o': 1 });
    gsap.set(heroLogo, { clearProps: 'opacity' });
    if (hasTarget(reveals)) gsap.set(reveals, { clearProps: 'all' });
    if (hasTarget(chrome)) gsap.set(chrome, { clearProps: 'opacity' });
    root.classList.remove('hx-intro-pending', 'hx-intro-reveal');
    if (heroBadge) gsap.set(heroBadge, { clearProps: '--badge-s,--badge-o' });
    intro.remove();
    window.removeEventListener('resize', onResize);
    document.removeEventListener('keydown', onKey);
  }

  // Red de seguridad: si por lo que sea la línea de tiempo no termina (p. ej. el
  // ticker se pausó), revela la página igualmente para no dejar el velo negro.
  const safety = setTimeout(() => { if (!finished) done(); }, 8000);

  function skip() {
    if (finished) return;
    tl.pause();
    root.classList.add('hx-intro-reveal');
    gsap.to(intro, { opacity: 0, duration: 0.35, ease: 'power2.out', onComplete: done });
  }
  // En móvil la barra de direcciones dispara resize: solo saltamos si cambia el ancho.
  const onResize = () => { if (Math.abs(window.innerWidth - vw) > 40) skip(); };
  const onKey = (e) => { if (e.key === 'Escape') skip(); };
  skipBtn && skipBtn.addEventListener('click', skip);
  window.addEventListener('resize', onResize);
  document.addEventListener('keydown', onKey);
}

function bail() {
  document.documentElement.classList.remove('hx-intro-pending');
  const i = document.getElementById('hx-intro');
  i && i.remove();
}
