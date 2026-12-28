# Recomendação de músicas com grafos (Neo4j)

Projeto do desafio da DIO. A ideia é um mini streaming onde a recomendação sai das ligações entre quem ouve o quê, sem tabela intermediária nem JOIN.

## Por que grafo

Recomendar música é seguir ligações: eu ouvi uma faixa, outra pessoa também ouviu, o que mais ela toca? Num banco relacional isso vira um JOIN atrás do outro. No Neo4j o caminho já está gravado nas relações e a consulta em Cypher fica quase um desenho dele.

## Modelagem

```mermaid
graph LR
  U((Usuario)) -->|OUVIU vezes, periodo| M((Musica))
  U -->|CURTIU| M
  U -->|SEGUE| A((Artista))
  M -->|DE| A
  M -->|DO_GENERO| G((Genero))
```

O `periodo` (manhã, tarde ou noite) fica na relação `OUVIU` e não na música. A mesma faixa pode ser trilha de manhã pra uma pessoa e de noite pra outra, então o horário pertence à escuta.

## Como rodar

1. Abra um banco Neo4j vazio (o AuraDB tem plano gratuito).
2. Cole o `01_carga.cypher` no Query e execute.
3. Rode as consultas do `02_recomendacoes.cypher`, uma de cada vez.

Os usuários, artistas e músicas são todos inventados.

## As consultas

Os valores abaixo foram calculados numa simulação em Python com os mesmos dados.

| # | Pergunta que o grafo responde | Resultado esperado pra Ana |
|---|---|---|
| 1 | O que ouvem as pessoas parecidas comigo? | Chuva na Marginal (4), Luz do Terminal (2), Roda na Praça (2) |
| 2 | O que mais existe nos gêneros que eu mais toco? | Roda na Praça (13), Chuva na Marginal (3), Luz do Terminal (3) |
| 3 | O que falta ouvir dos artistas que eu sigo? | Roda na Praça |
| 4 | O que os parecidos comigo ouvem de manhã? | Roda na Praça (7) |
| 5 | Juntando tudo, o que tocar agora? | Chuva na Marginal (13), Roda na Praça (13), Luz do Terminal (7) |
| 6 | O que sugerir pra quem acabou de chegar? | Asfalto Quente, Primeira Viagem, Janela Aberta, Zona Sul, Deploy de Sexta |

Os pesos da consulta 5 (3, 1 e 5) foram escolhidos no olho. Num sistema de verdade eu testaria com gente usando antes de confiar neles.

## Limites

A relação `CURTIU` está no grafo mas ainda não entra no ranking, e esse é o próximo passo. Com poucos dados os empates aparecem rápido.
