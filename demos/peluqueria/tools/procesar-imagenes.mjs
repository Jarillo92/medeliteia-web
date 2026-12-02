// Genera las fotos de la galería (WebP, 3:4, 440 y 800 px de ancho) a partir de los originales.
// Uso: node procesar-imagenes.mjs [carpeta-de-originales]   (por defecto ../originales)
// Originales: <carpeta>/galeria-1..8.{jpg,jpeg,png,webp,avif}. Cada WebP pesa ≤90 KB.
// Además genera servicio-1..3-640.webp (4:5) para las tarjetas de servicios, reutilizando fotos de la galería.
// La foto de portada (portada-modelo-*, portada-movil-*) se copia a mano, ya optimizada.
import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import { resolve, dirname, parse, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const origenes = resolve(process.argv[2] || join(aqui, '..', 'originales'));
const destino = resolve(aqui, '..', 'assets', 'img');
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);
const TAMANOS = [[440, 587], [800, 1067]];
const MAX_KB = 90;

// Correcciones por foto: recortes previos (región en píxeles del original) y ajustes de luz
const RECORTES = { 6: { left: 640, top: 60, width: 800, height: 1067 } };   // secado: encuadra el secador y deja fuera la marca del cepillo
const AJUSTES = { 7: { brightness: 1.35, gamma: 1.5 } };                     // interior muy oscuro: se aclara
const preparar = (origen, n) => {
  let img = sharp(origen).rotate();
  if (RECORTES[n]) img = img.extract(RECORTES[n]);
  if (AJUSTES[n]) img = img.gamma(AJUSTES[n].gamma).modulate({ brightness: AJUSTES[n].brightness });
  return img;
};

const ficheros = await readdir(origenes).catch(() => []);
let hechas = 0, avisos = 0;
const faltan = [];
for (let n = 1; n <= 8; n++) {
  const f = ficheros.find(x => parse(x).name.toLowerCase() === `galeria-${n}` && EXT.has(parse(x).ext.toLowerCase()));
  if (!f) { faltan.push(`galeria-${n}`); continue; }
  const origen = join(origenes, f);
  const { width = 0 } = await sharp(origen).metadata();
  if (width < 800) { console.warn(`⚠ galeria-${n}: original de ${width}px (< 800 px), se verá menos nítida`); avisos++; }
  const kb = [];
  for (const [w, h] of TAMANOS) {
    let buf, q = 82;
    for (; q >= 40; q -= 6) {
      buf = await preparar(origen, n).resize(w, h, { fit: 'cover', position: 'attention' }).webp({ quality: q, effort: 6 }).toBuffer();
      if (buf.length <= MAX_KB * 1024) break;
    }
    if (buf.length > MAX_KB * 1024) { console.warn(`⚠ galeria-${n}-${w}: ${(buf.length / 1024).toFixed(0)} KB supera ${MAX_KB} KB con calidad 40`); avisos++; }
    await sharp(buf).toFile(join(destino, `galeria-${n}-${w}.webp`));
    kb.push(`${(buf.length / 1024).toFixed(0)} KB`);
  }
  console.log(`✓ galeria-${n}: ${kb.join(' + ')}`);
  hechas++;
}
// Tarjetas de servicios: servicio-N desde galeria-X (corte, color, tratamientos y recogidos)
const SERVICIOS = [[1, 4], [2, 3], [3, 1]];
for (const [n, g] of SERVICIOS) {
  const f = ficheros.find(x => parse(x).name.toLowerCase() === `galeria-${g}` && EXT.has(parse(x).ext.toLowerCase()));
  if (!f) { faltan.push(`servicio-${n} (necesita galeria-${g})`); continue; }
  let buf, q = 82;
  for (; q >= 40; q -= 6) {
    buf = await sharp(join(origenes, f)).rotate().resize(640, 800, { fit: 'cover', position: 'attention' }).webp({ quality: q, effort: 6 }).toBuffer();
    if (buf.length <= MAX_KB * 1024) break;
  }
  if (buf.length > MAX_KB * 1024) { console.warn(`⚠ servicio-${n}-640: ${(buf.length / 1024).toFixed(0)} KB supera ${MAX_KB} KB`); avisos++; }
  await sharp(buf).toFile(join(destino, `servicio-${n}-640.webp`));
  console.log(`✓ servicio-${n}-640: ${(buf.length / 1024).toFixed(0)} KB (desde galeria-${g})`);
  hechas++;
}
console.log(`\n${hechas} fotos procesadas, ${avisos} avisos.`);
if (faltan.length) console.log(`Sin original (se mantiene el placeholder): ${faltan.join(', ')}`);
