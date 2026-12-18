import { useEffect, useRef } from 'react'

// Botones: mínimo 48 px de alto táctil, estado pressed y foco visible
const BTN = 'inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold leading-none transition duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2';
export const BTN_CITA = `${BTN} bg-terracota text-white shadow-tarjeta hover:bg-terracota-dark focus-visible:outline-bosque`;
export const BTN_LLAMAR = `${BTN} border-2 border-bosque bg-transparent text-bosque hover:bg-bosque hover:text-crema focus-visible:outline-bosque`;
export const BTN_CLARO = `${BTN} bg-crema text-terracota-dark hover:bg-white focus-visible:outline-crema`;
export const BTN_OSCURO = `${BTN} bg-crema text-bosque hover:bg-white focus-visible:outline-crema`;

// Etiqueta pequeña "Ejemplo" junto a horarios, equipo y en el pie
export function ExampleTag({ className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-salvia px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-bosque ${className}`}>
      Ejemplo
    </span>
  );
}

/**
 * Aparición suave al hacer scroll (opacity + translateY pequeño). El HTML del servidor no lleva estado oculto:
 * tras montar, solo se esconden los bloques que quedan por debajo de la pantalla. Sin movimiento si el usuario lo pide.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return undefined;
    el.classList.add('vet-pre');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.style.transitionDelay = `${delay}ms`;
        el.classList.remove('vet-pre');
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return (
    <Tag ref={ref} className={`vet-reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// Un solo estilo de titular de sección (Fraunces, grande con clamp, balanceado)
export function SectionTitle({ id, children, className = '' }) {
  return (
    <h2 id={id} className={`font-display font-semibold leading-[1.1] text-balance text-[clamp(1.7rem,5.2vw+0.4rem,2.75rem)] ${className}`}>
      {children}
    </h2>
  );
}
