var vidas = 3;
var victorias = 0; 

var resultado = document.getElementById("resultado");
var vidasTexto = document.getElementById("vidas");
var botonReiniciar = document.getElementById("reiniciar");
var eleccionPCTexto = document.getElementById("eleccionPC");
var mensajeFinal = document.getElementById("mensajeFinal"); 

actualizarVidas(); 

document.getElementById("piedra").addEventListener("click", function() {
   jugar("piedra");
});
document.getElementById("papel").addEventListener("click", function() {
   jugar("papel");
});
document.getElementById("tijera").addEventListener("click", function() {
   jugar("tijera");
});

function jugar(eleccionJugador) {

   if (vidas <= 0 || victorias >= 5) { 
       return;
   }

   var opciones = ["piedra", "papel", "tijera"];
   var numeroAleatorio = Math.floor(Math.random() * 3);
   var eleccionPC = opciones[numeroAleatorio];

   eleccionPCTexto.textContent = eleccionPC.toUpperCase();

   if (eleccionJugador === eleccionPC) {
       resultado.textContent = "Empate 🤝";
   }
   else if (
       (eleccionJugador === "piedra" && eleccionPC === "tijera") ||
       (eleccionJugador === "papel" && eleccionPC === "piedra") ||
       (eleccionJugador === "tijera" && eleccionPC === "papel")
   ) {
       victorias++; 
       resultado.textContent = "¡Ganaste! 🎉 Tu rival eligió " + eleccionPC +
       " | Victorias: " + victorias;

   }
   else {
       vidas--;
       resultado.textContent = "Perdiste 😢 Tu rival eligió " + eleccionPC;
       actualizarVidas();
   }

   if (victorias === 5) {
       mensajeFinal.textContent = "🏆 ¡VICTORIA! Has ganado 5 partidas";
       mensajeFinal.style.display = "block";
       botonReiniciar.style.display = "inline-block";
   }

   if (vidas === 0) {
       mensajeFinal.textContent = "💀 GAME OVER 💀 Has ganado " + victorias + " partidas";
       mensajeFinal.style.display = "block";
       botonReiniciar.style.display = "inline-block";
   }
}

function actualizarVidas() {
   var corazones = "";
   for (var i = 0; i < vidas; i++) {
       corazones += "❤️ ";
   }
   vidasTexto.textContent = corazones;
}

botonReiniciar.addEventListener("click", function() {
   vidas = 3;
   victorias = 0; 
   actualizarVidas();
   resultado.textContent = "";
   eleccionPCTexto.textContent = "";
   mensajeFinal.style.display = "none";
   botonReiniciar.style.display = "none";
});