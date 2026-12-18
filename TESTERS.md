# Guia de testers do Firewall Idle Defense

O Modo Tester libera dois controles independentes com o selo `debug` no combate. Drones e IA de habilidades continuam disponíveis para todos pelas regras normais do jogo.

## Ativar o Modo Tester

1. Abra **Configurações**.
2. Toque ou clique **cinco vezes** no número da versão, sem sair da tela.
3. Digite `FW-7K4P-92MX` com as letras maiúsculas e os hífens.
4. Selecione **Ativar** e confira a mensagem **Modo tester ativo**.

A ativação funciona offline e vale apenas para o navegador, perfil ou instalação em uso. Importar um save não transfere a autorização. Ao mudar de navegador, site ou aplicativo, repita a ativação.

## Usar os controles de debug

Se o modo tester já estava ativo, o mesmo acesso libera os dois controles. Não é preciso comprar um módulo, alcançar uma onda ou concluir pesquisas.

1. Inicie uma partida e abra o painel de protocolos e IA. Em uma partida nova, os dois botões começam desligados.
2. Toque em **Melhoria automática** (Auto Upgrade) em **Protocolos / IA** para revelar **Estratégia de compras**. Escolha Equilibrada, Agressiva, Fortaleza ou Economia. A escolha vale a partir do próximo ciclo, fica salva entre partidas e só afeta os gastos automáticos de Bytes. Toque novamente em **Melhoria automática** para interromper as compras e ocultar o seletor.
3. Ligue **Velocidades** (Speeds) e use o seletor de velocidade no topo para alternar entre 1×, 2×, 3×, 4× e 5×. Ligar o botão mantém a velocidade atual.
4. Desligue **Velocidades** para voltar ao limite pesquisado. Por exemplo, sem pesquisas, 5× cai para 2× e 1× permanece em 1×. O laboratório continua funcionando em tempo real.

Ao salvar e retomar na mesma instalação autorizada, os dois botões recuperam seus estados. Compras antigas do módulo permanecem registradas sem cobrança ou reembolso.

## Voltar ao modo público sem perder o progresso

Desligar os dois botões durante a partida mantém a autorização de tester. Para remover a autorização, o jogo ainda não oferece um botão próprio.

No navegador, salve a partida e volte ao menu inicial. Abra o console das ferramentas do desenvolvedor no contexto da página do jogo e execute:

```js
localStorage.removeItem('firewall_tester_v1');
location.reload();
```

**Evite limpar todos os dados do site ou aplicativo.** Isso pode apagar o progresso. Para testar o modo público no Android sem mexer no perfil atual, use outra instalação sem ativação.

## Verificações rápidas

- [ ] Com perfil novo, ative o código, ligue os dois controles e selecione 5× sem gastar DC ou RP. Desligue cada controle separadamente e confira que o outro permanece ativo.
- [ ] Após reabrir o jogo, o acesso de tester continua ativo e a compra anterior não gera nova cobrança.
- [ ] Com Bytes suficientes e uma melhoria disponível, o Auto Upgrade ligado realiza compras. Desligado, permite comprar manualmente.
- [ ] Sem autorização, os dois botões e a estratégia ficam ocultos. Retomar uma partida salva com o Auto Upgrade ligado não gera compras automáticas.
- [ ] A IA de habilidades e os drones continuam funcionando nos dois modos quando adquiridos.
- [ ] A conquista **Rede autônoma** exige apenas um drone e o controlador de habilidades. O resgate de 40 DC ocorre uma única vez.

## Distribuição

Este guia é interno e fica fora dos pacotes do itch.io e Android. O jogo valida o código localmente, portanto ele pode ser encontrado no HTML distribuído. Use o modo apenas para testes informais.
