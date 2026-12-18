// Guion del mini-chat de WhatsApp (simulación). {nombre} se sustituye por el nombre de la clínica.
// Precios y horarios son de ejemplo y se dicen así dentro de la propia conversación.
export const SCENARIOS = [
  {
    id: 'cita',
    label: 'Pedir cita',
    messages: [
      { from: 'user', time: '10:41', text: 'Hola, ¿cuánto cuesta la vacuna de la rabia para mi perro?' },
      {
        from: 'bot',
        time: '10:41',
        text: '¡Hola! Soy el asistente de {nombre} 🐾 La vacuna antirrábica cuesta 25 € (precio de ejemplo) e incluye la revisión. ¿Es para un perro o un gato?',
      },
      { from: 'user', time: '10:42', text: 'Perro. ¿Tenéis hueco esta semana?' },
      {
        from: 'bot',
        time: '10:42',
        text: 'Claro. Abrimos de lunes a viernes de 9:30 a 20:00 y los sábados por la mañana (horario de ejemplo). Tengo libre mañana a las 17:30 o el jueves a las 10:00. ¿Cuál te viene mejor?',
      },
      { from: 'user', time: '10:43', text: 'Mañana a las 17:30' },
      { from: 'bot', time: '10:43', text: 'Hecho ✅ Cita para mañana a las 17:30. Te escribiré un recordatorio por aquí. ¿Cómo se llama tu peludo?' },
      { from: 'user', time: '10:43', text: 'Toby' },
      { from: 'bot', time: '10:44', text: 'Perfecto, os esperamos a Toby y a ti. Si cambia algo, escríbeme por aquí.' },
    ],
  },
  {
    id: 'fuera',
    label: 'Fuera de horario',
    // En este escenario el pie del teléfono es un botón real de "Llamar a urgencias"
    callFooter: true,
    messages: [
      { from: 'user', time: '23:12', text: 'Hola, mi gata lleva todo el día sin comer y estoy preocupada.' },
      {
        from: 'bot',
        time: '23:12',
        text: 'Siento oírlo 💛 No puedo diagnosticar por chat, pero eso conviene que lo vea un veterinario cuanto antes. Ahora mismo estamos cerrados, pero tienes nuestro teléfono de urgencias aquí abajo. ¿Prefieres que te reserve hueco para mañana a primera hora?',
      },
      { from: 'user', time: '23:13', text: 'Sí, por favor' },
      {
        from: 'bot',
        time: '23:13',
        text: 'Anotado: mañana a las 9:30 (hora de ejemplo). Si empeora o notas que respira mal, llama ahora al teléfono de urgencias.',
      },
    ],
  },
];
