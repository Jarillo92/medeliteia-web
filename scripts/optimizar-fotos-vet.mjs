// Script puntual (no entra en el bundle): genera src/assets/vet/hero.webp y perro.webp a partir de los JPG de Pexels.
// Uso: node scripts/optimizar-fotos-vet.mjs <hero.jpg> <perro.jpg>   (los JPG originales no se suben al repo)
import sharp from 'sharp'
import { statSync } from 'node:fs'

const [heroSrc, perroSrc] = process.argv.slice(2);
if (!heroSrc || !perroSrc) throw new Error('Uso: node scripts/optimizar-fotos-vet.mjs <hero.jpg> <perro.jpg>');

// Baja la calidad hasta que el archivo cabe en el presupuesto (bytes)
async function build(src, out, width, maxBytes) {
  for (let q = 78; q >= 8; q -= 4) {
    await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(out);
    const size = statSync(out).size;
    if (size <= maxBytes) {
      console.log(`${out}: ${width}px, calidad ${q}, ${(size / 1024).toFixed(1)} KB`);
      return;
    }
  }
  throw new Error(`${out} no cabe en ${maxBytes} bytes`);
}

await build(heroSrc, 'src/assets/vet/hero.webp', 1400, 110 * 1024);
await build(perroSrc, 'src/assets/vet/perro.webp', 900, 70 * 1024);
