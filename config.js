// ÚNICO archivo que hay que editar. Lo que quede vacío ("") se muestra como pendiente.
window.TARJETA = {
  nombre: "Alejandra",
  apellido: "Viera Orellana",
  cargo: "",                 // vacío = no se muestra
  empresa: "Mary Kay",
  telefono: "+15712430390",              // con código de país: "+1..."
  email: "",
  web: "",                   // su página oficial de Mary Kay
  color: "#ff5cae",          // color del holograma
  redes: { instagram: "https://www.instagram.com/alevieraorellana/", whatsapp: "https://wa.me/15712430390", facebook: "https://www.facebook.com/alevieraorellana", tiktok: "https://www.tiktok.com/@alevieraorellana" }, // enlaces completos https://
  vistas: ["medios/pose.webp"], // foto de la misma pose: se ve hasta que carga el video
  video: "medios/holograma.mp4?v=3",                 // video de cuerpo entero ya preparado; vacío = usa las fotos
  retrato: "",                  // vacío = siempre cuerpo entero; "medios/cara.webp" = retrato al hablar
  // espera: si nadie toca nada por estos segundos, se reproduce una vez este video
  espera: { segundos: 10, video: "medios/espera.mp4" },
  // audio: su voz real en mp3 ("medios/saludo.mp3"). Vacío = solo aparece el texto.
  // video (opcional): cuerpo entero moviendo los labios, ya sin fondo.
  saludo: { audio: "medios/saludo.mp3", video: "medios/saludo.mp4", texto: "Hola, qué gusto conocerte. Toca una pregunta y te cuento." },
  preguntas: [
    { p: "¿Qué haces?", audio: "medios/que-haces.mp3", video: "medios/que-haces.mp4", texto: "Ayudo a mujeres a encontrar el maquillaje y el cuidado de piel que les va, y guío a mi equipo de consultoras." },
    { p: "Quiero probar", audio: "medios/quiero-probar.mp3", video: "medios/quiero-probar.mp4", texto: "Guarda mi contacto, escríbeme y agendamos una sesión de belleza." },
    { p: "Quiero unirme", audio: "medios/quiero-unirme.mp3", video: "medios/quiero-unirme.mp4", texto: "Me encantará platicar contigo. Te explico cómo funciona y resuelvo tus dudas, sin compromiso." }
  ]
};
