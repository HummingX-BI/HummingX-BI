/**
 * Selector de idioma del contenido.
 * Hoy solo existe español. Para agregar inglés:
 *   1. Crea ./en.js con las mismas llaves que ./es.js.
 *   2. Impórtalo y agrégalo a LOCALES.
 * Funciona igual en el navegador y al construir (src/templates).
 */
import es from './es.js';

export const DEFAULT_LOCALE = 'es';

const LOCALES = { es };

/** Devuelve el contenido del idioma pedido ('es', 'es-MX', 'en'…) o el de por defecto. */
export function getContent(locale = DEFAULT_LOCALE) {
  const key = String(locale).slice(0, 2).toLowerCase();
  return LOCALES[key] ?? LOCALES[DEFAULT_LOCALE];
}
