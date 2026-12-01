// Genera ilustraciones propias (sin copyright) para la demo y las deja en ../originales/<sector>/
// Después: node procesar-imagenes.mjs   (convierte a WebP en los 2 tamaños)
// Uso: node generar-ilustraciones.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const salida = resolve(aqui, '..', 'originales');

const C = {
  crema: '#FFF9F5', blush: '#FCE8EC', blush2: '#F8D7E0', fram: '#C2336E', framOsc: '#A12A5A',
  champan: '#C79A6B', champanClaro: '#E9D3B8', ciruela: '#2B2326', suave: '#6B5C62',
  piel1: '#EFC3A8', piel2: '#D9A184', piel3: '#B97F63', pelo1: '#4A2F27', pelo2: '#7A4E36',
  rubio: '#DDB988', ciru: '#7B2D55', salvia: '#A9B8A0', salviaOsc: '#7F9480', agua: '#CFE3E6',
};

/* ---------- fondos ---------- */
function fondo(v, c1, c2) {
  const base = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1200" height="1500" fill="url(#g)"/>`;
  const deco = [
    `<path d="M150 1500V620C150 380 350 220 600 220S1050 380 1050 620V1500Z" fill="${C.crema}" opacity=".55"/><path d="M150 1500V620C150 380 350 220 600 220S1050 380 1050 620V1500Z" fill="none" stroke="${C.champan}" stroke-width="3"/>`,
    `<circle cx="600" cy="640" r="430" fill="${C.crema}" opacity=".5"/><circle cx="600" cy="640" r="470" fill="none" stroke="${C.champan}" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>`,
    `<rect x="110" y="140" width="980" height="1220" rx="40" fill="${C.crema}" opacity=".45"/><rect x="110" y="140" width="980" height="1220" rx="40" fill="none" stroke="${C.champan}" stroke-width="3"/>`,
    `<circle cx="260" cy="260" r="190" fill="${C.crema}" opacity=".5"/><circle cx="980" cy="1180" r="260" fill="${C.crema}" opacity=".45"/><circle cx="960" cy="300" r="40" fill="${C.champan}" opacity=".5"/>`,
  ];
  return base + deco[v % deco.length];
}

/* ---------- piezas ---------- */
const esc = (n, d = 0) => (n + d).toFixed(0);

function busto({ piel = C.piel1, pelo = C.pelo1, top = C.fram, estilo = 'bun', labios = C.framOsc, y = 0 }) {
  const trasero = {
    bun: `<ellipse cx="600" cy="${790 + y}" rx="215" ry="285" fill="${pelo}"/><circle cx="600" cy="${470 + y}" r="115" fill="${pelo}"/><path d="M500 ${470 + y}c40-40 160-40 200 0" stroke="${C.crema}" stroke-opacity=".25" stroke-width="6" fill="none"/>`,
    ondas: `<ellipse cx="600" cy="${790 + y}" rx="225" ry="290" fill="${pelo}"/><path d="M400 ${760 + y}C310 ${900 + y} 450 ${1010 + y} 375 ${1150 + y}C320 ${1260 + y} 440 ${1330 + y} 400 ${1480 + y}" stroke="${pelo}" stroke-width="95" stroke-linecap="round" fill="none"/><path d="M800 ${760 + y}C890 ${900 + y} 750 ${1010 + y} 825 ${1150 + y}C880 ${1260 + y} 760 ${1330 + y} 800 ${1480 + y}" stroke="${pelo}" stroke-width="95" stroke-linecap="round" fill="none"/>`,
    trenza: `<ellipse cx="600" cy="${790 + y}" rx="215" ry="285" fill="${pelo}"/>`,
  }[estilo];
  let delante = '';
  if (estilo === 'trenza') {
    const eslab = Array.from({ length: 9 }, (_, i) => `<ellipse cx="${790 + i * 6}" cy="${1010 + y + i * 55}" rx="50" ry="34" transform="rotate(${i % 2 ? -28 : 28} ${790 + i * 6} ${1010 + y + i * 55})" fill="${pelo}" stroke="${C.crema}" stroke-opacity=".3" stroke-width="4"/>`).join('');
    delante = eslab + `<circle cx="846" cy="${1520 + y}" r="26" fill="${C.fram}"/>`;
  }
  return `${trasero}
  <path d="M180 1500C200 1250 400 1180 600 1180s400 70 420 320Z" fill="${top}"/>
  <path d="M520 1180c20 60 140 60 160 0" fill="${C.crema}" opacity=".35"/>
  <rect x="535" y="1010" width="130" height="200" rx="40" fill="${piel}"/>
  <ellipse cx="600" cy="${850 + y}" rx="190" ry="250" fill="${piel}"/>
  <path d="M405 ${810 + y}C405 ${560 + y} 795 ${560 + y} 795 ${810 + y}C720 ${690 + y} 520 ${690 + y} 405 ${810 + y}Z" fill="${pelo}"/>
  <path d="M505 ${850 + y}q35 28 70 0M625 ${850 + y}q35 28 70 0" stroke="${C.ciruela}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M565 ${975 + y}q35 28 70 0q-35-12-70 0Z" fill="${labios}"/>
  <circle cx="500" cy="${925 + y}" r="34" fill="${C.fram}" opacity=".16"/><circle cx="700" cy="${925 + y}" r="34" fill="${C.fram}" opacity=".16"/>
  ${delante}`;
}

function tijeras(cx, cy, s = 1, rot = -25) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
  <path d="M-20 -30 L260 -330 L285 -312 L40 40Z" fill="#E7E2E4" stroke="${C.suave}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M20 -30 L-260 -330 L-285 -312 L-40 40Z" fill="#F4F1F2" stroke="${C.suave}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="0" cy="-8" r="14" fill="${C.champan}"/>
  <ellipse cx="-95" cy="170" rx="85" ry="105" fill="none" stroke="${C.fram}" stroke-width="30"/>
  <ellipse cx="95" cy="170" rx="85" ry="105" fill="none" stroke="${C.champan}" stroke-width="30"/>
  <path d="M-30 50L-80 78M30 50L80 78" stroke="${C.suave}" stroke-width="22" stroke-linecap="round"/></g>`;
}

function peine(cx, cy, s = 1, rot = 0, col = C.champan) {
  const dientes = Array.from({ length: 16 }, (_, i) => `<rect x="${-200 + i * 25}" y="20" width="14" height="95" rx="7" fill="${col}"/>`).join('');
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})"><rect x="-215" y="-30" width="430" height="70" rx="35" fill="${col}"/>${dientes}<rect x="-215" y="-30" width="430" height="24" rx="12" fill="#fff" opacity=".25"/></g>`;
}

function secador(cx, cy, s = 1, rot = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
  <path d="M-60 40L-10 330Q0 360 40 360L90 360Q110 360 105 335L60 40Z" fill="${C.ciruela}"/>
  <rect x="-250" y="-130" width="400" height="190" rx="95" fill="${C.fram}"/>
  <rect x="-300" y="-110" width="80" height="150" rx="22" fill="${C.framOsc}"/>
  <path d="M-285 -85h50M-285 -55h50M-285 -25h50" stroke="${C.crema}" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="-30" cy="-60" rx="120" ry="22" fill="#fff" opacity=".22"/></g>`;
}

function cepillo(cx, cy, s = 1, rot = 0) {
  const cerdas = Array.from({ length: 24 }, (_, i) => { const a = i * 15 * Math.PI / 180; return `<line x1="${Math.cos(a) * 50}" y1="${Math.sin(a) * 50}" x2="${Math.cos(a) * 82}" y2="${Math.sin(a) * 82}" stroke="${C.pelo2}" stroke-width="9" stroke-linecap="round"/>`; }).join('');
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})"><rect x="-26" y="40" width="52" height="320" rx="26" fill="${C.champan}"/>${cerdas}<circle r="52" fill="${C.ciruela}"/><circle r="52" fill="none" stroke="${C.champan}" stroke-width="8"/></g>`;
}

function espejo(cx, cy, s = 1, rot = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})"><rect x="-26" y="190" width="52" height="260" rx="26" fill="${C.champan}"/><ellipse cx="0" cy="0" rx="190" ry="230" fill="${C.champan}"/><ellipse cx="0" cy="0" rx="160" ry="200" fill="${C.agua}"/><path d="M-90 -110C-40 -150 20 -150 70 -120" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" opacity=".8"/></g>`;
}

function mechones(cx, cy, cols, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${cols.map((c, i) => {
    const x = (i - (cols.length - 1) / 2) * 120;
    return `<path d="M${x} -330C${x - 60} -170 ${x + 60} -10 ${x - 10} 150C${x - 40} 240 ${x + 20} 300 ${x} 360" stroke="${c}" stroke-width="84" stroke-linecap="round" fill="none"/><path d="M${x - 14} -300C${x - 70} -160 ${x + 40} -10 ${x - 24} 150" stroke="#fff" stroke-opacity=".22" stroke-width="12" stroke-linecap="round" fill="none"/>`;
  }).join('')}</g>`;
}

function silla(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><rect x="-240" y="-420" width="480" height="460" rx="120" fill="${C.fram}"/><rect x="-290" y="0" width="580" height="150" rx="60" fill="${C.framOsc}"/><rect x="-310" y="-50" width="60" height="230" rx="30" fill="${C.champan}"/><rect x="250" y="-50" width="60" height="230" rx="30" fill="${C.champan}"/><rect x="-40" y="150" width="80" height="250" fill="${C.suave}"/><path d="M-230 460h460" stroke="${C.ciruela}" stroke-width="40" stroke-linecap="round"/><path d="M-150 -330c60-50 240-50 300 0" stroke="#fff" stroke-opacity=".25" stroke-width="14" fill="none" stroke-linecap="round"/></g>`;
}

function esmalte(cx, cy, col, s = 1, rot = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})"><rect x="-90" y="-20" width="180" height="230" rx="38" fill="${col}"/><rect x="-60" y="30" width="38" height="140" rx="19" fill="#fff" opacity=".28"/><rect x="-42" y="-80" width="84" height="70" fill="${C.ciruela}"/><rect x="-26" y="-250" width="52" height="180" rx="22" fill="${C.ciruela}"/></g>`;
}

function tarro(cx, cy, col, s = 1, alto = 170) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><rect x="-130" y="-${alto}" width="260" height="${alto}" rx="34" fill="${col}"/><rect x="-140" y="-${alto + 70}" width="280" height="80" rx="24" fill="${C.champan}"/><rect x="-90" y="-${alto - 40}" width="180" height="70" rx="12" fill="${C.crema}" opacity=".7"/><path d="M-60 -${alto - 75}h120" stroke="${C.suave}" stroke-width="7" stroke-linecap="round"/></g>`;
}

function vela(cx, cy, s = 1, col = C.crema) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><rect x="-90" y="-170" width="180" height="170" rx="22" fill="${col}" stroke="${C.champan}" stroke-width="5"/><path d="M0 -170v-30" stroke="${C.ciruela}" stroke-width="6"/><path d="M0 -300C-44 -250 -34 -205 0 -200C34 -205 44 -250 0 -300Z" fill="#F4B860"/><path d="M0 -270C-18 -240 -14 -214 0 -212C14 -214 18 -240 0 -270Z" fill="#FFE3A8"/></g>`;
}

function toallas(cx, cy, s = 1) {
  const cols = [C.crema, C.blush2, C.champanClaro, C.crema];
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${cols.map((c, i) => `<rect x="${-230 + (i % 2) * 14}" y="${-80 - i * 85}" width="460" height="80" rx="30" fill="${c}" stroke="${C.champan}" stroke-opacity=".6" stroke-width="3"/><path d="M${-210 + (i % 2) * 14} ${-40 - i * 85}h400" stroke="${C.champan}" stroke-opacity=".35" stroke-width="3" stroke-dasharray="3 12" stroke-linecap="round"/>`).join('')}</g>`;
}

function piedras(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cx="0" cy="0" rx="230" ry="62" fill="#6B6368"/><ellipse cx="0" cy="-95" rx="170" ry="52" fill="#8A8186"/><ellipse cx="0" cy="-175" rx="110" ry="42" fill="#A39A9F"/><ellipse cx="-60" cy="-190" rx="40" ry="10" fill="#fff" opacity=".25"/></g>`;
}

function hoja(cx, cy, col = C.salvia, s = 1, rot = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})"><path d="M0 0C-130 -120 -120 -330 0 -430C120 -330 130 -120 0 0Z" fill="${col}"/><path d="M0 0V-380" stroke="${C.crema}" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><path d="M0 -120l-55-55M0 -210l60-60M0 -290l-40-40" stroke="${C.crema}" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/></g>`;
}

function flor(cx, cy, col = C.blush2, s = 1) {
  const p = Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-95" rx="46" ry="92" transform="rotate(${i * 45})" fill="${col}" stroke="${C.fram}" stroke-opacity=".25" stroke-width="3"/>`).join('');
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${p}<circle r="46" fill="${C.champan}"/></g>`;
}

function gotas(cx, cy, s = 1, col = C.agua) {
  const g = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -70C-50 0 -50 50 0 60C50 50 50 0 0 -70Z" fill="${col}" stroke="${C.suave}" stroke-opacity=".35" stroke-width="3"/>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${g(0, 0, 1.3)}${g(-150, 90, .8)}${g(160, 70, .95)}</g>`;
}

function mano(cx, cy, s = 1, rot = 0, piel = C.piel1, esm = C.fram) {
  const dedos = [[-130, -250, 54, 270, -8], [-45, -330, 54, 340, 0], [40, -300, 54, 310, 4], [120, -230, 50, 240, 10]]
    .map(([x, y, w, h, r]) => `<g transform="rotate(${r} ${x} ${y + h})"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${piel}"/><rect x="${x - w / 2 + 6}" y="${y + 8}" width="${w - 12}" height="62" rx="${(w - 12) / 2}" fill="${esm}"/><rect x="${x - w / 2 + 14}" y="${y + 16}" width="10" height="34" rx="5" fill="#fff" opacity=".4"/></g>`).join('');
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">${dedos}<rect x="-175" y="-60" width="350" height="300" rx="120" fill="${piel}"/><g transform="rotate(-48 -150 120)"><rect x="-200" y="20" width="56" height="230" rx="28" fill="${piel}"/><rect x="-194" y="28" width="44" height="52" rx="22" fill="${esm}"/></g><rect x="-120" y="190" width="240" height="260" rx="60" fill="${piel}"/></g>`;
}

function rostro(cx, cy, s = 1, piel = C.piel1, mascarilla = false) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cx="0" cy="0" rx="210" ry="270" fill="${piel}"/>${mascarilla ? `<ellipse cx="0" cy="30" rx="170" ry="215" fill="${C.salvia}" opacity=".85"/>` : ''}<path d="M-120 -50q40 32 80 0M40 -50q40 32 80 0" stroke="${C.ciruela}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-130 -105q50-28 100 0M30 -105q50-28 100 0" stroke="${C.pelo1}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 -10v70q-14 12 0 14" stroke="${C.piel3}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-50 130q50 36 100 0q-50-14-100 0Z" fill="${C.framOsc}"/>${mascarilla ? '' : `<circle cx="-120" cy="70" r="40" fill="${C.fram}" opacity=".16"/><circle cx="120" cy="70" r="40" fill="${C.fram}" opacity=".16"/>`}</g>`;
}

function banda(cx, cy, s = 1, col = C.crema) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-260 -40Q0 -150 260 -40L260 20Q0 -90 -260 20Z" fill="${col}" stroke="${C.champan}" stroke-width="4"/></g>`;
}

/* ---------- escenas (1200x1500) ---------- */
const E = {
  peluqueria: {
    hero: () => fondo(0, C.blush, C.blush2) + busto({ estilo: 'bun', pelo: C.pelo1, top: C.fram, y: 20 }) + flor(300, 360, C.crema, .5) + flor(920, 1100, C.champanClaro, .38),
    'servicio-1': () => fondo(1, C.blush, C.crema) + tijeras(600, 560, 1.05, -18) + peine(600, 1200, 1.25, -6),
    'servicio-2': () => fondo(2, C.blush2, C.crema) + mechones(600, 760, [C.pelo1, C.pelo2, C.champan, C.rubio, C.fram], .9),
    'servicio-3': () => fondo(0, C.crema, C.blush) + busto({ estilo: 'trenza', pelo: C.pelo2, top: C.ciru, piel: C.piel2, y: 20 }),
    'galeria-1': () => fondo(1, C.blush2, C.crema) + busto({ estilo: 'trenza', pelo: C.pelo1, top: C.champan, piel: C.piel1, y: 20 }),
    'galeria-2': () => fondo(0, C.crema, C.blush2) + busto({ estilo: 'ondas', pelo: C.pelo2, top: C.fram, piel: C.piel2, y: 20 }),
    'galeria-3': () => fondo(3, C.blush, C.crema) + mechones(600, 760, [C.rubio, C.champan, '#E8C79A', C.pelo2], 1),
    'galeria-4': () => fondo(2, C.crema, C.blush) + busto({ estilo: 'bun', pelo: C.rubio, top: C.ciruela, piel: C.piel1, y: 20 }) + tijeras(930, 420, .42, 22),
    'galeria-5': () => fondo(1, C.blush2, C.blush) + tijeras(600, 520, 1, 12) + peine(600, 1170, 1.2, 8, C.fram),
    'galeria-6': () => fondo(3, C.crema, C.blush2) + secador(560, 600, 1.15, -12) + cepillo(930, 1050, 1.3, 18),
    'galeria-7': () => fondo(2, C.blush, C.blush2) + espejo(430, 560, 1.15, -6) + silla(760, 1020, .85),
    'galeria-8': () => fondo(0, C.blush2, C.crema) + busto({ estilo: 'trenza', pelo: C.ciru, top: C.crema, piel: C.piel3, y: 20 }),
  },
  belleza: {
    hero: () => fondo(0, C.blush, C.crema) + rostro(600, 760, 1.55, C.piel1, true) + banda(600, 440, 1.4, C.crema) + hoja(220, 1450, C.salvia, .85, -22) + hoja(990, 1450, C.salviaOsc, .75, 24),
    'servicio-1': () => fondo(1, C.crema, C.blush2) + rostro(600, 720, 1.4, C.piel2, false) + gotas(900, 330, .8),
    'servicio-2': () => fondo(2, C.blush2, C.crema) + flor(600, 640, C.blush, 1.5) + hoja(330, 1380, C.salvia, .85, -26) + hoja(870, 1380, C.salviaOsc, .85, 26),
    'servicio-3': () => fondo(0, C.blush, C.crema) + mano(600, 760, 1.35, 0, C.piel1, C.fram),
    'galeria-1': () => fondo(1, C.blush2, C.crema) + rostro(600, 780, 1.45, C.piel1, true) + banda(600, 470, 1.35, C.crema),
    'galeria-2': () => fondo(3, C.crema, C.blush) + mano(600, 780, 1.35, 8, C.piel2, C.ciru),
    'galeria-3': () => fondo(2, C.blush, C.crema) + `<rect x="130" y="900" width="940" height="200" rx="60" fill="${C.champanClaro}"/><rect x="170" y="1090" width="40" height="260" fill="${C.suave}"/><rect x="990" y="1090" width="40" height="260" fill="${C.suave}"/>` + toallas(600, 900, 1.1) + vela(930, 420, 1.1) + hoja(240, 700, C.salvia, .8, -18),
    'galeria-4': () => fondo(0, C.blush2, C.crema) + toallas(520, 1130, 1.15) + vela(830, 1130, 1.25) + vela(300, 560, .9, C.blush) + hoja(900, 560, C.salvia, .6, 24),
    'galeria-5': () => fondo(3, C.crema, C.blush2) + tarro(380, 1050, C.fram, 1.15, 200) + tarro(780, 1050, C.champan, 1.15, 150) + tarro(580, 1330, C.blush2, 1, 120) + flor(900, 480, C.blush, .55),
    'galeria-6': () => fondo(1, C.blush, C.crema) + esmalte(320, 780, C.fram, 1.25, -8) + esmalte(600, 740, C.ciru, 1.25, 0) + esmalte(880, 780, C.champan, 1.25, 8),
    'galeria-7': () => fondo(2, C.agua, C.crema) + piedras(600, 1080, 1.2) + gotas(600, 520, .8) + `<ellipse cx="600" cy="1260" rx="360" ry="64" fill="none" stroke="${C.suave}" stroke-opacity=".35" stroke-width="4"/><ellipse cx="600" cy="1260" rx="270" ry="44" fill="none" stroke="${C.suave}" stroke-opacity=".3" stroke-width="4"/>`,
    'galeria-8': () => fondo(0, C.blush2, C.crema) + vela(600, 1130, 1.3) + hoja(300, 1250, C.salvia, 1, -20) + hoja(920, 1250, C.salviaOsc, .9, 22) + flor(600, 560, C.blush, .9),
  },
};

for (const [sector, piezas] of Object.entries(E)) {
  const dir = join(salida, sector);
  await mkdir(dir, { recursive: true });
  for (const [nombre, fn] of Object.entries(piezas)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">${fn()}</svg>`;
    await sharp(Buffer.from(svg)).png().toFile(join(dir, `${nombre}.png`));
    console.log(`✓ ${sector}/${nombre}.png`);
  }
}
