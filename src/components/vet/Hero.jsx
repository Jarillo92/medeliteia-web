import { BTN_CITA, BTN_LLAMAR_CLARO } from './ui'
import { ChatIcon, Edge, PhoneIcon } from './illustrations'
import { PHONE_TEL } from '../../config'
// Foto del hero. Autoría: Rafael Scarpato (Pexels, uso libre).
// https://www.pexels.com/photo/close-up-of-a-fluffy-orange-tabby-cat-with-green-eyes-30022107/
import heroUrl from '../../assets/vet/hero.webp'

const CHIPS = ['Cita por WhatsApp', 'Recordatorios automáticos', 'Perros, gatos y más'];

// El H1 sale línea a línea desde abajo (máscara). Cada línea lleva su índice para el retraso escalonado de 80 ms
function Line({ i, children }) {
  return (
    <span className="vet-hline">
      <span className="vet-hl" style={{ '--i': i }}>{children}</span>
    </span>
  );
}

/**
 * Hero a pantalla completa con la foto del gato a sangre.
 * - Escritorio: foto en la mitad derecha (y algo más) con degradado petróleo desde la izquierda.
 * - Móvil: foto arriba (la cara del gato siempre visible, ver object-position) y el titular encima, sobre un degradado.
 * LCP: la foto lleva tamaño explícito, fetchpriority alta, sin lazy y NUNCA parte de opacity 0.
 */
function Hero({ name, waHref }) {
  const long = name.length > 28;
  const h1Size = long
    ? 'text-[clamp(1.9rem,7.4vw,2.7rem)] md:text-[clamp(2.3rem,3.7vw,3.9rem)]'
    : 'text-[clamp(2.5rem,10.4vw,3.7rem)] md:text-[clamp(3.1rem,5.2vw,5.6rem)]';
  return (
    <section id="inicio" aria-labelledby="titulo-principal" className="vet-dark relative z-[60] bg-petroleo md:flex md:min-h-[max(38rem,calc(100svh-7.5rem))] md:items-center">
      {/* Foto. Escritorio: absoluta a la derecha. El contenedor recorta y el parallax mueve el interior */}
      <div className="relative h-[58svh] min-h-[22rem] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:min-h-0 md:w-[66%]">
        <div data-par="hero" className="absolute inset-0 lg:-top-[10%] lg:bottom-auto lg:h-[112%]">
          <img
            src={heroUrl}
            alt="Gato naranja esponjoso de ojos verdes que mira a cámara"
            width="1333"
            height="2000"
            // React 18 no conoce fetchPriority (sí fetchpriority, en minúsculas)
            // eslint-disable-next-line react/no-unknown-property
            fetchpriority="high"
            decoding="async"
            className="vet-zoom h-full w-full object-cover [object-position:50%_30%] md:[object-position:50%_36%]"
          />
        </div>
        {/* Móvil: degradado vertical en la parte baja de la foto */}
        <div className="vet-grad-y vet-wipe absolute inset-0 md:hidden" aria-hidden="true" />
      </div>
      {/* Escritorio: degradado horizontal que entra de izquierda a derecha */}
      <div className="vet-grad-x vet-wipe absolute inset-0 hidden md:block" aria-hidden="true" />

      <div className="relative z-10 mx-auto -mt-24 w-full max-w-6xl px-4 pb-28 sm:px-6 md:mt-0 md:py-20">
        <div className="md:max-w-[34rem] lg:max-w-[38rem]">
          <p className="vet-fu text-[13px] font-bold uppercase tracking-[0.22em] text-dorado-claro" style={{ '--d': '0ms' }}>
            Medicina veterinaria cercana
          </p>
          <h1 id="titulo-principal" className={`vet-h mt-3 text-white [overflow-wrap:anywhere] ${h1Size}`}>
            <Line i={0}>En {name},</Line>{' '}
            <Line i={1}>tu mascota</Line>{' '}
            <Line i={2}>es de la familia</Line>
          </h1>
          <p className="vet-fu mt-5 max-w-lg text-[clamp(1.05rem,1.4vw+0.75rem,1.25rem)] leading-relaxed text-arena" style={{ '--d': '240ms' }}>
            Medicina veterinaria cercana, sin prisas, y con cita cuando la necesitas.
          </p>
          <div className="vet-fu mt-7 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ '--d': '360ms' }}>
            <div className="vet-cta flex items-center gap-3">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${BTN_CITA} flex-1 sm:flex-none`}>
                <ChatIcon /> Pedir cita por WhatsApp
              </a>
              <span className="vet-line" aria-hidden="true" />
            </div>
            <a href={PHONE_TEL} className={BTN_LLAMAR_CLARO}>
              <PhoneIcon /> Llamar
            </a>
          </div>
          <ul className="vet-fu mt-6 flex flex-wrap gap-2" style={{ '--d': '480ms' }}>
            {CHIPS.map((c) => (
              <li key={c} className="rounded-full border border-arena/40 px-4 py-2 text-[13px] font-medium text-white">
                {c}
              </li>
            ))}
          </ul>
          {/* Sin valoraciones ni estrellas inventadas: un hueco para la tuya */}
          <p className="vet-pill mt-5 inline-block rounded-full border-2 border-dashed border-arena/60 px-4 py-2 text-[13px] font-medium text-arena">
            Tu valoración de Google aparecerá aquí
          </p>
        </div>
      </div>

      {/* Borde inferior rasgado, en el color de la sección de abajo (arena) */}
      <Edge kind="torn" flip className="text-arena" />
    </section>
  );
}

export default Hero
