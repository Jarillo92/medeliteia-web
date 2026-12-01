# Demo de web para peluquerías (MedElite IA)

Página estática (HTML + CSS + JS, sin build). Se publica dentro de medeliteia.com en `/demo-peluquerias/`:
`npm run build` copia esta carpeta a `dist/demo-peluquerias` (sin `tools/` ni `originales/`) con `scripts/copiar-demos.mjs`.

- `?c=Nombre` pone el nombre del negocio (máx. 60 caracteres).
- `CONFIG` (script de `index.html`): `demo: true` = CTA a MedElite IA y franja «Demo creada por MedElite IA»; `demo: false` = CTA y reserva al WhatsApp del salón (`CONFIG.salon`) y sin franja.
- `CONFIG.bookingWebhook`: URL opcional que recibe un POST JSON por reserva (`salon, servicio, fecha, hora, nombre, telefono, origen`).
- Fotos de la galería: pon los originales en `originales/` (fuera de git) como `galeria-1..8.jpg` y ejecuta `cd tools && npm install && npm run imagenes`. Créditos en `assets/img/CREDITS.md`.
