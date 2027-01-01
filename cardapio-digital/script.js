// Número de exemplo. Num cardápio de verdade, troque pelo WhatsApp da lanchonete (DDI + DDD + número).
const WHATSAPP = "5511900000000";
const TAXA_ENTREGA = 6;

const cardapio = [
  { categoria: "Lanches", itens: [
    { id: "xsalada", icone: "🍔", nome: "X-Salada", desc: "Hambúrguer 120 g, queijo, alface, tomate e maionese da casa.", preco: 22 },
    { id: "xbacon", icone: "🥓", nome: "X-Bacon", desc: "Hambúrguer 120 g, queijo, bacon crocante e cebola na chapa.", preco: 27 },
    { id: "xtudo", icone: "🍔", nome: "X-Tudo", desc: "Dois hambúrgueres, ovo, presunto, bacon, queijo e salada.", preco: 34 },
    { id: "frango", icone: "🐔", nome: "X-Frango", desc: "Frango desfiado com catupiry, milho e queijo.", preco: 25 },
  ]},
  { categoria: "Porções", itens: [
    { id: "fritas", icone: "🍟", nome: "Batata frita", desc: "Porção de 400 g, com cheddar e bacon por cima.", preco: 28 },
    { id: "calabresa", icone: "🌭", nome: "Calabresa acebolada", desc: "500 g, acompanha pão francês.", preco: 32 },
    { id: "mandioca", icone: "🥔", nome: "Mandioca frita", desc: "Porção de 400 g, sequinha.", preco: 24 },
  ]},
  { categoria: "Bebidas", itens: [
    { id: "refri-lata", icone: "🥤", nome: "Refrigerante lata", desc: "350 ml, vários sabores.", preco: 6 },
    { id: "refri-2l", icone: "🍾", nome: "Refrigerante 2 L", desc: "Pra dividir com a família.", preco: 14 },
    { id: "suco", icone: "🍊", nome: "Suco natural", desc: "Laranja ou limão, 500 ml.", preco: 10 },
  ]},
  { categoria: "Sobremesas", itens: [
    { id: "acai", icone: "🍨", nome: "Açaí 300 ml", desc: "Com granola, banana e leite condensado.", preco: 16 },
    { id: "pudim", icone: "🍮", nome: "Pudim de leite", desc: "Fatia caseira.", preco: 9 },
  ]},
];

const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const todos = cardapio.flatMap((c) => c.itens);
const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");

// O carrinho fica salvo no navegador: se fechar a aba, o pedido continua lá
let carrinho = JSON.parse(localStorage.getItem("carrinho-rua-sete") || "{}");
const salvar = () => localStorage.setItem("carrinho-rua-sete", JSON.stringify(carrinho));

// ----- Monta as abas e o cardápio
document.querySelector("#abas").innerHTML = cardapio
  .map((c, i) => `<a href="#${slug(c.categoria)}" class="${i === 0 ? "ativo" : ""}">${c.categoria}</a>`).join("");

document.querySelector("#cardapio").innerHTML = cardapio.map((c) => `
  <section class="categoria" id="${slug(c.categoria)}">
    <h2>${c.categoria}</h2>
    ${c.itens.map((i) => `
      <article class="item">
        <div class="item__foto">${i.icone}</div>
        <div>
          <h3>${i.nome}</h3>
          <p>${i.desc}</p>
          <div class="item__preco">${moeda(i.preco)}</div>
        </div>
        <button class="add" data-id="${i.id}" aria-label="Adicionar ${i.nome}">+</button>
      </article>`).join("")}
  </section>`).join("");

document.querySelectorAll(".add").forEach((b) =>
  b.addEventListener("click", () => {
    carrinho[b.dataset.id] = (carrinho[b.dataset.id] || 0) + 1;
    atualizar();
  })
);

// Marca a aba da categoria que está na tela
const abas = document.querySelectorAll(".abas a");
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) abas.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === `#${e.target.id}`));
  });
}, { rootMargin: "-160px 0px -60% 0px" });
document.querySelectorAll(".categoria").forEach((s) => observador.observe(s));

// ----- Carrinho
const form = document.querySelector("#form-pedido");
const ehEntrega = () => form.elements.tipo.value === "entrega";

function contas() {
  const linhas = Object.entries(carrinho).filter(([, q]) => q > 0)
    .map(([id, q]) => ({ ...todos.find((i) => i.id === id), q }));
  const subtotal = linhas.reduce((s, l) => s + l.preco * l.q, 0);
  const taxa = ehEntrega() && linhas.length ? TAXA_ENTREGA : 0;
  return { linhas, subtotal, taxa, total: subtotal + taxa };
}

function atualizar() {
  salvar();
  const { linhas, subtotal, taxa, total } = contas();
  const qtd = linhas.reduce((s, l) => s + l.q, 0);

  document.querySelectorAll(".add").forEach((b) => {
    const q = carrinho[b.dataset.id] || 0;
    b.textContent = q ? q : "+";
    b.classList.toggle("no-carrinho", q > 0);
  });

  const barra = document.querySelector("#abrir-carrinho");
  barra.hidden = qtd === 0;
  document.querySelector("#barra-qtd").textContent = `${qtd} ${qtd === 1 ? "item" : "itens"}`;
  document.querySelector("#barra-total").textContent = moeda(total);

  document.querySelector("#itens").innerHTML = linhas.map((l) => `
    <li>
      <span class="nome">${l.nome}<small>${moeda(l.preco)} cada</small></span>
      <span class="qtd">
        <button type="button" data-id="${l.id}" data-d="-1" aria-label="Tirar um">−</button>
        <strong>${l.q}</strong>
        <button type="button" data-id="${l.id}" data-d="1" aria-label="Pôr mais um">+</button>
      </span>
      <strong>${moeda(l.preco * l.q)}</strong>
    </li>`).join("") || `<li>Seu pedido está vazio.</li>`;
  document.querySelectorAll("#itens button").forEach((b) =>
    b.addEventListener("click", () => {
      carrinho[b.dataset.id] = Math.max(0, (carrinho[b.dataset.id] || 0) + Number(b.dataset.d));
      if (!carrinho[b.dataset.id]) delete carrinho[b.dataset.id];
      atualizar();
      if (!Object.keys(carrinho).length) fechar();
    })
  );

  document.querySelector("#subtotal").textContent = moeda(subtotal);
  document.querySelector("#taxa").textContent = taxa ? moeda(taxa) : "Grátis";
  document.querySelector("#total").textContent = moeda(total);
}

// Abre e fecha a gaveta do pedido
const gaveta = document.querySelector("#carrinho");
const fundo = document.querySelector("#fundo");
function abrir() { gaveta.classList.add("aberto"); gaveta.setAttribute("aria-hidden", "false"); fundo.hidden = false; }
function fechar() { gaveta.classList.remove("aberto"); gaveta.setAttribute("aria-hidden", "true"); fundo.hidden = true; }
document.querySelector("#abrir-carrinho").addEventListener("click", abrir);
document.querySelector("#fechar-carrinho").addEventListener("click", fechar);
fundo.addEventListener("click", fechar);

// Campos que aparecem só quando fazem sentido
form.addEventListener("change", () => {
  document.querySelector("#campo-endereco").hidden = !ehEntrega();
  document.querySelector("#campo-troco").hidden = form.elements.pagamento.value !== "Dinheiro";
  atualizar();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { linhas, subtotal, taxa, total } = contas();
  const erro = document.querySelector("#erro");
  const endereco = form.elements.endereco.value.trim();
  const troco = parseFloat(form.elements.troco.value.replace(",", "."));
  if (!linhas.length) { erro.textContent = "Escolhe pelo menos um item."; return; }
  if (ehEntrega() && endereco.length < 8) { erro.textContent = "Coloca o endereço completo pra entrega."; return; }
  if (form.elements.pagamento.value === "Dinheiro" && form.elements.troco.value && !(troco >= total)) {
    erro.textContent = `O troco tem que ser pra um valor maior que ${moeda(total)}.`;
    return;
  }
  erro.textContent = "";
  const msg = [
    "Olá! Quero fazer um pedido:",
    ...linhas.map((l) => `• ${l.q}x ${l.nome} (${moeda(l.preco * l.q)})`),
    form.elements.obs.value.trim() ? `Obs.: ${form.elements.obs.value.trim()}` : "",
    `Subtotal: ${moeda(subtotal)}`,
    ehEntrega() ? `Entrega: ${moeda(taxa)}\nEndereço: ${endereco}` : "Vou retirar no balcão",
    `Total: ${moeda(total)}`,
    `Pagamento: ${form.elements.pagamento.value}` + (form.elements.pagamento.value === "Dinheiro" && troco ? ` (troco pra ${moeda(troco)})` : ""),
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

atualizar();
