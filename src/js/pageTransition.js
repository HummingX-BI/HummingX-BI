/* =========================================================================
   HummingX BI — Transición entre páginas con el colibrí del navbar.
   El sitio es MPA (index / nosotros / afiliate son documentos separados), así
   que la animación se reparte entre las dos cargas con un relevo:

   ORIGEN  · clic en un enlace interno → velo (fondo del hero, más oscuro) →
             el colibrí del navbar despega, sale en espiral y da UNA vuelta
             (birdFlight.js, el mismo vuelo del intro) → al terminar se voltea
             hacia el navbar ("va de regreso") → guarda su pose en
             sessionStorage[hx-pagetrans] y navega.
   DESTINO · el <head> ve la bandera y pinta el velo desde el primer frame
             (html.hx-pt-pending, sin parpadeo blanco) → aquí el colibrí retoma
             la pose guardada, vuela de regreso y ATERRIZA en el navbar →
             fundido del velo, se revela la página y se limpia la bandera.

   Si el JS falla, los enlaces navegan normal (solo se intercepta con JS vivo).
   Con prefers-reduced-motion no hay vuelo: navegación directa.
   ========================================================================= */
import gsap from 'gsap';
import { createBirdElement, createFlight, flightGeometry, hasTarget, lerp } from './birdFlight.js';

const KEY = 'hx-pagetrans';
const MAX_AGE = 8000; // ms: una bandera más vieja se ignora (navegación fallida, etc.)
// Solo estas páginas cargan este módulo y pueden recibir el aterrizaje.
const PAGES = ['index.html', 'nosotros.html', 'afiliate.html'];
const ANCHOR_SEL = '#hx-nav-toggle .hx-nav__logo img, [data-pt-anchor]';

const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pageOf = (url) => {
  const name = url.pathname.split('/').pop();
  return name === '' ? 'index.html' : name;
};

export function initPageTransition() {
  const root = document.documentElement;
  if (root.classList.contains('hx-pt-pending')) enter();

  document.addEventListener('click', onClick);
  // Al volver con "Atrás" el navegador puede restaurar esta página congelada a
  // media animación (bfcache): la dejamos limpia.
  window.addEventListener('pageshow', (e) => { if (e.persisted) resetAfterBack(); });
}

/* ── Interceptar enlaces internos que cambian de documento ─────────── */
let leaving = false;

function onClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.hasAttribute('download')) return;
  if (a.target && a.target !== '_self') return;
  let url;
  try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
  if (url.origin !== location.origin) return;
  const dest = pageOf(url);
  if (!PAGES.includes(dest)) return;                       // legales, etc.: navegación normal
  if (dest === pageOf(location)) return;                   // misma página (saltos #): no aplica
  const root = document.documentElement;
  // Mientras corre el intro de primera visita (o ya hay una transición) no se anima.
  if (leaving || root.classList.contains('hx-intro-pending') || root.classList.contains('hx-pt-pending')) return;
  if (reduceMotion()) return;                              // navegación directa, sin vuelo

  e.preventDefault();
  leave(url.href);
}

/* ── Overlay común: velo (debajo del navbar) + colibrí (encima) ───── */
function buildOverlay(visible) {
  const veil = document.createElement('div');
  veil.className = 'hx-pt__veil' + (visible ? ' is-on' : '');
  veil.setAttribute('aria-hidden', 'true');
  const sky = document.createElement('div');
  sky.className = 'hx-pt__sky';
  sky.setAttribute('aria-hidden', 'true');
  const parts = createBirdElement(sky);
  document.body.appendChild(veil);
  document.body.appendChild(sky);
  return { veil, sky, ...parts, remove() { veil.remove(); sky.remove(); } };
}

function anchorBox() {
  const img = document.querySelector(ANCHOR_SEL);
  const r = img && img.getBoundingClientRect();
  if (!r || !r.width) return { img: null, x: 40, y: 40, w: 52 };
  return { img, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
}

/* ── ORIGEN: despega, da la vuelta, se voltea hacia el nav y navega ── */
function leave(href) {
  leaving = true;
  const root = document.documentElement;
  const A = anchorBox();
  const { C, W0, RX, RY, vw, vh, m } = flightGeometry(0.9);
  const ov = buildOverlay(false);
  root.classList.add('hx-pt-lock');

  const flight = createFlight(ov);
  flight.orbit({ C, RX, RY, W0, from: { x: A.x, y: A.y, w: A.w } });
  Object.assign(flight.wk, { op: 1, size: 1, bright: 1, glow: 0 });
  if (A.img) A.img.classList.add('hx-pt-hidden');           // el colibrí "sale" del nav
  flight.start();
  flight.startFlap();

  const ORBIT = 1.55;
  const tl = gsap.timeline();
  if (hasTarget(ov.veil)) tl.to(ov.veil, { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0);
  tl.to(flight.wk, { keyframes: [{ glow: 16, duration: 0.2 }, { glow: 0, duration: 0.5 }] }, 0)
    .to(flight.ph, { orbit: 1, duration: ORBIT, ease: 'sine.inOut' }, 0.05)
    // Termina la vuelta al frente; se detiene un instante y gira hacia el navbar.
    .call(() => { flight.place(flight.snapshot()); }, null, 0.05 + ORBIT)
    .to(flight.vb, { flip: A.x < flight.vb.x ? -1 : 1, rot: -6, duration: 0.16, ease: 'power2.out' }, 0.05 + ORBIT)
    .call(() => {
      const p = flight.vb;
      try {
        sessionStorage.setItem(KEY, JSON.stringify({
          x: p.x / vw, y: p.y / vh, w: p.w / m, flip: p.flip, t: Date.now(),
        }));
      } catch (err) { /* sin sessionStorage: el destino carga normal */ }
      location.href = href;
    }, null, 0.05 + ORBIT + 0.16);
}

/* ── DESTINO: retoma la pose, regresa y aterriza en el navbar ──────── */
function enter() {
  const root = document.documentElement;
  let st = null;
  try { st = JSON.parse(sessionStorage.getItem(KEY)); } catch (err) { st = null; }
  try { sessionStorage.removeItem(KEY); } catch (err) { /* nada */ }

  const { vw, vh, m, C, W0, RX } = flightGeometry(0.9);
  const from = st && Date.now() - st.t < MAX_AGE
    ? { x: st.x * vw, y: st.y * vh, w: st.w * m, flip: st.flip || -1 }
    : { x: C.x, y: C.y + W0 * 0.4, w: W0 * 1.4, flip: -1 };

  root.classList.add('hx-pt-lock');
  const ov = buildOverlay(true);
  // El velo del overlay ya cubre: retiramos el del primer paint (mismo color).
  root.classList.remove('hx-pt-pending');

  const A = anchorBox();
  if (A.img) A.img.classList.add('hx-pt-hidden');
  const flight = createFlight(ov);
  flight.place({ x: from.x, y: from.y, w: from.w, flip: from.flip, rot: -6, op: 1, blur: 0 });
  flight.start();
  flight.startFlap();

  const BACK = 0.85;
  const tl = gsap.timeline({ onComplete: finish });
  // Pequeño "hover" (empalma con la última pose del origen) y vuela al navbar.
  tl.to(flight.vb, { y: from.y - W0 * 0.06, rot: -2, duration: 0.18, ease: 'sine.inOut' }, 0)
    .call(() => {
      const p = flight.vb;
      flight.curve({
        to: { x: A.x, y: A.y, w: A.w },
        // sale hacia el nav con un leve arco y entra por abajo-derecha
        c1: { x: lerp(p.x, A.x, 0.35), y: p.y + RX * 0.12 },
        c2: { x: A.x + Math.max(A.w * 3, RX * 0.35), y: A.y + Math.max(A.w * 2.4, vh * 0.12) },
        face: 'auto',
        turnAt: 0.86,
        tiltK: 0.35,
      });
    }, null, 0.18)
    .to(flight.ph, { curve: 1, duration: BACK, ease: 'power2.inOut' }, 0.18)
    .call(flight.restWings, null, 0.18 + BACK - 0.18)
    .call(() => {
      if (A.img) A.img.classList.remove('hx-pt-hidden');   // vuelve a su lugar en el nav
      flight.stop();
      ov.bird.remove();
    }, null, 0.18 + BACK);
  if (hasTarget(ov.veil)) tl.to(ov.veil, { opacity: 0, duration: 0.45, ease: 'power1.inOut' }, 0.18 + BACK);
  else tl.to({}, { duration: 0.45 }, 0.18 + BACK); // mantiene la duración para finish()

  function finish() {
    ov.remove();
    root.classList.remove('hx-pt-lock');
  }
}


/* ── "Atrás" restauró la página de origen a media animación ────────── */
function resetAfterBack() {
  leaving = false;
  document.querySelectorAll('.hx-pt__veil, .hx-pt__sky').forEach((n) => n.remove());
  document.querySelectorAll('.hx-pt-hidden').forEach((n) => n.classList.remove('hx-pt-hidden'));
  document.documentElement.classList.remove('hx-pt-lock', 'hx-pt-pending');
  try { sessionStorage.removeItem(KEY); } catch (err) { /* nada */ }
}
