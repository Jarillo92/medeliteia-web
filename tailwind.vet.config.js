/** Tailwind de la landing de veterinarias (/clinicas-veterinarias): paleta petróleo, turquesa y arena. Build aparte (vite.vet.config.js). */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./vet.html', './src/components/vet/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Fondos oscuros y titulares sobre claro. deep = pie. Blanco sobre petróleo 12,2:1
        petroleo: { DEFAULT: '#0B3A4A', deep: '#082C39' },
        // Botón principal: texto petróleo sobre turquesa 6,5:1. También como texto sobre petróleo (6,5:1)
        turquesa: '#26D0E3',
        // Secciones y tarjetas suaves. Texto petróleo sobre arena 10,2:1; texto #3F4647 sobre arena 8,0:1
        arena: '#EFEBD6',
        // #9C8650 solo en detalles sin texto (comillas, trazos). claro = texto sobre petróleo (6,7:1); ink = texto sobre blanco/arena (≥5,2:1)
        dorado: { DEFAULT: '#9C8650', claro: '#D4BE85', ink: '#6F5F32' },
        // Texto de párrafo sobre blanco (9,6:1) y arena (8,0:1)
        texto: '#3F4647',
        // SOLO urgencias. Texto blanco sobre coral 4,8:1
        coral: '#C8452E',
        burbuja: '#BDF0F6',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        sans: ['Roboto', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 22px 44px -24px rgba(11, 58, 74, 0.45)',
        tarjeta: '0 12px 30px -18px rgba(11, 58, 74, 0.4)',
      },
    },
  },
  plugins: [],
};
