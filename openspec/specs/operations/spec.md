# Protocolos e automação Specification

## Purpose

Definir as habilidades do núcleo e as regras de automação da defesa.

## Requirements

### Requirement: Protocolos

O jogo SHALL permitir ativação somente em combate sem pausa, com o protocolo adquirido e a recarga concluída.

#### Scenario: Protocolos iniciais

- **WHEN** o jogador ativa Overclock ou Emergency Backup
- **THEN** Overclock multiplica a cadência por 2,5 durante 8 s e recarrega em 30 s. Backup recupera 35% da integridade máxima sem excedê-la e recarrega em 40 s

#### Scenario: Protocolos comprados

- **WHEN** o jogador adquire Network Purge na onda recorde 5 por 20 DC e System Freeze na 8 por 35 DC
- **THEN** Purge causa seis vezes o dano do núcleo a todos os inimigos e recarrega em 35 s. Freeze suspende movimentos e ataques inimigos por 6 s e recarrega em 45 s

### Requirement: Módulos

O jogo SHALL liberar drones, compras e controle de protocolos nos recordes 3, 5 e 10 por 20, 30 e 70 DC iniciais.

#### Scenario: Drones

- **WHEN** o jogador compra até três drones por 20, 40 e 80 DC
- **THEN** cada drone tenta disparar a cada 0,75 s com alcance de 105 e 45% do dano do núcleo

#### Scenario: Compras automáticas

- **WHEN** a automação de compras está ligada
- **THEN** a cada ciclo de 1,2 s compra até um nível acessível conforme estratégia e níveis atuais, favorecendo defesa abaixo de 30% de integridade

#### Scenario: Controle automático

- **WHEN** o controlador está ligado
- **THEN** tenta Backup abaixo de 55% de integridade, Overclock com seis ou mais inimigos ou um chefe, Purge com cinco ou mais inimigos a menos de 95 unidades e Freeze com quatro ou mais nessa distância e integridade abaixo de 75%
