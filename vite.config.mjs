import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

// Rutas relativas para el deploy en Vercel (base: './').
// Todas las páginas del sitio registradas como entradas del build.
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        nosotros: resolve(root, 'nosotros.html'),
        afiliate: resolve(root, 'afiliate.html'),
        portalClientes: resolve(root, 'portal-clientes.html'),
        aviso: resolve(root, 'aviso-de-privacidad.html'),
        terminos: resolve(root, 'terminos-y-condiciones.html'),
      },
    },
  },
});
