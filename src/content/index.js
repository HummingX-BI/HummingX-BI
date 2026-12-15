/**
 * Selector de idioma del contenido.
 * Hoy solo existe español. Para agregar inglés:
 *   1. Crea ./en.js con las mismas llaves que ./es.js.
 *   2. Impórtalo y agrégalo a LOCALES.
 */
import es from './es.js';

export const DEFAULT_LOCALE = 'es';

const LOCALES = { es };

/** Devuelve el contenido del idioma pedido (o el de por defecto). */
export function getContent(locale = document.documentElement.lang) {
  return LOCALES[locale] ?? LOCALES[DEFAULT_LOCALE];
}
