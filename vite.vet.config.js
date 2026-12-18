import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

// Build de la landing de veterinarias, aparte del de la home y del de las demás landings:
// vet.html -> dist/vet.html + dist/assets (sin borrar lo que dejaron los otros). scripts/prerender.mjs
// lo usa como plantilla de /clinicas-veterinarias y lo borra al terminar. Tailwind con su propia config (paleta propia).
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  css: {
    postcss: {
      plugins: [tailwindcss({ config: './tailwind.vet.config.js' }), autoprefixer()],
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    rollupOptions: { input: 'vet.html' },
  },
})
