# Brief — Rediseño de la landing HummingX BI

Documento de referencia para todos los prompts del rediseño (rama `rediseno-landing`).
Consúltalo antes de diseñar o escribir cualquier sección.

---

## Objetivo

Una landing para **dueños y directores de empresas (PyMEs) en CDMX y Estado de México**.
Debe transmitir alta factura, ser clara y concreta, y sentirse con movimiento al hacer
scroll, sobre todo en celular.

Inspiración de ritmo y scroll:

- **legacybridge.software** — titular con el dolor del cliente, contraste
  "así trabajas hoy" contra "con nosotros", proceso revelado con el scroll, casos con números.
- **weevolveit.com** — logos y cifras en el hero, método con nombre propio,
  "¿qué te está frenando?".

**NO** copiamos su tema oscuro.

## Estilo

| Rol | Color |
| --- | --- |
| Fondo principal | `#FCFCFB` |
| Fondo secundario | `#F4F6F6` |
| Tinta (texto principal) | `#10202B` |
| Texto secundario | `#4A5763` |
| Gris de apoyo | `#7A8792` |
| Líneas | `#DDE3E6` |
| Acento turquesa | `#0E6B6E` |
| Acento azul | `#163E66` |
| Acento verde | `#1F5C43` |
| Acento rubí | `#8E1B3D` |

Los acentos son los tonos oscuros del colibrí.

**Prohibido:** temas oscuros, degradados neón, tarjetas planas con sombra genérica,
íconos genéricos como protagonistas.

## Jerarquía en cada bloque

1. Una sola frase protagonista grande.
2. Una o dos palabras de esa frase en un color de acento.
3. Un dato o un visual.
4. Una línea de apoyo en gris.

Nada de párrafos largos.

## Reglas de contenido

- Nada inventado. Cifras, testimonios y logos: solo reales.
- Lo que falte se marca `[PENDIENTE: ...]`.
- **InariMex es confidencial y no aparece.**

## Tipografía

- **Poppins** en todo el sitio, pesos 300, 400, 500, 600 y 700.
- Escala en escritorio: 64 / 48 / 32 / 24 / 18 / 16 px.
- En celular, el titular principal entre 40 y 44 px (se usa 42 px).

---

## Notas de implementación (decididas en el código)

- El proyecto es **Vite sin framework** (no Next.js). Equivalencias:
  - `next/font/google` → `@fontsource/poppins` (auto-hospedada, sin pedir a Google en runtime).
  - Tema de Tailwind → variables CSS en `src/css/base/tokens.css`.
  - `content/es.ts` → `src/content/es.js` (módulo ES). `src/content/index.js` elige el idioma.
- Todos los textos de la landing viven en `src/content/es.js`, agrupados por sección.
  Ningún texto se escribe directo en el HTML/JS de los componentes.
- Las palabras en color de acento se declaran en el contenido (`accent: [...]`) y las pinta
  el helper `src/js/utils/accent.js`; así la traducción no depende del marcado.
- Página de prueba del sistema: `/design-preview/`.
- Este brief **reemplaza** la paleta y la tipografía de la sección 4 de `CLAUDE.md`
  (verde `#00E5A0`, azul `#0066FF`, DM Serif Display + Inter) para el rediseño.
