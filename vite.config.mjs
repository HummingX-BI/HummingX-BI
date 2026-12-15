import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

/**
 * Genera el HTML de las páginas desde src/content al construir (y en dev),
 * para que el texto llegue en el HTML sin esperar a JavaScript.
 */
function hxTemplates() {
  let server;
  const entry = resolve(root, 'src/templates/index.js');
  return {
    name: 'hx-templates',
    configureServer(s) {
      server = s;
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        if (!html.includes('{{hx:page:')) return html;
        const mod = server
          ? await server.ssrLoadModule('/src/templates/index.js')
          : await import(`${pathToFileURL(entry).href}?t=${Date.now()}`);
        return mod.renderPage(html);
      },
    },
    handleHotUpdate({ file, server: s }) {
      if (/[\\/]src[\\/](templates|content)[\\/]/.test(file)) {
        s.ws.send({ type: 'full-reload' });
      }
    },
  };
}

// Rutas relativas para el deploy en Vercel (base: './').
// Registramos las páginas del sitio como entradas del build.
// design-preview/ es interna (noindex): muestra el sistema de diseño.
export default defineConfig({
  base: './',
  plugins: [hxTemplates()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        socios: resolve(root, 'socios/index.html'),
        aviso: resolve(root, 'aviso-de-privacidad.html'),
        terminos: resolve(root, 'terminos-y-condiciones.html'),
        designPreview: resolve(root, 'design-preview/index.html'),
      },
    },
  },
});
