## ADDED Requirements

### Requirement: Rede autônoma

O jogo SHALL exigir apenas Defense Drones e AI Controller para a conquista Autonomous Network em todos os perfis.

#### Scenario: Módulos públicos
- **WHEN** um perfil novo ou antigo possui pelo menos um drone e o controlador de habilidades
- **THEN** a próxima verificação libera o resgate único de 40 DC se a conquista ainda estava bloqueada, independentemente do Auto Upgrade

#### Scenario: Módulo ausente
- **WHEN** um tester possui Auto Upgrade e apenas um dos dois módulos públicos
- **THEN** a conquista ainda bloqueada permanece indisponível

#### Scenario: Resgate anterior
- **WHEN** o jogador carrega um perfil com a conquista já resgatada
- **THEN** o jogo mantém esse estado sem liberar outra recompensa
