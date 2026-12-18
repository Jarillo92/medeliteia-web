import { useEffect } from 'react'

// Todo el movimiento de la landing en un hook: un IntersectionObserver compartido y un único listener de scroll
// (passive + requestAnimationFrame) que solo toca los elementos visibles. Solo transform y opacity.
// Sin la clase js-motion en <html> (movimiento reducido o sin JS) no hace nada y todo queda visible y estático.
//  [data-reveal]  aparece al entrar en pantalla (clase is-in; el CSS hace el resto)
//  [data-par]     parallax solo en escritorio: "hero" y "img" (≈8 % más lento que el scroll)
//  [data-word]    palabra gigante de fondo: translateX de -12 % a +12 % según el avance, sentido en data-dir
//  [data-float]   animación continua mientras es visible (clase is-live)
//  [data-header]  clase is-scrolled pasados 40 px
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export function useMotion() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('js-motion')) return undefined;
    const targets = Array.from(document.querySelectorAll('[data-reveal],[data-par],[data-word],[data-float]'));
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const desktop = window.matchMedia('(min-width: 1024px)');
    const header = document.querySelector('[data-header]');
    const live = new Set();
    let ticking = false;
    let scrolled = false;

    const frame = () => {
      ticking = false;
      const y = window.scrollY;
      const isScrolled = y > 40;
      if (header && isScrolled !== scrolled) {
        scrolled = isScrolled;
        header.classList.toggle('is-scrolled', isScrolled);
      }
      if (!desktop.matches) return;
      const vh = window.innerHeight;
      live.forEach((el) => {
        if (el.dataset.par === 'hero') {
          el.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
        } else if (el.dataset.par === 'img') {
          const r = el.parentElement.getBoundingClientRect();
          el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * -0.08).toFixed(1)}px, 0)`;
        } else if (el.dataset.word !== undefined) {
          const r = el.parentElement.getBoundingClientRect();
          const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
          el.style.transform = `translate3d(${((p * 24 - 12) * Number(el.dataset.dir || 1)).toFixed(2)}%, 0, 0)`;
        }
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target: el, isIntersecting }) => {
          if (el.dataset.reveal !== undefined) {
            if (!isIntersecting) return;
            el.classList.add('is-in');
            io.unobserve(el);
            return;
          }
          el.classList.toggle('is-live', isIntersecting);
          if (isIntersecting) live.add(el);
          else live.delete(el);
        });
        onScroll();
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => io.observe(el));

    // Al pasar a móvil se quitan los desplazamientos del parallax
    const onBreakpoint = () => {
      if (!desktop.matches) live.forEach((el) => { el.style.transform = ''; });
      onScroll();
    };
    desktop.addEventListener('change', onBreakpoint);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      desktop.removeEventListener('change', onBreakpoint);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}
