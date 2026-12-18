# Proposal

## Why

A estratégia em Operações parece controlar habilidades, mas só ordena compras. Testers precisam ajustá-la durante o combate sem interromper a partida.

## What Changes

- Mover o seletor para Protocolos / IA, visível apenas com Melhoria automática ligada e acesso local.
- Separar a IA de habilidades dos controles de debug e preservar a escolha entre partidas.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `game-client` — organização e visibilidade dos controles.
- `operations` — aplicação imediata e persistência da estratégia.

## Impact

Atualizar index.html, testes, README.md e TESTERS.md. Preservar o formato de save, preços, prioridades, regras de habilidades e velocidade. A escolha pode mudar o destino dos Bytes já no próximo ciclo.
