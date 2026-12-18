# Design

## Context

O painel de combate tem altura limitada. A rotina automate já consulta p.strategy a cada ciclo de 1,2 s simulados. As habilidades usam condições independentes.

## Goals / Non-Goals

Permitir ajuste por toque durante a defesa sem duplicar seletores nem alterar o algoritmo ou o desbloqueio.

## Decisions

- Mover o select existente para o cartão de Protocolos / IA. Manter a IA de habilidades em linha própria e agrupar os dois botões de debug com o seletor. Permitir rolagem local em telas baixas.
- Restaurar o valor ao entrar e salvar no evento de alteração. Evitar recriar o controle durante atualizações para preservar foco e seleção. Manter p.strategy no perfil em vez de gravar outra cópia na partida.
- Combinar autorização local e estado das compras para controlar visibilidade e interação. Preservar os quatro valores e normalizar dados inválidos para zero.

## Risks / Trade-offs

O espaço disponível varia com idioma e altura. Conferir a área de toque, o acesso ao último controle e a ausência de cortes no navegador. Uma seleção não antecipa débitos nem altera a cadência.
