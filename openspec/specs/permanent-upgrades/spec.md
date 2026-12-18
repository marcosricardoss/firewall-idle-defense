# Oficina e infraestrutura Specification

## Purpose

Definir como o perfil permanente influencia novas partidas.

## Requirements

### Requirement: Oficina

O jogo SHALL oferecer 14 melhorias de ataque, segurança e sistema por DC, com custo base multiplicado por 1,18 elevado ao nível permanente e arredondado para cima.

#### Scenario: Nova defesa

- **WHEN** o jogador inicia uma partida após melhorar a oficina
- **THEN** os bônus se somam aos legados e os níveis temporários começam em zero

#### Scenario: Multithreading

- **WHEN** o nível permanente passa de quatro para cinco
- **THEN** o núcleo ganha um alvo adicional na próxima partida

#### Scenario: Limites

- **WHEN** os bônus combinados excedem os limites
- **THEN** crítico, blindagem e desconto ficam limitados a 95%, 85% e 75%, respectivamente

### Requirement: Infraestrutura

O jogo SHALL liberar sete estágios em sequência e aplicar os multiplicadores do equipamento para dano, integridade, cadência e renda.

#### Scenario: Compra

- **WHEN** o jogador desbloqueia os estágios 2 a 7
- **THEN** os pares mínimos de onda e custo em DC são 5/25, 10/90, 20/250, 35/650, 55/1600 e 80/4000, nessa ordem. Cada compra equipa o estágio

#### Scenario: Troca

- **WHEN** o jogador escolhe um estágio já desbloqueado
- **THEN** o equipamento muda sem cobrança
