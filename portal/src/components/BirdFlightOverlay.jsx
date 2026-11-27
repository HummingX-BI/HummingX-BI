import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LOGO = '/logo.png';

// Posición del colibrí de origen (el del splash "Todo listo"), capturada al
// pulsar "Entrar". Se consume una sola vez cuando monta la tarjeta de datos.
let originStash = null;

export function captureBirdOrigin(el) {
  try {
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    originStash = {
      cx: r.left + r.width / 2,
      cy: r.top + r.height / 2,
      size: r.width,
      t: Date.now(),
    };
  } catch {
    /* noop */
  }
}

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Capa de animación autocontenida: el colibrí "vuela" desde el splash hasta el
 * colibrí de la tarjeta de activación. NO toca la lógica del formulario; si algo
 * falta o falla, no renderiza nada. Respeta prefers-reduced-motion.
 */
export default function BirdFlightOverlay({ targetSelector = '[data-activate-bird]' }) {
  const imgRef = useRef(null);
  const originRef = useRef(null);
  const [flying, setFlying] = useState(false);

  // 1) Al montar la tarjeta: ¿hay un origen reciente y la animación está permitida?
  useLayoutEffect(() => {
    const origin = originStash;
    originStash = null; // consumir una sola vez
    if (!origin || Date.now() - origin.t > 4000) return;
    if (prefersReduced()) return;
    originRef.current = origin;
    setFlying(true);
  }, []);

  // 2) Con el overlay montado: volar del origen al destino.
  useLayoutEffect(() => {
    if (!flying) return undefined;
    const origin = originRef.current;
    const img = imgRef.current;
    if (!origin || !img) return undefined;

    let tween = null;
    let raf = 0;
    let cancelled = false;

    // Esperar un frame a que la tarjeta (destino) esté en layout.
    raf = requestAnimationFrame(() => {
      if (cancelled) return;
      let dr;
      try {
        const target = document.querySelector(targetSelector);
        if (!target) { setFlying(false); return; }
        dr = target.getBoundingClientRect();
      } catch {
        setFlying(false);
        return;
      }
      if (!dr || !dr.width) { setFlying(false); return; }

      const dest = { cx: dr.left + dr.width / 2, cy: dr.top + dr.height / 2, size: dr.width };
      const dx = dest.cx - origin.cx;
      // Punto de control: un arco que sube y abre (idea portada de birdFlight.js).
      const ctrl = {
        x: origin.cx + dx * 0.45,
        y: Math.min(origin.cy, dest.cy) - Math.abs(dx) * 0.2 - 60,
      };
      const bez = (p, a, c, b) => {
        const q = 1 - p;
        return q * q * a + 2 * q * p * c + p * p * b;
      };

      const state = { p: 0 };
      try {
        gsap.set(img, {
          x: origin.cx, y: origin.cy, width: origin.size, height: origin.size,
          xPercent: -50, yPercent: -50, opacity: 1, rotation: -8,
        });
        tween = gsap.to(state, {
          p: 1,
          duration: 1.05,
          ease: 'power2.inOut',
          onUpdate: () => {
            const p = state.p;
            gsap.set(img, {
              x: bez(p, origin.cx, ctrl.x, dest.cx),
              y: bez(p, origin.cy, ctrl.y, dest.cy),
              width: origin.size + (dest.size - origin.size) * p,
              height: origin.size + (dest.size - origin.size) * p,
              rotation: -8 * (1 - p),
            });
          },
          onComplete: () => {
            gsap.to(img, {
              opacity: 0,
              duration: 0.3,
              delay: 0.05,
              onComplete: () => { if (!cancelled) setFlying(false); },
            });
          },
        });
      } catch {
        if (!cancelled) setFlying(false);
      }
    });

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      if (tween) tween.kill();
    };
  }, [flying, targetSelector]);

  if (!flying) return null;
  return (
    <img
      ref={imgRef}
      src={LOGO}
      alt=""
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        objectFit: 'contain',
        willChange: 'transform',
        opacity: 0,
      }}
    />
  );
}
