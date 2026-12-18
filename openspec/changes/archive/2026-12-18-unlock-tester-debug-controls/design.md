# Design

## Context

A mudança anterior está implementada e aberta. Sua especificação de Módulos ainda exige compra. O teste em tests/tester.mjs também exige 30 DC. O laboratório calcula a próxima etapa com maxSpeed() − 2 e o combate consulta a mesma função.

## Goals / Non-Goals

Separar autorização local, escolhas da partida e progressão permanente. Manter a mesma distribuição offline e preservar a política de acesso local. Não adicionar autenticação, novas moedas ou um modo de simulação separado.

## Decisions

1. Reutilizar a autorização atual. Conceder uma função de debug diretamente, sem simular aquisição. Manter modules[1] para compatibilidade, impedir a venda inclusive no manipulador de compra e manter os índices de drones e habilidades. O critério de Rede autônoma permanece nos índices 0 e 2.
2. Agrupar os dois controles no painel de protocolos e IA. Reaproveitar o botão de compras, manter a estratégia em Operações e conservar o seletor de velocidade no topo. Usar texto de estado e selo pequeno legível sem depender da cor. Em telas estreitas permitir quebra de linha sem reduzir a área de toque.
3. Como padrão proposto, iniciar ambos desligados para evitar gastos inesperados. Reutilizar g.auto e adicionar um booleano para velocidades na partida. Restaurar somente valores estritamente verdadeiros com autorização local, inclusive na importação. Validar acesso na execução das compras sem interromper a rotina de habilidades.
4. Manter maxSpeed() como limite pesquisado e derivar o limite de combate de 5× apenas com autorização e botão ativo. Aplicá-lo ao entrar, alternar e avançar o seletor. Alterar o limite compartilhado faria o laboratório indicar nível máximo indevidamente. Uma pesquisa concluída durante o debug conta ao desligar, por exemplo reduzindo 5× para 3× após a primeira etapa.

## Risks / Trade-offs

- Com 5×, compras a cada 1,2 s simulados podem ocorrer aproximadamente a cada 0,24 s reais. Reutilizar o ciclo atual e testar responsividade em tela pequena sem criar temporizadores.
- A progressão obtida em combate permanece no perfil. O código local serve para testes informais e pode ser compartilhado.
- A especificação anterior de ativação preserva a ausência de concessão de um módulo comprado. O novo controle independe desse registro.

## Migration Plan

Integrar primeiro as especificações de restrict-auto-upgrade-to-testers. Preservar autorização, compras e níveis existentes. Tratar o novo campo ausente como desligado e limitar a velocidade antes da primeira atualização. Em reversão, respeitar novamente o requisito de compra e ignorar o campo novo.
