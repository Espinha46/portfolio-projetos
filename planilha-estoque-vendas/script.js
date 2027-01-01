// Mesmos dados de exemplo da planilha controle-estoque-vendas.xlsx
const DADOS = {"produtos": [["P01", "Arroz 5 kg", "Mercearia", 21.9, 29.9, 30, 10], ["P02", "Feijão carioca 1 kg", "Mercearia", 6.2, 8.99, 40, 12], ["P03", "Óleo de soja 900 ml", "Mercearia", 5.4, 7.49, 10, 12], ["P04", "Café 500 g", "Mercearia", 14.8, 19.9, 24, 8], ["P05", "Açúcar 5 kg", "Mercearia", 16.5, 22.9, 8, 6], ["P06", "Leite integral 1 L", "Laticínios", 4.1, 5.69, 60, 24], ["P07", "Detergente 500 ml", "Limpeza", 1.9, 2.99, 48, 12], ["P08", "Sabão em pó 1 kg", "Limpeza", 9.8, 13.9, 20, 6], ["P09", "Papel higiênico 12 rolos", "Higiene", 15.9, 21.9, 10, 6], ["P10", "Refrigerante 2 L", "Bebidas", 6.9, 9.99, 30, 10]], "entradas": [["2026-12-10", "P06", 24], ["2026-12-10", "P02", 12], ["2026-12-18", "P01", 10], ["2026-12-18", "P10", 24], ["2026-12-23", "P04", 12]], "vendas": [["2026-12-01", "P10", 4, 0, "Pix"], ["2026-12-01", "P09", 1, 0, "Pix"], ["2026-12-02", "P02", 1, 5, "Cartão crédito"], ["2026-12-02", "P01", 1, 5, "Pix"], ["2026-12-02", "P09", 1, 0, "Pix"], ["2026-12-03", "P06", 1, 0, "Pix"], ["2026-12-03", "P06", 2, 0, "Cartão crédito"], ["2026-12-03", "P02", 1, 0, "Dinheiro"], ["2026-12-04", "P06", 2, 0, "Pix"], ["2026-12-05", "P07", 1, 0, "Cartão crédito"], ["2026-12-05", "P06", 4, 0, "Cartão crédito"], ["2026-12-05", "P06", 4, 0, "Cartão débito"], ["2026-12-07", "P09", 2, 0, "Cartão débito"], ["2026-12-08", "P06", 3, 5, "Cartão débito"], ["2026-12-08", "P06", 1, 0, "Cartão crédito"], ["2026-12-08", "P02", 3, 0, "Cartão crédito"], ["2026-12-09", "P01", 1, 0, "Cartão débito"], ["2026-12-09", "P07", 4, 5, "Pix"], ["2026-12-10", "P10", 4, 0, "Pix"], ["2026-12-11", "P07", 4, 0, "Cartão crédito"], ["2026-12-11", "P10", 3, 0, "Cartão crédito"], ["2026-12-11", "P04", 1, 5, "Pix"], ["2026-12-12", "P08", 2, 0, "Cartão crédito"], ["2026-12-13", "P10", 4, 0, "Dinheiro"], ["2026-12-13", "P05", 3, 0, "Cartão crédito"], ["2026-12-14", "P03", 4, 0, "Cartão crédito"], ["2026-12-14", "P10", 2, 0, "Dinheiro"], ["2026-12-14", "P02", 2, 0, "Cartão crédito"], ["2026-12-15", "P02", 3, 0, "Dinheiro"], ["2026-12-15", "P04", 3, 0, "Dinheiro"], ["2026-12-15", "P07", 1, 5, "Cartão crédito"], ["2026-12-16", "P04", 1, 5, "Cartão crédito"], ["2026-12-16", "P01", 1, 0, "Cartão crédito"], ["2026-12-17", "P02", 1, 0, "Pix"], ["2026-12-18", "P02", 1, 0, "Pix"], ["2026-12-18", "P01", 2, 5, "Dinheiro"], ["2026-12-18", "P06", 3, 0, "Cartão crédito"], ["2026-12-19", "P02", 4, 5, "Cartão crédito"], ["2026-12-21", "P03", 2, 0, "Cartão débito"], ["2026-12-21", "P07", 4, 0, "Pix"], ["2026-12-22", "P10", 3, 0, "Pix"], ["2026-12-23", "P03", 1, 0, "Cartão débito"], ["2026-12-23", "P10", 3, 0, "Cartão débito"], ["2026-12-23", "P06", 2, 0, "Cartão crédito"], ["2026-12-24", "P09", 2, 5, "Cartão débito"], ["2026-12-24", "P07", 1, 0, "Cartão crédito"], ["2026-12-24", "P03", 3, 5, "Cartão débito"], ["2026-12-25", "P01", 1, 0, "Cartão crédito"], ["2026-12-25", "P02", 2, 5, "Pix"], ["2026-12-26", "P10", 3, 0, "Pix"], ["2026-12-26", "P10", 2, 5, "Dinheiro"], ["2026-12-27", "P08", 3, 0, "Cartão crédito"], ["2026-12-27", "P05", 1, 0, "Dinheiro"], ["2026-12-28", "P01", 4, 0, "Cartão crédito"], ["2026-12-29", "P10", 2, 0, "Pix"], ["2026-12-29", "P01", 1, 0, "Cartão crédito"], ["2026-12-29", "P10", 2, 0, "Pix"], ["2026-12-30", "P02", 2, 0, "Cartão débito"], ["2026-12-30", "P06", 2, 0, "Cartão débito"], ["2026-12-31", "P06", 4, 0, "Dinheiro"], ["2026-12-31", "P06", 1, 5, "Dinheiro"]]};

const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const pct = (v) => (v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%";
const dataBR = (iso) => iso.split("-").reverse().join("/");

const produtos = {};
DADOS.produtos.forEach(([cod, nome, cat, custo, preco, inicial, minimo]) => {
  produtos[cod] = { cod, nome, cat, custo, preco, inicial, minimo, entradas: 0, vendidos: 0 };
});
DADOS.entradas.forEach(([, cod, q]) => (produtos[cod].entradas += q));

// Cada venda já com as contas feitas, igual às colunas da aba Vendas
const vendas = DADOS.vendas.map(([data, cod, qtd, entrega, pagto]) => {
  const p = produtos[cod];
  p.vendidos += qtd;
  const total = qtd * p.preco;
  const custo = qtd * p.custo;
  return { data, cod, nome: p.nome, cat: p.cat, qtd, total, custo, entrega, lucro: total - custo - entrega, pagto };
});

Object.values(produtos).forEach((p) => {
  p.atual = p.inicial + p.entradas - p.vendidos;
  p.situacao = p.atual <= 0 ? "ZERADO" : p.atual <= p.minimo ? "REPOR" : "OK";
});

const somar = (lista, campo) => lista.reduce((s, v) => s + v[campo], 0);

function desenharProdutos() {
  const corpo = document.querySelector("#tabela-produtos tbody");
  corpo.innerHTML = Object.values(produtos).map((p) => `
    <tr class="${p.situacao !== "OK" ? "alerta" : ""}">
      <td>${p.cod}</td><td>${p.nome}</td><td>${p.cat}</td>
      <td>${moeda(p.custo)}</td><td>${moeda(p.preco)}</td><td>${pct((p.preco - p.custo) / p.preco)}</td>
      <td>${p.atual}</td><td>${p.minimo}</td>
      <td><span class="selo selo--${p.situacao.toLowerCase()}">${p.situacao}</span></td>
    </tr>`).join("");
  const repor = Object.values(produtos).filter((p) => p.situacao !== "OK");
  document.querySelector("#alerta").innerHTML = repor.length
    ? `⚠️ <strong>${repor.length} produtos pra repor:</strong> ${repor.map((p) => `${p.nome} (${p.atual} no estoque)`).join(", ")}`
    : "✅ Estoque em dia";
}

function desenharDia() {
  const dia = document.querySelector("#dia").value;
  const doDia = vendas.filter((v) => v.data === dia);
  document.querySelector("#dia-vendas").textContent = moeda(somar(doDia, "total"));
  document.querySelector("#dia-lucro").textContent = moeda(somar(doDia, "lucro"));
  document.querySelector("#dia-itens").textContent = somar(doDia, "qtd");
  const corpo = document.querySelector("#tabela-dia tbody");
  corpo.innerHTML = doDia.length
    ? doDia.map((v) => `<tr><td>${v.nome}</td><td>${v.qtd}</td><td>${moeda(v.total)}</td><td>${moeda(v.entrega)}</td><td class="${v.lucro < 0 ? "negativo" : ""}">${moeda(v.lucro)}</td><td>${v.pagto}</td></tr>`).join("")
    : `<tr><td colspan="6">Nenhuma venda nesse dia.</td></tr>`;
}

function desenharMes() {
  const total = somar(vendas, "total");
  const lucro = somar(vendas, "lucro");
  document.querySelector("#mes-vendas").textContent = moeda(total);
  document.querySelector("#mes-custo").textContent = moeda(somar(vendas, "custo"));
  document.querySelector("#mes-entrega").textContent = moeda(somar(vendas, "entrega"));
  document.querySelector("#mes-lucro").textContent = moeda(lucro);
  document.querySelector("#mes-margem").textContent = pct(lucro / total);
  document.querySelector("#mes-ticket").textContent = moeda(total / vendas.length);

  // Barras por categoria
  const cats = {};
  vendas.forEach((v) => {
    cats[v.cat] = cats[v.cat] || { total: 0, lucro: 0 };
    cats[v.cat].total += v.total;
    cats[v.cat].lucro += v.lucro;
  });
  const maior = Math.max(...Object.values(cats).map((c) => c.total));
  document.querySelector("#grafico").innerHTML = Object.entries(cats)
    .sort((a, b) => b[1].total - a[1].total)
    .map(([nome, c]) => `
      <div class="barra">
        <span class="barra__nome">${nome}</span>
        <div class="barra__trilho">
          <div class="barra__venda" style="width:${(c.total / maior) * 100}%"></div>
          <div class="barra__lucro" style="width:${(c.lucro / maior) * 100}%"></div>
        </div>
        <span class="barra__valor">${moeda(c.total)}</span>
      </div>`).join("");
}

const campoDia = document.querySelector("#dia");
campoDia.value = "2026-12-23";
campoDia.min = "2026-12-01";
campoDia.max = "2026-12-31";
campoDia.addEventListener("change", desenharDia);

desenharProdutos();
desenharDia();
desenharMes();
