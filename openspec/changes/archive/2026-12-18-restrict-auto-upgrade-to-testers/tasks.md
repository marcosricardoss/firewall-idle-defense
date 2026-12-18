# Tasks

## 1. Acesso local

- [x] 1.1 Definir o código e persistir a ativação separadamente. Automatizar testes com chave ausente, inválida e armazenamento bloqueado.
- [x] 1.2 Exibir a versão em Configurações e abrir o diálogo no quinto toque ou clique. Conferir cancelamento, erro e sucesso offline em português e inglês.
- [x] 1.3 Isolar a permissão da transferência de saves. Exportar e importar entre perfis com permissões diferentes nos dois sentidos e conferir que cada instalação mantém seu acesso.

## 2. Compras automáticas

- [x] 2.1 Centralizar as condições de aquisição e uso. Testar automaticamente os recordes 4 e 5 com 29 e 30 DC, com e sem acesso, incluindo tentativa de recompra.
- [x] 2.2 Aplicar as condições na loja, estratégia, ajuda e botão de combate. Conferir a interface pública e a de tester em ambos os idiomas sem deslocar os controles dos demais módulos.
- [x] 2.3 Proteger início, retomada, alternância e execução. Testar um save antigo com as duas automações ligadas e confirmar que a IA de habilidades atua sem compras públicas desde o primeiro ciclo.
- [x] 2.4 Verificar em combate que o tester com compra antiga pode alternar a automação sem nova cobrança e que compras manuais e drones continuam funcionando em ambos os perfis.
- [x] 2.5 Atualizar o README e conferir que distingue o acesso experimental das habilidades públicas sem divulgar o código.

## 3. Rede autônoma

- [x] 3.1 Ajustar o critério e a descrição nos dois idiomas. Testar todas as combinações de módulos e confirmar resgate único de 40 DC inclusive após recarregar um perfil antigo.

## 4. Integração

- [x] 4.1 Executar npm run build e verificar em telas móveis e desktop o fluxo de ativação, compra, suspensão e retomada sem erros no console.
- [x] 4.2 Executar openspec validate --all --strict e confirmar ausência de falhas.
