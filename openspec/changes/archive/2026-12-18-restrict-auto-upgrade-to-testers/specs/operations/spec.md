## MODIFIED Requirements

### Requirement: Módulos

O jogo SHALL liberar drones, compras automáticas exclusivas para testers e controle de protocolos nos recordes 3, 5 e 10 por 20, 30 e 70 DC iniciais.

#### Scenario: Drones

- **WHEN** o jogador compra até três drones por 20, 40 e 80 DC
- **THEN** cada drone tenta disparar a cada 0,75 s com alcance de 105 e 45% do dano do núcleo

#### Scenario: Compras automáticas

- **WHEN** um tester possui o módulo e liga a automação de compras
- **THEN** a cada ciclo de 1,2 s compra até um nível acessível conforme estratégia e níveis atuais, favorecendo defesa abaixo de 30% de integridade

#### Scenario: Controle automático

- **WHEN** o controlador está ligado
- **THEN** tenta Backup abaixo de 55% de integridade, Overclock com seis ou mais inimigos ou um chefe, Purge com cinco ou mais inimigos a menos de 95 unidades e Freeze com quatro ou mais nessa distância e integridade abaixo de 75%

#### Scenario: Acesso público
- **WHEN** um jogador sem autorização abre Operações ou entra em combate mesmo com compra anterior
- **THEN** o módulo Auto Upgrade, a estratégia e o botão ficam ocultos, a aquisição e execução automática ficam bloqueadas e as compras manuais, drones e IA de habilidades seguem disponíveis pelas regras habituais

#### Scenario: Requisitos insuficientes
- **WHEN** um tester sem o módulo tem recorde abaixo de 5 ou saldo inferior a 30 DC
- **THEN** a compra fica bloqueada sem débito nem automação

#### Scenario: Compra no limite
- **WHEN** um tester com recorde 5 e saldo de 30 DC compra o módulo pela primeira vez
- **THEN** o saldo fica em zero e o tester pode escolher estratégia e ligar ou desligar compras em combate sem nova cobrança
