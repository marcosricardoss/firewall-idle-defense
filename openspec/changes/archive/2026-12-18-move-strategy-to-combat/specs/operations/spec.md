## ADDED Requirements

### Requirement: Estratégia de compras em combate

O jogo SHALL aplicar a seleção de estratégia apenas às compras automáticas a partir do próximo ciclo e guardar a escolha no perfil.

#### Scenario: Troca durante a defesa
- **WHEN** um tester escolhe uma das quatro estratégias com a automação ligada
- **THEN** o próximo ciclo usa as prioridades selecionadas sem compra extra, reinício ou alteração dos critérios de ativação das habilidades

#### Scenario: Reutilização
- **WHEN** o jogador desliga e religa a automação, retoma a partida ou liga o recurso em uma nova defesa
- **THEN** o seletor mostra a última estratégia salva ou a equilibrada se não houver escolha válida
