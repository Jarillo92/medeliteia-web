import { useEffect, useRef, useState } from 'react'
import { PHONE_TEL } from '../../config'
import { SCENARIOS } from './chatScript'
import { PawMark, PhoneIcon } from './illustrations'
import { SectionTitle } from './ui'

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fill = (text, name) => text.replaceAll('{nombre}', name);

/**
 * Simulación de cómo contestaría el asistente por WhatsApp. Marco de móvil propio (sin logo ni arte de WhatsApp).
 * - HTML del servidor y movimiento reducido: conversación completa. Si no, se reproduce una vez al entrar en pantalla.
 * - Altura reservada desde el principio (sin saltos) y scroll automático interno.
 * - No recoge datos: no hay campos de texto, formularios ni envíos.
 */
function WhatsAppChatDemo({ name }) {
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState(SCENARIOS[0].messages.length);
  const [typing, setTyping] = useState(false);
  const [phase, setPhase] = useState('done'); // idle | playing | done
  const [playKey, setPlayKey] = useState(0); // 0 = sin reproducir todavía
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const scenario = SCENARIOS[tab];
  const messages = scenario.messages;

  // Al montar: si se permite el movimiento, vaciar el chat y esperar a que entre en pantalla
  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReduced() || !('IntersectionObserver' in window)) return undefined;
    setShown(0);
    setPhase('idle');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPlayKey((k) => (k === 0 ? 1 : k));
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Línea de tiempo de la conversación: "escribiendo…" antes de cada respuesta del asistente
  useEffect(() => {
    if (playKey === 0) return undefined;
    const timers = [];
    let t = 500;
    setShown(0);
    setTyping(false);
    setPhase('playing');
    messages.forEach((m, i) => {
      if (m.from === 'bot') {
        timers.push(setTimeout(() => setTyping(true), t));
        t += Math.min(2200, 900 + m.text.length * 7);
      } else {
        t += 650;
      }
      timers.push(setTimeout(() => { setTyping(false); setShown(i + 1); }, t));
      t += 500;
    });
    timers.push(setTimeout(() => setPhase('done'), t));
    return () => timers.forEach(clearTimeout);
  }, [playKey, messages]);

  // Scroll automático dentro del chat (no mueve la página)
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: phase === 'playing' ? 'smooth' : 'auto' });
  }, [shown, typing, phase, tab]);

  const selectTab = (i) => {
    setTab(i);
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      setShown(SCENARIOS[i].messages.length);
      setPhase('done');
      return;
    }
    setPlayKey((k) => k + 1);
  };

  return (
    <section id="asistente" aria-labelledby="asistente-titulo" className="relative overflow-x-clip bg-crema-deep py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-xl">
          <SectionTitle id="asistente-titulo" className="text-bosque">
            Tu asistente contesta por ti, a cualquier hora
          </SectionTitle>
          <p className="mt-4 text-lg leading-relaxed text-bosque-soft">
            Responde dudas, propone hueco y recuerda la cita, también de noche y en fin de semana. Mira cómo lo haría en {name}.
          </p>

          <div role="tablist" aria-label="Escenarios del chat de ejemplo" className="mt-7 inline-flex rounded-full bg-salvia p-1">
            {SCENARIOS.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                id={`tab-${s.id}`}
                aria-selected={tab === i}
                aria-controls="chat-panel"
                onClick={() => selectTab(i)}
                className={`min-h-[3rem] rounded-full px-5 text-[15px] font-semibold transition duration-150 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-bosque ${
                  tab === i ? 'bg-bosque text-crema shadow-tarjeta' : 'text-bosque hover:bg-salvia-deep'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-bosque-soft">Simulación. Precios y horarios de ejemplo.</p>
        </div>

        <div ref={rootRef} className="mx-auto w-full max-w-[340px]" id="chat-panel" role="tabpanel" aria-labelledby={`tab-${scenario.id}`}>
          {/* Marco de móvil propio. Altura fija: la conversación no empuja el resto de la página */}
          <div className="overflow-hidden rounded-[2.25rem] border-[10px] border-bosque bg-bosque shadow-suave">
            <div className="flex items-center gap-3 bg-bosque px-3 pb-3 pt-2 text-crema">
              <PawMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold leading-tight">{name}</p>
                <p className="text-xs leading-tight text-salvia">Simulación de cómo contestaría tu asistente</p>
              </div>
            </div>

            <div ref={listRef} aria-hidden="true" className="flex h-[26rem] flex-col gap-2 overflow-y-auto rounded-t-2xl bg-crema-deep px-3 py-3 sm:h-[28rem]">
              {messages.slice(0, shown).map((m, i) => (
                <div key={`${scenario.id}-${i}`} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'} ${phase === 'playing' ? 'vet-pop' : ''}`}>
                  <div className={`max-w-[86%] rounded-2xl px-3 py-2 text-[14px] leading-snug text-bosque shadow-sm [overflow-wrap:anywhere] ${m.from === 'user' ? 'rounded-br-md bg-burbuja' : 'rounded-bl-md bg-white'}`}>
                    <p>{fill(m.text, name)}</p>
                    <p className="mt-1 text-right text-[11px] text-bosque-soft">{m.time}</p>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start vet-pop">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                    <span className="vet-dot h-2 w-2 rounded-full bg-bosque-soft" />
                    <span className="vet-dot h-2 w-2 rounded-full bg-bosque-soft [animation-delay:150ms]" />
                    <span className="vet-dot h-2 w-2 rounded-full bg-bosque-soft [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Pie del teléfono, misma altura en los dos escenarios */}
            <div className="flex h-16 items-center bg-crema-deep px-3 pb-2">
              {scenario.callFooter ? (
                <a href={PHONE_TEL} className="inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-full bg-terracota text-[15px] font-semibold text-white transition duration-150 hover:bg-terracota-dark active:scale-[0.98] motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-bosque">
                  <PhoneIcon /> Llamar a urgencias
                </a>
              ) : (
                <div aria-hidden="true" className="flex h-12 w-full items-center rounded-full bg-white px-4 text-sm text-bosque-soft">
                  Escribe un mensaje
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex min-h-[3rem] items-center justify-center">
            {phase === 'done' && playKey > 0 && (
              <button
                type="button"
                onClick={() => setPlayKey((k) => k + 1)}
                className="inline-flex min-h-[3rem] items-center rounded-full px-5 text-[15px] font-semibold text-bosque underline decoration-bosque/40 underline-offset-4 transition duration-150 active:scale-[0.98] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-bosque"
              >
                Ver otra vez
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Transcripción accesible: el chat animado está oculto para lectores de pantalla */}
      <div className="sr-only">
        <h3>Transcripción de la conversación de ejemplo: {scenario.label}</h3>
        <ul>
          {messages.map((m, i) => (
            <li key={i}>
              {m.from === 'user' ? 'Cliente' : 'Asistente'} ({m.time}): {fill(m.text, name)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhatsAppChatDemo
