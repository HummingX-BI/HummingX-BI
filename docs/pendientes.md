# Pendientes del rediseño de la landing

Lista viva de lo que falta para publicar la landing nueva (rama `rediseno-landing`).
En el sitio, cada hueco aparece como `[PENDIENTE: ...]`. **Todo el texto vive en
`src/content/es.js`**: casi todo se resuelve editando solo ese archivo. Las imágenes van en
`public/brand/` o `public/clientes/` (WebP, con ancho y alto reales).

Regla que sigue vigente: nada inventado. Cifras, testimonios y logos solo reales.

---

## 1. Casos de clientes (#casos) — prioridad alta

Ajuste del 14/12/2026: los casos destacados son los que mejor se ven hoy. Cada caso abre con
"Si tu negocio es…", sigue con lo que el visitante podría hacer y deja lo técnico al final, en gris.

**Casos destacados** (uno por pantalla, en este orden):

| # | Cliente | Logo | Capturas (3) | Resultado / dato | Detalle técnico |
|---|---------|------|--------------|------------------|-----------------|
| 1 | JM Nutriólogo | listo | listas (15/12/2026) | listo: ~598 citas migradas desde Google Calendar el día del arranque | listo |
| 2 | Edén | listo | listas (15/12/2026) | listo: 56 de 163 clientes con compra regresaron (34%), jul–dic 2026 | listo |
| 3 | Repara tu Maleta | listo | listas (15/12/2026) | "Dato del cliente: más de 10,000 maletas reparadas" | `[PENDIENTE: detalle técnico]` |

**También construimos** (una línea con logo, debajo de los casos): Tlapalería Pirámide,
Soluciones en Vidrio Zammir y Soka Sushi & Bowls. El texto completo de Pirámide y Zammir
(con su detalle técnico) quedó guardado en el commit `88f71` por si vuelven a casos destacados.

Reglas de Zammir (también anotadas en `es.js`):
- PROHIBIDO publicar números de uso, o decir que factura, lleva inventario, tiene portal
  para clientes o imprime tickets.
- Capturas SOLO de grabaciones con datos inventados y montos difuminados: sin nombres,
  RFC, precios ni la dirección del sistema.

**Solo logo** (sin caso ni descripción hasta nuevo aviso): Pupilentes AGO, SAV Medical,
Il Preciso Beauty.

## 2. Logos de clientes (#inicio, #confianza y #casos)

- [x] Los 9 logos listos (15/12/2026), en vector en `public/clients/` y a color:
      - Tlapalería Pirámide: archivo del cliente tal cual (versión verde #0F766E, sin fondo).
      - JM Nutriólogo y SAV Medical: el cliente los mandó como PNG dentro de un SVG;
        se trazaron a vector (SAV conserva su recuadro azul porque sus letras son blancas).
      - Pupilentes AGO: versión plana del medallón 3D (aro, ojo y letras trazados; la
        "A" en relieve redibujada a mano). Conviene que el cliente la vea.
      - Il Preciso Beauty: llegó en PNG (plata sobre fondo oscuro); se trazó solo el
        monograma, en gris oscuro, para que se lea sobre fondo claro.
      - Soluciones en Vidrio Zammir: por ahora la versión adaptada por HummingX (verde
        #0A3F3B, sin texto). [PENDIENTE: el logo original café con "ZAMMIR Soluciones en
        Vidrio y Aluminio"; la carpeta `original\` llegó vacía]. Confirmar cuál se publica.
      - Edén: archivo del cliente con fondo verde (la versión transparente tiene letras
        blancas y no se ve en fondo claro), con el marco recortado al contenido.
      - Soka Sushi & Bowls: llegó como PNG dentro de un SVG; se trazó a vector (letras
        blancas, contorno naranja y sombra rojiza).
      - Repara tu Maleta: archivo del cliente (texto negro sobre amarillo), con el marco
        recortado al texto.
      - Dónde cambiarlos: objeto `LOGO` en `es.js` (archivo y proporción); de ahí lo toman
        `CLIENT_LOGOS`, cada caso y "También construimos". La franja cierra con "+ negocios".

## 3. Testimonios (#testimonios)

- Listo (15/12/2026): 5 comentarios reales de WhatsApp, publicados de forma anónima
  ("Cliente de HummingX BI"). De quién es cada uno queda en `es.js` (campo `source`, no
  se muestra). Solo comentarios reales, con sus palabras; nunca inventados.
- No se usan los mensajes que solo piden una llamada.

## 4. Red de Socios (#socios y /socios)

- [ ] Beneficio de cada nivel: **Member**, **Partner** y **VIP**.
- [ ] Cómo se sube de nivel.
- [ ] Enlace a las condiciones del programa (¿página o PDF?).
- [ ] Confirmar que el portal correcto es `https://portal.hummingxbi.com/login` ("Ingresa al portal").

## 5. Cifras y textos por confirmar

- [ ] **Industrias sin caso publicado** (#confianza): validar la descripción de **Belleza** y
      de **Comercio en línea** (`trust.industries`). Las otras cinco salen de proyectos reales.
- Ya no se muestran cifras de tamaño ("10 empresas", "9 industrias", "2 estados") ni
  "CDMX y Estado de México" en el hero ni en #confianza (decisión del 14/12/2026).
- [ ] FAQ "¿Cuánto tardan?": rango real de entrega por tipo de proyecto (`faq.items`).

## 6. Imágenes y marca

- [ ] **Capturas reales** para los 4 servicios (sistema, tablero, flujo/agente, página).
      Mientras tanto cada panel muestra una ilustración de producto hecha en HTML/CSS
      (sin cifras); se reemplaza poniendo `image` en `services.items`.
- [ ] **Fotos reales.** Por ahora hay 4 fotos **generadas con IA** (ElevenLabs, modelo
      Seedream 5 Pro, segunda tanda con aspecto de foto de celular, colores apagados) en
      `public/photos/`: ferretero con papeles (#frenos, solo en escritorio), consultor con
      dueña en laptop (#metodo), dueño de taller con tableta (#confianza) y dueña de un
      puesto de jugos con su celular (#contacto). Son ilustrativas: no son clientes ni equipo
      real y no llevan nombre ni pie de foto. Para cambiarlas por fotos propias, reemplazar
      los archivos `{nombre}-640/1024/1600.webp` (16:9) y ajustar el `alt` en
      `photos` de `src/content/es.js`.
- El hero ya no muestra el logo: muestra una escena de producto (tablero, pedido por
      WhatsApp y corte de caja). Ya no hace falta el SVG de líneas del colibrí.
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

- **Pantalla de entrada** de menos de 1 s (colibrí + marca), solo en la landing y solo con
  movimiento activado. Se quita borrando `introScreen` en `src/templates/index.js`.
- **Colibríes de la Red de Socios**: el mismo logo en los 4 tonos de la marca
  (`public/brand/colibri-{teal,blue,green,ruby}-{160,320}.webp`). Member = turquesa,
  Partner = azul, VIP = rubí; el verde solo aparece en la bandada.
- **Compromisos del hero** (en lugar de cifras): "Te respondemos en menos de 24 horas",
  "El código y los datos son tuyos", "Soporte después de entregar" (salen de #faq y #contacto).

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

## Ajustes del 15/12/2026

- Hero: solo titular, una línea de apoyo y el botón "Diagnóstico sin costo"
  (se quitaron la etiqueta superior, el segundo botón y los tres compromisos;
  los compromisos siguen en #contacto y #faq).
- Servicios: cada panel tiene un mensaje principal (`promise`), un complemento
  (`detail`) y el "Antes" pequeño al pie.
- Logos: cierran con "+ negocios".
- #socios: sin botón; se explica ahí mismo (cómo funciona + niveles en escalera).
  La página /socios/ sigue existiendo con los mismos pasos y niveles.
- [ ] **Vista previa de #contacto:** usa datos ficticios ("Laura de Jugos La Huerta")
      que se reemplazan al escribir. Confirmar que el cliente está de acuerdo.
- Pantalla de entrada (~1.5 s): el colibrí entra volando, se revela el nombre, se
  llena la barra de cuatro colores y la pantalla sube como telón. Solo aparece en la
  primera visita de la sesión (`sessionStorage`) y nunca con movimiento reducido.

## Sin tarjetas genéricas (15/12/2026)

- Hero: franja de logos más grande; frase "Algunas de las empresas que ya
  trabajan con nosotros".
- #problema: lista editorial numerada (número grande, "Así trabajas hoy" tachado
  y la solución con flecha). Mismo efecto de scroll.
- #frenos: los 6 problemas son renglones grandes; al pasar el cursor su color
  entra desde la izquierda y el elegido se queda lleno. La respuesta sigue
  apareciendo abajo, ahora sin caja.
- Industrias: renglones que se "encienden" al pasar por el centro de la pantalla.
  Se quitaron los nombres de clientes (ya están en los logos) y el deslizamiento
  lateral en celular. "¿Tu industria no está aquí?" es un enlace grande.
- "También construimos": último renglón "+ ¿Tienes otra empresa?" que lleva a
  #contacto.
- Método: misma línea y puntos; cada paso es tipografía sin caja. El número del
  paso activo se enciende y los demás quedan tenues.
- Niveles de socios (solo la landing): podio de barras que crecen. En celular,
  barras cada vez más largas y gruesas con VIP como la mayor; en escritorio,
  pilares de altura creciente. /socios conserva las tarjetas.
- Casos: Edén con 3 capturas y su resultado; Repara tu Maleta con 3 capturas de
  su sitio público.
- JM Nutriólogo: 3 capturas con datos de demostración (agenda del paciente,
  calendario de las dos sedes y recap InBody).
- Servicios: se quedaron como estaban (paneles con maqueta).

## Repara tu Maleta (15/12/2026)

- "Lo que construimos": 7 piezas confirmadas por el agente en el sitio en producción
  (commit `6fe6da2`).
- Se quitó "Apareces en Google cuando te buscan en tu zona" del caso y de la industria
  "Servicios": no se pudo confirmar (el sitio no salió en la búsqueda y la ficha de Google
  de esa dirección sigue como "La Valija", con otro teléfono).
- [ ] Si la ficha de Google se publica con el nombre de Repara tu Maleta, se puede volver a
      decir.
- [ ] Confirmar si Instagram (@reparatumaleta) está activo para decir "Facebook, Instagram
      y TikTok".

