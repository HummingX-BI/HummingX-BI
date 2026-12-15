/**
 * ================================================================
 * UTIL: Necesidad elegida (estado compartido #frenos → #contacto)
 * Vive en el parámetro ?necesidad= de la URL para sobrevivir a
 * recargas y poder compartirse; avisa con el evento "need:change".
 * ================================================================
 */
const PARAM = 'necesidad';
const EVENT = 'need:change';

export function getNeed() {
  return new URLSearchParams(window.location.search).get(PARAM);
}

export function setNeed(id) {
  const url = new URL(window.location.href);
  url.searchParams.set(PARAM, id);
  window.history.replaceState(window.history.state, '', url);
  document.dispatchEvent(new CustomEvent(EVENT, { detail: { id } }));
}

export function onNeedChange(callback) {
  document.addEventListener(EVENT, (event) => callback(event.detail.id));
}
