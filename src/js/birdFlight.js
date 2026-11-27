/* =========================================================================
   HummingX BI — Vuelo del colibrí (módulo compartido).
   Lo usan la intro de primera visita (src/js/intro.js) y la transición entre
   páginas (src/js/pageTransition.js). Aquí vive SOLO la física del vuelo:
     · orbit(): despega desde un punto, sale en espiral y da UNA vuelta con
       profundidad (grande al frente, chico y tenue por detrás).
     · curve(): vuela en curva suave de donde esté hasta un destino.
     · aleteo (startFlap / restWings / wakeFlaps) y render optimizado.
   Las líneas de tiempo (qué pasa y cuándo) las arma cada quien con GSAP,
   tweenando flight.ph.orbit / flight.ph.curve / flight.wk / flight.vb.
   ========================================================================= */
import gsap from 'gsap';

export const BIRD_PX = 256; // tamaño CSS base de .hx-bird (src/css/bird.css)
const CYAN = '0,229,255';

/** true si `t` es un objetivo válido para GSAP: elemento/objeto existente o lista NO vacía.
 *  Evita los avisos "GSAP target null/ not found" en páginas donde algo no existe. */
export const hasTarget = (t) => t != null && (typeof t.length !== 'number' || t.length > 0);

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };

/** Geometría de vuelo estándar según el viewport (misma para intro y transición). */
export function flightGeometry(scale = 1) {
  const vw = window.innerWidth, vh = window.innerHeight;
  const m = Math.min(vw, vh);
  const portrait = vh > vw * 1.1;
  const RX = Math.min(vw * (portrait ? 0.3 : 0.34), vh * 0.62);
  return {
    vw, vh, m, portrait,
    C: { x: vw / 2, y: vh * (portrait ? 0.44 : 0.47) }, // centro de la vuelta
    W0: clamp(m * 0.22 * scale, 80, 250),               // tamaño del colibrí en vuelo
    RX,                                                 // radio horizontal
    RY: Math.min(vh * 0.16, RX * 0.42),                 // radio vertical (al frente)
  };
}

/** Crea el marcado del colibrí (cuerpo + alas) dentro de `parent`. */
export function createBirdElement(parent) {
  const bird = document.createElement('div');
  bird.className = 'hx-bird';
  bird.setAttribute('aria-hidden', 'true');
  bird.innerHTML =
    '<div class="hx-bird__flip">' +
    '<img class="hx-bird__part hx-bird__part--wings" src="/assets/intro/hx-bird-wings.webp" alt="" width="512" height="512"/>' +
    '<img class="hx-bird__part" src="/assets/intro/hx-bird-body.webp" alt="" width="512" height="512"/>' +
    '</div>';
  parent.appendChild(bird);
  return { bird, flip: bird.firstChild, wings: bird.firstChild.firstChild };
}

/**
 * Controlador de vuelo sobre un colibrí { bird, flip, wings }.
 * Estado tweenable:
 *   ph.orbit (0→1)  avance de la vuelta      ph.curve (0→1) avance de la curva
 *   wk.*            despertar: hop, rot, op, size, bright, glow
 *   vb.*            pose final (en modo 'free' se tweena directo)
 */
export function createFlight({ bird, flip, wings }) {
  const vb = { x: 0, y: 0, w: 100, rot: 0, flip: 1, blur: 0, op: 0 };
  const wk = { hop: 0, rot: 0, op: 1, size: 1, bright: 1, glow: 0 };
  const ph = { orbit: 0, curve: 0, mode: 'free' };
  let O = null;   // config de la vuelta
  let K = null;   // config de la curva
  let flipTarget = 1, behind = false, lastT = performance.now(), running = false;

  /* ── Vuelta: espiral desde `from` + una vuelta alrededor de C ─────── */
  function rawOrbit(o) {
    const { C, RX, RY, W0, from } = O;
    // Ritmo variable: más lento al frente (se luce), más rápido por detrás.
    const ow = o - 0.06 * Math.sin(2 * Math.PI * o);
    const th = Math.PI / 2 - 2 * Math.PI * ow; // frente → der. → atrás → izq. → frente
    const g = smooth(Math.min(1, o / 0.26));    // apertura de la espiral
    const d = Math.sin(th);                     // +1 = frente (cerca), -1 = atrás (lejos)
    const shrink = 1 - 0.15 * o;
    const rx = RX * shrink * g, ry = RY * (d < 0 ? 1.35 : 1) * shrink * g;
    return {
      x: lerp(from.x, C.x, g) + rx * Math.cos(th),
      y: lerp(from.y, C.y, g) + ry * d + wk.hop * (1 - g),
      w: lerp(from.w * wk.size, W0 * (1 + 0.5 * d), g),
      depth: lerp(1, d, g),
    };
  }
  function orbitPoint(o) {
    const c = rawOrbit(o), n = rawOrbit(Math.min(1, o + 0.004)), p0 = rawOrbit(Math.max(0, o - 0.004));
    const dx = n.x - p0.x, dy = n.y - p0.y;
    const face = o < 0.05 ? (O.startFace || 1) : (Math.abs(dx) < 1e-4 ? flipTarget : Math.sign(dx));
    const tilt = clamp(Math.atan2(dy, Math.abs(dx) + 1e-3) * 57.3 * 0.5, -24, 24);
    const g = Math.min(1, o / 0.26);
    return { ...c, face, rot: lerp(wk.rot, face * tilt, g) };
  }

  /* ── Curva: de K.from a K.to con dos puntos de control ───────────── */
  function curvePoint(t) {
    const { from, to, c1, c2, face: faceMode = 'lock', turnAt = 0.82, tiltK = 0.3 } = K;
    const x = bez(from.x, c1.x, c2.x, to.x, t), y = bez(from.y, c1.y, c2.y, to.y, t);
    const t2 = Math.min(1, t + 0.01);
    const dx = bez(from.x, c1.x, c2.x, to.x, t2) - x, dy = bez(from.y, c1.y, c2.y, to.y, t2) - y;
    // 'lock': se desliza de lado mirando a la derecha (pose del logo).
    // 'auto': mira hacia donde vuela y gira a la pose del logo al llegar.
    const face = faceMode === 'lock' || t >= turnAt ? 1 : (Math.abs(dx) < 1e-4 ? flipTarget : Math.sign(dx));
    const tilt = clamp(Math.atan2(dy, Math.abs(dx) + 1e-3) * 57.3 * tiltK, -18, 18);
    const k = smooth(Math.max(0, (t - 0.7) / 0.3)); // al final: sin inclinación
    return { x, y, w: lerp(from.w, to.w, smooth(t)), rot: face * tilt * (1 - k), face };
  }

  /* ── Render (solo escribe estilos que cambian) ─────────────────── */
  const cache = new WeakMap();
  function setStyle(el, prop, val) {
    let c = cache.get(el);
    if (!c) { c = {}; cache.set(el, c); }
    if (c[prop] === val) return;
    c[prop] = val;
    el.style[prop] = val;
  }
  const r2 = (v) => Math.round(v * 100) / 100;

  function render() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    const damp = (tau) => 1 - Math.exp(-dt / tau); // amortiguado por tiempo real

    if (ph.mode === 'orbit' && O) {
      const c = orbitPoint(ph.orbit);
      vb.x = c.x; vb.y = c.y; vb.w = c.w; vb.op = wk.op;
      flipTarget = c.face;
      behind = c.depth < -0.12;
      vb.blur = behind ? 0.5 : 0;
      vb.rot += (c.rot - vb.rot) * damp(0.07);
      vb.flip += (flipTarget - vb.flip) * damp(0.06);
      if (Math.abs(vb.flip) < 0.06) vb.flip = 0.06 * (Math.sign(flipTarget) || 1);
    } else if (ph.mode === 'curve' && K) {
      const c = curvePoint(ph.curve);
      vb.x = c.x; vb.y = c.y; vb.w = c.w; vb.op = 1; vb.blur = 0;
      flipTarget = c.face;
      behind = false;
      vb.rot += (c.rot - vb.rot) * damp(0.06);
      vb.flip += (flipTarget - vb.flip) * damp(0.07);
      if (ph.curve >= 1) { vb.rot = 0; vb.flip = 1; }
      else if (Math.abs(vb.flip) < 0.06) vb.flip = 0.06 * (Math.sign(flipTarget) || 1);
    } else {
      behind = false;
    }

    const sc = vb.w / BIRD_PX;
    setStyle(bird, 'transform', `translate3d(${r2(vb.x - BIRD_PX / 2)}px, ${r2(vb.y - BIRD_PX / 2)}px, 0) rotate(${r2(vb.rot)}deg) scale(${sc.toFixed(4)})`);
    setStyle(bird, 'opacity', String(r2(vb.op)));
    const bl = Math.round(vb.blur * 2) / 2; // desenfoque cuantizado: menos repintados
    setStyle(bird, 'filter', bl > 0 ? `blur(${bl}px)` : 'none');
    setStyle(flip, 'transform', `scaleX(${vb.flip.toFixed(3)})`);
    // Brillo/aura solo mientras despierta o va por detrás; luego sin filtro.
    const b = Math.round((behind ? wk.bright * 0.72 : wk.bright) * 20) / 20;
    const g = Math.round(wk.glow);
    let f = 'none';
    if (g > 0) f = `brightness(${b}) drop-shadow(0 0 ${g}px rgba(${CYAN},.85))`;
    else if (b < 0.99) f = `brightness(${b})`;
    setStyle(flip, 'filter', f);
  }

  /* ── Alas ──────────────────────────────────────────────────────── */
  const hasWings = hasTarget(wings);
  if (hasWings) gsap.set(wings, { transformOrigin: '57% 46%', rotation: 0, scaleY: 1 });
  let flap = null;
  function startFlap() {
    flap && flap.kill();
    if (!hasWings) return;
    gsap.set(wings, { rotation: -6, scaleY: 1 });
    flap = gsap.to(wings, { rotation: 26, scaleY: 0.42, duration: 0.045, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }
  function restWings() {
    flap && flap.kill();
    flap = null;
    if (hasWings) gsap.to(wings, { rotation: 0, scaleY: 1, duration: 0.3, ease: 'back.out(2)' });
  }
  /** Dos aleteos lentos de "despertar" a partir de `at` en la línea `tl`. */
  function wakeFlaps(tl, at) {
    if (!hasWings) return;
    tl.to(wings, { keyframes: [
      { rotation: 18, scaleY: 0.7, duration: 0.1 },
      { rotation: 0, scaleY: 1, duration: 0.1 },
      { rotation: 22, scaleY: 0.6, duration: 0.09 },
      { rotation: 0, scaleY: 1, duration: 0.09 },
    ] }, at);
  }

  return {
    vb, wk, ph,
    /** Coloca el colibrí en una pose fija (modo libre: vb se tweena directo). */
    place(p) { ph.mode = 'free'; Object.assign(vb, p); },
    /** Prepara la vuelta. cfg: { C, RX, RY, W0, from:{x,y,w}, startFace } */
    orbit(cfg) { O = cfg; ph.orbit = 0; ph.mode = 'orbit'; },
    /** Prepara una curva desde la pose actual. cfg: { to:{x,y,w}, c1, c2, face, turnAt, tiltK } */
    curve(cfg) { K = { from: { x: vb.x, y: vb.y, w: vb.w }, ...cfg }; ph.curve = 0; ph.mode = 'curve'; },
    /** Pose actual (para relevos). */
    snapshot() { return { x: vb.x, y: vb.y, w: vb.w, flip: vb.flip }; },
    render,
    start() { if (!running) { running = true; lastT = performance.now(); gsap.ticker.add(render); render(); } },
    stop() { running = false; gsap.ticker.remove(render); flap && flap.kill(); },
    startFlap, restWings, wakeFlaps,
  };
}
