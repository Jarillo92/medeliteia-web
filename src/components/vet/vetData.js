// Textos de la landing de veterinarias. Todo es de muestra: solo el nombre de la clínica es "tuyo".
export const SERVICES = [
  { id: 'consulta', title: 'Consulta y vacunas', text: 'Revisiones y vacunas para que tu mascota crezca sana, a su ritmo.' },
  { id: 'cirugia', title: 'Cirugía y anestesia', text: 'Te explicamos cada paso antes y te mantenemos al tanto después.' },
  { id: 'analisis', title: 'Análisis y pruebas', text: 'Pruebas que nos ayudan a entender qué le pasa a tu mascota.' },
  { id: 'dental', title: 'Dental', text: 'Miramos su boca con calma y te contamos cómo cuidarla en casa.' },
  { id: 'gatos', title: 'Gatos sin estrés', text: 'Trato tranquilo y sin prisas, para que venir no sea un drama.' },
  { id: 'urgencias', title: 'Urgencias', text: 'Si algo no va bien, llámanos y te orientamos.' },
];

export const STEPS = [
  { title: 'Escríbenos por WhatsApp', text: 'A cualquier hora, con el móvil en la mano y sin esperar al teléfono.' },
  { title: 'Te proponemos hueco', text: 'Te decimos qué días y horas hay libres y eliges el que mejor te venga.' },
  { title: 'Te recordamos la cita', text: 'Te escribimos antes de la visita para que no se te pase.' },
];

export const TEAM = [
  { role: 'Veterinaria titular', variant: 0 },
  { role: 'Veterinario', variant: 1 },
  { role: 'Auxiliar clínica', variant: 2 },
];

export const HOURS = [
  { day: 'Lunes a viernes', time: '9:30 – 20:00' },
  { day: 'Sábado', time: '10:00 – 14:00' },
  { day: 'Domingo', time: 'Solo urgencias' },
];

export const FAQ = [
  {
    q: '¿Necesito cita?',
    a: 'Para consulta, vacunas y pruebas lo mejor es pedir cita: así tenemos tiempo para tu mascota y evitamos esperas. Escríbenos por WhatsApp y te proponemos hueco. Si es una urgencia, llámanos directamente.',
  },
  {
    q: '¿Atendéis urgencias?',
    a: 'Sí, en el horario de urgencias que ves arriba. Fuera de ese horario, llama y te orientamos sobre qué hacer.',
  },
  {
    q: '¿Puedo pedir cita fuera de horario?',
    a: 'Sí. Escríbenos por WhatsApp cuando quieras: te contesta el asistente, te propone hueco y queda anotado para cuando abramos.',
  },
  {
    q: '¿Cómo sé qué vacunas necesita mi mascota?',
    a: 'Depende de su edad, de si es perro, gato u otro animal y de cómo vive, así que no hay una pauta igual para todos. En la consulta el veterinario revisa su historial y te dice qué le toca y cuándo.',
  },
];

// Reseñas de EJEMPLO: inventadas y marcadas como tales en la tarjeta. Sin estrellas, notas, cifras ni nombre de clínica.
export const REVIEWS = [
  { text: 'Les escribí por WhatsApp un domingo y a la mañana siguiente ya tenía hueco. Un trato muy cercano.', author: 'Laura M. · dueña de Toby' },
  { text: 'Me avisaron de la vacuna justo a tiempo. Se agradece que se acuerden por ti.', author: 'Carlos R. · dueño de Luna' },
  { text: 'Pedir cita fue tan fácil como mandar un mensaje, y nos lo explicaron todo con calma.', author: 'Marta S. · dueña de Mishi' },
];
