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

- **WHEN** o debug de velocidades está desligado e não há pesquisa de aceleração concluída
- **THEN** o máximo é 2×

#### Scenario: Novos limites

- **WHEN** o jogador alcança os recordes 15, 30 e 50 e inicia cada etapa em sequência
- **THEN** as etapas custam 250, 750 e 2000 RP e levam 12, 24 e 48 horas reais para liberar 3×, 4× e 5× respectivamente

#### Scenario: Todas as velocidades
- **WHEN** um tester liga Velocidades mesmo sem recorde, RP ou pesquisas
- **THEN** a velocidade atual é mantida e o seletor percorre 1×, 2×, 3×, 4× e 5× retornando a 1× após 5×

#### Scenario: Retorno ao limite real
- **WHEN** o tester desliga Velocidades ou a partida é retomada sem acesso
- **THEN** vale a menor entre a velocidade atual e o limite pesquisado, de modo que 5× cai para 2× sem pesquisa e 2× permanece em 2× com limite 3×

#### Scenario: Pesquisa em andamento
- **WHEN** o tester alterna Velocidades com uma pesquisa em curso
- **THEN** saldo de RP, vagas, níveis e prazo real permanecem inalterados pela alternância e a pesquisa pode concluir normalmente
