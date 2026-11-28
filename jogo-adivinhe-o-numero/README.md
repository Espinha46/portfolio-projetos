# Jogo: Adivinhe o Número

O computador sorteia um número de 1 a 100 e você tem 7 tentativas pra acertar. A cada chute o jogo diz se o número é maior ou menor.

**Como abrir:** abrir o `index.html` no navegador (ou usar o link do GitHub Pages do repositório).

## O que ele faz
- Sorteia um número novo a cada partida
- Dá dica de "maior" ou "menor"
- Não deixa repetir palpite nem digitar número fora de 1 a 100
- Mostra os palpites já usados
- Guarda o recorde (menos tentativas) no navegador com `localStorage`

## O que treinei aqui
- `Math.random()` pra sortear número
- Formulário com `submit` e `preventDefault()`
- Condições (`if` / `else if`) e controle de estado do jogo
- Arrays (`includes`, `push`, `join`)
- `localStorage` pra guardar dado mesmo depois de fechar a página

## Ideias pra melhorar depois
- Escolher a dificuldade (1 a 50, 1 a 100, 1 a 500)
- Placar com várias partidas
