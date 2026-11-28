// Calculadora simples feita com HTML, CSS e JavaScript.
// Eu não usei eval(): cada operação é calculada na função "calcular".

const visor = document.getElementById("visor");

let atual = "0";          // número que aparece no visor
let anterior = null;      // primeiro número da conta
let operador = null;      // + - * /
let limparNoProximo = false;

function atualizarVisor() {
  visor.textContent = atual;
}

function digitar(numero) {
  if (atual === "Erro") atual = "0";
  if (atual === "0" || limparNoProximo) {
    atual = numero;
    limparNoProximo = false;
  } else if (atual.length < 14) {
    atual += numero;
  }
  atualizarVisor();
}

function colocarPonto() {
  if (limparNoProximo || atual === "Erro") {
    atual = "0";
    limparNoProximo = false;
  }
  if (!atual.includes(".")) atual += ".";
  atualizarVisor();
}

function calcular(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b; // divisão por zero dá erro
  }
}

function igual() {
  if (operador === null) return;

  const resultado = calcular(anterior, parseFloat(atual), operador);
  if (resultado === null) {
    atual = "Erro";
  } else {
    // toFixed evita coisa tipo 0.1 + 0.2 = 0.30000000000000004
    atual = String(parseFloat(resultado.toFixed(10)));
  }

  operador = null;
  anterior = null;
  limparNoProximo = true;
  atualizarVisor();
}

function escolherOperador(op) {
  if (atual === "Erro") atual = "0";
  // se já tinha uma conta pendente (ex: 2 + 3 +), resolve antes
  if (operador !== null && !limparNoProximo) igual();
  anterior = parseFloat(atual);
  operador = op;
  limparNoProximo = true;
}

function limpar() {
  atual = "0";
  anterior = null;
  operador = null;
  limparNoProximo = false;
  atualizarVisor();
}

function apagar() {
  if (limparNoProximo || atual === "Erro") return;
  atual = atual.length > 1 ? atual.slice(0, -1) : "0";
  atualizarVisor();
}

// Liga os botões às funções
document.querySelectorAll("[data-num]").forEach((botao) => {
  botao.addEventListener("click", () => digitar(botao.dataset.num));
});
document.querySelectorAll("[data-op]").forEach((botao) => {
  botao.addEventListener("click", () => escolherOperador(botao.dataset.op));
});
document.querySelector("[data-acao='igual']").addEventListener("click", igual);
document.querySelector("[data-acao='ponto']").addEventListener("click", colocarPonto);
document.querySelector("[data-acao='limpar']").addEventListener("click", limpar);
document.querySelector("[data-acao='apagar']").addEventListener("click", apagar);

// Também dá pra usar o teclado
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") digitar(e.key);
  else if (["+", "-", "*", "/"].includes(e.key)) escolherOperador(e.key);
  else if (e.key === "Enter" || e.key === "=") igual();
  else if (e.key === "." || e.key === ",") colocarPonto();
  else if (e.key === "Backspace") apagar();
  else if (e.key === "Escape") limpar();
});
