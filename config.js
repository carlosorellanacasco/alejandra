// ÚNICO archivo que hay que editar. Lo que quede vacío ("") se muestra como pendiente.
window.TARJETA = {
  nombre: "Alejandra",
  apellido: "Viera de Orellana",
  cargo: "",                 // vacío = no se muestra
  empresa: "Mary Kay",
  telefono: "+15712430390",              // con código de país: "+1..."
  email: "",
  web: "",                   // su página oficial de Mary Kay
  blog: "blog.html",         // botón "Leer mi blog"; vacío = "Ver en mi espacio"
  color: "#ff5cae",          // color del holograma
  redes: { instagram: "https://www.instagram.com/alevieraorellana/", whatsapp: "https://wa.me/15712430390", facebook: "https://www.facebook.com/alevieraorellana", tiktok: "https://www.tiktok.com/@alevieraorellana" }, // enlaces completos https://
  vistas: ["medios/pose.webp"], // foto de la misma pose: se ve hasta que carga el video
  video: "medios/pose-labial.mp4", // cuerpo entero: 10 s de pose y después el labial; se repite solo
  retrato: "",                  // vacío = siempre cuerpo entero; "medios/cara.webp" = retrato al hablar
  // audio: su voz real en mp3 ("medios/saludo.mp3"). Vacío = solo aparece el texto.
  // video (opcional): cuerpo entero moviendo los labios, ya sin fondo.
  saludo: { audio: "medios/saludo.mp3", video: "medios/saludo.mp4", texto: "Hola, qué gusto conocerte. Toca una pregunta y te cuento." },
  preguntas: [
    { p: "¿Qué haces?", audio: "medios/que-haces.mp3", video: "medios/que-haces.mp4", texto: "Ayudo a mujeres a encontrar el maquillaje y el cuidado de piel que les va, y guío a mi equipo de consultoras." },
    { p: "Quiero probar", audio: "medios/quiero-probar.mp3", video: "medios/quiero-probar.mp4", texto: "Guarda mi contacto, escríbeme y agendamos una sesión de belleza." },
    { p: "Quiero unirme", audio: "medios/quiero-unirme.mp3", video: "medios/quiero-unirme.mp4", texto: "Me encantará platicar contigo. Te explico cómo funciona y resuelvo tus dudas, sin compromiso." }
  ]
};
