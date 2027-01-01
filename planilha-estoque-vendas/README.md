# Planilha de controle de estoque e vendas

Planilha modelo pra comércio pequeno, feita pro Empório Vila Serena, um mercadinho **fictício**. Funciona no Google Planilhas e no Excel, e tem uma página que mostra ela funcionando no navegador.

## O que a planilha faz
- **Produtos:** custo, preço, margem, estoque atual calculado (inicial + entradas − vendidos) e situação OK, REPOR ou ZERADO, com a linha em vermelho quando chega no mínimo
- **Entradas:** compra de mercadoria, com nome e custo puxados pelo código (PROCV)
- **Vendas:** lucro de cada venda já descontando o custo do produto e o custo da entrega, forma de pagamento em lista
- **Resumo:** vendas, lucro, margem e ticket médio do dia e do mês escolhidos, produtos pra repor, valor parado no estoque e gráfico por categoria

## Arquivos
- `controle-estoque-vendas.xlsx`: a planilha com fórmulas e dados de exemplo de dezembro de 2026
- `index.html`, `style.css`, `script.js`: a página de demonstração, refazendo as mesmas contas em JavaScript

## Como abrir
No Google Planilhas: Arquivo → Importar → Fazer upload. No Excel é só abrir o arquivo.
