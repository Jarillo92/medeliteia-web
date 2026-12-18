import { BTN_CITA, BTN_LLAMAR } from './ui'
import { Blob, ChatIcon, PhoneIcon } from './illustrations'
import { PHONE_TEL } from '../../config'
// Foto del hero. Autoría: Rafael Scarpato (Pexels, uso libre).
// https://www.pexels.com/photo/close-up-of-a-fluffy-orange-tabby-cat-with-green-eyes-30022107/
import heroUrl from '../../assets/vet/hero.webp'

const CHIPS = ['Cita por WhatsApp', 'Recordatorios automáticos', 'Perros, gatos y más'];

// 3. Hero: H1, subtítulo, botones, tres chips y la foto del gato en arco
function Hero({ name, waHref }) {
  return (
    <section id="inicio" aria-labelledby="titulo-principal" className="relative overflow-x-clip bg-crema">
      <Blob className="pointer-events-none absolute -left-48 -top-24 h-[26rem] w-[30rem] text-salvia/70" />
      <Blob variant={1} className="pointer-events-none absolute -right-52 bottom-0 h-[28rem] w-[32rem] text-salvia/60" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 md:grid-cols-[1.15fr_0.85fr] md:gap-8 lg:gap-14">
        <div>
          <h1 id="titulo-principal" className="font-display text-[clamp(2rem,7.2vw+0.4rem,3.9rem)] font-semibold leading-[1.06] tracking-tight text-bosque text-balance [overflow-wrap:anywhere]">
            En {name}, tu mascota es de la familia
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(1.05rem,1.6vw+0.7rem,1.3rem)] leading-relaxed text-bosque-soft">
            Medicina veterinaria cercana, sin prisas, y con cita cuando la necesitas.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={BTN_CITA}>
              <ChatIcon /> Pedir cita por WhatsApp
            </a>
            <a href={PHONE_TEL} className={BTN_LLAMAR}>
              <PhoneIcon /> Llamar
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <li key={c} className="rounded-full bg-salvia px-4 py-2 text-[14px] font-semibold text-bosque">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-[min(74vw,330px)] md:w-full md:max-w-[380px] md:justify-self-end">
          <div className="absolute -inset-3 -z-0 rounded-t-[999px] rounded-b-[2rem] bg-salvia" aria-hidden="true" />
          {/* LCP: tamaño explícito, sin lazy load y con prioridad alta */}
          <img
            src={heroUrl}
            alt="Gato naranja esponjoso de ojos verdes que mira a cámara"
            width="800"
            height="1200"
            // React 18 no conoce fetchPriority (sí fetchpriority, en minúsculas)
            // eslint-disable-next-line react/no-unknown-property
            fetchpriority="high"
            decoding="async"
            className="relative block h-auto w-full rounded-t-[999px] rounded-b-[1.75rem] object-cover shadow-suave"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero
