## ADDED Requirements

### Requirement: Organização de Protocolos e IA

O jogo SHALL manter o controle da IA de habilidades separado visualmente dos controles sinalizados como debug e exibir a estratégia somente no combate para testers com Melhoria automática ligada.

#### Scenario: Seleção contextual
- **WHEN** um tester liga a Melhoria automática em Protocolos / IA
- **THEN** o seletor de estratégia de compras aparece junto aos controles de debug no idioma ativo e pode ser usado por toque ou mouse

#### Scenario: Controles independentes
- **WHEN** a automação de compras está desligada ou falta autorização
- **THEN** o seletor fica oculto independentemente da velocidade e a IA de habilidades mantém seu próprio controle sem selo de debug

#### Scenario: Operações
- **WHEN** qualquer perfil abre Operações
- **THEN** a tela mantém os protocolos e módulos disponíveis sem exibir a estratégia
