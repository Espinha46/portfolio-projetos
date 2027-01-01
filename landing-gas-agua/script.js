// Número de exemplo. Num site real, troque pelo WhatsApp da loja (DDI + DDD + número).
const WHATSAPP = "5511900000000";

const produtos = [
  { id: "p13", icone: "🔥", nome: "Botijão de gás P13", desc: "O de cozinha, 13 kg. Com instalação.", preco: 115 },
  { id: "p45", icone: "🏭", nome: "Botijão P45", desc: "45 kg, pra comércio e restaurante.", preco: 420 },
  { id: "agua20", icone: "💧", nome: "Galão de água 20 L", desc: "Água mineral, troca do galão vazio.", preco: 16 },
  { id: "registro", icone: "🔧", nome: "Registro + mangueira", desc: "Kit novo com abraçadeira, dentro da validade.", preco: 45 },
];

// Bairros atendidos e taxa de entrega (exemplo)
const bairros = {
  "Jardim Primavera": 0,
  "Vila Esperança": 0,
  "Parque das Flores": 3,
  "Jardim Ipê": 0,
  "Vila Nova": 5,
  "Conjunto Bela Vista": 5,
};

const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const carrinho = {};

// Monta os cards de produto
const lista = document.querySelector("#lista-produtos");
produtos.forEach((p) => {
  carrinho[p.id] = 0;
  const card = document.createElement("article");
  card.className = "produto";
  card.innerHTML = `
    <div class="produto__icone">${p.icone}</div>
    <h3>${p.nome}</h3>
    <p>${p.desc}</p>
    <div class="produto__preco">${moeda(p.preco)}</div>
    <div class="qtd">
      <button type="button" data-acao="menos" aria-label="Tirar um ${p.nome}">−</button>
      <span id="qtd-${p.id}">0</span>
      <button type="button" data-acao="mais" aria-label="Adicionar um ${p.nome}">+</button>
    </div>`;
  card.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      const delta = b.dataset.acao === "mais" ? 1 : -1;
      carrinho[p.id] = Math.max(0, carrinho[p.id] + delta);
      document.querySelector(`#qtd-${p.id}`).textContent = carrinho[p.id];
      atualizarResumo();
    })
  );
  lista.appendChild(card);
});

let bairroEscolhido = null;

function itensEscolhidos() {
  return produtos.filter((p) => carrinho[p.id] > 0);
}

function atualizarResumo() {
  const itens = itensEscolhidos();
  const subtotal = itens.reduce((s, p) => s + p.preco * carrinho[p.id], 0);
  const taxa = bairroEscolhido ? bairros[bairroEscolhido] : 0;
  document.querySelector("#resumo-total").textContent = moeda(subtotal + (itens.length ? taxa : 0));
  document.querySelector("#resumo-itens").textContent = itens.length
    ? itens.map((p) => `${carrinho[p.id]}x ${p.nome}`).join(", ") +
      (bairroEscolhido ? ` · entrega ${taxa ? moeda(taxa) : "grátis"}` : " · informe o bairro abaixo")
    : "Nenhum item escolhido";
  document.querySelector("#btn-pedido").disabled = itens.length === 0;
}

document.querySelector("#btn-pedido").addEventListener("click", () => {
  const itens = itensEscolhidos();
  const linhas = itens.map((p) => `• ${carrinho[p.id]}x ${p.nome} (${moeda(p.preco * carrinho[p.id])})`);
  const texto =
    `Olá! Quero fazer um pedido:\n${linhas.join("\n")}\n` +
    (bairroEscolhido ? `Bairro: ${bairroEscolhido}\n` : "") +
    `Total: ${document.querySelector("#resumo-total").textContent}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
});

// Área de entrega
const datalist = document.querySelector("#bairros");
const ul = document.querySelector("#lista-bairros");
Object.entries(bairros).forEach(([nome, taxa]) => {
  datalist.insertAdjacentHTML("beforeend", `<option value="${nome}">`);
  ul.insertAdjacentHTML("beforeend", `<li><span>${nome}</span><strong>${taxa ? moeda(taxa) : "Grátis"}</strong></li>`);
});

// Tira acento e deixa minúsculo, pra "jardim ipe" achar "Jardim Ipê"
const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

document.querySelector("#form-bairro").addEventListener("submit", (e) => {
  e.preventDefault();
  const digitado = normalizar(document.querySelector("#bairro").value);
  const resposta = document.querySelector("#resposta-bairro");
  if (!digitado) {
    resposta.textContent = "Digite o nome do bairro.";
    resposta.className = "resposta nao";
    return;
  }
  const achado = Object.keys(bairros).find((b) => normalizar(b) === digitado);
  if (achado) {
    bairroEscolhido = achado;
    const taxa = bairros[achado];
    resposta.textContent = `Entregamos no ${achado}! Taxa de entrega: ${taxa ? moeda(taxa) : "grátis"}.`;
    resposta.className = "resposta ok";
  } else {
    bairroEscolhido = null;
    resposta.textContent = "Ainda não chegamos aí. Chama no WhatsApp que a gente vê se dá pra encaixar.";
    resposta.className = "resposta nao";
  }
  atualizarResumo();
});

// Aberto ou fechado agora, pelo horário do navegador
function atualizarStatus() {
  const agora = new Date();
  const dia = agora.getDay(); // 0 = domingo
  const hora = agora.getHours() + agora.getMinutes() / 60;
  const faixa = dia === 0 ? [8, 13] : dia === 6 ? [7, 18] : [7, 20];
  const aberto = hora >= faixa[0] && hora < faixa[1];
  const status = document.querySelector("#status");
  status.textContent = aberto ? "● Aberto agora" : "● Fechado agora";
  status.className = `status ${aberto ? "aberto" : "fechado"}`;
}
atualizarStatus();
setInterval(atualizarStatus, 60000);

// Botão fixo de WhatsApp
document.querySelector("#whats-fixo").href =
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Queria saber sobre gás e água.")}`;
