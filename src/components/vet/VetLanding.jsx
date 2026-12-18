import { useEffect } from 'react'
import { LEGAL_LINKS, PHONE_TEL, WHATSAPP_URL } from '../../config'
import Hero from './Hero'
import WhatsAppChatDemo from './WhatsAppChatDemo'
import { Faq, FinalBlock, Hours, HowTo, Reviews, Services, Team, UrgencyStrip } from './Sections'
import { ChatIcon, PawMark, PhoneIcon } from './illustrations'
import { BTN_CITA, BTN_LLAMAR } from './ui'
import { buildWaHref, useClinicName } from './useClinicName'

// 1. Banner de demo: estático, no se puede cerrar
function DemoBanner() {
  return (
    <div role="note" className="bg-bosque px-4 py-3 text-center text-[14px] leading-snug text-crema sm:text-[15px]">
      <p className="mx-auto max-w-4xl text-balance">
        <strong className="font-semibold">Ejemplo con datos inventados.</strong> Solo el nombre es tuyo; horarios, precios, equipo y teléfono son de muestra. Los botones de cita y llamada te ponen en contacto con MedElite IA.
      </p>
    </div>
  );
}

// 2. Cabecera fija (sticky, para que no tape el banner al cargar). En móvil solo el nombre: las acciones van en la barra inferior
function VetHeader({ name, waHref }) {
  return (
    <header className="sticky top-0 z-40 border-b border-bosque/10 bg-crema/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-bosque">
          <PawMark className="h-8 w-8 shrink-0" />
          <span className="truncate font-display text-lg font-semibold text-bosque">{name}</span>
        </a>
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a href={PHONE_TEL} className={BTN_LLAMAR}>
            <PhoneIcon /> Llamar
          </a>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className={BTN_CITA}>
            <ChatIcon /> Pedir cita
          </a>
        </div>
      </div>
    </header>
  );
}

// Barra fija inferior en móvil, con el área segura del iPhone
function MobileBar({ waHref }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bosque/10 bg-crema/95 px-3 pt-3 backdrop-blur-sm pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${BTN_CITA} flex-1 px-4`}>
          <ChatIcon /> Pedir cita por WhatsApp
        </a>
        <a href={PHONE_TEL} className={`${BTN_LLAMAR} px-5`}>
          Llamar
        </a>
      </div>
    </div>
  );
}

// 13. Pie con aviso de demo y enlaces legales de la web
function VetFooter() {
  return (
    <footer className="bg-bosque-deep px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-10 text-salvia md:pb-10">
      <div className="mx-auto max-w-6xl">
        <p className="flex flex-wrap items-center gap-2 text-[15px] leading-relaxed">
          <span className="rounded-full bg-salvia px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-bosque">Ejemplo</span>
          Demo preparada por MedElite IA con datos inventados. No es la web de ninguna clínica real.
        </p>
        <nav aria-label="Textos legales" className="mt-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-[2.75rem] items-center underline decoration-salvia/40 underline-offset-4 hover:text-crema focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-crema">
                  {l.name}
                </a>
              </li>
            ))}
            <li>
              <a href="/" className="inline-flex min-h-[2.75rem] items-center underline decoration-salvia/40 underline-offset-4 hover:text-crema focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-crema">
                medeliteia.com
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

/**
 * Landing de veterinarias (/clinicas-veterinarias): web de muestra de una clínica ficticia con el nombre de ?c=.
 * Se prerenderiza en el build y se hidrata en el navegador. Entrada propia (vet.html): no comparte bundle con las demás landings.
 */
function VetLanding() {
  const { name, custom } = useClinicName();
  const waHref = buildWaHref(WHATSAPP_URL, name, custom);

  // Title de la pestaña con el nombre (el HTML prerenderizado lleva el genérico)
  useEffect(() => {
    document.title = `${name} · Clínica veterinaria (demo) | MedElite IA`;
  }, [name]);

  return (
    <div className="min-h-screen bg-crema font-sans text-bosque antialiased">
      <DemoBanner />
      <VetHeader name={name} waHref={waHref} />
      <main>
        <Hero name={name} waHref={waHref} />
        <UrgencyStrip />
        <WhatsAppChatDemo name={name} />
        <Services />
        <HowTo />
        <Team />
        <Reviews />
        <Hours />
        <Faq />
        <FinalBlock name={name} waHref={waHref} />
      </main>
      <VetFooter />
      <MobileBar waHref={waHref} />
    </div>
  );
}

export default VetLanding
