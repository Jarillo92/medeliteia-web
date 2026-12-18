// Landing de clínicas veterinarias: /clinicas-veterinarias
// Es una DEMO que simula la web de una clínica (nombre de ?c=). Tiene componentes, entrada y CSS propios:
// src/components/vet/ + vet.html + vite.vet.config.js. Aquí solo quedan los datos que usan el prerender
// (title, description, JSON-LD) y el pie de las demás landings (slug y breadcrumb).
const veterinarias = {
  slug: 'clinicas-veterinarias',
  standalone: 'vet',

  meta: {
    title: 'Tu clínica veterinaria · Demo de web y asistente de WhatsApp | MedElite IA',
    description:
      'Demo con datos de ejemplo: así sería la web de una clínica veterinaria con un asistente de IA que contesta por WhatsApp y da cita. Preparada por MedElite IA.',
    breadcrumb: 'IA para clínicas veterinarias',
    ogImageAlt: 'Panel de MedElite IA con el asistente de IA en WhatsApp atendiendo y agendando citas',
    // Es una web de muestra con datos inventados: fuera de Google y del sitemap
    noindex: true,
  },

  service: {
    name: 'Asistente de IA en WhatsApp para clínicas veterinarias',
    serviceType: 'Asistente de IA para atención y citas por WhatsApp',
    audience: 'Clínicas veterinarias',
  },
};

export default veterinarias
