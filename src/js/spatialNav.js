/* =========================================================================
   HummingX BI — Navegación espacial ligada al scroll (scroll-scrubbed).
   Cada panel en su ventana macOS. Rueda = recorrido secuencial; menú = salto
   directo (diagonal). Un panel con data-tall="N" mide N pantallas y, al llegar,
   el scroll panea verticalmente dentro de él (p.ej. para ver el footer completo).
   ========================================================================= */
import gsap from 'gsap';

const SCALE_OUT = 0.62, SEG_VH = 0.9, EASE = 0.12;

export function initSpatialNav() {
  const canvas = document.querySelector('[data-spatial-canvas]');
  const spacer = document.querySelector('[data-spatial-spacer]');
  const navWrap = document.querySelector('[data-spatial-nav]');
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
  const isMobile = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
  if (isMobile) {
    document.documentElement.classList.add('sp-mobile');
    canvas.querySelectorAll('.reveal-on-scroll').forEach((e) => e.classList.add('is-visible'));
    window.__spatialJumpTo = (i) => { panelEls[i] && panelEls[i].scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    window.__spatialLast = panelEls.length - 1;
    console.log('📱 HummingX BI: navegación vertical (móvil/touch)');
    return;
  }

  const seq = panelEls.map((el) => ({
    el,
    body: el.querySelector('.mac-body'),
    child: el.querySelector('.mac-body > *'),
    col: parseFloat(el.dataset.col || '0'),
    row: parseFloat(el.dataset.row || '0'),
    tall: Math.max(1, parseFloat(el.dataset.tall || '1')),
    scrolly: el.hasAttribute('data-scrolly'),
  }));
  seq.forEach((p) => { p.el.style.left = (p.col * 100) + 'vw'; p.el.style.top = (p.row * 100) + 'vh'; p.el.style.height = (p.tall * 100) + 'vh'; });
  canvas.querySelectorAll('.reveal-on-scroll').forEach((e) => e.classList.add('is-visible'));

  const maxCol = Math.max(...seq.map((p) => p.col));
  const maxBottom = Math.max(...seq.map((p) => p.row + p.tall));
  canvas.style.width = ((maxCol + 1) * 100) + 'vw';
  canvas.style.height = (maxBottom * 100) + 'vh';

  // Keyframes: entrada -> dwell -> [paneo si tall | scroll interno si scrolly] -> (out -> out sig.)
  // scrolly: la cámara se queda fija en el panel y el MISMO scroll global desliza su
  // contenido interno (translateY). Así el desplazamiento interno va de corrido con el general.
  const keys = [], fullIdx = [];
  seq.forEach((p, i) => {
    keys.push({ col: p.col, row: p.row, scale: 1 });
    fullIdx[i] = keys.length;
    const dwell = { col: p.col, row: p.row, scale: 1 };
    if (p.scrolly) { dwell.scrollPanel = i; dwell.scroll = 0; }
    keys.push(dwell);                                               // dwell (arriba del panel)
    if (p.tall > 1) keys.push({ col: p.col, row: p.row + (p.tall - 1), scale: 1 }); // paneo vertical interno
    if (p.scrolly) keys.push({ col: p.col, row: p.row, scale: 1, scrollPanel: i, scroll: 1 }); // desliza contenido interno
    if (i < seq.length - 1) {
      const n = seq[i + 1];
      keys.push({ col: p.col, row: p.row, scale: SCALE_OUT });
      keys.push({ col: n.col, row: n.row, scale: SCALE_OUT });
    }
  });
  const N = keys.length - 1;
  keys.forEach((k, i) => { k.at = i / N; });
  spacer.style.height = (N * SEG_VH * 100 + 100) + 'vh';

  const VW = () => window.innerWidth, VH = () => window.innerHeight;
  function pos(col, row, s) { const vw = VW(), vh = VH(); return { x: vw / 2 - (col * vw + vw / 2) * s, y: vh / 2 - (row * vh + vh / 2) * s }; }
  function applyCam(c) { const P = pos(c.col, c.row, c.scale); gsap.set(canvas, { x: P.x, y: P.y, scale: c.scale, transformOrigin: '0 0' }); }

  const cam = { col: seq[0].col, row: seq[0].row, scale: 1 };

  const navBtns = [];
  if (navWrap) {
    seq.forEach((p, i) => {
      if (p.el.dataset.nav === 'false') return;
      const b = document.createElement('button');
      b.textContent = p.el.dataset.label || ('Panel ' + (i + 1));
      b.addEventListener('click', () => jumpTo(i));
      navWrap.appendChild(b);
      navBtns.push({ b, panelIndex: i, at: keys[fullIdx[i]].at });
    });
  }
  function updateNav(p) {
    if (!navBtns.length) return;
    let n = 0, best = 1e9;
    navBtns.forEach((o, k) => { const d = Math.abs(p - o.at); if (d < best) { best = d; n = k; } });
    navBtns.forEach((o, k) => o.b.classList.toggle('is-active', k === n));
  }
  function setActiveNav(panelIndex) { navBtns.forEach((o) => o.b.classList.toggle('is-active', o.panelIndex === panelIndex)); }

  let jumping = false;
  function jumpTo(i) {
    if (jumping || i < 0 || i >= seq.length) return;
    const to = seq[i];
    if (Math.abs(cam.col - to.col) < 0.01 && Math.abs(cam.row - to.row) < 0.01 && cam.scale > 0.98) return;
    jumping = true;
    setActiveNav(i);
    const o = { col: cam.col, row: cam.row, scale: cam.scale };
    const upd = () => { cam.col = o.col; cam.row = o.row; cam.scale = o.scale; applyCam(o); };
    gsap.timeline({
      onComplete: () => {
        const m = document.documentElement.scrollHeight - window.innerHeight;
        const at = keys[fullIdx[i]].at;
        cam.col = to.col; cam.row = to.row; cam.scale = 1;
        const he = document.documentElement;
        const prevSB = he.style.scrollBehavior;
        he.style.scrollBehavior = 'auto';
        window.scrollTo(0, at * m);
        he.style.scrollBehavior = prevSB;
        curr = target = at;
        jumping = false;
      },
    })
    .to(o, { scale: SCALE_OUT, duration: 0.5, ease: 'power3.inOut', onUpdate: upd })
    .to(o, { col: to.col, row: to.row, duration: 0.78, ease: 'power2.inOut', onUpdate: upd })
    .to(o, { scale: 1, duration: 0.55, ease: 'power3.inOut', onUpdate: upd });
  }
  window.__spatialJumpTo = jumpTo;
  window.__spatialLast = seq.length - 1;

  let target = 0, curr = 0;
  function readScroll() { const m = document.documentElement.scrollHeight - window.innerHeight; target = m > 0 ? window.scrollY / m : 0; }
  function innerMax(p) { return Math.max(0, (p.child ? p.child.scrollHeight : 0) - (p.body ? p.body.clientHeight : 0)); }
  function render(p) {
    let i = 0; while (i < keys.length - 2 && p > keys[i + 1].at) i++;
    const a = keys[i], b = keys[i + 1] || a; const sp = (b.at - a.at) || 1;
    const t = Math.min(1, Math.max(0, (p - a.at) / sp));
    cam.col = a.col + (b.col - a.col) * t;
    cam.row = a.row + (b.row - a.row) * t;
    cam.scale = a.scale + (b.scale - a.scale) * t;
    applyCam(cam);
    // Scroll interno integrado al scroll general (translateY del contenido).
    let activePanel = -1, frac = 0;
    if (a.scrollPanel !== undefined && b.scrollPanel === a.scrollPanel) {
      activePanel = a.scrollPanel; frac = a.scroll + (b.scroll - a.scroll) * t;
    }
    seq.forEach((q, k) => {
      if (!q.scrolly || !q.child) return;
      const f = (k === activePanel) ? frac : (p > keys[fullIdx[k]].at ? 1 : 0);
      q.child.style.transform = 'translateY(' + (-f * innerMax(q)) + 'px)';
    });
    updateNav(p);
  }
  function frame() {
    if (!jumping) { curr += (target - curr) * EASE; if (Math.abs(target - curr) < 0.0002) curr = target; render(curr); }
    requestAnimationFrame(frame);
  }

  gsap.set(canvas, { transformOrigin: '0 0' });
  readScroll();
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', readScroll);
  requestAnimationFrame(frame);
  console.log('✨ HummingX BI: navegación espacial (ventanas + tall + salto) lista');
}
