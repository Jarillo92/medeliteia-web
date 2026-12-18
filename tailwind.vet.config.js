/** Tailwind de la landing de veterinarias (/clinicas-veterinarias): paleta "clínica boutique cálida". Build aparte (vite.vet.config.js). */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./vet.html', './src/components/vet/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crema: { DEFAULT: '#FBF7F0', deep: '#F3ECDF' },
        // Texto y bloques oscuros. soft = texto secundario (≥7:1 sobre crema, ≥5,9:1 sobre salvia)
        bosque: { DEFAULT: '#1F3D36', soft: '#3F5A52', deep: '#17302A' },
        salvia: { DEFAULT: '#DDE7DF', deep: '#C6D6CA' },
        // SOLO urgencias y botón de cita. Blanco/crema sobre él ≥4,8:1; dark = texto terracota sobre crema (6,5:1)
        terracota: { DEFAULT: '#B84A31', dark: '#9A3A24' },
        burbuja: '#DCEBD6',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 18px 40px -22px rgba(31, 61, 54, 0.35)',
        tarjeta: '0 10px 30px -18px rgba(31, 61, 54, 0.3)',
      },
    },
  },
  plugins: [],
};
