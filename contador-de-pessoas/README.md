# Contador de Pessoas

Contador de entrada e saída pra um lugar com lotação máxima (loja, sala, evento). Tem dois botões, um pra quem entra e outro pra quem sai, e avisa quando está quase lotado ou lotado.

**Como abrir:** abrir o `index.html` no navegador (ou usar o link do GitHub Pages do repositório).

## O que ele faz
- Soma e subtrai a quantidade de pessoas
- Você define a lotação máxima
- Muda o aviso: "Tem espaço", "Quase lotado" (80% da lotação) e "Lotado!"
- Bloqueia o botão de entrar quando lota e o de sair quando está em zero
- Mostra quantas pessoas já entraram no total
- Guarda tudo no `localStorage`

## O que treinei aqui
- Variáveis de estado e funções pequenas (`atualizarTela`, `salvar`, `carregar`)
- Desabilitar botão por código (`disabled`)
- `JSON.stringify` e `JSON.parse` pra guardar objeto
- Mudar classe CSS pelo JavaScript (`classList.add`)
