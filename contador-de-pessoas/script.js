// Contador de pessoas com lotação máxima.
// Os valores ficam salvos no localStorage, então não perde se atualizar a página.

const contagemEl = document.getElementById("contagem");
const statusEl = document.getElementById("status");
const totalEl = document.getElementById("total");
const limiteEl = document.getElementById("limite");
const botaoEntra = document.getElementById("entra");
const botaoSai = document.getElementById("sai");
const botaoZerar = document.getElementById("zerar");

let dentro = 0;      // pessoas no lugar agora
let totalEntrou = 0; // quantas já entraram no dia

function salvar() {
  localStorage.setItem("contador", JSON.stringify({ dentro, totalEntrou, limite: limiteEl.value }));
}

function carregar() {
  const salvo = JSON.parse(localStorage.getItem("contador"));
  if (salvo) {
    dentro = salvo.dentro;
    totalEntrou = salvo.totalEntrou;
    limiteEl.value = salvo.limite;
  }
}

function pegarLimite() {
  const limite = parseInt(limiteEl.value, 10);
  return limite > 0 ? limite : 1;
}

function atualizarTela() {
  const limite = pegarLimite();
  contagemEl.textContent = dentro;
  totalEl.textContent = totalEntrou;

  statusEl.className = "status";
  if (dentro >= limite) {
    statusEl.textContent = "Lotado!";
    statusEl.classList.add("cheio");
  } else if (dentro >= limite * 0.8) {
    statusEl.textContent = "Quase lotado";
    statusEl.classList.add("quase");
  } else {
    statusEl.textContent = "Tem espaço";
  }

  botaoEntra.disabled = dentro >= limite;
  botaoSai.disabled = dentro <= 0;
  salvar();
}

botaoEntra.addEventListener("click", () => {
  if (dentro < pegarLimite()) {
    dentro++;
    totalEntrou++;
    atualizarTela();
  }
});

botaoSai.addEventListener("click", () => {
  if (dentro > 0) {
    dentro--;
    atualizarTela();
  }
});

botaoZerar.addEventListener("click", () => {
  if (confirm("Zerar a contagem?")) {
    dentro = 0;
    totalEntrou = 0;
    atualizarTela();
  }
});

limiteEl.addEventListener("input", atualizarTela);

carregar();
atualizarTela();
