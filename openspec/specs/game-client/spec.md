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
