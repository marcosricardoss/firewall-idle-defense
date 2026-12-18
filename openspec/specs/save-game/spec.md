# Perfil e partidas salvas Specification

## Purpose

Preservar o progresso local e permitir transferência manual.

## Requirements

### Requirement: Perfil local

O jogo SHALL iniciar um perfil novo com 5 RP, zero DC, uma vaga de pesquisa e o primeiro equipamento.

#### Scenario: Falha de gravação

- **WHEN** o armazenamento local rejeita a gravação
- **THEN** o jogo sinaliza que os dados valem apenas para a sessão

#### Scenario: Migração

- **WHEN** o jogo carrega uma chave anterior compatível na ausência da atual
- **THEN** preserva o progresso permanente e descarta a partida em andamento

### Requirement: Suspensão

O jogo SHALL salvar o combate ao sair para o menu sem liquidar recompensas.

#### Scenario: Retomada

- **WHEN** o jogador retoma a partida
- **THEN** restaura núcleo, inimigos, fila de surgimento, velocidade, aba e quantidade de compra e volta sem pausa

#### Scenario: Substituição

- **WHEN** o jogador cancela a confirmação de nova partida
- **THEN** a partida salva continua disponível

### Requirement: Transferência

O jogo SHALL permitir exportar o perfil em JSON e exigir confirmação para importar dados compatíveis.

#### Scenario: Arquivo inválido

- **WHEN** o JSON não pode ser lido, levels não tem comprimento nove ou research não é um vetor de nove entradas
- **THEN** a importação é rejeitada
