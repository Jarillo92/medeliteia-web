import { useState } from 'react'
import { FAQ, HOURS, REVIEWS, SERVICES, STEPS, TEAM } from './vetData'
import { ArrowIcon, ChatIcon, ClockIcon, Edge, PawMark, PhoneIcon, PinIcon, MapDrawing, QuoteMark, Seal, ServiceArt, TeamSilhouette } from './illustrations'
import { BTN_BLANCO, BTN_CITA, ExampleTag, GiantWord, Reveal, SectionTitle } from './ui'
import { PHONE_TEL } from '../../config'
// Foto de fondo del bloque final. Autoría: Jenn Kang (Pexels, uso libre).
// https://www.pexels.com/photo/golden-retriever-running-in-a-sunny-park-40752554/
import perroUrl from '../../assets/vet/perro.webp'

// 4. Tarjeta de urgencias, solapada con el borde inferior del hero (el coral se reserva para urgencias).
// El fondo del contenedor es transparente en los primeros 4 rem (sobre el hero) y arena debajo.
export function Urgency() {
  return (
    <div className="relative z-[70] -mt-16 px-4 pb-14 sm:px-6" style={{ background: 'linear-gradient(180deg, transparent 4rem, #EFEBD6 4rem)' }}>
      <Reveal kind="bounce" className="relative mx-auto max-w-6xl">
        <section aria-labelledby="urgencias-titulo" className="vet-dark rounded-3xl bg-coral px-6 pb-8 pt-14 text-white shadow-suave sm:px-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="urgencias-titulo" className="vet-h text-[clamp(1.5rem,3.2vw+0.5rem,2.3rem)]">
                Urgencias · lunes a domingo de 9:00 a 21:00 <span className="whitespace-nowrap">(horario de ejemplo)</span>
              </h2>
              <p className="mt-2 text-[17px]">Fuera de horario, llama y te orientamos.</p>
            </div>
            <a href={PHONE_TEL} className={`${BTN_BLANCO} shrink-0 self-start md:self-auto`}>
              <PhoneIcon /> Llamar ahora
            </a>
          </div>
        </section>
        {/* Sello giratorio en el centro del borde superior de la tarjeta */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <Seal id="sello-urgencias" className="h-24 w-24 shadow-suave rounded-full" />
        </div>
      </Reveal>
    </div>
  );
}

// 6. Servicios (sección petróleo, tarjetas con la parte superior en arco)
export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="vet-dark relative z-[45] bg-petroleo pb-24 pt-20 text-white sm:pt-28 lg:pt-[14vw]">
      <GiantWord dir={-1} size={15}>Servicios</GiantWord>
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle id="servicios-titulo" className="max-w-3xl">Cuidamos de ellos como de uno más</SectionTitle>
        <Reveal as="p" delay={80} className="mt-4 max-w-xl text-[18px] leading-relaxed text-arena">
          Todo lo que tu mascota puede necesitar, con trato cercano y sin prisas.
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 80}>
              <div className="vet-card vet-service group relative aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-[999px] bg-arena">
                <div className="vet-art absolute inset-x-0 top-[11%] h-[50%]">
                  <ServiceArt id={s.id} />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-petroleo via-petroleo/90 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6 pr-20">
                  <h3 className="vet-h text-[1.7rem] text-white">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-arena">{s.text}</p>
                </div>
                {/* Pestaña turquesa con flecha: al pasar el ratón gira 45° y se desliza hacia dentro */}
                <span className="vet-tab absolute bottom-0 right-0 flex h-16 w-16 items-center justify-center rounded-tl-3xl bg-turquesa text-petroleo" aria-hidden="true">
                  <ArrowIcon className="vet-tab-in h-6 w-6 -rotate-45" />
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      <Edge className="text-petroleo" />
    </section>
  );
}

// 7. Cómo pedir cita (sección blanca)
export function HowTo() {
  return (
    <section id="como-pedir-cita" aria-labelledby="pasos-titulo" className="relative z-40 bg-white pb-24 pt-24 text-texto sm:pt-32 lg:pt-[16.5vw]">
      <GiantWord dir={1} size={18} color="rgba(11,58,74,0.4)">Cita</GiantWord>
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-6">
          <SectionTitle id="pasos-titulo" className="text-petroleo">Cómo pedir cita</SectionTitle>
          <Seal id="sello-pasos" tone="petroleo" className="hidden h-28 w-28 shrink-0 sm:inline-block" />
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="rounded-3xl bg-arena p-7">
              <span className="vet-h flex h-12 w-12 items-center justify-center rounded-full bg-petroleo text-2xl text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="vet-h mt-5 text-[1.7rem] text-petroleo">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
      <Edge kind="torn" className="text-white" />
    </section>
  );
}

// 8. Equipo (siluetas, sin nombres). El borde superior rasgado es el de la sección de arriba
export function Team() {
  return (
    <section id="equipo" aria-labelledby="equipo-titulo" className="relative z-[35] bg-arena pb-24 pt-24 text-texto sm:pt-32 lg:pt-[16.5vw]">
      <GiantWord dir={-1} size={18}>Equipo</GiantWord>
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <SectionTitle id="equipo-titulo" className="text-petroleo">Las personas que cuidan de tu mascota</SectionTitle>
          <ExampleTag />
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {TEAM.map((t, i) => (
            <Reveal as="li" key={t.role} delay={i * 80}>
              <div className="vet-card vet-card-shadow vet-team isolate rounded-3xl bg-white p-3 shadow-tarjeta">
                <Reveal kind="arch" delay={i * 80 + 120} className="aspect-[4/4.4] overflow-hidden rounded-b-2xl rounded-t-[999px]">
                  <TeamSilhouette variant={t.variant} />
                </Reveal>
                <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-4">
                  <h3 className="vet-h text-[1.5rem] text-petroleo">{t.role}</h3>
                  <ExampleTag />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-[15px]">Aquí irán las fotos y nombres reales.</p>
      </div>
      <Edge className="text-arena" />
    </section>
  );
}

// 9. Reseñas de EJEMPLO (inventadas, etiquetadas como tales). Una a una, con flechas. Sin estrellas, notas, cifras, Google, premios ni el nombre de la clínica
export function Reviews() {
  const [i, setI] = useState(0);
  const go = (d) => setI((v) => (v + d + REVIEWS.length) % REVIEWS.length);
  return (
    <section aria-labelledby="resenas-titulo" className="relative z-30 bg-white pb-24 text-center">
      {/* Banda de foto con borde rasgado y comillas grandes que lo cruzan */}
      <div className="relative h-40 overflow-hidden bg-petroleo sm:h-56">
        <img src={perroUrl} alt="" aria-hidden="true" width="900" height="1350" loading="lazy" decoding="async" className="h-full w-full object-cover [object-position:50%_58%]" />
        <div className="absolute inset-0 bg-petroleo/60" aria-hidden="true" />
        <Edge kind="torn" flip className="text-white" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal kind="quote" className="absolute -top-14 left-3 sm:-top-20 sm:left-0">
          <QuoteMark outline className="h-24 w-24 sm:h-32 sm:w-32" />
        </Reveal>
        <SectionTitle id="resenas-titulo" className="pt-16 text-petroleo sm:pt-12">Lo que dicen las familias</SectionTitle>
        {/* Todas las reseñas ocupan la misma celda: la altura es la de la más larga y no hay saltos al cambiar */}
        <div className="mt-8 grid" aria-live="polite">
          {REVIEWS.map((r, n) => (
            <figure key={r.author} aria-hidden={n !== i} className={`[grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none ${n === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
              <blockquote className="mx-auto max-w-2xl text-[clamp(1.05rem,1.2vw+0.8rem,1.3rem)] leading-relaxed text-texto">{r.text}</blockquote>
              <figcaption className="mt-5">
                <span className="vet-h block text-[1.9rem] text-petroleo">{r.author}</span>
                <span className="mt-2 inline-block rounded-full bg-arena px-3 py-1 text-xs font-bold uppercase tracking-wide text-petroleo">Reseña de ejemplo</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-5">
          <button type="button" onClick={() => go(-1)} aria-label="Reseña anterior" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-petroleo text-petroleo transition-transform duration-150 active:scale-[0.96]">
            <ArrowIcon className="h-6 w-6 rotate-180" />
          </button>
          <span className="text-sm font-bold text-petroleo" aria-hidden="true">{i + 1} / {REVIEWS.length}</span>
          <button type="button" onClick={() => go(1)} aria-label="Reseña siguiente" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-petroleo text-petroleo transition-transform duration-150 active:scale-[0.96]">
            <ArrowIcon className="h-6 w-6" />
          </button>
        </div>
        <p className="mt-6 text-[15px] text-texto">Aquí irán las reseñas reales de tu clínica.</p>
      </div>
      <Edge className="text-white" />
    </section>
  );
}

// 10. Horario y contacto (sin mapa incrustado)
export function Hours({ name, custom, place }) {
  // Con ?m= hay mapa de Google (nombre de ?c= + dirección). Todo el texto va codificado y se muestra siempre como texto
  const query = encodeURIComponent([custom ? name : '', place].filter(Boolean).join(' '));
  const mapSrc = `https://www.google.com/maps?q=${query}&output=embed`;
  const routeHref = `https://www.google.com/maps/search/?api=1&query=${query}`;
  return (
    <section id="horario" aria-labelledby="horario-titulo" className="vet-dark relative z-[25] bg-petroleo px-4 pb-24 pt-20 text-white sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-arena/30 p-5 sm:p-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <Reveal className="rounded-3xl bg-white p-4 text-texto">
            <div className="h-56 overflow-hidden rounded-2xl sm:h-64">
              {place ? (
                <iframe
                  src={mapSrc}
                  title={`Mapa de Google Maps con la ubicación de ${[custom ? name : '', place].filter(Boolean).join(', ')}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full w-full border-0"
                />
              ) : (
                <MapDrawing />
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 px-1 pb-1 pt-4">
              {place ? (
                <a href={routeHref} target="_blank" rel="noopener noreferrer" className={BTN_CITA}>
                  Cómo llegar
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    aria-disabled="true"
                    title="Es una demo: aquí irá el mapa con la dirección real de tu clínica"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex min-h-[3rem] cursor-not-allowed items-center justify-center rounded-[10px] border-2 border-dashed border-petroleo/50 px-6 text-[14px] font-medium uppercase tracking-[0.08em] text-texto"
                  >
                    Cómo llegar
                  </button>
                  <p className="text-sm">Demo: aquí irá el mapa con tu dirección real.</p>
                </>
              )}
            </div>
          </Reveal>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <SectionTitle id="horario-titulo">Horario y contacto</SectionTitle>
              <ExampleTag />
            </div>
            <ul className="mt-6 space-y-5 text-[17px]">
              <Reveal as="li" className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-6 w-6 shrink-0 text-turquesa" />
                <span><span className="block text-sm font-bold uppercase tracking-wide text-dorado-claro">Dirección</span>{place || 'Dirección de tu clínica'}</span>
              </Reveal>
              <Reveal as="li" delay={80} className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-6 w-6 shrink-0 text-turquesa" />
                <span>
                  <span className="block text-sm font-bold uppercase tracking-wide text-dorado-claro">Teléfono</span>
                  Teléfono de tu clínica ·{' '}
                  <a href={PHONE_TEL} className="font-medium underline decoration-turquesa underline-offset-4">Llamar</a>
                </span>
              </Reveal>
              <Reveal as="li" delay={160} className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-6 w-6 shrink-0 text-turquesa" />
                <div className="w-full">
                  <span className="block text-sm font-bold uppercase tracking-wide text-dorado-claro">Horario</span>
                  <table className="mt-1 w-full border-collapse text-left">
                    <caption className="sr-only">Horario de ejemplo</caption>
                    <tbody>
                      {HOURS.map((h) => (
                        <tr key={h.day} className="border-b border-arena/20">
                          <th scope="row" className="py-2.5 pr-4 font-normal">{h.day}</th>
                          <td className="py-2.5 text-right font-bold">{h.time}</td>
                        </tr>
                      ))}
                      <tr>
                        <th scope="row" className="py-2.5 pr-4 font-normal text-dorado-claro">Urgencias</th>
                        <td className="py-2.5 text-right font-bold text-dorado-claro">Todos los días, 9:00 – 21:00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </ul>
          </div>
        </div>
      </div>
      <Edge className="text-petroleo" />
    </section>
  );
}

// 11. Preguntas frecuentes con <details> nativo (funciona sin JavaScript)
export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="faq-titulo" className="relative z-20 bg-white pb-24 pt-20 text-texto sm:pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle id="faq-titulo" className="text-petroleo">Preguntas frecuentes</SectionTitle>
        <div className="mt-8 space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="vet-faq group rounded-3xl bg-arena px-6 py-1 text-petroleo">
                <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-petroleo text-xl leading-none text-white transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className="pb-4 pr-10 text-[16px] leading-relaxed text-texto">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <Edge className="text-white" />
    </section>
  );
}

// 12. Bloque final de MedElite IA, con la foto del perro de fondo (parallax solo en escritorio)
export function FinalBlock({ name, waHref }) {
  return (
    <section id="demo" aria-labelledby="final-titulo" className="vet-dark relative isolate z-[15] overflow-hidden bg-petroleo text-white">
      <div className="absolute inset-x-0 bottom-0 -z-20 h-[58%] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[68%]">
        <div data-par="img" className="absolute inset-0 lg:-inset-y-[12%] lg:h-auto">
          <img
            src={perroUrl}
            alt=""
            aria-hidden="true"
            width="900"
            height="1350"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover [object-position:50%_62%] md:[object-position:50%_58%]"
          />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-petroleo from-35% via-petroleo/80 to-petroleo/70 md:bg-gradient-to-r md:from-petroleo md:from-40% md:via-petroleo/80 md:to-petroleo/70" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 pb-[22rem] pt-24 sm:px-6 sm:pt-32 md:py-36">
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.22em] text-dorado-claro">
            <PawMark className="h-6 w-6" circle={false} color="#D4BE85" /> MedElite IA
          </p>
          <Reveal as="h2" kind="title" id="final-titulo" className="vet-h mt-3 text-[clamp(1.9rem,4.6vw+0.4rem,3.2rem)] [overflow-wrap:anywhere]">
            Esta web y este asistente son una demo preparada para {name}.
          </Reveal>
          <p className="mt-4 text-[18px] leading-relaxed text-arena">
            Si te gusta, la dejamos con tus datos reales: horario, equipo, fotos, reseñas y el asistente respondiendo por tu WhatsApp.
          </p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${BTN_CITA} mt-7`}>
            <ChatIcon /> Hablar con Rafa por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
