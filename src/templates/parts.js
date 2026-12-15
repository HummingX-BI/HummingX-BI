/**
 * Piezas pequeñas reutilizadas por varias secciones.
 */
import { esc, tone } from './html.js';
import { icons } from './icons.js';

/**
 * Logo de cliente. Si aún no hay archivo, muestra el nombre real y el
 * marcador [PENDIENTE: logo] para que se note en la vista previa.
 */
export function logoMark(logo, pendingText, { className = '' } = {}) {
  if (logo.src) {
    return `<span class="logo-mark${logo.tall ? ' logo-mark--tall' : ''} ${className}"><img class="logo-mark__img" src="${esc(logo.src)}" alt="${esc(
      logo.name
    )}" width="${logo.width ?? 160}" height="${logo.height ?? 64}" loading="lazy" decoding="async" /></span>`;
  }
  return `<span class="logo-mark logo-mark--pending ${className}"><span class="logo-mark__name">${esc(
    logo.name
  )}</span><span class="logo-mark__note">${esc(pendingText)}</span></span>`;
}

/**
 * Franja que se desliza sola e infinita (solo CSS, transform).
 * Se duplica la lista para que el ciclo no tenga cortes; la copia es aria-hidden.
 */
export function marquee(itemsHtml, { label = '', reverse = false, className = '' } = {}) {
  const items = itemsHtml.map((html) => `<li class="marquee__item">${html}</li>`).join('');
  return `<div class="marquee${reverse ? ' marquee--reverse' : ''} ${className}"${label ? ` aria-label="${esc(label)}" role="region"` : ''}>
  <div class="marquee__track">
    <ul class="marquee__list">${items}</ul>
    <ul class="marquee__list" aria-hidden="true">${items}</ul>
  </div>
</div>`;
}

/** Marcador visible para una captura o imagen que falta. */
export function mediaPlaceholder(text, { className = '' } = {}) {
  return `<div class="media-placeholder ${className}"><span class="media-placeholder__text">${esc(text)}</span></div>`;
}

/**
 * Mosaico de opción (ícono + texto). `as: 'button'` para #frenos (aria-pressed)
 * o `as: 'radio'` para el formulario. `attrs` se agrega al botón o al input.
 */
export function optionTile(option, { as = 'button', attrs = '' } = {}) {
  const inner = `<span class="tile__icon">${icons[option.icon] ?? icons.dots}</span>
          <span class="tile__label">${esc(option.label)}</span>
          <span class="tile__check" aria-hidden="true">${icons.check}</span>`;
  const t = tone(option.tone);
  if (as === 'radio') {
    return `<label class="tile tile--${t} tile--radio">
          <input class="tile__input" type="radio" ${attrs} />
          ${inner}
        </label>`;
  }
  return `<button class="tile tile--${t}" type="button" aria-pressed="false" ${attrs}>
          ${inner}
        </button>`;
}

/**
 * Foto responsiva (WebP en 3 anchos: 640, 1024 y 1600 px).
 * photo = { name, alt, ratio: [ancho, alto] } → /photos/{name}-{w}.webp
 */
export function photo(p, { sizes = '100vw', className = '' } = {}) {
  const [rw, rh] = p.ratio;
  const srcset = [640, 1024, 1600].map((w) => `/photos/${p.name}-${w}.webp ${w}w`).join(', ');
  return `<img class="photo ${className}" src="/photos/${esc(p.name)}-1024.webp" srcset="${srcset}" sizes="${esc(sizes)}"
    width="${rw * 100}" height="${rh * 100}" alt="${esc(p.alt)}" loading="lazy" decoding="async" />`;
}
