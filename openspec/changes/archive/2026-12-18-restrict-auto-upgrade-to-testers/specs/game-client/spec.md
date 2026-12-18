## ADDED Requirements

### Requirement: Ativação local do modo tester

O jogo SHALL iniciar sem acesso de tester em uma instalação nova e permitir ativação offline por código em português brasileiro e inglês.

#### Scenario: Abrir diálogo
- **WHEN** o jogador toca ou clica na versão em Configurações
- **THEN** os quatro primeiros acionamentos não abrem o diálogo e o quinto solicita o código no idioma escolhido

#### Scenario: Código válido
- **WHEN** o jogador confirma o código correto e a gravação local funciona
- **THEN** o jogo confirma a ativação e mantém o acesso ao reabrir no mesmo armazenamento sem conceder o módulo gratuitamente

#### Scenario: Falha ou cancelamento
- **WHEN** um jogador sem acesso cancela, informa um código incorreto ou a gravação falha
- **THEN** o acesso continua bloqueado e os erros de código ou gravação geram uma mensagem no idioma escolhido
