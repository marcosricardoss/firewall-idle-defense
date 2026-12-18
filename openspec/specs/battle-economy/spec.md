# Economia de combate Specification

## Purpose

Separar os Bytes temporários dos créditos de dados (DC) e pontos de pesquisa (RP) permanentes.

## Requirements

### Requirement: Compras temporárias

O jogo SHALL alternar entre uma unidade, cinco e máximo de 100 por compra, respeitando saldo e limites de nível.

#### Scenario: Compra parcial

- **WHEN** o jogador pede cinco níveis e só pode pagar dois
- **THEN** recebe dois níveis e paga apenas pelos dois

#### Scenario: Preço progressivo

- **WHEN** um nível temporário é cotado
- **THEN** o preço base é multiplicado por 1,4 elevado ao nível temporário (2,4 para Multithreading), aplicado o desconto e arredondado para cima, com mínimo de um Byte

### Requirement: Liquidação da partida

O jogo SHALL pagar DC e RP na derrota ou no encerramento manual confirmado e descartar a partida salva.

#### Scenario: Cálculo

- **WHEN** a partida termina
- **THEN** a base de DC é 3 por onda concluída, 1 por dez eliminações completas e 5 por chefe. A base de RP é 1 por par de ondas concluídas e 3 por chefe. Cada total é arredondado para baixo após seu multiplicador

#### Scenario: Recorde

- **WHEN** o jogador termina na onda 5 com quatro concluídas, 30 eliminações, nenhum chefe e sem bônus
- **THEN** recebe 15 DC e 2 RP e registra a onda 5 se superar o recorde anterior
