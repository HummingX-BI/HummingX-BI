/**
 * Helpers de plantilla (se ejecutan al construir, en Node).
 * Todo texto del contenido pasa por esc() antes de entrar al HTML.
 */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

/** Une fragmentos de HTML ignorando vacíos. */
export function join(parts, sep = '\n') {
  return parts.filter(Boolean).join(sep);
}

const TONES = new Set(['teal', 'blue', 'green', 'ruby']);

export function tone(value, fallback = 'teal') {
  return TONES.has(value) ? value : fallback;
}

/**
 * Frase protagonista con 1–2 fragmentos en color de acento.
 * headline = { text, accent: ['fragmento'], tone }
 */
export function accentText(headline) {
  const { text, accent = [] } = headline;
  const t = tone(headline.tone);
  const words = accent.filter(Boolean);
  if (!words.length) return esc(text);
  const pattern = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => (words.includes(part) ? `<span class="accent accent--${t}">${esc(part)}</span>` : esc(part)))
    .join('');
}

/** Reemplaza {llave} en una cadena. */
export function fill(template, values) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
}

/** ¿El texto es un marcador [PENDIENTE: ...]? */
export function isPending(text) {
  return typeof text === 'string' && text.includes('[PENDIENTE');
}
