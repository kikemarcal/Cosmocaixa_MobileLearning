export const questions = [
  {
    id: 1,
    order: 1,
    module: "Mecánica",
    title: "El Péndulo de Foucault",
    type: "test",
    prompt: "El gran péndulo del hall del museo oscila continuamente sin detenerse. ¿Qué principio tecnológico/físico se aplica en el techo para compensar el rozamiento con el aire y que no se pare?",
    options: [
      { id: "a", text: "Un electroimán que le da un pequeño impulso en el centro." },
      { id: "b", text: "Un motor de viento oculto en la base de la esfera." },
      { id: "c", text: "No lleva nada, el rozamiento en Barcelona es nulo." },
      { id: "d", text: "Una cuerda que se enrosca y desenrosca mediante poleas." }
    ],
    correctAnswer: "a",
    hint: "Fíjate en la parte superior del cable: se utiliza un sistema electromagnético sincronizado.",
    prerequisiteId: null, // Disponible desde el inicio
  },
  {
    id: 2,
    order: 2,
    module: "Materiales",
    title: "Análisis de estructuras",
    type: "text",
    prompt: "Observa la rampa en espiral de acceso a la Sala Universo (el árbol de madera que sostiene la estructura). Explica brevemente por qué crees que se eligió esa geometría helicoidal desde el punto de vista de la ingeniería.",
    placeholder: "Escribe tu observación aquí...",
    hint: "Piensa en la accesibilidad, la distribución de cargas y el aprovechamiento del espacio.",
    prerequisiteId: 1, // Requiere acertar la pregunta 1
  },
  {
    id: 3,
    order: 3,
    module: "Electromagnetismo",
    title: "Generación de energía",
    type: "test",
    prompt: "En los módulos interactivos de electricidad y magnetismo, cuando mueves rápidamente un imán dentro de una bobina de cobre, se enciende una bombilla. ¿Qué fenómeno estás aplicando?",
    options: [
      { id: "a", text: "Efecto Doppler" },
      { id: "b", text: "Inducción electromagnética" },
      { id: "c", text: "Fisión nuclear" },
      { id: "d", text: "Conducción térmica" }
    ],
    correctAnswer: "b",
    hint: "Es el principio descubierto por Faraday que usan las centrales eólicas e hidroeléctricas.",
    prerequisiteId: 1, // También se desbloquea al acertar la 1
  },
  {
    id: 4,
    order: 4,
    module: "Óptica y Comunicaciones",
    title: "La luz que viaja por cables",
    type: "test",
    prompt: "La fibra óptica que transmite internet utiliza un principio que puedes ver en los módulos de luz y espejos. ¿Qué le ocurre al haz de luz dentro de la fibra para no escaparse?",
    options: [
      { id: "a", text: "Se absorbe por las paredes de plástico." },
      { id: "b", text: "Sufre reflexión total interna en las paredes." },
      { id: "c", text: "Viaja más despacio gracias a una resistencia." },
      { id: "d", text: "Se convierte en ondas de sonido." }
    ],
    correctAnswer: "b",
    hint: "La luz rebota continuamente dentro del núcleo transparente como en un espejo perfecto.",
    prerequisiteId: 3, // Requiere acertar la pregunta 3
  },
  {
    id: 5,
    order: 5,
    module: "Reto Final",
    title: "De la ciencia a la tecnología",
    type: "text",
    prompt: "Elige uno de los módulos de la Sala Universo que más te haya llamado la atención y propón una aplicación tecnológica cotidiana que aún no exista (o cómo mejorarías una actual) basada en ese principio.",
    placeholder: "Describe el módulo y tu idea...",
    hint: "No hay una respuesta única; sé creativo y justifica el principio tecnológico.",
    prerequisiteId: 3, // Requiere acertar la pregunta 3
  }
];