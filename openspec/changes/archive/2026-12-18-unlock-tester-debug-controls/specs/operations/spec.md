## MODIFIED Requirements

### Requirement: Módulos

O jogo SHALL liberar drones na onda recorde 3 por 20 DC iniciais e controle de protocolos na onda 10 por 70 DC. Auto Upgrade é exclusivo para testers e dispensa compra, nível, onda e saldo de DC.

#### Scenario: Drones

- **WHEN** o jogador compra até três drones por 20, 40 e 80 DC
- **THEN** cada drone tenta disparar a cada 0,75 s com alcance de 105 e 45% do dano do núcleo

#### Scenario: Compras automáticas

- **WHEN** um tester liga a automação de compras
- **THEN** a cada ciclo de 1,2 s compra até um nível acessível conforme estratégia e níveis atuais, favorecendo defesa abaixo de 30% de integridade

#### Scenario: Controle automático

- **WHEN** o controlador está ligado
- **THEN** tenta Backup abaixo de 55% de integridade, Overclock com seis ou mais inimigos ou um chefe, Purge com cinco ou mais inimigos a menos de 95 unidades e Freeze com quatro ou mais nessa distância e integridade abaixo de 75%

#### Scenario: Acesso público
- **WHEN** um jogador sem autorização abre Operações ou entra em combate mesmo com compra anterior
- **THEN** o módulo Auto Upgrade, a estratégia e o botão ficam ocultos, a aquisição e execução automática ficam bloqueadas e as compras manuais, drones e IA de habilidades seguem disponíveis pelas regras habituais

#### Scenario: Perfil novo sem recursos
- **WHEN** um tester com recorde zero e zero DC consulta Operações e inicia o combate
- **THEN** não existe oferta de compra de Auto Upgrade e o tester pode escolher estratégia e ligar a automação sem consumir DC

#### Scenario: Desligamento e saldo insuficiente
- **WHEN** a automação está desligada ou nenhuma melhoria cabe no saldo de Bytes
- **THEN** o ciclo não realiza compras automáticas e os controles manuais continuam disponíveis

#### Scenario: Compra antiga
- **WHEN** o jogador carrega um perfil que já pagou pelo módulo
- **THEN** a compra permanece registrada sem reembolso ou nova cobrança e apenas a autorização local concede acesso

#### Scenario: Requisitos insuficientes
- **WHEN** um tester com recorde 4 e 29 DC tenta ativar o Auto Upgrade
- **THEN** a automação pode ser ligada sem atingir os antigos requisitos e o saldo permanece em 29 DC

#### Scenario: Compra no limite
- **WHEN** um tester chega à onda recorde 5 com exatamente 30 DC e consulta Operações
- **THEN** nenhuma oferta de Auto Upgrade aparece e ligar o controle em combate preserva os 30 DC
