# Renda offline Specification

## Purpose

Calcular e resgatar recursos por tempo de ausência.

## Requirements

### Requirement: Tempo produtivo

O jogo SHALL usar o tempo real entre sessões ou em segundo plano e limitar cada intervalo a oito horas mais duas por nível de capacidade.

#### Scenario: Sem produção

- **WHEN** a ausência dura menos de 60 segundos ou o recorde é zero
- **THEN** o banco não aumenta

#### Scenario: Taxas

- **WHEN** o intervalo é produtivo
- **THEN** a base por hora é o recorde vezes o multiplicador de renda da infraestrutura vezes a eficiência de 20% mais 10 pontos percentuais por nível. DC usa 0,8 dessa base e RP usa 0,16 com mais 20% por nível de bônus de RP

### Requirement: Resgate

O jogo SHALL manter a produção no banco até a coleta na tela inicial.

#### Scenario: Frações

- **WHEN** com recorde 10, equipamento inicial, banco vazio e sem melhorias o jogador retorna após dez horas e coleta
- **THEN** oito horas produzem 12,8 DC e 2,56 RP. O perfil recebe 12 DC e 2 RP e as frações permanecem no banco
