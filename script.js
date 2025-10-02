const frases = [
  "El éxito es la suma de pequeños esfuerzos repetidos cada día.",
  "Nunca es tarde para ser lo que podrías haber sido.",
  "La disciplina vence al talento cuando el talento no se disciplina.",
  "Cree en ti mismo y estarás a mitad de camino.",
  "El fracaso es la oportunidad de empezar de nuevo con más inteligencia.",
  "Haz hoy lo que otros no quieren, haz mañana lo que otros no pueden."
];

function mostrarFrase() {
  const randomIndex = Math.floor(Math.random() * frases.length);
  document.getElementById("frase").innerText = frases[randomIndex];
}
