/** @type {import('tailwindcss').Config} */
module.exports = {
  // Alcance de escaneo: todas las páginas del sitio.
  content: [
    './index.html',
    './nosotros.html',
    './afiliate.html',
    './portal-clientes.html',
    './aviso-de-privacidad.html',
    './terminos-y-condiciones.html',
    './src/js/**/*.js',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0b0b0e',
        'dark-card': '#121216',
        'midnight-purple': '#110e1a',
        'royal-blue': '#0A58A3',
        'vibrant-purple': '#4B1D6F',
        'cyan-glow': '#00C4CC',
        'hx-cyan': '#00E5FF',
        primary: '#00696e',
        'primary-container': '#00c4cc',
        'on-primary-container': '#003b3e',
        'surface-saas': '#F4F6F9',
        surface: '#FCF8FC',
        'pure-white': '#FFFFFF',
        'on-surface': '#1A1A24',
        'on-surface-variant': '#575768',
        'border-subtle': 'rgba(10, 88, 163, 0.12)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans Variable', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans Variable', 'Plus Jakarta Sans', 'sans-serif'],
        editorial: ['Cinzel Variable', 'Cinzel', 'serif'],
        body: ['Inter Variable', 'Inter', 'sans-serif'],
        mono: ['Space Grotesk Variable', 'Space Grotesk', 'monospace'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
