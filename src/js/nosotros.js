/* =========================================================================
   HummingX BI — Interacciones de la página Nosotros (GSAP).
   · Metodología: al pasar el cursor / enfocar un paso, la tarjeta se escala y
     despliega su texto ampliado (hx-tl-more).
   · Metodología y Valores: entrada con stagger al aparecer en pantalla.
   Solo corre en nosotros.html (se protege con la presencia de los data-attrs).
   Respeta prefers-reduced-motion: sin animación, todo visible.
   ========================================================================= */
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initNosotros() {
  const method = document.querySelector('[data-hx-method]');
  const values = document.querySelector('[data-hx-values]');
  const team = document.querySelector('[data-hx-team]');
  const pf = document.querySelector('[data-hx-pf]');
  if (!method && !values && !team && !pf) return;

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (method) {
    const items = Array.prototype.slice.call(method.querySelectorAll('.hx-tl-item'));

    if (!reduce) {
      method.classList.add('js-method'); // colapsa .hx-tl-more vía CSS
      items.forEach((it) => {
        const card = it.querySelector('.hx-tl-card');
        const more = it.querySelector('.hx-tl-more');
        if (!card) return;
        it.setAttribute('tabindex', '0');

        const open = () => {
          gsap.to(card, { scale: 1.04, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          card.classList.add('is-open');
          if (more) gsap.to(more, { height: 'auto', opacity: 1, marginTop: 8, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
        };
        const close = () => {
          gsap.to(card, { scale: 1, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          card.classList.remove('is-open');
          if (more) gsap.to(more, { height: 0, opacity: 0, marginTop: 0, duration: 0.35, ease: 'power2.inOut', overwrite: 'auto' });
        };

        it.addEventListener('mouseenter', open);
        it.addEventListener('mouseleave', close);
        it.addEventListener('focusin', open);
        it.addEventListener('focusout', close);
      });
    }

    revealStagger(method, items.map((i) => i.querySelector('.hx-tl-card') || i), reduce);
  }

  if (values) initValues(values, reduce);

  if (team) initTeam(team, reduce);
  if (pf) initPf(pf, reduce);
}

/* Entrada con stagger cuando el contenedor entra en el viewport. */
function revealStagger(trigger, els, reduce) {
  els = els.filter(Boolean);
  if (reduce || !els.length) return;

  gsap.set(els, { opacity: 0, y: 26 });
  const run = () => gsap.to(els, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08, overwrite: 'auto' });

  if (!('IntersectionObserver' in window)) { run(); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { run(); io.disconnect(); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  io.observe(trigger);
}

/* Visor de perfiles del equipo: desvanecido horizontal entre perfiles,
   autoavance con pausa al pasar el cursor, flechas y puntos. */
function initTeam(team, reduce) {
  const slides = Array.prototype.slice.call(team.querySelectorAll('[data-team-slide]'));
  const dots = Array.prototype.slice.call(team.querySelectorAll('[data-team-dot]'));
  const prev = team.querySelector('[data-team-prev]');
  const next = team.querySelector('[data-team-next]');
  if (slides.length < 2) return;

  let cur = 0, timer = null, animating = false;
  const DURATION = 5200;

  function go(to, dir) {
    to = (to + slides.length) % slides.length;
    if (to === cur || animating) return;
    const from = cur; cur = to;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === to));

    if (reduce) {
      slides[from].classList.remove('is-active');
      slides[to].classList.add('is-active');
      return;
    }
    animating = true;
    // La entrante define la altura (relative); la saliente pasa a absoluto y se
    // desvanece ENCIMA, así no hay salto de altura ni dos slides empujando.
    slides[to].classList.add('is-active');
    gsap.set(slides[to], { opacity: 0, x: 40 * dir, zIndex: 2 });
    gsap.set(slides[from], { position: 'absolute', opacity: 1, zIndex: 1 });
    slides[from].classList.remove('is-active');
    gsap.to(slides[from], { opacity: 0, x: -26 * dir, duration: 0.3, ease: 'power2.in', onComplete() {
      gsap.set(slides[from], { clearProps: 'all' });
    }});
    gsap.to(slides[to], { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out', delay: 0.28, onComplete() {
      gsap.set(slides[to], { clearProps: 'x,zIndex,position' });
      animating = false;
    }});
  }

  const nextFn = () => go(cur + 1, 1);
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const start = () => { if (!reduce) { stop(); timer = setInterval(nextFn, DURATION); } };

  next && next.addEventListener('click', () => { go(cur + 1, 1); start(); });
  prev && prev.addEventListener('click', () => { go(cur - 1, -1); start(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i, i > cur ? 1 : -1); start(); }));
  team.addEventListener('mouseenter', stop);
  team.addEventListener('mouseleave', start);

  start();
}

/* Portafolio circular: la pantalla actual al centro y enfocada; la previa y la
   siguiente superpuestas, más chicas y borrosas. Autoavance con tiempo de
   lectura, puntos y pausa al pasar el cursor. La descripción se sincroniza. */
function initPf(pf, reduce) {
  const stage = pf.querySelector('[data-pf-stage]');
  const cards = Array.prototype.slice.call(stage.querySelectorAll('[data-pf-card]'));
  const glow = pf.querySelector('[data-pf-glow]');
  const nameEl = pf.querySelector('[data-pf-name]');
  const textEl = pf.querySelector('[data-pf-text]');
  const kicker = pf.querySelector('[data-pf-kicker]');
  const linkEl = pf.querySelector('[data-pf-link]');
  const tabsWrap = pf.querySelector('[data-pf-tabs]');
  const N = cards.length;
  if (N < 2) return;

  let idx = 0, timer = null, moved = false;
  const HOLD = 6000;
  const STEP = { 1: { x: 55, z: -120, ry: 16, s: 0.84, op: 0.45, blur: 1, zi: 20 }, 2: { x: 95, z: -240, ry: 26, s: 0.70, op: 0.18, blur: 2, zi: 10 } };

  const tabs = cards.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hx-pf__tab' + (i === 0 ? ' is-active' : '');
    b.textContent = c.dataset.short || c.dataset.name || ('0' + (i + 1));
    b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { go(i); restart(); });
    tabsWrap && tabsWrap.appendChild(b);
    return b;
  });

  function layout() {
    cards.forEach((c, i) => {
      let d = i - idx; if (d > N / 2) d -= N; if (d < -N / 2) d += N;
      const ad = Math.abs(d), sign = d < 0 ? -1 : 1;
      if (ad === 0) {
        c.style.transform = 'translate(-50%,-50%) translateX(0) translateZ(0) rotateY(0deg) scale(1)';
        c.style.opacity = '1'; c.style.filter = 'none'; c.style.zIndex = '30'; c.style.pointerEvents = 'auto';
      } else if (ad <= 2) {
        const s = STEP[ad];
        c.style.transform = 'translate(-50%,-50%) translateX(' + (sign * s.x) + '%) translateZ(' + s.z + 'px) rotateY(' + (-sign * s.ry) + 'deg) scale(' + s.s + ')';
        c.style.opacity = String(s.op); c.style.filter = 'blur(' + s.blur + 'px)'; c.style.zIndex = String(s.zi); c.style.pointerEvents = 'auto';
      } else {
        c.style.transform = 'translate(-50%,-50%) translateX(' + (sign * 130) + '%) translateZ(-360px) rotateY(' + (-sign * 30) + 'deg) scale(.6)';
        c.style.opacity = '0'; c.style.filter = 'blur(3px)'; c.style.zIndex = '0'; c.style.pointerEvents = 'none';
      }
    });
    const a = cards[idx];
    pf.style.setProperty('--pf-accent', a.dataset.accent || '#00C4CC');
    if (nameEl) nameEl.textContent = a.dataset.name;
    if (textEl) textEl.textContent = a.dataset.desc;
    if (kicker) kicker.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
    if (linkEl) linkEl.href = a.dataset.url;
    tabs.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    // Centra la pestaña activa SOLO dentro de su propia tira (nunca mueve la página).
    const act = tabs[idx];
    if (act && tabsWrap && tabsWrap.scrollWidth > tabsWrap.clientWidth + 1) {
      tabsWrap.scrollTo({ left: act.offsetLeft - (tabsWrap.clientWidth - act.offsetWidth) / 2, behavior: 'smooth' });
    }
  }

  function go(to) {
    idx = (to + N) % N;
    if (!reduce && nameEl) gsap.fromTo([nameEl, textEl], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
    layout();
  }

  // Clic en una tarjeta lateral -> traerla al centro; la activa abre su sitio.
  cards.forEach((c, i) => {
    c.addEventListener('click', (e) => {
      if (moved) { e.preventDefault(); return; }
      if (i !== idx) { e.preventDefault(); go(i); restart(); }
    });
  });

  // Swipe tactil / arrastre
  let sx = 0, sdown = false;
  stage.addEventListener('pointerdown', (e) => { sdown = true; moved = false; sx = e.clientX; });
  stage.addEventListener('pointermove', (e) => { if (sdown && Math.abs(e.clientX - sx) > 6) moved = true; });
  stage.addEventListener('pointerup', (e) => {
    if (!sdown) return; sdown = false;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
  });
  stage.addEventListener('pointercancel', () => { sdown = false; });

  // Flechas del teclado (solo con el carrusel a la vista)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const r = stage.getBoundingClientRect();
    if (r.bottom < 80 || r.top > window.innerHeight - 80) return;
    go(idx + (e.key === 'ArrowRight' ? 1 : -1)); restart();
  });

  const nextFn = () => go(idx + 1);
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const restart = () => { stop(); if (!reduce) timer = setInterval(nextFn, HOLD); };
  pf.addEventListener('mouseenter', stop);
  pf.addEventListener('mouseleave', restart);

  layout();
  restart();
}


/* =========================================================================
   Valores — layout editorial 2 columnas en modo oscuro.
   · Entrada escalonada (stagger) de la columna izquierda y los bloques, más
     las líneas divisorias (scaleX), al entrar en viewport (once: true).
   · ScrollTrigger por bloque: resalta el valor cuyo recorrido cruza el centro
     del viewport y actualiza el índice activo (01/05) y el rail de la izquierda.
   · gsap.context() + gsap.matchMedia() respetando prefers-reduced-motion.
   · Hover sutil solo en escritorio (puntero fino).
   ========================================================================= */
function initValues(root) {
  const items = Array.prototype.slice.call(root.querySelectorAll('[data-vals-item]'));
  if (!items.length) return;

  const lines = Array.prototype.slice.call(root.querySelectorAll('[data-vals-line]'));
  const aside = root.querySelector('[data-vals-aside]');
  const indexEl = root.querySelector('[data-vals-index]');
  const labelEl = root.querySelector('[data-vals-label]');
  const railEl = root.querySelector('[data-vals-rail]');
  const names = items.map((it) => { const n = it.querySelector('.hx-vals__name'); return n ? n.textContent : ''; });
  const N = items.length;

  let current = -1;
  function setActive(i) {
    if (i === current) return;
    current = i;
    items.forEach((it, k) => it.classList.toggle('is-active', k === i));
    if (indexEl) indexEl.textContent = String(i + 1).padStart(2, '0');
    if (labelEl) labelEl.textContent = names[i];
    if (railEl) railEl.style.transform = 'scaleX(' + ((i + 1) / N) + ')';
  }
  setActive(0);

  gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add(
      { reduced: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' },
      (ctx) => {
        // Entrada
        if (ctx.conditions.reduced) {
          gsap.set([aside].concat(items), { clearProps: 'opacity,transform' });
          gsap.set(lines, { scaleX: 1, transformOrigin: 'left center' });
        } else {
          gsap.set(aside, { autoAlpha: 0, y: 28 });
          gsap.set(items, { autoAlpha: 0, y: 30 });
          gsap.set(lines, { scaleX: 0, transformOrigin: 'left center' });

          gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 72%', once: true } })
            .to(aside, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' })
            .to(items, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1 }, '-=0.45')
            .to(lines, { scaleX: 1, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, '<');
        }

        // Resalte del valor enfocado (cruce por el centro del viewport)
        items.forEach((it, i) => {
          ScrollTrigger.create({
            trigger: it,
            start: 'top center',
            end: 'bottom center',
            onToggle: (self) => { if (self.isActive) setActive(i); },
          });
        });

        // Hover sutil en escritorio
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          items.forEach((it) => {
            const en = () => it.classList.add('is-hover');
            const lv = () => it.classList.remove('is-hover');
            it.addEventListener('mouseenter', en);
            it.addEventListener('mouseleave', lv);
          });
        }
      }
    );
  }, root);

  // Recalcula posiciones cuando las fuentes terminan de cargar.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
