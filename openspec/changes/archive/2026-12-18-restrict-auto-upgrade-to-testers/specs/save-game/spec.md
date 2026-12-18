## ADDED Requirements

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
