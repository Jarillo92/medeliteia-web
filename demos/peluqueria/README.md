# Demo de web para peluquerías y centros de belleza

Sitio estático independiente (HTML + CSS + JS, sin build ni dependencias). No forma parte del build de medeliteia.com.

## Publicarlo en un subdominio (Netlify o Vercel como sitio aparte)
- Repositorio: este; rama `demo-peluquerias` (o `main` cuando se fusione).
- **Base directory / Root directory:** `demos/peluqueria`
- **Build command:** vacío. **Publish directory:** `.` (Netlify lo toma de `netlify.toml`).
- Después, en el panel del sitio añade el dominio `peluqueria.medeliteia.com` y crea el registro DNS (CNAME) que indique el proveedor.

## Uso
- `?c=Nombre` nombre del negocio (máx. 60 caracteres, sin `< >`). Ej.: `/?c=Peluquería%20Marta`
- `?s=peluqueria|belleza` sector (por defecto `peluqueria`).
- `CONFIG.demo` (en el script de `index.html`): `true` demo de MedElite IA; `false` web real del salón (rellena `CONFIG.salon` y, opcional, `CONFIG.privacyUrl`).
- `CONFIG.bookingWebhook`: URL opcional que recibe un POST JSON `{salon, servicio, fecha, hora, nombre, telefono, origen:"web"}` por cada reserva.
- La disponibilidad del reservador es simulada. Las imágenes son placeholders: ver `assets/img/CREDITS.md`.
