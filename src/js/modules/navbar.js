/**
 * ================================================================
 * MÓDULO: Navegación
 * - Se oculta al bajar y reaparece al subir.
 * - Menú de pantalla completa en celular (accesible: Esc, foco atrapado,
 *   foco de regreso al botón, scroll del fondo bloqueado).
 * ================================================================
 */
import { getLenis } from './smoothScroll.js';

const HIDE_AFTER = 120; // px antes de empezar a ocultar
const DELTA = 6; // px mínimos de movimiento para cambiar de estado

export const NavbarModule = {
  init() {
    const header = document.querySelector('[data-site-header]');
    if (!header) return;
    const toggle = header.querySelector('[data-menu-toggle]');
    const toggleLabel = header.querySelector('[data-menu-toggle-label]');
    const menu = document.querySelector('[data-mobile-menu]');

    let lastY = window.scrollY;
    let menuOpen = false;
    let ticking = false;

    /* ── Ocultar al bajar / mostrar al subir ────────────────────── */
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 4);
      if (menuOpen || Math.abs(y - lastY) < DELTA) return;
      const goingDown = y > lastY;
      header.classList.toggle('is-hidden', goingDown && y > HIDE_AFTER && !header.contains(document.activeElement));
      lastY = y;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
    // Si el usuario navega con teclado dentro de la barra, que se vea.
    header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
    onScroll();

    if (!toggle || !menu) return;

    /* ── Menú móvil ─────────────────────────────────────────────── */
    const focusables = () => [
      toggle,
      ...menu.querySelectorAll('a[href], button:not([disabled])'),
    ];

    const setOpen = (open) => {
      menuOpen = open;
      toggle.setAttribute('aria-expanded', String(open));
      toggleLabel.textContent = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
      document.documentElement.classList.toggle('has-menu-open', open);
      getLenis()?.[open ? 'stop' : 'start']();

      if (open) {
        header.classList.remove('is-hidden');
        menu.hidden = false;
        requestAnimationFrame(() => menu.classList.add('is-open'));
        menu.querySelector('a[href]')?.focus();
      } else {
        menu.classList.remove('is-open');
        const hide = () => {
          if (!menuOpen) menu.hidden = true;
        };
        menu.addEventListener('transitionend', hide, { once: true });
        setTimeout(hide, 400); // por si no hay transición (movimiento reducido)
      }
    };

    toggle.addEventListener('click', () => setOpen(!menuOpen));

    menu.addEventListener('click', (event) => {
      const link = event.target.closest('[data-menu-link]');
      if (link) {
        setOpen(false);
        toggle.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!menuOpen) return;
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.focus();
        return;
      }
      if (event.key === 'Tab') {
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Si la pantalla crece a escritorio con el menú abierto, se cierra.
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
      if (e.matches && menuOpen) setOpen(false);
    });
  },
};
