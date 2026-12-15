/**
 * ================================================================
 * UTIL: Movimiento (GSAP)
 * - Registra ScrollTrigger y SplitText una sola vez.
 * - gsap.matchMedia() separa celular (<768px) y escritorio.
 * - Con prefers-reduced-motion activo no se registra ninguna animación:
 *   todo queda en su estado final (el CSS base ya es el estado final).
 * - Regla de la casa: animar solo transform y opacity.
 * ================================================================
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

export function registerMotion() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.defaults({ ease: 'power3.out', duration: 0.6 });
    // La barra de direcciones del celular cambia la altura: no recalcular por eso.
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }
  return { gsap, ScrollTrigger, SplitText };
}

export const MOBILE = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';
export const DESKTOP = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
export const WIDE = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

/**
 * Registra una animación por dispositivo. `setup` recibe
 * { isMobile, isDesktop, isWide } (isWide: escritorio ≥1024px) y el
 * contexto de GSAP. Para animar desde callbacks usa timelines con
 * toggleActions (ojo: ctx.add(fn) ejecuta fn en el acto).
 * Puede devolver una función de limpieza.
 * Si el usuario pide movimiento reducido, `setup` nunca se ejecuta.
 * Todo lo creado dentro se revierte solo al cambiar de condición.
 */
export function onMotion(setup, scope) {
  registerMotion();
  const mm = gsap.matchMedia(scope);
  mm.add({ isMobile: MOBILE, isDesktop: DESKTOP, isWide: WIDE }, (ctx) => setup(ctx.conditions, ctx));
  return mm;
}

export { gsap, ScrollTrigger, SplitText };
