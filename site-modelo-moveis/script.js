// Número de exemplo. Num site real, troque pelo WhatsApp da empresa (DDI + DDD + número).
const WHATSAPP = "5511900000000";

// Menu no celular
const botaoMenu = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => menu.classList.remove("aberto"))
);

// Filtro da galeria
const filtros = document.querySelectorAll(".filtro");
const fotos = document.querySelectorAll(".foto");
filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtros.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    const tipo = botao.dataset.filtro;
    fotos.forEach((foto) => {
      foto.classList.toggle("escondida", tipo !== "todos" && foto.dataset.tipo !== tipo);
    });
  });
});

// Formulário de orçamento: valida e monta a mensagem pro WhatsApp
const form = document.querySelector("#form-orcamento");
const erro = document.querySelector(".form__erro");
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = new FormData(form);
  const nome = dados.get("nome").trim();
  const local = dados.get("local").trim();
  const ambiente = dados.get("ambiente");
  const detalhes = dados.get("detalhes").trim();

  if (!nome || !local || !ambiente) {
    erro.textContent = "Preencha nome, bairro e ambiente pra gente conseguir te responder.";
    return;
  }
  erro.textContent = "";

  const texto =
    `Olá! Meu nome é ${nome}, sou de ${local}.\n` +
    `Quero um orçamento de móveis planejados para: ${ambiente}.` +
    (detalhes ? `\nDetalhes: ${detalhes}` : "");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
});
