---
title: Você usa. Você melhora.
name: O innersource na Diametral
lede: A Diametral adotou uma abordagem e uma cultura open source para colaborar melhor em seus projetos e ferramentas internas. O código é compartilhado e as ideias vêm de todos os lados.
version: 0.4
date: 2026-12-23
status: Uma base de trabalho, que evolui com as suas contribuições.
---

# Por que e como {#approach}

## Por que fazemos isso {#why}

```diagram
alt: À esquerda, três equipes fazem cada uma a mesma ferramenta. À direita, elas compartilham uma só.
alone: Cada um no seu canto
together: Aberto
team: Equipe
same: A mesma ferramenta
shared: Uma só ferramenta
alone_note: Três vezes o mesmo trabalho.
together_note: Uma boa ideia serve para todos.
```

### Mude o que incomoda
### Parta do que já existe
### Aprenda com os outros
### Um projeto sobrevive aos seus autores

## O innersource, sem rodeios {#what}

```diagram
alt: Projeto fechado: uma equipe vê, propõe e aprova. Innersource: todo o grupo vê e propõe, a equipe aprova. Open source: todo mundo vê e propõe, a equipe aprova.
closed: Projeto fechado
inner: Innersource
open: Open source
see: Ver
propose: Propor
approve: Aprovar
team: equipe
group: grupo
world: mundo
```

[O que é innersource?](https://about.gitlab.com/pt-br/topics/version-control/what-is-innersource/), da GitLab. [InnerSource Commons](https://innersourcecommons.org/), a comunidade.

## Como contribuir {#how}

```diagram
alt: Você identifica um bug ou uma ideia. A core team dá o sinal verde na reunião semanal. Você propõe uma PR. A core team aprova. Todo o grupo aproveita. Para um bug, pode ser mais rápido.
you: Você
core: Core team
core_note: define o rumo
all: Todo o grupo
spot: Identifique
spot_note: um bug, uma ideia
go: Sinal verde
go_note: reunião semanal
propose: Proponha
propose_note: uma PR, até rascunho
review: Aprovação
review_note: revisão da PR
live: Em uso
live_note: para todos
fast: um bug? mais rápido
```

# A política {#policy}

## Uma ferramenta para conduzir, uma equipe por projeto {#project}

```diagram
alt: O Dispatch conduz todos os assuntos. Cada projeto tem uma equipe no Teams e cinco canais: Geral, Devs, CI/CD, Bugs e ideias, e Core team com acesso restrito.
steer: conduz todos os assuntos
itself: O próprio Dispatch
yours: O seu projeto
channels: Em cada projeto, uma equipe no Teams e 5 canais
general: Geral
general_note: anúncios
devs_note: conversas
ci_note: builds
bugs: Bugs e ideias
bugs_note: relatos
core_note: acesso restrito
```

# Ler a política completa {#full}

## Dispatch no centro de tudo {#dispatch}

O Dispatch serve para conduzir da melhor forma todos os assuntos e ações que queremos realizar.

## Uma equipe no Teams por projeto {#teams}

Cada projeto tem sua equipe no Teams, com 5 canais. Dispatch e Passport abrem o caminho.

| Canal | Para quê |
|---|---|
| Geral | Todos os anúncios |
| Devs | As conversas entre desenvolvedores |
| CI/CD | A CI/CD do projeto |
| Core team | PO, tech lead, CTO… Acesso restrito |
| Bugs e ideias de features | Os bugs relatados e as ideias de features |

## As regras {#rules}

### Todos podem contribuir

Qualquer pessoa pode contribuir com o repo e propor PRs. Qualquer pessoa pode rascunhar uma nova feature ou relatar um bug.

### A core team define o rumo

Ela reúne as pessoas que querem se envolver mais. Define os objetivos, os targets e a roadmap. É ela que aprova ou não as PRs.

### Uma reunião da core team por semana

Ela decide se avançamos ou não em um assunto e dá o sinal verde a quem quer assumi-lo. O objetivo é evitar desenvolver uma feature que já existe ou que outra pessoa está fazendo.

### Mais rápido nos bugs

Reservamo-nos o direito de ir mais rápido quando se trata de um bug.

## Da ideia ao uso {#flow}

### Um assunto, um nome

Quando você assume um assunto, o seu nome fica nele. Sem notícias por 10 dias úteis, ele volta a ficar livre.

### Uma resposta em uma semana

Um bug, uma ideia ou uma PR recebe uma primeira resposta em até 5 dias úteis. Uma recusa é explicada.

### Mostre cedo

Abra a sua PR em rascunho assim que a ideia fizer sentido. Os testes passam antes do merge.

### Nunca sozinho

Ninguém aprova a própria PR, nem na core team. Mesmo em uma urgência, alguém revisa.

### O que foi decidido fica escrito

As decisões da reunião podem ser lidas depois, mesmo por quem não estava lá.

### O autor continua disponível

Você corrige os defeitos da sua mudança durante os 30 dias seguintes à entrada em produção. Depois, a core team assume.

### Fazer merge não é colocar em produção

A entrada em produção continua com as pessoas responsáveis pelo serviço.

### O seu nome nas novidades

As notas de versão citam as pessoas que contribuíram.

## O que protegemos {#protect}

- **Os clientes.** Nem o código, nem os dados, nem o nome deles em um projeto comum.
- **Os segredos.** Um segredo publicado por engano é substituído na hora. Apagar não basta.
- **As falhas de segurança.** Elas são comunicadas à core team em particular, nunca em um canal aberto.
- **A qualidade, com IA também.** Você leu, testou e entendeu o que o seu assistente escreveu. Um agente não substitui a revisão de uma pessoa.
- **O limite com o exterior.** Innersource quer dizer aberto ao grupo. Publicar um projeto como open source é uma decisão à parte.

## Um projeto pronto para receber {#ready}

Um projeto interno é aberto por padrão. Se precisar ficar fechado, o motivo fica escrito.

- Um README que diz para que serve e como executar.
- Um guia para contribuir.
- Pelo menos duas pessoas que podem aprovar uma PR, e os nomes delas.
- Alguns assuntos fáceis para começar.

## Cada equipe se adapta {#adapt}

Esta é uma base comum. Depois, cada equipe pode adaptar a sua forma de trabalhar.
