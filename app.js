// --------- Botón mensajes kawaii ---------
const btn = document.getElementById("btnMensaje");
const mensaje = document.getElementById("mensaje");

const frases = [
  "🌸Espero la pases exelente el dia de hoy , yo se que es un gran dia para ti felices 18 años 🌸",
  "💖 J’espère que tu passes une excellente journée aujourd’hui, je sais que c’est une journée très spéciale pour toi. Joyeux 18e anniversaire ! 💖",
  "✨ I hope you have an excellent day today, I know it’s a very special day for you. Happy 18th birthday! ✨",
  " Gracias por haber estado y haciendo  parte de mi.  "
  
];

btn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * frases.length);
  mensaje.textContent = frases[random];
});

// --------- Carrusel de fondo ---------
const fondos = [
  "Imagenes/fondo.png",
  "Imagenes/fondo2.png",
  "Imagenes/fondo3.png"
];

let indice = 0;

function cambiarFondo() {
  document.body.style.backgroundImage = `url('${fondos[indice]}')`;
  indice = (indice + 1) % fondos.length;
}

// Inicial + intervalo cada 5 segundos
cambiarFondo();
setInterval(cambiarFondo, 5000);
