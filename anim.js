// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  {text: "Was a long and dark December",time:35 },
  { text: "From the rooftops, I remember", time: 36 },
  { text: "There was snow,", time: 41 },
  { text: "White snow.", time: 44 },
  { text: "Clearly I remember", time: 47 },
  { text: "From the windows they were watching,", time: 49 },
  { text: "While we froze", time: 52 },
  { text: "Down below.", time: 53 },
  { text: "When the future's architectured", time: 60 },
  { text: "By a carnival of,", time: 62 },
  { text: "Idiots on show,", time: 63 },
  { text: "You'd better lie low.", time: 68 },
  { text: "If you love me,", time: 71 },
  { text: "Won't you let me know?", time: 72.5 },
  { text: "Was a long and dark December", time: 83 },
  { text: "When the banks", time: 86 },
  { text: "Became cathedrals,", time: 87 },
  { text: "And the fox", time: 89 },
  { text: "Became God,", time: 90 },
  { text: "Priests clutched onto Bibles", time: 96 },
  { text: "Hollowed out to fit their rifles", time: 99 },
  { text: "And the cross", time: 102 },
  { text: "Was held aloft.", time: 103 },
  { text: "Bury me in armour", time: 109 },
  { text: "When I'm dead and hit the ground", time: 111 },
  { text: "My nerves are poles", time: 114 },
  { text: "That unfroze", time: 115 },
  { text: "And if you love me", time: 122 },
  { text: "Won't you let me know?", time: 123 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 4.5
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);