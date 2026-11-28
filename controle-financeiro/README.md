# Controle Financeiro

App simples pra anotar receitas e despesas e ver quanto sobrou no fim. Feito em HTML, CSS e JavaScript.

**Como abrir:** abrir o `index.html` no navegador (ou usar o link do GitHub Pages do repositório).

## O que ele faz
- Cadastra um lançamento com descrição, valor e tipo (receita ou despesa)
- Mostra total de receitas, total de despesas e o saldo (fica vermelho se for negativo)
- Permite apagar um lançamento
- Formata o dinheiro em reais (R$)
- Os dados ficam salvos no navegador (`localStorage`), não precisa de banco de dados

## O que treinei aqui
- Criar elementos HTML pelo JavaScript (`createElement`)
- Arrays de objetos, `filter` pra apagar, `forEach` pra desenhar a lista
- Formatar moeda com `toLocaleString`
- Separar o código em funções pequenas

## Ideias pra melhorar depois
- Categorias (mercado, transporte, lazer)
- Filtrar por mês
- Trocar o `localStorage` por um banco de dados de verdade (SQL), que é o que estou estudando
