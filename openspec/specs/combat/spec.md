# Combate Specification

## Purpose

Descrever a defesa automática do núcleo e a progressão das ondas.

## Requirements

### Requirement: Composição das ondas

O jogo SHALL gerar oito vírus na primeira onda e depois até 120 sorteios por onda, usando 7 + 2 × onda antes do limite.

#### Scenario: Novas ameaças

- **WHEN** a partida alcança as ondas 2, 3, 4 e 6
- **THEN** Worm, Trojan, Botnet e Rootkit passam a participar do sorteio, respectivamente

#### Scenario: Reforços

- **WHEN** a onda é múltipla de cinco
- **THEN** um Zero Day entra no fim da fila, além dos inimigos sorteados e dos quatro integrantes de cada Botnet sorteada

### Requirement: Disparo automático

O jogo SHALL priorizar os inimigos vivos e visíveis mais próximos dentro do alcance do núcleo, respeitando o limite de alvos.

#### Scenario: Crítico

- **WHEN** um disparo é crítico
- **THEN** o alvo recebe o dobro do dano normal

#### Scenario: Camuflagem

- **WHEN** um Rootkit está além de 42% do alcance mais o bônus de detecção, limitado a 100%
- **THEN** o núcleo não o seleciona

### Requirement: Defesa do núcleo

O jogo SHALL aplicar a blindagem ao dano de contato e descontar o restante primeiro do escudo e depois da integridade.

#### Scenario: Pulso do chefe

- **WHEN** Zero Day dispara o pulso a menos de 145 unidades
- **THEN** o escudo zera e o EMP impede sua recarga e reduz a cadência a 60% por 2,5 segundos

#### Scenario: Derrota

- **WHEN** a integridade chega a zero
- **THEN** a partida termina antes de contabilizar a conclusão da onda

### Requirement: Intervalo

O jogo SHALL conceder Bytes por eliminações e pela conclusão de ondas.

#### Scenario: Área limpa

- **WHEN** o núcleo sobrevive e não há inimigos vivos ou pendentes
- **THEN** a onda conta como concluída uma vez e a próxima começa após dois segundos de simulação
