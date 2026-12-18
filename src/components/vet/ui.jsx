// Botones (estilos en vet.css): Roboto 500 en mayúsculas, radio 10 px, mínimo 48 px de alto
export const BTN_CITA = 'vet-btn vet-btn-primary';
export const BTN_LLAMAR = 'vet-btn vet-btn-ghost';
export const BTN_LLAMAR_CLARO = 'vet-btn vet-btn-ghost-light';
export const BTN_BLANCO = 'vet-btn vet-btn-white';

// Etiqueta pequeña "Ejemplo" junto a horarios, equipo y en el pie
export function ExampleTag({ className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-arena px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-petroleo ${className}`}>
      Ejemplo
    </span>
  );
}

/**
 * Aparición al hacer scroll. El CSS (bajo html.js-motion) la oculta y useMotion añade is-in al entrar en pantalla.
 * kind: '' (fade + subida de 24 px), 'title', 'arch' (clip-path desde abajo), 'bounce', 'quote'. delay en ms (escalonado de 80).
 */
export function Reveal({ as: Tag = 'div', kind = '', delay = 0, className = '', style, children, ...rest }) {
  return (
    <Tag data-reveal={kind} className={className} style={{ ...style, '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

// Titular de sección: Anton en mayúsculas, grande con clamp, entra con una subida corta
export function SectionTitle({ id, children, className = '' }) {
  return (
    <Reveal as="h2" kind="title" id={id} className={`vet-h text-[clamp(2.1rem,5.4vw+0.4rem,3.8rem)] ${className}`}>
      {children}
    </Reveal>
  );
}

// Palabra gigante de fondo (solo escritorio, solo contorno). Va dentro de la sección de abajo, pegada a su borde superior:
// la sección de arriba (z-index mayor) tapa solo su borde superior (≈16 %): la palabra se lee entera. La sección de abajo deja hueco con lg:pt-[…vw]. El hook la desplaza en horizontal con el scroll (dir = 1 o -1).
export function GiantWord({ children, dir = 1, size = 16, color = '#9C8650' }) {
  return (
    <span
      aria-hidden="true"
      data-word=""
      data-dir={dir}
      className="vet-word pointer-events-none absolute inset-x-0 z-0 hidden select-none whitespace-nowrap text-center uppercase leading-none lg:block"
      style={{ fontSize: `${size}vw`, top: '-0.16em', color: 'transparent', WebkitTextStroke: `2px ${color}` }}
    >
      {children}
    </span>
  );
}
