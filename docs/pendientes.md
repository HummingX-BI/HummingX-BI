# Pendientes del rediseño de la landing

Lista viva de lo que falta para publicar la landing nueva (rama `rediseno-landing`).
En el sitio, cada hueco aparece como `[PENDIENTE: ...]`. **Todo el texto vive en
`src/content/es.js`**: casi todo se resuelve editando solo ese archivo. Las imágenes van en
`public/brand/` o `public/clientes/` (WebP, con ancho y alto reales).

Regla que sigue vigente: nada inventado. Cifras, testimonios y logos solo reales.

---

## 1. Casos de clientes (#casos) — prioridad alta

En total son **10 casos**. Hoy solo se muestran 3 (Tlapalería Pirámide y Edén como destacados,
JM Nutriólogo como caso corto). Los otros 7 ya están en `es.js` con `pending: true` y **no se
muestran** hasta que tengan su descripción.

Para **cada uno de los 10** hace falta:

- [ ] **Logo** (de preferencia SVG o PNG con fondo transparente).
- [ ] **Descripción de lo que le hicimos** (2 o 3 líneas).
- [ ] Si es destacado: **resultado real** (una cifra) y **2 o 3 capturas** del sistema.

| # | Cliente | Logo | Descripción | Resultado / capturas |
|---|---------|------|-------------|----------------------|
| 1 | Tlapalería Pirámide (destacado) | falta | lista | falta cifra real y 3 capturas; confirmar si funciona sin internet |
| 2 | Edén (destacado) | falta | lista | falta cifra real y 3 capturas |
| 3 | JM Nutriólogo | falta | lista | — |
| 4 | Pupilentes AGO | falta | falta | — |
| 5 | Repara tu Maleta | falta | falta | — |
| 6 | Soka Sushi Bowls | falta | falta | — |
| 7 | SAV Medical | falta | falta | — |
| 8 | Soluciones en Vidrio Zammir | falta | falta | — |
| 9 | Il Preciso Beauty | falta | falta | — |
| 10 | **¿Quién es el caso 10?** | falta | falta | — |

> El caso 10 no puede ser el cliente confidencial. Si el décimo es ese cliente, quitamos la fila
> y el contador "10 empresas atendidas" se queda como está (cuenta clientes, no casos públicos).

Dónde: `cases` en `src/content/es.js`. Para mostrar un caso, llena `summary` y quita `pending: true`.
Las cifras numéricas (por ejemplo `value: 40`) se animan solas con un conteo.

## 2. Logos de clientes (#inicio y #confianza)

- [ ] Archivos de logo de los 9 clientes autorizados: Edén, Tlapalería Pirámide, JM Nutriólogo,
      Pupilentes AGO, Repara tu Maleta, Soka Sushi Bowls, SAV Medical, Soluciones en Vidrio Zammir,
      Il Preciso Beauty. Hoy se muestra el nombre con `[PENDIENTE: logo]`.
      Dónde: `CLIENT_LOGOS` en `es.js` (campo `src`).

## 3. Testimonios (#testimonios)

- [ ] 3 comentarios reales, cada uno con **nombre**, **negocio** y **logo**. Sin estrellas ni
      calificaciones inventadas. Si hay menos de 3, se muestran los que haya (con 1 solo, el
      carrusel desaparece y queda la cita fija).

## 4. Red de Socios (#socios y /socios)

- [ ] Beneficio de cada nivel: **Member**, **Partner** y **VIP**.
- [ ] Cómo se sube de nivel.
- [ ] Enlace a las condiciones del programa (¿página o PDF?).
- [ ] Confirmar que el portal correcto es `https://portal.hummingxbi.com/login` ("Ingresa al portal").

## 5. Cifras y textos por confirmar

- [ ] **"9 industrias distintas"** en #confianza: confirmar el número (`trust.stats`).
- [ ] FAQ "¿Cuánto tardan?": rango real de entrega por tipo de proyecto (`faq.items`).

## 6. Imágenes y marca

- [ ] **Capturas reales** para los 4 servicios (sistema, tablero, flujo/agente, página).
- [ ] **SVG de líneas del colibrí** para la animación de trazo del hero. El `public/logo.svg`
      actual es un trazo rellenado con 1,043 partes (150 KB), no sirve para dibujarse.
      Mientras tanto el hero muestra el logo con una entrada suave.
- [ ] **Imagen para compartir (Open Graph) final**, 1200×630. Hoy hay una provisional
      (`public/brand/og-hummingx.png`: logo sobre fondo claro).

## 7. Redes sociales (footer)

- [ ] Enlace de **Facebook**.
- [ ] Enlace de **TikTok**.
      (Instagram y LinkedIn ya tienen enlace.) Dónde: `footer.social` en `es.js`.

## 8. Fuera del alcance de este rediseño (decidir después)

- [ ] **Aviso de Privacidad** y **Términos y Condiciones** siguen con el diseño anterior
      (Tailwind por CDN). Funcionan, pero no se ven como la landing nueva.
- [ ] `docs/landing-brief.md` (el brief original) nombra al cliente confidencial. No se
      publica en el sitio, pero el repositorio sí lo contiene; decidir si se edita.
- [ ] Archivos viejos que ya no se usan y se conservaron a propósito (`afiliate.html`,
      `src/js/landing-gsap.js`, módulos viejos en `src/js/modules/`). Borrarlos cuando se
      apruebe la landing nueva.

## 9. Decisiones que tomé y conviene revisar

- **Palabras de acento** donde el brief no lo indicaba: "trabaje por ti" (servicios),
  "construimos" (casos), "ya trabajan" (testimonios), "Red de Socios" (socios),
  "frecuentes" (FAQ) y "frenando" en rubí (contacto). Se cambian en `es.js`.
- **Gris de apoyo (#7A8792)** solo se usa en texto grande (≥24 px) o decorativo: en texto
  chico no llega al contraste mínimo de 4.5:1. Las líneas chicas usan el gris secundario.
- **El proyecto es Vite, no Next.js**: lo que pedían los prompts con `next/font`,
  `next/image` o `@gsap/react` se hizo con su equivalente en Vite (`@fontsource`,
  WebP con medidas y `srcset`, GSAP directo). `@gsap/react` no se instaló porque solo
  sirve con React.
- Se agregaron `robots.txt` y `sitemap.xml` (dominio `hummingxbi.com`).

---

## Cómo se revisó (prompt 11)

Medido sobre el build de producción servido en local (la preview de Vercel pide inicio de
sesión, así que Lighthouse no puede entrar ahí).

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
|--------|-------------|---------------|------------------|-----|-----|-----|
| `/` (móvil) | 91–95 | 100 | 82* | 100 | 2.2–2.3 s | 0.008 |
| `/socios/` (móvil) | 98 | 100 | 82* | 100 | 2.0 s | 0.012 |

\* La única falla de "Buenas prácticas" es un script `http://` que **inyecta el antivirus
Kaspersky** de la computadora donde se midió; no viene del sitio. Sin él, la categoría debería quedar
en 100. Conviene confirmarlo midiendo desde otra máquina o en el dominio final.

También se revisó:

- Movimiento reducido: sin pins ni animaciones; todo visible en su estado final.
- Pins: #problema y #servicios duran exactamente 1.5 pantallas.
- CPU 4x en celular: 0 frames largos (>50 ms) al recorrer toda la página.
- Anchos 360, 390 y 430: sin scroll horizontal; todas las áreas táctiles miden ≥44 px.
- Teclado: "Saltar al contenido", nav y FAQ funcionan con teclado; el menú móvil abre con el foco
  en el primer enlace y se cierra con Esc devolviendo el foco al botón.
- Encabezados en orden (un solo h1), todas las imágenes con texto alternativo.
- Formulario: valida, preselecciona la opción de #frenos y abre WhatsApp con el mensaje
  "Hola HummingX, soy {nombre} de {empresa}. Quiero resolver: {opción}. {mensaje}".
- Búsqueda de textos prohibidos (80%, 65%, Guadalajara, Global Delivery,
  "Enterprise Certificada", "recomienda", "refiere", "gana créditos", cliente confidencial):
  0 apariciones en el sitio.
