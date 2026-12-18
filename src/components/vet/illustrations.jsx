// Ilustraciones SVG propias de la landing de veterinarias (todas decorativas: aria-hidden). Ligeras y en línea.

const STROKE = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

// Iconos de servicios, por id (ver SERVICES en vetData.js)
export function ServiceIcon({ id, className = 'h-7 w-7' }) {
  switch (id) {
    case 'consulta':
      return (
        <svg {...STROKE} className={className}>
          <path d="M6 3v6a4 4 0 0 0 8 0V3" />
          <path d="M10 13v1.5a4.5 4.5 0 0 0 9 0V13" />
          <circle cx="19" cy="11" r="2" />
        </svg>
      );
    case 'cirugia':
      return (
        <svg {...STROKE} className={className}>
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          <path d="M12 9.5v5M9.5 12h5" />
        </svg>
      );
    case 'analisis':
      return (
        <svg {...STROKE} className={className}>
          <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
          <path d="M8 15h8" />
        </svg>
      );
    case 'dental':
      return (
        <svg {...STROKE} className={className}>
          <path d="M7 4c-2 0-3.5 1.6-3.5 4 0 2.5 1.5 3.7 2 6 .5 2.5.8 6 2.5 6 1.4 0 1.2-3.5 2.5-3.5s1.1 3.5 2.5 3.5c1.7 0 2-3.5 2.5-6 .5-2.3 2-3.5 2-6 0-2.4-1.5-4-3.5-4-1.5 0-2.2.9-3.5.9S8.5 4 7 4z" />
        </svg>
      );
    case 'gatos':
      return (
        <svg {...STROKE} className={className}>
          <path d="M5 9V4l4 3h6l4-3v5a7 7 0 0 1-14 0z" />
          <path d="M9.5 11.5h.01M14.5 11.5h.01M11 14.5l1 1 1-1" />
        </svg>
      );
    default:
      return (
        <svg {...STROKE} className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
}

function Icon({ children, className = 'h-5 w-5' }) {
  return (
    <svg {...STROKE} strokeWidth={2} className={className}>
      {children}
    </svg>
  );
}
export const ChatIcon = (p) => <Icon {...p}><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" /><path d="M8.5 11h7M8.5 14h4" /></Icon>;
export const PhoneIcon = (p) => <Icon {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icon>;
export const PinIcon = (p) => <Icon {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Icon>;
export const ClockIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
export const ArrowIcon = (p) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const MenuIcon = (p) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
export const CloseIcon = (p) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>;

// Huella: marca de la cabecera y de los sellos
export function PawMark({ className = 'h-7 w-7', circle = true, color = '#fff', bg = '#0B3A4A' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {circle && <circle cx="16" cy="16" r="16" fill={bg} />}
      <g fill={color}>
        <ellipse cx="16" cy="20.5" rx="5" ry="4" />
        <circle cx="9.5" cy="15" r="2.2" />
        <circle cx="13.2" cy="10.6" r="2.2" />
        <circle cx="18.8" cy="10.6" r="2.2" />
        <circle cx="22.5" cy="15" r="2.2" />
      </g>
    </svg>
  );
}

// Sello circular con texto en círculo (textPath) y una huella en medio. Gira en continuo (CSS) y frena al pasar el ratón
export function Seal({ id, className = 'h-24 w-24', tone = 'arena' }) {
  const bg = tone === 'arena' ? '#EFEBD6' : '#0B3A4A';
  const fg = tone === 'arena' ? '#0B3A4A' : '#EFEBD6';
  return (
    <span className={`vet-seal ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="vet-seal-ring h-full w-full font-sans" focusable="false">
        <defs>
          <path id={id} d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill={bg} />
        <circle cx="50" cy="50" r="23" fill="none" stroke={fg} strokeOpacity="0.25" />
        <text fontSize="9.2" fontWeight="700" fill={fg}>
          <textPath href={`#${id}`} textLength="220" lengthAdjust="spacing">CITA POR WHATSAPP · SIN LLAMADAS ·</textPath>
        </text>
      </svg>
      <PawMark className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2" circle={false} color={fg} />
    </span>
  );
}

// Siluetas de mascotas (petróleo sobre arena)
export function DogSilhouette({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <g fill="#0B3A4A">
        <ellipse cx="62" cy="112" rx="30" ry="32" />
        <rect x="40" y="118" width="12" height="30" rx="6" />
        <rect x="68" y="118" width="12" height="30" rx="6" />
        <path d="M88 124c18-4 24-24 16-40" fill="none" stroke="#0B3A4A" strokeWidth="9" strokeLinecap="round" />
        <rect x="38" y="30" width="50" height="52" rx="25" />
        <ellipse cx="38" cy="52" rx="10" ry="20" transform="rotate(14 38 52)" />
        <ellipse cx="88" cy="52" rx="10" ry="20" transform="rotate(-14 88 52)" />
        <ellipse cx="63" cy="72" rx="17" ry="13" />
      </g>
      <circle cx="53" cy="55" r="3.4" fill="#EFEBD6" />
      <circle cx="73" cy="55" r="3.4" fill="#EFEBD6" />
      <ellipse cx="63" cy="67" rx="5" ry="3.6" fill="#EFEBD6" />
    </svg>
  );
}

export function CatSilhouette({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <g fill="#0B3A4A">
        <ellipse cx="58" cy="112" rx="28" ry="34" />
        <rect x="42" y="120" width="11" height="28" rx="5.5" />
        <rect x="64" y="120" width="11" height="28" rx="5.5" />
        <path d="M84 134c26 2 30-30 10-44" fill="none" stroke="#0B3A4A" strokeWidth="9" strokeLinecap="round" />
        <circle cx="58" cy="58" r="25" />
        <path d="M37 46l-3-26 22 16zM79 46l3-26-22 16z" />
      </g>
      <ellipse cx="49" cy="58" rx="3.2" ry="4.4" fill="#26D0E3" />
      <ellipse cx="67" cy="58" rx="3.2" ry="4.4" fill="#26D0E3" />
      <path d="M55 68h6l-3 3z" fill="#EFEBD6" />
    </svg>
  );
}

// Ilustración de cada tarjeta de servicio: mascota + icono propio del servicio, sobre arena
const ART = {
  consulta: ['dog', '#26D0E3'],
  cirugia: ['cat', '#26D0E3'],
  analisis: ['dog', '#26D0E3'],
  dental: ['dog', '#26D0E3'],
  gatos: ['cat', '#26D0E3'],
  urgencias: ['cat', '#C8452E'],
};
export function ServiceArt({ id }) {
  const [pet, badge] = ART[id] || ART.consulta;
  return (
    <div className="relative mx-auto h-full w-[58%]" aria-hidden="true">
      {pet === 'dog' ? <DogSilhouette className="h-full w-full" /> : <CatSilhouette className="h-full w-full" />}
      <span className="absolute -right-3 top-[8%] flex h-12 w-12 items-center justify-center rounded-full text-white shadow-tarjeta" style={{ background: badge, color: badge === '#26D0E3' ? '#0B3A4A' : '#fff' }}>
        <ServiceIcon id={id} className="h-6 w-6" />
      </span>
    </div>
  );
}

// Siluetas del equipo (sin rostro, sin nombres). variant: 0 titular, 1 veterinario, 2 auxiliar
export function TeamSilhouette({ variant = 0 }) {
  const skin = ['#C9A58B', '#B88C6E', '#D6B49A'][variant];
  const hair = ['#3A2A22', '#2B2420', '#6B4A33'][variant];
  return (
    <svg className="h-full w-full" viewBox="0 0 160 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <rect width="160" height="160" fill="#EFEBD6" />
      <circle cx="128" cy="40" r="34" fill="#DCD6B8" />
      <path d="M20 160c2-34 26-52 60-52s58 18 60 52z" fill="#fff" />
      <path d="M66 108l14 22 14-22" fill="none" stroke="#0B3A4A" strokeWidth="3" strokeLinejoin="round" />
      {variant !== 2 && <path d="M58 122c0 14 10 18 22 18" fill="none" stroke="#26D0E3" strokeWidth="3" strokeLinecap="round" />}
      <rect x="70" y="92" width="20" height="18" rx="8" fill={skin} />
      <ellipse cx="80" cy="72" rx="23" ry="26" fill={skin} />
      {variant === 0 && <path d="M56 70c-4-26 14-36 28-34 16 2 24 16 20 34-6-12-14-18-26-18-10 0-18 6-22 18z" fill={hair} />}
      {variant === 1 && <path d="M57 66c0-20 12-30 24-30s23 10 23 30c-4-10-10-14-23-14s-19 4-24 14z" fill={hair} />}
      {variant === 2 && <path d="M56 68c-2-24 12-34 26-33 14 1 24 14 20 33-4-8-8-14-24-14-8 0-16 4-22 14z" fill={hair} />}
    </svg>
  );
}

// Plano de barrio abstracto (sin mapa real) con un marcador
export function MapDrawing() {
  return (
    <svg className="h-full w-full" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="260" fill="#EFEBD6" />
      <path d="M-10 200c80-30 140-10 210-50s120-70 210-60" fill="none" stroke="#fff" strokeWidth="22" />
      <path d="M90-10c-10 70 30 110 10 190s-30 80-40 100" fill="none" stroke="#fff" strokeWidth="16" />
      <path d="M280-10c10 60-20 90 10 150s50 90 40 130" fill="none" stroke="#fff" strokeWidth="14" />
      <rect x="120" y="60" width="62" height="44" rx="10" fill="#DCD6B8" />
      <rect x="310" y="170" width="60" height="50" rx="10" fill="#DCD6B8" />
      <rect x="20" y="90" width="46" height="60" rx="10" fill="#DCD6B8" />
      <circle cx="200" cy="130" r="30" fill="#26D0E3" opacity="0.25" />
      <path d="M200 156s-18-18-18-32a18 18 0 0 1 36 0c0 14-18 32-18 32z" fill="#0B3A4A" />
      <circle cx="200" cy="124" r="6.5" fill="#26D0E3" />
    </svg>
  );
}

// Bordes entre secciones. Se dibujan con el color de la sección de arriba (className="text-...") y cuelgan sobre la siguiente
// (absolute top-full), así la de arriba parece deslizarse sobre la de abajo sin tocar el layout. flip = borde que sube desde abajo.
const TORN = 'M0 0H1200V14L1170 24 1140 12 1105 26 1070 15 1030 27 990 13 950 25 915 14 870 28 830 16 790 26 750 12 705 24 665 14 620 27 580 15 540 26 500 13 455 25 415 15 375 28 335 14 290 26 250 13 210 25 170 15 125 27 85 14 40 24 0 13Z';
const WAVE = 'M0 0H1200V16C1100 36 1000 36 900 22S700 4 600 14 400 38 300 28 100 6 0 20Z';
export function Edge({ kind = 'wave', flip = false, className = '' }) {
  const pos = flip ? 'absolute inset-x-0 bottom-0 rotate-180' : 'absolute inset-x-0 top-full';
  return (
    <svg className={`${pos} block h-7 w-full fill-current sm:h-9 ${className}`} viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={kind === 'torn' ? TORN : WAVE} />
    </svg>
  );
}

// Comillas grandes doradas (reseñas)
export function QuoteMark({ className = 'h-20 w-20', outline = false }) {
  const d = 'M9.6 4C5.1 5.4 2 9.6 2 14.7V21h8.6v-8.4H6.4c.1-2.9 1.6-5 4.2-6.4L9.6 4zm11.4 0c-4.5 1.4-7.6 5.6-7.6 10.7V21H22v-8.4h-4.2c.1-2.9 1.6-5 4.2-6.4L21 4z';
  return (
    <svg className={className} viewBox="0 0 26 25" aria-hidden="true" focusable="false">
      {/* outline: copia solo con contorno desplazada, como en la referencia */}
      {outline && <path d={d} transform="translate(2 2)" fill="none" stroke="#0B3A4A" strokeWidth="0.6" />}
      <path d={d} fill="#9C8650" />
    </svg>
  );
}
