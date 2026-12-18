# Laboratório Specification

## Purpose

Controlar pesquisas simultâneas e a velocidade de simulação.

## Requirements

### Requirement: Fila de pesquisa

O jogo SHALL cobrar RP no início e usar o relógio do dispositivo para concluir pesquisas, inclusive durante ausências.

#### Scenario: Bloqueio

- **WHEN** faltam RP, vaga, onda ou pré-requisito, ou o projeto já está ativo ou no nível máximo
- **THEN** a pesquisa não pode começar

#### Scenario: Expansão

- **WHEN** o jogador compra a segunda e a terceira vagas
- **THEN** paga 40 e 100 DC respectivamente e atinge o limite de três vagas

#### Scenario: Conclusão

- **WHEN** uma pesquisa comum vence
- **THEN** o nível sobe uma vez até o limite de 20 e a vaga é liberada

### Requirement: Aceleração

O jogo SHALL alternar a velocidade de 1× até o máximo liberado e retornar a 1×.

#### Scenario: Perfil inicial

- **WHEN** não há pesquisa de aceleração concluída
- **THEN** o máximo é 2×

#### Scenario: Novos limites

- **WHEN** o jogador alcança os recordes 15, 30 e 50 e inicia cada etapa em sequência
- **THEN** as etapas custam 250, 750 e 2000 RP e levam 12, 24 e 48 horas reais para liberar 3×, 4× e 5× respectivamente
