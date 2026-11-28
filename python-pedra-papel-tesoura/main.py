"""Pedra, Papel e Tesoura no terminal (Python).

Projeto de estudo: o jogador joga contra o computador e o placar
fica na tela até ele escolher sair.
"""

import random

OPCOES = {"1": "pedra", "2": "papel", "3": "tesoura"}

# chave ganha de valor: pedra ganha de tesoura, etc.
REGRAS = {"pedra": "tesoura", "papel": "pedra", "tesoura": "papel"}


def pedir_jogada():
    """Pergunta a jogada até o usuário digitar algo válido. Retorna None se for sair."""
    while True:
        print("\n1 - Pedra | 2 - Papel | 3 - Tesoura | 0 - Sair")
        escolha = input("Sua jogada: ").strip()
        if escolha == "0":
            return None
        if escolha in OPCOES:
            return OPCOES[escolha]
        print("Opção inválida, tenta de novo.")


def quem_ganhou(jogador, computador):
    """Retorna 'jogador', 'computador' ou 'empate'."""
    if jogador == computador:
        return "empate"
    if REGRAS[jogador] == computador:
        return "jogador"
    return "computador"


def main():
    placar = {"jogador": 0, "computador": 0, "empate": 0}
    print("=== Pedra, Papel e Tesoura ===")

    while True:
        jogador = pedir_jogada()
        if jogador is None:
            break

        computador = random.choice(list(OPCOES.values()))
        print(f"Você: {jogador} | Computador: {computador}")

        resultado = quem_ganhou(jogador, computador)
        placar[resultado] += 1

        if resultado == "empate":
            print("Empate!")
        elif resultado == "jogador":
            print("Você ganhou essa!")
        else:
            print("O computador ganhou essa.")

        print(f"Placar -> Você: {placar['jogador']} | "
              f"Computador: {placar['computador']} | Empates: {placar['empate']}")

    print("\nFim de jogo. Placar final:")
    print(f"Você: {placar['jogador']} | Computador: {placar['computador']} | Empates: {placar['empate']}")


if __name__ == "__main__":
    main()
