import { useEffect, useState } from 'react'
import { LEGAL_LINKS, PHONE_TEL, WHATSAPP_URL } from '../../config'
import Hero from './Hero'
import WhatsAppChatDemo from './WhatsAppChatDemo'
import { Faq, FinalBlock, Hours, HowTo, Reviews, Services, Team, Urgency } from './Sections'
import { ChatIcon, CloseIcon, MenuIcon, PawMark, PhoneIcon } from './illustrations'
import { BTN_CITA, BTN_LLAMAR } from './ui'
import { useMotion } from './useMotion'
import { buildWaHref, useClinicName } from './useClinicName'

const NAV = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Horario', href: '#horario' },
  { label: 'Preguntas', href: '#preguntas' },
];

// 1. Franja de demo: delgada, estática, no se puede cerrar. Dos huellitas con un pequeño paso al cargar (una vez)
function DemoBanner() {
  return (
    <div role="note" className="vet-dark relative z-[110] flex items-center justify-center gap-3 bg-petroleo px-4 py-2 text-center text-[13px] leading-snug text-arena sm:text-[14px]">
      <PawMark className="vet-paw h-4 w-4 shrink-0" circle={false} color="#D4BE85" />
      <p className="max-w-4xl text-balance">
        <strong className="font-bold text-white">Ejemplo con datos inventados.</strong> Solo el nombre es tuyo; horarios, precios, equipo y teléfono son de muestra. Los botones de cita y llamada te ponen en contacto con MedElite IA.
      </p>
      <PawMark className="vet-paw vet-paw-2 h-4 w-4 shrink-0" circle={false} color="#D4BE85" />
    </div>
  );
}

// 2. Cabecera blanca fija (sticky, para no tapar la franja al cargar). Se encoge tras 40 px (useMotion).
// Altura fija: lo que se encoge es la barra (transform), así el contenido de debajo no se mueve.
function VetHeader({ name, waHref }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header data-header="" className="vet-header sticky top-0 z-[100] h-[4.5rem]">
      <div className="vet-hbg absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-white shadow-sm" />
        <div className="vet-hshadow absolute inset-0 bg-white shadow-[0_14px_30px_-14px_rgba(11,58,74,0.45)]" />
      </div>
      <div className="vet-hin relative mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <PawMark className="h-9 w-9 shrink-0" />
          <span className="truncate text-[17px] font-bold text-petroleo">{name}</span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="vet-link py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-petroleo">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a href={PHONE_TEL} className={BTN_LLAMAR}>
            <PhoneIcon /> Llamar
          </a>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className={BTN_CITA}>
            <ChatIcon /> Pedir cita
          </a>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] text-petroleo active:scale-[0.98] lg:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Menú" className="absolute inset-x-0 top-full border-t border-petroleo/10 bg-white px-4 pb-4 pt-2 shadow-suave lg:hidden">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="flex min-h-[3rem] items-center text-[14px] font-bold uppercase tracking-[0.14em] text-petroleo">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

// Barra fija inferior en móvil, con el área segura del iPhone
function MobileBar({ waHref }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] border-t border-petroleo/10 bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${BTN_CITA} flex-1 px-3 text-[13px]`}>
          <ChatIcon /> Pedir cita por WhatsApp
        </a>
        <a href={PHONE_TEL} className={`${BTN_LLAMAR} px-5`}>
          Llamar
        </a>
      </div>
    </div>
  );
}

// Botón redondo flotante (escritorio): aparece a los 3 s con rebote, la burbuja se abre con pop y un anillo pulsa cada 8 s
function WhatsAppFab({ waHref }) {
  return (
    <div className="vet-fab pointer-events-none fixed bottom-6 right-6 z-[100] hidden items-center gap-3 lg:flex">
      <span className="vet-fab-bubble pointer-events-auto rounded-2xl bg-white px-4 py-2.5 text-[13px] font-bold text-petroleo shadow-suave">
        Pulsa para pedir cita por WhatsApp
      </span>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir cita por WhatsApp"
        className="vet-btn vet-btn-primary pointer-events-auto !h-16 !w-16 !min-h-0 !rounded-full !p-0"
      >
        <span className="vet-fab-ring" aria-hidden="true" />
        <ChatIcon className="h-7 w-7" />
      </a>
    </div>
  );
}

// 13. Pie con aviso de demo y enlaces legales de la web
function VetFooter() {
  const link = 'inline-flex min-h-[2.75rem] items-center underline decoration-arena/40 underline-offset-4 hover:text-white';
  return (
    <footer className="vet-dark relative z-10 bg-petroleo-deep px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-12 text-arena lg:pb-12">
      <div className="mx-auto max-w-6xl">
        <p className="flex flex-wrap items-center gap-2 text-[15px] leading-relaxed">
          <span className="rounded-full bg-arena px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-petroleo">Ejemplo</span>
          Demo preparada por MedElite IA con datos inventados. No es la web de ninguna clínica real.
        </p>
        <nav aria-label="Textos legales" className="mt-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>{l.name}</a>
              </li>
            ))}
            <li>
              <a href="/" className={link}>medeliteia.com</a>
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
  const { name, custom, place } = useClinicName();
  const waHref = buildWaHref(WHATSAPP_URL, name, custom);
  useMotion();

  // Title de la pestaña con el nombre (el HTML prerenderizado lleva el genérico)
  useEffect(() => {
    document.title = `${name} · Clínica veterinaria (demo) | MedElite IA`;
  }, [name]);

  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-texto antialiased">
      <DemoBanner />
      <VetHeader name={name} waHref={waHref} />
      <main>
        <Hero name={name} waHref={waHref} />
        <Urgency />
        <WhatsAppChatDemo name={name} />
        <Services />
        <HowTo />
        <Team />
        <Reviews />
        <Hours name={name} custom={custom} place={place} />
        <Faq />
        <FinalBlock name={name} waHref={waHref} />
      </main>
      <VetFooter />
      <MobileBar waHref={waHref} />
      <WhatsAppFab waHref={waHref} />
    </div>
  );
}

export default VetLanding
