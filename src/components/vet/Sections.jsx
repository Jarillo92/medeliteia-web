import { FAQ, HOURS, SERVICES, STEPS, TEAM } from './vetData'
import { Blob, CatDrawing, ChatIcon, DogDrawing, MapDrawing, PhoneIcon, ServiceIcon, TeamSilhouette } from './illustrations'
import { BTN_CLARO, BTN_OSCURO, ExampleTag, Reveal, SectionTitle } from './ui'
import { PHONE_TEL } from '../../config'
// Foto de fondo del bloque final. Autoría: Jenn Kang (Pexels, uso libre).
// https://www.pexels.com/photo/golden-retriever-running-in-a-sunny-park-40752554/
import perroUrl from '../../assets/vet/perro.webp'

// 4. Franja de urgencias (el terracota se reserva para urgencias y el botón de cita)
export function UrgencyStrip() {
  return (
    <section aria-labelledby="urgencias-titulo" className="bg-terracota text-crema">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="urgencias-titulo" className="font-display text-[clamp(1.3rem,3.6vw+0.4rem,1.9rem)] font-semibold leading-tight text-balance">
            Urgencias · lunes a domingo de 9:00 a 21:00 <span className="whitespace-nowrap">(horario de ejemplo)</span>
          </h2>
          <p className="mt-2 text-[17px]">Fuera de horario, llama y te orientamos.</p>
        </div>
        <a href={PHONE_TEL} className={`${BTN_CLARO} shrink-0 self-start md:self-auto`}>
          <PhoneIcon /> Llamar ahora
        </a>
      </div>
    </section>
  );
}

// 6. Servicios
export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="relative overflow-x-clip bg-crema py-16 sm:py-24">
      <Blob variant={1} className="pointer-events-none absolute -right-40 top-10 h-[24rem] w-[28rem] text-salvia/60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle id="servicios-titulo" className="max-w-2xl text-bosque">Cuidamos de ellos como de uno más</SectionTitle>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 60} className="rounded-3xl bg-salvia p-6 shadow-tarjeta">
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${s.id === 'urgencias' ? 'bg-terracota text-white' : 'bg-crema text-bosque'}`}>
                <ServiceIcon id={s.id} />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-bosque">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-bosque-soft">{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 7. Cómo pedir cita
export function HowTo() {
  return (
    <section id="como-pedir-cita" aria-labelledby="pasos-titulo" className="bg-bosque py-16 text-crema sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6">
          <SectionTitle id="pasos-titulo" className="max-w-xl">Cómo pedir cita</SectionTitle>
          <div className="hidden gap-2 sm:flex">
            <DogDrawing className="h-20 w-20" />
            <CatDrawing className="h-20 w-20" />
          </div>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="rounded-3xl bg-bosque-deep p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crema font-display text-xl font-semibold text-bosque" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-salvia">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

// 8. Equipo (siluetas, sin nombres)
export function Team() {
  return (
    <section id="equipo" aria-labelledby="equipo-titulo" className="bg-crema py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <SectionTitle id="equipo-titulo" className="text-bosque">Las personas que cuidan de tu mascota</SectionTitle>
          <ExampleTag />
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {TEAM.map((t, i) => (
            <Reveal as="li" key={t.role} delay={i * 80} className="overflow-hidden rounded-3xl bg-white shadow-tarjeta">
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-square">
                <TeamSilhouette variant={t.variant} />
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <h3 className="font-display text-lg font-semibold text-bosque">{t.role}</h3>
                <ExampleTag />
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-bosque-soft">Aquí irán las fotos y nombres reales.</p>
      </div>
    </section>
  );
}

// 9. Reseñas: solo un hueco. Nada de estrellas, valoraciones ni cifras inventadas
export function Reviews() {
  return (
    <section aria-labelledby="resenas-titulo" className="bg-crema pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="resenas-titulo" className="sr-only">Reseñas</h2>
        <div className="rounded-[1.75rem] border-2 border-dashed border-bosque/40 px-6 py-12 text-center">
          <p className="font-display text-[clamp(1.25rem,3vw+0.4rem,1.75rem)] font-semibold text-bosque">Aquí irán tus reseñas reales de Google</p>
        </div>
      </div>
    </section>
  );
}

// 10. Horario y cómo llegar (sin mapa incrustado)
export function Hours() {
  return (
    <section id="horario" aria-labelledby="horario-titulo" className="bg-crema-deep py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <SectionTitle id="horario-titulo" className="text-bosque">Horario</SectionTitle>
            <ExampleTag />
          </div>
          <table className="mt-6 w-full border-collapse text-left text-[17px] text-bosque">
            <caption className="sr-only">Horario de ejemplo</caption>
            <tbody>
              {HOURS.map((h) => (
                <tr key={h.day} className="border-b border-bosque/15">
                  <th scope="row" className="py-3.5 pr-4 font-medium">{h.day}</th>
                  <td className="py-3.5 text-right font-semibold">{h.time}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="py-3.5 pr-4 font-medium text-terracota-dark">Urgencias</th>
                <td className="py-3.5 text-right font-semibold text-terracota-dark">Todos los días, 9:00 – 21:00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold text-bosque">Cómo llegar</h3>
          <p className="mt-2 text-[17px] text-bosque">Dirección de tu clínica</p>
          <div className="mt-4 h-44 overflow-hidden rounded-3xl shadow-tarjeta sm:h-52">
            <MapDrawing />
          </div>
          <button
            type="button"
            aria-disabled="true"
            title="Es una demo: aquí irá el mapa con la dirección real de tu clínica"
            onClick={(e) => e.preventDefault()}
            className="mt-4 inline-flex min-h-[3rem] cursor-not-allowed items-center justify-center rounded-full border-2 border-dashed border-bosque/50 px-6 text-[15px] font-semibold text-bosque-soft"
          >
            Cómo llegar
          </button>
          <p className="mt-2 text-sm text-bosque-soft">Demo: aquí irá el mapa con tu dirección real.</p>
        </div>
      </div>
    </section>
  );
}

// 11. Preguntas frecuentes con <details> nativo (funciona sin JavaScript)
export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="faq-titulo" className="bg-crema py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle id="faq-titulo" className="text-bosque">Preguntas frecuentes</SectionTitle>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="vet-faq group rounded-3xl bg-salvia px-5 py-1 text-bosque">
              <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[17px] font-semibold focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-bosque [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-crema text-xl leading-none transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="pb-4 pr-10 text-[16px] leading-relaxed text-bosque-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// 12. Bloque final de MedElite IA, con la foto del perro de fondo
export function FinalBlock({ name, waHref }) {
  return (
    <section id="demo" aria-labelledby="final-titulo" className="relative isolate overflow-hidden bg-bosque text-crema">
      {/* Foto a sangre: abajo en móvil (el perro queda sin texto encima) y a la derecha en escritorio */}
      <img
        src={perroUrl}
        alt=""
        aria-hidden="true"
        width="900"
        height="1350"
        loading="lazy"
        decoding="async"
        className="absolute inset-x-0 bottom-0 -z-20 h-[58%] w-full object-cover [object-position:50%_62%] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[68%] md:[object-position:50%_58%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bosque from-35% via-bosque/80 to-bosque/70 md:bg-gradient-to-r md:from-bosque md:from-40% md:via-bosque/80 md:to-bosque/70" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 pb-[22rem] pt-16 sm:px-6 sm:pt-24 md:py-28">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-salvia">MedElite IA</p>
          <h2 id="final-titulo" className="mt-3 font-display text-[clamp(1.6rem,4.6vw+0.4rem,2.5rem)] font-semibold leading-[1.15] text-balance [overflow-wrap:anywhere]">
            Esta web y este asistente son una demo preparada para {name}.
          </h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            Si te gusta, la dejamos con tus datos reales: horario, equipo, fotos, reseñas y el asistente respondiendo por tu WhatsApp.
          </p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${BTN_OSCURO} mt-7`}>
            <ChatIcon /> Hablar con Rafa por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
