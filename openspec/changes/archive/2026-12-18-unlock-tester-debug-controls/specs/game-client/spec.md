## ADDED Requirements

### Requirement: Controles de debug para testers

O jogo SHALL disponibilizar dois botões independentes no painel de combate para quem ativou o código de tester existente. Cada botão exibe seu nome, estado ligado ou desligado e um pequeno selo “debug” nos dois idiomas.

#### Scenario: Código único
- **WHEN** o jogador inicia uma nova partida após ativar o código ou em uma instalação já autorizada
- **THEN** Auto Upgrade e Velocidades estão disponíveis, inicialmente desligados, sem novo código

#### Scenario: Independência
- **WHEN** um tester alterna qualquer um dos botões
- **THEN** o outro mantém seu estado e as quatro combinações são possíveis sem alterar a IA de habilidades

#### Scenario: Retomada local
- **WHEN** um tester retoma uma partida suspensa na mesma instalação autorizada
- **THEN** os estados salvos são restaurados e opções ausentes em saves antigos começam desligadas

#### Scenario: Sem acesso
- **WHEN** o jogador não tem autorização local, inclusive ao importar uma partida com ambos os controles ligados
- **THEN** nenhum botão de debug aparece e os dois efeitos ficam inativos desde o primeiro ciclo
