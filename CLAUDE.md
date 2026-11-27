# CLAUDE.md — HummingX BI · Landing Page

Contexto fijo del proyecto para Claude Code. Léelo siempre antes de hacer
cambios. El objetivo del cliente: una landing más profesional, más pulida
visualmente y más fácil de navegar (web y móvil), **manteniendo su paleta e
identidad visual**.

---

## 1. Qué es

HummingX BI (antes "ColibriX" — si encuentras branding viejo "ColibriX" o
`colibri-*`, es residuo, elimínalo) es una firma mexicana de **tecnología e
inteligencia de negocios** para PyMEs de CDMX y Estado de México.

Servicios: software integral, agentes IA / automatización, ecosistemas web,
digital signage, NFC / lealtad, Business Intelligence y software a la medida.

Producto: **landing** (`index.html`) + `nosotros.html`, `afiliate.html`,
`portal-clientes.html` y 2 páginas legales (`aviso-de-privacidad.html`,
`terminos-y-condiciones.html`). Todo el contenido está **en español**.

---

## 2. Stack

- **Vite 8** (vanilla, sin framework; bundler rolldown). Build a `/dist`,
  deploy en Vercel. `base: './'` en `vite.config.mjs` (rutas relativas).
- **Tailwind CSS** compilado localmente con Vite + PostCSS (config en
  `tailwind.config.js`, entry `src/css/landing.css`). **Nunca** por CDN:
  `cdn.tailwindcss.com` es solo para desarrollo, no para producción.
- JavaScript ES modules + **GSAP** para animación. **No** React, **no** jQuery,
  **no** Bootstrap.
- Fuentes self-hosted vía `@fontsource` (importadas desde `src/js/fonts.js`).
- Iconos como **SVG inline** (ya NO se usa Material Symbols por CDN).

---

## 3. Estructura de archivos

```
public/            assets servidos tal cual (fonts, assets/intro, assets/portfolio, favicons)
src/css/           CSS plano, un archivo por área:
  landing.css      estilos base + navbar/footer/secciones + utilidades
  hero.css · solutions.css · intro.css · bird.css · pageTransition.css · nosotros.css
src/js/            módulos ES, uno por responsabilidad:
  spatial.js       ENTRY: importa e inicializa todo (fonts, nav, intro, reveal, ...)
  fonts.js         importa las fuentes self-hosted
  spatialNav.js    navegación/paneles (modo vertical) + ventanas mac
  intro.js         intro de carga (colibrí) · birdFlight.js (física de vuelo compartida)
  pageTransition.js transición entre páginas · reveal.js (reveal al scroll)
  nosotros.js · solutionsCarousel.js
index.html · nosotros.html · afiliate.html · portal-clientes.html · 2 legales
```

Regla: **un archivo CSS por área. Un módulo JS = una responsabilidad.** El
entry de JS es `src/js/spatial.js`. Si agregas un módulo, inicialízalo ahí.

> **Legado:** existió una arquitectura `src/css/base,layout,components,sections`
> con `tokens.css` + módulos de tema claro. Se **eliminó** en la limpieza de
> noviembre 2026. No reintroducir esa estructura.

---

## 4. Sistema de diseño

**Tema OSCURO.** Fondo base `#0b0b0e`, texto claro. `darkMode: 'class'` en
Tailwind. (La versión crema/tema claro original quedó obsoleta.)

Los tokens de color y tipografía viven en **`tailwind.config.js`**
(`theme.extend`). Usa las clases/tokens de ahí; evita hardcodear hex nuevos.

### Paleta (tokens reales en tailwind.config.js)
```
Cian marca     cyan-glow #00C4CC · hx-cyan #00E5FF · primary #00696e
Azul/púrpura   royal-blue #0A58A3 · vibrant-purple #4B1D6F · midnight-purple #110e1a
Fondos         dark-bg #0b0b0e · dark-card #121216 · surface #FCF8FC · pure-white #FFFFFF
Texto          on-surface #1A1A24 · on-surface-variant #575768
Borde          border-subtle rgba(10,88,163,.12)
```

### Tipografía (self-hosted, @fontsource-variable)
```
Display / UI   Plus Jakarta Sans   (font-display, font-sans)
Editorial      Cinzel              (font-editorial)
Cuerpo         Inter               (font-body)
Mono           Space Grotesk       (font-mono)
```
Toda fuente nueva se importa en `src/js/fonts.js` o no carga.

---

## 5. Convenciones de código

- **CSS:** metodología **BEM** (`block__element--modifier`). **Mobile-first**:
  estilos base para móvil, `@media (min-width: ...)` para escalar. Respeta
  `prefers-reduced-motion` en toda animación.
- **HTML:** **cero `style=""` inline.** Todo va a clases. HTML semántico y
  accesible (roles, aria-*, alt). Los `id` de sección y los `href="#..."` del
  nav/footer **deben coincidir exactamente**.
- **JS:** módulos ES (`import`/`export`), patrón de un módulo por feature con
  `init()`. Sin librerías externas salvo GSAP. Nada de código muerto: si
  defines un módulo, inicialízalo en `spatial.js`.
- **Assets:** imágenes optimizadas. El favicon no debe pesar megas.

---

## 6. Prohibido (errores del pasado)

- ❌ Scripts `.js` en la raíz que muten CSS/HTML por regex (eso causó el caos
  original: comentarios obsoletos, secciones duplicadas, rutas Windows).
  Si necesitas cambiar CSS, **edita el archivo directamente.**
- ❌ Hardcodear colores hex en componentes (usa los tokens de tailwind.config.js).
- ❌ `style=""` inline en HTML.
- ❌ Romper la paleta o la identidad visual del cliente.
- ❌ Duplicar reglas o módulos ("Enhanced", "v2", "new_") en vez de editar el
  existente.

---

## 7. Estado / hoja de ruta

Ver `docs/`/Project para el detalle. Auditoría de código al día en
`claude/auditoria-codigo-landing.md` y plan de trabajo en
`claude/plan-trabajo-landing.md`.

Pendientes principales:
- [ ] Contenido real del equipo en `nosotros.html` (hoy placeholders).
- [ ] Consolidar colores hardcodeados restantes a tokens.
- [ ] Decidir si se separa el build de la landing del de la API (hoy
      `npm run build` corre `prisma generate`).

Trabaja SOLO la fase pedida. No te adelantes.

---

## 8. Base de Datos (Prisma) y Despliegues en Vercel

Cada vez que modifiques el archivo `prisma/schema.prisma`:
1. **ANTES de hacer deploy a Vercel**: sincroniza la base de producción:
   ```bash
   npx prisma db push
   ```
   *(con las variables de entorno de producción correctas).*
2. **Al desplegar a Vercel**: usa siempre `--force`/`-f` (ej. `vercel --prod -f`
   o `npx vercel --prod -f --yes`) para limpiar caché y regenerar `@prisma/client`.
3. **Runbook completo**: `docs/DEPLOY_RUNBOOK.md` antes de desplegar.
