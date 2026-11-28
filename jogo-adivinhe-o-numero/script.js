// Jogo "Adivinhe o número" em JavaScript.
// O computador sorteia um número de 1 a 100 e o jogador tenta acertar.

const MAX_TENTATIVAS = 7;

const form = document.getElementById("form");
const campoPalpite = document.getElementById("palpite");
const botaoPalpite = document.getElementById("botao-palpite");
const mensagem = document.getElementById("mensagem");
const restantesEl = document.getElementById("restantes");
const historicoEl = document.getElementById("historico");
const recordeEl = document.getElementById("recorde");
const botaoReiniciar = document.getElementById("reiniciar");

let numeroSecreto;
let tentativasFeitas;
let palpites;
let jogoAcabou;

function sortearNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

function carregarRecorde() {
  const salvo = localStorage.getItem("recorde-adivinhe");
  recordeEl.textContent = salvo ? salvo + " tentativas" : "-";
}

function salvarRecorde(tentativas) {
  const salvo = parseInt(localStorage.getItem("recorde-adivinhe"), 10);
  if (!salvo || tentativas < salvo) {
    localStorage.setItem("recorde-adivinhe", tentativas);
  }
  carregarRecorde();
}

function atualizarTela() {
  restantesEl.textContent = MAX_TENTATIVAS - tentativasFeitas;
  historicoEl.textContent = palpites.length ? palpites.join(", ") : "-";
}

function terminarJogo() {
  jogoAcabou = true;
  campoPalpite.disabled = true;
  botaoPalpite.disabled = true;
}

function novoJogo() {
  numeroSecreto = sortearNumero();
  tentativasFeitas = 0;
  palpites = [];
  jogoAcabou = false;
  campoPalpite.disabled = false;
  botaoPalpite.disabled = false;
  campoPalpite.value = "";
  campoPalpite.focus();
  mostrarMensagem("", "");
  atualizarTela();
  carregarRecorde();
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // não deixa a página recarregar
  if (jogoAcabou) return;

  const palpite = parseInt(campoPalpite.value, 10);

  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mostrarMensagem("Digite um número entre 1 e 100.", "erro");
    return;
  }
  if (palpites.includes(palpite)) {
    mostrarMensagem("Você já tentou esse número.", "erro");
    return;
  }

  palpites.push(palpite);
  tentativasFeitas++;

  if (palpite === numeroSecreto) {
    mostrarMensagem("Acertou! Era " + numeroSecreto + " e você usou " + tentativasFeitas + " tentativa(s).", "acerto");
    salvarRecorde(tentativasFeitas);
    terminarJogo();
  } else if (tentativasFeitas >= MAX_TENTATIVAS) {
    mostrarMensagem("Acabaram as tentativas. O número era " + numeroSecreto + ".", "erro");
    terminarJogo();
  } else if (palpite < numeroSecreto) {
    mostrarMensagem("Maior! O número é maior que " + palpite + ".", "dica");
  } else {
    mostrarMensagem("Menor! O número é menor que " + palpite + ".", "dica");
  }

  campoPalpite.value = "";
  campoPalpite.focus();
  atualizarTela();
});

botaoReiniciar.addEventListener("click", novoJogo);

document.getElementById("max-tentativas").textContent = MAX_TENTATIVAS;
novoJogo();
