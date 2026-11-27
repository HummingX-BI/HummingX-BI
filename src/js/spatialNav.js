/* =========================================================================
   HummingX BI — Navegación espacial ligada al scroll (scroll-scrubbed).
   Cada panel en su ventana macOS. Rueda = recorrido secuencial; menú = salto
   directo (diagonal). Un panel con data-tall="N" mide N pantallas y, al llegar,
   el scroll panea verticalmente dentro de él (p.ej. para ver el footer completo).
   ========================================================================= */
import gsap from 'gsap';


export function initSpatialNav() {
  const canvas = document.querySelector('[data-spatial-canvas]');
  const spacer = document.querySelector('[data-spatial-spacer]');
  if (!canvas || !spacer) return;

  const panelEls = [...canvas.querySelectorAll('[data-panel]')];

  panelEls.forEach((el) => {
    if (el.querySelector(':scope > .mac-window')) return;
    const url = el.dataset.url || 'hummingxbi.com';
    const win = document.createElement('div'); win.className = 'mac-window';
    const bar = document.createElement('div'); bar.className = 'mac-titlebar';
    bar.innerHTML = '<span class="mac-light" style="background:#ff5f57"></span><span class="mac-light" style="background:#febc2e"></span><span class="mac-light" style="background:#28c840"></span><span class="mac-url"><svg width="13" height="13" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true" style="flex:0 0 auto"><path d="M220-80q-24.75 0-42.37-17.63Q160-115.25 160-140v-434q0-24.75 17.63-42.38Q195.25-634 220-634h70v-96q0-78.85 55.61-134.42Q401.21-920 480.11-920q78.89 0 134.39 55.58Q670-808.85 670-730v96h70q24.75 0 42.38 17.62Q800-598.75 800-574v434q0 24.75-17.62 42.37Q764.75-80 740-80H220Zm0-60h520v-434H220v434Zm314.5-162.03Q557-324.06 557-355q0-30-22.67-54.5t-54.5-24.5q-31.83 0-54.33 24.5t-22.5 55q0 30.5 22.67 52.5t54.5 22q31.83 0 54.33-22.03ZM350-634h260v-96q0-54.17-37.88-92.08-37.88-37.92-92-37.92T388-822.08q-38 37.91-38 92.08v96ZM220-140v-434 434Z"/></svg>' + url + '</span>';
    const body = document.createElement('div'); body.className = 'mac-body';
    while (el.firstChild) body.appendChild(el.firstChild);
    win.appendChild(bar); win.appendChild(body); el.appendChild(win);
  });

  // Fallback móvil / touch: el scroll-scrub 2D no funciona bien con el dedo.
  // Dejamos los paneles apilados en flujo vertical (CSS) y el menú salta con scroll nativo.
  const isMobile = true; // sitio en flujo vertical normal (web clásica, sin navegación espacial 2D)
  if (isMobile) {
    document.documentElement.classList.add('sp-mobile');
    canvas.querySelectorAll('.reveal-on-scroll').forEach((e) => e.classList.add('is-visible'));
    window.__spatialJumpTo = (i) => { panelEls[i] && panelEls[i].scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    window.__spatialLast = panelEls.length - 1;
    return;
  }

}
