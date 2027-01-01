// Número de exemplo. Num site real, troque pelo WhatsApp do salão (DDI + DDD + número).
const WHATSAPP = "5511900000000";

const servicos = [
  { id: "corte-f", icone: "✂️", nome: "Corte feminino", desc: "Lavagem, corte e finalização.", min: 60, preco: 80 },
  { id: "corte-m", icone: "💈", nome: "Corte masculino", desc: "Máquina e tesoura, com acabamento.", min: 30, preco: 40 },
  { id: "barba", icone: "🧔", nome: "Barba", desc: "Toalha quente e navalha.", min: 30, preco: 35 },
  { id: "escova", icone: "💨", nome: "Escova", desc: "Lisa ou modelada.", min: 45, preco: 55 },
  { id: "mao-pe", icone: "💅", nome: "Mão e pé", desc: "Cutilagem e esmaltação.", min: 60, preco: 60 },
  { id: "coloracao", icone: "🎨", nome: "Coloração", desc: "Tinta na raiz ou no comprimento.", min: 90, preco: 140 },
];

const equipe = [
  { id: "rita", nome: "Rita", faz: ["corte-f", "escova", "coloracao"], cor: "#8e5bb5", texto: "Cabelo feminino e cor" },
  { id: "caio", nome: "Caio", faz: ["corte-m", "barba"], cor: "#3f7f8f", texto: "Barbeiro" },
  { id: "bia", nome: "Bia", faz: ["mao-pe", "escova"], cor: "#c2587a", texto: "Manicure e escova" },
];

// Funcionamento: 0 = domingo. Domingo e segunda fechado.
const expediente = { 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [8, 17] };

const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const semana = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const estado = { servico: null, prof: null, dia: null, hora: null };

// ----- Cards de serviço e equipe
document.querySelector("#lista-servicos").innerHTML = servicos.map((s) => `
  <article class="card">
    <div class="card__icone">${s.icone}</div>
    <h3>${s.nome}</h3>
    <p>${s.desc}</p>
    <div class="card__rodape"><span>${moeda(s.preco)}</span><span>${s.min} min</span></div>
  </article>`).join("");

document.querySelector("#lista-equipe").innerHTML = equipe.map((p) => `
  <div class="pessoa">
    <div class="avatar" style="background:${p.cor}">${p.nome[0]}</div>
    <h3>${p.nome}</h3>
    <p>${p.texto}</p>
  </div>`).join("");

// ----- Etapa 1: serviço
const selServico = document.querySelector("#servico");
selServico.innerHTML = `<option value="">Escolha o serviço</option>` +
  servicos.map((s) => `<option value="${s.id}">${s.nome} · ${moeda(s.preco)} · ${s.min} min</option>`).join("");
selServico.addEventListener("change", () => {
  estado.servico = servicos.find((s) => s.id === selServico.value) || null;
  estado.prof = null;
  estado.hora = null;
  desenharProfissionais();
  desenharHorarios();
});

// ----- Etapa 2: profissional (só quem faz o serviço)
function desenharProfissionais() {
  const caixa = document.querySelector("#opcoes-prof");
  if (!estado.servico) {
    caixa.innerHTML = `<p class="vazio">Escolha o serviço primeiro.</p>`;
    return;
  }
  const quem = equipe.filter((p) => p.faz.includes(estado.servico.id));
  caixa.innerHTML = quem.map((p) => `<button type="button" class="opcao" data-id="${p.id}">${p.nome}</button>`).join("");
  caixa.querySelectorAll(".opcao").forEach((b) =>
    b.addEventListener("click", () => {
      estado.prof = equipe.find((p) => p.id === b.dataset.id);
      estado.hora = null;
      caixa.querySelectorAll(".opcao").forEach((x) => x.classList.toggle("ativo", x === b));
      desenharHorarios();
    })
  );
  if (quem.length === 1) caixa.querySelector(".opcao").click();
}

// ----- Etapa 3: próximos 14 dias em que o salão abre
function desenharDias() {
  const caixa = document.querySelector("#dias");
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dias = [];
  for (let i = 0; dias.length < 10 && i < 20; i++) {
    const d = new Date(hoje);
    d.setDate(hoje.getDate() + i);
    if (expediente[d.getDay()]) dias.push(d);
  }
  caixa.innerHTML = dias.map((d) => `
    <button type="button" class="dia" data-data="${d.toISOString()}">
      <small>${semana[d.getDay()]}</small><strong>${d.getDate()}</strong><small>${d.toLocaleDateString("pt-BR", { month: "short" })}</small>
    </button>`).join("");
  caixa.querySelectorAll(".dia").forEach((b) =>
    b.addEventListener("click", () => {
      estado.dia = new Date(b.dataset.data);
      estado.hora = null;
      caixa.querySelectorAll(".dia").forEach((x) => x.classList.toggle("ativo", x === b));
      desenharHorarios();
    })
  );
}

// Simula a agenda já ocupada: o mesmo dia e profissional sempre dão os mesmos horários ocupados.
// Num sistema de verdade, isso viria de um banco de dados ou do Google Agenda.
function ocupado(dia, prof, minutos) {
  const chave = `${dia.toDateString()}-${prof.id}-${minutos}`;
  let soma = 0;
  for (const c of chave) soma = (soma * 31 + c.charCodeAt(0)) % 1000;
  return soma % 3 === 0;
}

// ----- Etapa 4: horários de 30 em 30 min que cabem o serviço inteiro
function desenharHorarios() {
  const caixa = document.querySelector("#horarios");
  if (!estado.servico || !estado.prof || !estado.dia) {
    caixa.innerHTML = `<p class="vazio">Escolha serviço, profissional e dia pra ver os horários.</p>`;
    atualizarResumo();
    return;
  }
  const [abre, fecha] = expediente[estado.dia.getDay()];
  const agora = new Date();
  const botoes = [];
  for (let m = abre * 60; m + estado.servico.min <= fecha * 60; m += 30) {
    const inicio = new Date(estado.dia);
    inicio.setHours(0, m, 0, 0);
    const passou = inicio <= agora;
    const livre = !passou && !ocupado(estado.dia, estado.prof, m);
    const txt = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    botoes.push(`<button type="button" class="hora" data-hora="${txt}" ${livre ? "" : "disabled"}>${txt}</button>`);
  }
  caixa.innerHTML = botoes.join("");
  caixa.querySelectorAll(".hora:not(:disabled)").forEach((b) =>
    b.addEventListener("click", () => {
      estado.hora = b.dataset.hora;
      caixa.querySelectorAll(".hora").forEach((x) => x.classList.toggle("ativo", x === b));
      atualizarResumo();
    })
  );
  if (!caixa.querySelector(".hora:not(:disabled)")) caixa.innerHTML = `<p class="vazio">Sem horário livre nesse dia. Tenta outro.</p>`;
  atualizarResumo();
}

function textoData(d) {
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" });
}

function atualizarResumo() {
  const r = document.querySelector("#resumo-agenda");
  if (!estado.servico || !estado.prof || !estado.dia || !estado.hora) {
    r.textContent = "Preencha as etapas acima.";
    return;
  }
  r.innerHTML = `<strong>${estado.servico.nome}</strong> com ${estado.prof.nome}, ${textoData(estado.dia)} às ${estado.hora} · ${moeda(estado.servico.preco)}`;
}

// ----- Envio
const form = document.querySelector("#form-agenda");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const erro = document.querySelector("#erro");
  const nome = form.elements.nome.value.trim();
  const tel = form.elements.telefone.value.replace(/\D/g, "");
  if (!estado.servico || !estado.prof || !estado.dia || !estado.hora) {
    erro.textContent = "Falta escolher serviço, profissional, dia ou horário.";
    return;
  }
  if (!nome || tel.length < 10) {
    erro.textContent = "Coloca seu nome e um WhatsApp com DDD.";
    return;
  }
  erro.textContent = "";
  const msg =
    `Olá! Quero agendar:\n` +
    `• ${estado.servico.nome} com ${estado.prof.nome}\n` +
    `• ${textoData(estado.dia)} às ${estado.hora}\n` +
    `• Valor: ${moeda(estado.servico.preco)}\n` +
    `Nome: ${nome}\nWhatsApp: ${form.elements.telefone.value.trim()}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

// ----- Menu do celular e botão fixo
const botaoMenu = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
botaoMenu.addEventListener("click", () => botaoMenu.setAttribute("aria-expanded", menu.classList.toggle("aberto")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("aberto")));
document.querySelector("#whats-fixo").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Queria tirar uma dúvida.")}`;

desenharProfissionais();
desenharDias();
desenharHorarios();
