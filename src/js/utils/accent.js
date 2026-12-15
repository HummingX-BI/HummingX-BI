/**
 * Pinta una frase protagonista con 1–2 palabras en color de acento.
 *
 * Recibe el objeto del contenido: { text, accent: ['palabra'], tone }
 * y llena `el` con nodos de texto y <span class="accent accent--tone">.
 * No usa innerHTML: el contenido nunca se interpreta como marcado.
 */
const TONES = new Set(['teal', 'blue', 'green', 'ruby']);

export function renderAccentText(el, { text, accent = [] }, tone = 'teal') {
  const toneClass = TONES.has(tone) ? `accent--${tone}` : 'accent--teal';
  const words = accent.filter(Boolean);
  el.replaceChildren();

  if (!words.length) {
    el.textContent = text;
    return el;
  }

  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');

  text.split(pattern).forEach((part) => {
    if (!part) return;
    if (words.includes(part)) {
      const span = document.createElement('span');
      span.className = `accent ${toneClass}`;
      span.textContent = part;
      el.append(span);
    } else {
      el.append(document.createTextNode(part));
    }
  });

  return el;
}
