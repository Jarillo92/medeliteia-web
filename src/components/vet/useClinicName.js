import { useSyncExternalStore } from 'react'

// Modo demo: ?c=Nombre. Solo texto plano, máximo 60 caracteres. No se guarda ni se envía a ningún sitio.
export const NAME_MAX = 60;
export const NAME_FALLBACK = 'tu clínica veterinaria';

// URLSearchParams ya decodifica tildes (%C3%A1) y espacios (+ o %20)
function readParam(search, key, max) {
  const raw = new URLSearchParams(search).get(key);
  if (!raw) return null;
  const clean = Array.from(raw)
    .filter((ch) => ch.charCodeAt(0) > 31 && ch !== '\u007F' && ch !== '\uFFFD' && ch !== '<' && ch !== '>')
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
  // Por caracteres (no unidades UTF-16) para no partir emojis ni tildes compuestas
  const short = Array.from(clean).slice(0, max).join('').trim();
  return short || null;
}

export const readName = (search) => readParam(search, 'c', NAME_MAX);

// ?m= : dirección o ciudad opcional para el mapa de Google (máx. 100 caracteres, siempre texto)
export const PLACE_MAX = 100;
export const readPlace = (search) => readParam(search, 'm', PLACE_MAX);

const subscribe = () => () => {};
const getSearch = () => window.location.search;
const getServerSearch = () => '';

/**
 * Nombre de la clínica. En el servidor (y al hidratar) es "tu clínica veterinaria"; tras montar, el de ?c=.
 * useSyncExternalStore evita el desajuste de hidratación sin un segundo render manual.
 */
export function useClinicName() {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const custom = readName(search);
  return { name: custom || NAME_FALLBACK, custom: Boolean(custom), place: readPlace(search) };
}

// Enlace de WhatsApp (número de src/config.js) con el texto de la demo
export function buildWaHref(base, name, custom) {
  const text = custom
    ? `Hola, he visto la demo de ${name} y quiero una web así para mi clínica.`
    : 'Hola, he visto la demo de la web para clínicas veterinarias y quiero una web así para mi clínica.';
  return `${base}?text=${encodeURIComponent(text)}`;
}
