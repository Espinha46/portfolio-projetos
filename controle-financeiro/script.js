// Controle financeiro simples: cadastra receitas e despesas e mostra o saldo.
// Os lançamentos ficam salvos no localStorage do navegador.

const form = document.getElementById("form");
const descricaoEl = document.getElementById("descricao");
const valorEl = document.getElementById("valor");
const tipoEl = document.getElementById("tipo");
const listaEl = document.getElementById("lista");
const vazioEl = document.getElementById("vazio");
const receitasEl = document.getElementById("receitas");
const despesasEl = document.getElementById("despesas");
const saldoEl = document.getElementById("saldo");

let lancamentos = JSON.parse(localStorage.getItem("lancamentos")) || [];

function formatar(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function salvar() {
  localStorage.setItem("lancamentos", JSON.stringify(lancamentos));
}

function calcularTotais() {
  let receitas = 0;
  let despesas = 0;
  for (const item of lancamentos) {
    if (item.tipo === "receita") receitas += item.valor;
    else despesas += item.valor;
  }
  return { receitas, despesas, saldo: receitas - despesas };
}

function desenharLista() {
  listaEl.innerHTML = "";
  vazioEl.style.display = lancamentos.length ? "none" : "block";

  lancamentos.forEach((item) => {
    const li = document.createElement("li");
    li.className = item.tipo;

    const nome = document.createElement("span");
    nome.textContent = item.descricao; // textContent evita injetar HTML

    const valor = document.createElement("span");
    valor.className = "valor";
    valor.textContent = (item.tipo === "despesa" ? "- " : "+ ") + formatar(item.valor);

    const botaoApagar = document.createElement("button");
    botaoApagar.textContent = "✕";
    botaoApagar.title = "Apagar";
    botaoApagar.addEventListener("click", () => apagar(item.id));

    li.append(nome, valor, botaoApagar);
    listaEl.appendChild(li);
  });
}

function atualizarResumo() {
  const totais = calcularTotais();
  receitasEl.textContent = formatar(totais.receitas);
  despesasEl.textContent = formatar(totais.despesas);
  saldoEl.textContent = formatar(totais.saldo);
  saldoEl.className = totais.saldo < 0 ? "vermelho" : "verde";
}

function atualizarTela() {
  desenharLista();
  atualizarResumo();
  salvar();
}

function apagar(id) {
  lancamentos = lancamentos.filter((item) => item.id !== id);
  atualizarTela();
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const descricao = descricaoEl.value.trim();
  const valor = parseFloat(valorEl.value);
  if (!descricao || isNaN(valor) || valor <= 0) return;

  lancamentos.push({
    id: Date.now(),
    descricao: descricao,
    valor: valor,
    tipo: tipoEl.value,
  });

  form.reset();
  tipoEl.value = "despesa";
  descricaoEl.focus();
  atualizarTela();
});

atualizarTela();
