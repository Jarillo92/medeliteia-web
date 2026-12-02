// Copia las demos estáticas a dist/ después del build de la home y de las landings.
// demos/peluqueria -> dist/demo-peluquerias (https://www.medeliteia.com/demo-peluquerias/)
// Se excluyen las herramientas y los originales de fotos: solo se publica lo que sirve la demo.
import { cp, rm, access } from 'node:fs/promises';
import { resolve, dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const DEMOS = [{ origen: 'demos/peluqueria', destino: 'dist/demo-peluquerias' }];
const EXCLUIR = new Set(['tools', 'originales', 'node_modules', 'README.md', 'netlify.toml']);

for (const { origen, destino } of DEMOS) {
  const o = join(raiz, origen);
  const d = join(raiz, destino);
  await access(join(o, 'index.html')); // falla el build si falta la demo
  await rm(d, { recursive: true, force: true });
  await cp(o, d, {
    recursive: true,
    filter: (src) => {
      const primera = relative(o, src).split(sep)[0];
      return !EXCLUIR.has(primera);
    },
  });
  console.log(`✓ ${origen} -> ${destino}`);
}
