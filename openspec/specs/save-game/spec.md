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

### Requirement: Separação entre acesso e progresso

O jogo SHALL manter a autorização de tester fora dos dados transferíveis e preservar compras anteriores de Auto Upgrade.

#### Scenario: Exportação e importação
- **WHEN** um jogador exporta o perfil e outro o importa
- **THEN** a exportação exclui código e autorização e a importação preserva a permissão local do destino, mesmo com campos de acesso adicionados ao arquivo

#### Scenario: Retomada pública
- **WHEN** um jogador sem autorização retoma uma partida antiga ou importada com compras automáticas ligadas
- **THEN** nenhuma compra automática ocorre desde o primeiro ciclo e a configuração da IA de habilidades é preservada

#### Scenario: Compra anterior
- **WHEN** o dono de um módulo adquirido anteriormente ativa o modo tester
- **THEN** pode voltar a usar o módulo sem pagar novamente
