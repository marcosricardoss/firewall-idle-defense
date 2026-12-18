# Proposal

## Why

Hoje um tester precisa alcançar a onda 5 e gastar 30 DC para testar compras automáticas. A espera pelas pesquisas também impede testar imediatamente o combate em 5× com um perfil novo.

## What Changes

- Reutilizar o código atual e reconhecer instalações já autorizadas.
- Oferecer em combate dois botões independentes com selo pequeno “debug”, um para Auto Upgrade e outro para liberar velocidades até 5×.
- Remover a venda e os requisitos do Auto Upgrade. Manter o custo em Bytes das melhorias escolhidas pela automação.
- Preservar a progressão pública, pesquisas reais, drones, IA de habilidades e conquistas. Excluir reembolsos, velocidades acima de 5× e novos códigos.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `game-client` — acesso e apresentação dos dois controles locais.
- `operations` — automação gratuita para testers sem aquisição de módulo.
- `research` — limite temporário de combate independente do laboratório.

## Impact

A mudança afeta index.html, tests/tester.mjs, README.md e TESTERS.md. Testers poderão avançar mais rápido sem receber recursos ou níveis diretamente. Saves antigos continuam legíveis. Esta proposta sucede a implementação de `restrict-auto-upgrade-to-testers` e substitui sua regra de compra. Integrar as especificações nessa ordem para evitar restaurar a cobrança.
