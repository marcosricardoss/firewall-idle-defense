# Missões, conquistas e estatísticas Specification

## Purpose

Registrar objetivos diários e resultados acumulados do perfil.

## Requirements

### Requirement: Missões diárias

O jogo SHALL permitir um resgate por missão por data local.

#### Scenario: Metas

- **WHEN** o jogador atinge 100 eliminações, 10 ondas concluídas, 25 níveis temporários comprados ou dois chefes derrotados
- **THEN** as respectivas recompensas em DC e RP são 10/2, 15/3, 10/2 e 20/5

#### Scenario: Virada do dia

- **WHEN** a data local muda e o jogo verifica as missões
- **THEN** os contadores e resgates diários são reiniciados

### Requirement: Conquistas

O jogo SHALL separar o desbloqueio de uma conquista do resgate único em DC.

#### Scenario: Primeira partida

- **WHEN** o jogador termina sua primeira partida
- **THEN** First Contact libera 5 DC para resgate e permanece resgatada após a coleta mesmo em outro dia

### Requirement: Histórico

O jogo SHALL atualizar recordes e totais no encerramento e ordenar partidas da mais recente para a mais antiga.

#### Scenario: Limites

- **WHEN** o perfil termina a partida 31
- **THEN** guarda os resultados de 31 a 2 e exibe de 31 a 12 nas estatísticas
