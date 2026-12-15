/**
 * /design-preview/ — página de prueba del sistema de diseño.
 * Todo el texto sale de src/content; los valores (hex, px) se leen
 * de los tokens CSS ya aplicados, así nunca se desincronizan.
 */
import { getContent } from '../../content/index.js';
import { renderAccentText } from '../utils/accent.js';

const root = document.documentElement;

/** Crea un elemento con clase y texto opcionales. */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function tokenValue(token) {
  return getComputedStyle(root).getPropertyValue(token).trim().toUpperCase();
}

function swatchModifier(token) {
  return `swatch--${token.replace('--color-', '')}`;
}

function renderHeader(c) {
  const header = el('header', 'design-preview__header');
  header.append(
    el('h1', 'type-h2', c.title),
    el('p', 'type-lead design-preview__intro', c.intro),
  );
  return header;
}

function renderPalette(c) {
  const section = el('section', 'design-preview__section');
  section.setAttribute('aria-labelledby', 'dp-palette');
  const title = el('h2', 'type-h3 design-preview__section-title', c.paletteTitle);
  title.id = 'dp-palette';
  section.append(title);

  c.groups.forEach((group) => {
    const wrap = el('div', 'design-preview__group');
    wrap.append(el('h3', 'type-label design-preview__group-title', group.title));
    const list = el('ul', 'design-preview__swatches');
    group.swatches.forEach(({ token, name }) => {
      const item = el('li', 'swatch');
      const chip = el('div', `swatch__chip ${swatchModifier(token)}`);
      chip.setAttribute('aria-hidden', 'true');
      item.append(
        chip,
        el('p', 'swatch__name', name),
        el('p', 'swatch__meta', tokenValue(token)),
        el('p', 'swatch__meta', token),
      );
      list.append(item);
    });
    wrap.append(list);
    section.append(wrap);
  });
  return section;
}

function renderTypeScale(c) {
  const section = el('section', 'design-preview__section');
  section.setAttribute('aria-labelledby', 'dp-type');
  const title = el('h2', 'type-h3 design-preview__section-title', c.typeTitle);
  title.id = 'dp-type';
  section.append(title, el('p', 'type-support design-preview__note', c.typeNote));

  const rows = [];
  c.typeScale.forEach(({ className, token, sample }) => {
    const row = el('div', 'type-row');
    const meta = el('p', 'type-row__meta');
    const sampleEl = el('p', className, sample);
    row.append(meta, sampleEl);
    section.append(row);
    rows.push({ meta, sampleEl, token });
  });

  // Tamaño real en px según el ancho actual (cambia en celular).
  const updateSizes = () => {
    rows.forEach(({ meta, sampleEl, token }) => {
      const px = Math.round(parseFloat(getComputedStyle(sampleEl).fontSize));
      meta.textContent = `${token} · ${px}px`;
    });
  };
  // Se mide cuando el bloque ya está montado en la página.
  requestAnimationFrame(updateSizes);
  window.addEventListener('resize', updateSizes, { passive: true });

  const weightsTitle = el('h3', 'type-label design-preview__group-title', c.weightsTitle);
  const weights = el('div', 'design-preview__group');
  weights.append(weightsTitle);
  c.weights.forEach(({ value, name }) => {
    const row = el('div', `weight-row weight-row--${value}`);
    row.append(
      el('span', 'weight-row__meta', `${value} · ${name}`),
      el('span', 'weight-row__sample', c.weightSample),
    );
    weights.append(row);
  });
  section.append(weights);
  return section;
}

function renderHierarchy(c) {
  const section = el('section', 'design-preview__section');
  section.setAttribute('aria-labelledby', 'dp-hierarchy');
  const title = el('h2', 'type-h3 design-preview__section-title', c.hierarchyTitle);
  title.id = 'dp-hierarchy';
  section.append(title);

  const grid = el('div', 'design-preview__examples');
  c.hierarchyExamples.forEach(({ tone, label, headline, figure, support }) => {
    const block = el('article', `block-sample block-sample--${tone}`);
    const heading = renderAccentText(el('h3', 'type-h2'), headline, tone);
    block.append(
      el('p', 'type-label', label),
      heading,
      el('p', 'block-sample__figure', figure),
      el('p', 'type-support', support),
    );
    grid.append(block);
  });
  section.append(grid);
  return section;
}

function init() {
  const mount = document.getElementById('design-preview');
  if (!mount) return;
  const c = getContent().designPreview;
  document.title = c.title;

  const container = el('div', 'container');
  container.append(renderHeader(c), renderPalette(c), renderTypeScale(c), renderHierarchy(c));
  mount.replaceChildren(container);
}

init();
