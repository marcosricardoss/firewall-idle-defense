# Proposal

## Why

Hoje qualquer jogador pode automatizar compras. Restringir esse recurso permite testar a progressão automática em um grupo pequeno e manter as compras manuais como padrão público.

## What Changes

- **BREAKING** Apenas testers poderão comprar e usar Auto Upgrade, inclusive em partidas antigas. A compra anterior permanece registrada.
- Ativar o acesso local com cinco toques na versão em Configurações e um código compartilhado.
- Manter onda recorde 5 e preço de 30 DC. Ocultar módulo, estratégias e botão para o público.
- Exigir apenas drones e IA de habilidades para Rede autônoma.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `game-client` — ativação local do modo tester.
- `operations` — acesso à compra e à execução automática.
- `save-game` — separação entre permissão e progresso.
- `objectives` — critérios públicos da conquista.

## Impact

A mudança afeta Configurações, Operações, combate, retomada e traduções em index.html. Jogadores públicos voltam a escolher como gastar Bytes e podem obter a conquista sem investir os 30 DC. Ficam fora do escopo contas, servidores, novas dependências, reembolso, alterações de preços, drones e lógica da IA de habilidades.
