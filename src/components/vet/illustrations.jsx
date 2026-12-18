// Ilustraciones SVG propias de la landing de veterinarias (todas decorativas: aria-hidden)

const ICON_PROPS = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

// Iconos de servicios, por id (ver SERVICES en vetData.js)
export function ServiceIcon({ id }) {
  switch (id) {
    case 'consulta':
      return (
        <svg {...ICON_PROPS}>
          <path d="M6 3v6a4 4 0 0 0 8 0V3" />
          <path d="M10 13v1.5a4.5 4.5 0 0 0 9 0V13" />
          <circle cx="19" cy="11" r="2" />
        </svg>
      );
    case 'cirugia':
      return (
        <svg {...ICON_PROPS}>
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          <path d="M12 9.5v5M9.5 12h5" />
        </svg>
      );
    case 'analisis':
      return (
        <svg {...ICON_PROPS}>
          <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
          <path d="M8 15h8" />
        </svg>
      );
    case 'dental':
      return (
        <svg {...ICON_PROPS}>
          <path d="M7 4c-2 0-3.5 1.6-3.5 4 0 2.5 1.5 3.7 2 6 .5 2.5.8 6 2.5 6 1.4 0 1.2-3.5 2.5-3.5s1.1 3.5 2.5 3.5c1.7 0 2-3.5 2.5-6 .5-2.3 2-3.5 2-6 0-2.4-1.5-4-3.5-4-1.5 0-2.2.9-3.5.9S8.5 4 7 4z" />
        </svg>
      );
    case 'gatos':
      return (
        <svg {...ICON_PROPS}>
          <path d="M5 9V4l4 3h6l4-3v5a7 7 0 0 1-14 0z" />
          <path d="M9.5 11.5h.01M14.5 11.5h.01M11 14.5l1 1 1-1" />
        </svg>
      );
    default:
      return (
        <svg {...ICON_PROPS}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
}

// Burbuja de chat genérica para los botones (no es el logo de ninguna app)
export function ChatIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </svg>
  );
}

export function PhoneIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

// Huella: marca de la cabecera
export function PawMark({ className = 'h-7 w-7' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="16" fill="#1F3D36" />
      <g fill="#FBF7F0">
        <ellipse cx="16" cy="20.5" rx="5" ry="4" />
        <circle cx="9.5" cy="15" r="2.2" />
        <circle cx="13.2" cy="10.6" r="2.2" />
        <circle cx="18.8" cy="10.6" r="2.2" />
        <circle cx="22.5" cy="15" r="2.2" />
      </g>
    </svg>
  );
}

// Perro estilizado (orejas caídas, hocico claro)
export function DogDrawing({ className = 'h-24 w-24' }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="56" fill="#DDE7DF" />
      <path d="M28 44c-8 4-12 22-6 36 3 6 10 5 12-2 3-10 3-22 0-34z" fill="#1F3D36" />
      <path d="M92 44c8 4 12 22 6 36-3 6-10 5-12-2-3-10-3-22 0-34z" fill="#1F3D36" />
      <rect x="30" y="26" width="60" height="62" rx="30" fill="#E7B07A" />
      <ellipse cx="60" cy="70" rx="19" ry="15" fill="#FBF7F0" />
      <circle cx="48" cy="55" r="3.6" fill="#1F3D36" />
      <circle cx="72" cy="55" r="3.6" fill="#1F3D36" />
      <path d="M54 65h12l-6 7z" fill="#1F3D36" />
      <path d="M60 72v5M54 79c2 2 4 2 6 0 2 2 4 2 6 0" fill="none" stroke="#1F3D36" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Gato estilizado (orejas en punta, bigotes)
export function CatDrawing({ className = 'h-24 w-24' }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="56" fill="#DDE7DF" />
      <path d="M26 24l22 14-18 26z" fill="#C9763F" />
      <path d="M94 24L72 38l18 26z" fill="#C9763F" />
      <ellipse cx="60" cy="66" rx="34" ry="30" fill="#E8A261" />
      <path d="M50 40c0 7 2 11 4 14M60 38v14M70 40c0 7-2 11-4 14" fill="none" stroke="#C9763F" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="47" cy="63" rx="4.5" ry="5.5" fill="#6E9A6B" />
      <ellipse cx="73" cy="63" rx="4.5" ry="5.5" fill="#6E9A6B" />
      <ellipse cx="47" cy="63" rx="1.5" ry="4.2" fill="#1F3D36" />
      <ellipse cx="73" cy="63" rx="1.5" ry="4.2" fill="#1F3D36" />
      <path d="M56 74h8l-4 4z" fill="#B84A31" />
      <path d="M60 78v3M54 83c2 1.6 4 1.6 6 0 2 1.6 4 1.6 6 0" fill="none" stroke="#1F3D36" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 72l-14-3M30 77l-14 3M90 72l14-3M90 77l14 3" stroke="#FBF7F0" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Siluetas del equipo (sin rostro, sin nombres). variant: 0 titular, 1 veterinario, 2 auxiliar
export function TeamSilhouette({ variant = 0 }) {
  const skin = ['#C9A58B', '#B88C6E', '#D6B49A'][variant];
  const hair = ['#3A2A22', '#2B2420', '#6B4A33'][variant];
  return (
    <svg className="h-full w-full" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <rect width="160" height="160" fill="#DDE7DF" />
      <circle cx="132" cy="34" r="34" fill="#C6D6CA" />
      <path d="M20 160c2-34 26-52 60-52s58 18 60 52z" fill="#FBF7F0" />
      <path d="M66 108l14 22 14-22" fill="none" stroke="#1F3D36" strokeWidth="3" strokeLinejoin="round" />
      {variant !== 2 && <path d="M58 122c0 14 10 18 22 18" fill="none" stroke="#1F3D36" strokeWidth="3" strokeLinecap="round" />}
      <rect x="70" y="92" width="20" height="18" rx="8" fill={skin} />
      <ellipse cx="80" cy="72" rx="23" ry="26" fill={skin} />
      {variant === 0 && <path d="M56 70c-4-26 14-36 28-34 16 2 24 16 20 34-6-12-14-18-26-18-10 0-18 6-22 18z" fill={hair} />}
      {variant === 1 && <path d="M57 66c0-20 12-30 24-30s23 10 23 30c-4-10-10-14-23-14s-19 4-24 14z" fill={hair} />}
      {variant === 2 && <path d="M56 68c-2-24 12-34 26-33 14 1 24 14 20 33-4-8-8-14-24-14-8 0-16 4-22 14z" fill={hair} />}
    </svg>
  );
}

// Blob orgánico suave en salvia para fondos
export function Blob({ className = '', variant = 0 }) {
  const paths = [
    'M421 66c61 52 63 150 22 214s-124 90-208 85S51 310 53 227 117 60 214 28s146-14 207 38z',
    'M395 92c47 63 54 143 11 208s-130 107-205 83S58 306 52 221 106 63 197 38s151-9 198 54z',
  ];
  return (
    <svg className={className} viewBox="0 0 480 400" aria-hidden="true" focusable="false">
      <path d={paths[variant]} fill="currentColor" />
    </svg>
  );
}

// Plano de barrio abstracto (sin mapa real) con un marcador
export function MapDrawing() {
  return (
    <svg className="h-full w-full" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="260" fill="#E9F0EA" />
      <path d="M-10 200c80-30 140-10 210-50s120-70 210-60" fill="none" stroke="#FBF7F0" strokeWidth="22" />
      <path d="M90-10c-10 70 30 110 10 190s-30 80-40 100" fill="none" stroke="#FBF7F0" strokeWidth="16" />
      <path d="M280-10c10 60-20 90 10 150s50 90 40 130" fill="none" stroke="#FBF7F0" strokeWidth="14" />
      <rect x="120" y="60" width="62" height="44" rx="10" fill="#C6D6CA" />
      <rect x="310" y="170" width="60" height="50" rx="10" fill="#C6D6CA" />
      <rect x="20" y="90" width="46" height="60" rx="10" fill="#C6D6CA" />
      <circle cx="200" cy="130" r="30" fill="#B84A31" opacity="0.14" />
      <path d="M200 156s-18-18-18-32a18 18 0 0 1 36 0c0 14-18 32-18 32z" fill="#B84A31" />
      <circle cx="200" cy="124" r="6.5" fill="#FBF7F0" />
    </svg>
  );
}
