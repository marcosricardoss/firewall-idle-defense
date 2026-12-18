# Design

## Context

A inicialização do combate lê modules[1] e modules[2] separadamente. A retomada restaura g.auto diretamente. A versão aparece no cabeçalho da tela inicial.

## Goals / Non-Goals

Centralizar a decisão de acesso sem mudar os índices dos módulos, o formato de exportação ou o ciclo da IA. Evitar versões separadas do jogo e serviços de autenticação.

## Decisions

1. Reutilizar o texto da versão em Configurações. Contar cinco cliques ou toques na mesma visita e reiniciar ao sair ou abrir o diálogo. Validar o código compartilhado offline. Persistir somente a ativação em chave própria do localStorage e carregar o estado em memória ao iniciar. Guardá-lo no perfil permitiria transferir a autorização.
2. Separar a elegibilidade para comprar (tester, recorde, saldo e módulo ausente) da elegibilidade para usar (tester e módulo adquirido). Por exemplo, gastar os últimos 30 DC não bloqueia o uso. Preservar os índices originais ao ocultar elementos de Operações.
3. Aplicar a regra de uso ao iniciar, retomar, alternar e executar compras. Desligar g.auto em partidas sem direito de uso. Ocultar o botão sozinho deixaria partidas restauradas gastarem Bytes. Restringir apenas o bloco de compras em automate, sem retorno antecipado que impeça g.autoAbility.
4. Verificar explicitamente os módulos 0 e 2 na conquista. Contar dois módulos quaisquer permitiria trocar um deles pelo Auto Upgrade. Manter os estados existentes de desbloqueio e resgate.

## Risks / Trade-offs

- O código compartilhado pode circular e o armazenamento local pode ser alterado. Usar apenas para testes informais, sem garantia de identidade ou revogação individual.
- Limpar dados locais ou trocar de origem exige nova ativação. Em falha de armazenamento manter o acesso fechado e informar o jogador.
- Perfis públicos com compra antiga perdem a automação. Manter a propriedade evita cobrar duas vezes após ativação.

## Migration Plan

Tratar chave ausente ou inválida como acesso público. Preservar módulos, estratégia e conquistas sem regravar o esquema. Uma reversão pode ignorar a chave e restaurar a disponibilidade anterior, mantendo resgates registrados.

## Open Questions

Qual código distribuir aos testers antes da publicação? O valor pode ser definido na implementação.
