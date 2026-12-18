# Tasks

## 1. Auto Upgrade

- [x] 1.1 Remover a oferta e bloquear a aquisição do módulo antigo. Atualizar tests/tester.mjs e verificar acesso com zero DC e zero ondas, sem cobrança nem reembolso.
- [x] 1.2 Desvincular a execução da propriedade do módulo. Testar gasto de Bytes apenas com saldo e automação ativa, mantendo compras manuais, drones, IA de habilidades e Rede autônoma.

## 2. Velocidades e persistência

- [x] 2.1 Separar o limite do combate do laboratório. Automatizar testes do ciclo até 5×, do retorno a 1× e do limite normal para zero a três pesquisas.
- [x] 2.2 Conferir em teste com pesquisa ativa que ligar e desligar o recurso preserva RP, prazo e vagas e considera conclusões ocorridas no intervalo.
- [x] 2.3 Salvar os estados na partida e validar a autorização antes da primeira atualização. Testar partida nova, save antigo, retomada local e importação a 5× sem permissão.

## 3. Interface e documentação

- [x] 3.1 Exibir os dois botões independentes com selo “debug” e estado localizado. Conferir as quatro combinações em português e inglês, a estratégia e o seletor em tela pequena e desktop.
- [x] 3.2 Verificar com código existente e instalação já autorizada que ambos os botões aparecem. Confirmar que ficam ocultos para o público.
- [x] 3.3 Atualizar README.md e TESTERS.md. Seguir o guia com perfil novo e confirmar que dispensa compra e pesquisa para usar os controles.

## 4. Integração

- [x] 4.1 Executar node --test tests/tester.mjs e npm run build. Testar o pacote offline a 5× com compras ligadas e verificar erros no console e resposta dos controles.
- [x] 4.2 Executar openspec validate --all --strict e confirmar ausência de falhas.

## Workflow follow-up

- Integrar a mudança anterior antes desta para preservar a ordem das alterações em Módulos.
