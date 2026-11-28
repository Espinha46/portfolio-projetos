# Pedra, Papel e Tesoura (Python)

Jogo no terminal: você joga contra o computador e o placar vai acumulando até você sair.

**Como rodar** (precisa do Python 3 instalado):

```bash
python main.py
```

## O que ele faz
- Sorteia a jogada do computador
- Confere quem ganhou (jogador, computador ou empate)
- Não aceita opção inválida, pergunta de novo
- Mostra o placar depois de cada rodada e o placar final ao sair

## O que treinei aqui
- Funções com uma responsabilidade cada (`pedir_jogada`, `quem_ganhou`, `main`)
- Dicionários (`OPCOES`, `REGRAS`, `placar`)
- Laço `while True` com `break`
- Módulo `random`
- `if __name__ == "__main__"`
