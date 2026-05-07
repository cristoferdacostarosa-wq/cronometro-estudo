// Estado do cronômetro
let segundos = 0;
let intervaloId = null;

// Referências aos elementos do HTML
const display = document.getElementById("display");
const btnIniciar = document.getElementById("btn-iniciar");
const btnPausar = document.getElementById("btn-pausar");
const btnZerar = document.getElementById("btn-zerar");

// Recebe um número e devolve string com pelo menos 2 dígitos ("5" -> "05")
function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function atualizarDisplay() {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segs = segundos % 60;
  display.textContent = `${doisDigitos(horas)}:${doisDigitos(minutos)}:${doisDigitos(segs)}`;
}

function iniciar() {
  // Evita criar dois intervalos rodando em paralelo
  if (intervaloId !== null) return;

  intervaloId = setInterval(() => {
    segundos = segundos + 1;
    atualizarDisplay();
  }, 1000);
}

function pausar() {
  clearInterval(intervaloId);
  intervaloId = null;
}

function zerar() {
  pausar();
  segundos = 0;
  atualizarDisplay();
}

btnIniciar.addEventListener("click", iniciar);
btnPausar.addEventListener("click", pausar);
btnZerar.addEventListener("click", zerar);
