# Interface e execução local Specification

## Purpose

Definir como o jogador acessa e controla a experiência no dispositivo.

## Requirements

### Requirement: Controles

O jogo SHALL interromper a simulação durante pausa, confirmação aberta ou página oculta.

#### Scenario: Segundo plano

- **WHEN** o jogador oculta o jogo durante uma defesa
- **THEN** o estado é salvo e o combate não avança enquanto a página está oculta

### Requirement: Preferências

O jogo SHALL oferecer inglês e português brasileiro e controles de música, efeitos sonoros, volume, partículas, dicas e efeitos visuais da música.

#### Scenario: Idioma

- **WHEN** o jogador seleciona português brasileiro
- **THEN** as abas da oficina exibem Ataque, Segurança e Sistema

### Requirement: Acesso offline

O jogo SHALL armazenar a página inicial, manifesto e ícones na instalação do service worker.

#### Scenario: Sem conexão

- **WHEN** uma navegação para a raiz ou index.html falha na rede e existe uma página em cache
- **THEN** o service worker entrega a cópia local

#### Scenario: Atualização

- **WHEN** a rede retorna a página do jogo com sucesso
- **THEN** o service worker entrega a resposta atual e tenta renovar o cache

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
