# Créditos de imágenes

Estado: **ilustraciones propias de MedElite IA** (estilo editorial plano, paleta de la demo). No son fotos ni reproducen obra de terceros: sin autor externo y sin licencia que atribuir.

Se generan con código (`tools/generar-ilustraciones.mjs`) y se convierten a WebP con `tools/procesar-imagenes.mjs`. Los PNG intermedios van a `originales/` (fuera de git).

| Archivo | Autor | URL | Licencia |
|---|---|---|---|
| peluqueria/hero, servicio-1..3, galeria-1..8 (+ variantes -640 / -480) | MedElite IA (ilustración propia) | — | Uso libre dentro de MedElite IA |
| belleza/hero, servicio-1..3, galeria-1..8 (+ variantes -640 / -480) | MedElite IA (ilustración propia) | — | Uso libre dentro de MedElite IA |

Para cambiar a fotos reales de stock: coloca los originales en `originales/<sector>/` con los mismos nombres, ejecuta `node tools/procesar-imagenes.mjs` y registra aquí cada foto (archivo, autor, URL, licencia).

Nombres y tamaños esperados (WebP):
- `hero.webp` 1200×1500 (≤150 KB) y `hero-640.webp` 640×800
- `servicio-N.webp` 900×1125 y `servicio-N-480.webp` 480×600 (≤90 KB)
- `galeria-N.webp` 900×1125 y `galeria-N-480.webp` 480×600 (≤90 KB)
