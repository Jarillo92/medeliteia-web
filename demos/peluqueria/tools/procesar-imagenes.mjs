// Genera los WebP de la demo (2 tamaños) a partir de los originales.
// Uso: node procesar-imagenes.mjs [carpeta-de-originales]   (por defecto ../originales)
// Originales: <carpeta>/peluqueria|belleza/{hero,servicio-1..3,galeria-1..8}.{jpg,jpeg,png,webp,avif}
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import { resolve, dirname, parse, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const origenes = resolve(process.argv[2] || join(aqui, '..', 'originales'));
const destino = resolve(aqui, '..', 'assets', 'img');
const SECTORES = ['peluqueria', 'belleza'];
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);

// nombre -> tamaños [grande, pequeño] (ancho x alto, 4:5) y peso máximo en KB
const piezas = [
  { nombre: 'hero', grande: [1200, 1500], peque: [640, 800], maxKB: 150 },
  ...[1, 2, 3].map(n => ({ nombre: `servicio-${n}`, grande: [900, 1125], peque: [480, 600], maxKB: 90 })),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ nombre: `galeria-${n}`, grande: [900, 1125], peque: [480, 600], maxKB: 90 })),
];

async function buscar(carpeta, nombre) {
  let ficheros;
  try { ficheros = await readdir(carpeta); } catch { return null; }
  const f = ficheros.find(x => parse(x).name.toLowerCase() === nombre && EXT.has(parse(x).ext.toLowerCase()));
  return f ? join(carpeta, f) : null;
}

// Baja la calidad hasta cumplir el peso máximo
async function codificar(origen, [w, h], maxKB, salida) {
  let q = 82, buf;
  for (; q >= 40; q -= 6) {
    buf = await sharp(origen).rotate().resize(w, h, { fit: 'cover', position: 'attention' })
      .webp({ quality: q, effort: 6 }).toBuffer();
    if (buf.length <= maxKB * 1024) break;
  }
  await sharp(buf).toFile(salida);
  return { kb: buf.length / 1024, q: Math.max(q, 40), ok: buf.length <= maxKB * 1024 };
}

let hechas = 0, faltan = [], avisos = 0;
for (const sector of SECTORES) {
  await mkdir(join(destino, sector), { recursive: true });
  for (const p of piezas) {
    const origen = await buscar(join(origenes, sector), p.nombre);
    if (!origen) { faltan.push(`${sector}/${p.nombre}`); continue; }
    const { width = 0 } = await sharp(origen).metadata();
    if (width < p.grande[0]) { console.warn(`⚠ ${sector}/${p.nombre}: original de ${width}px (< ${p.grande[0]}px), se verá menos nítida`); avisos++; }
    const r1 = await codificar(origen, p.grande, p.maxKB, join(destino, sector, `${p.nombre}.webp`));
    const r2 = await codificar(origen, p.peque, p.maxKB, join(destino, sector, `${p.nombre}-${p.peque[0]}.webp`));
    for (const [r, tam] of [[r1, p.grande[0]], [r2, p.peque[0]]]) {
      if (!r.ok) { console.warn(`⚠ ${sector}/${p.nombre} (${tam}px): ${r.kb.toFixed(0)} KB supera ${p.maxKB} KB incluso con calidad 40`); avisos++; }
    }
    console.log(`✓ ${sector}/${p.nombre}: ${r1.kb.toFixed(0)} KB + ${r2.kb.toFixed(0)} KB (calidad ${r1.q})`);
    hechas++;
  }
}
console.log(`\n${hechas} imágenes procesadas, ${avisos} avisos.`);
if (faltan.length) console.log(`Sin original (se mantiene el placeholder actual): ${faltan.join(', ')}`);
