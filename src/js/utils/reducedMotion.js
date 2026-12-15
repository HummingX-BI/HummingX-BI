/**
 * ================================================================
 * UTIL: Preferencia de movimiento reducido
 * Se comparte entre los módulos de animación.
 * ================================================================
 */

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** Valor al cargar (para decisiones únicas). */
export const REDUCED_MOTION = window.matchMedia(REDUCED_MOTION_QUERY).matches;

/** Valor actual (por si el usuario cambia la preferencia con la página abierta). */
export function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
