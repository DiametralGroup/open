---
title: Lo usas. Mejóralo.
name: El innersource en Diametral
lede: Diametral ha adoptado un enfoque y una cultura open source para colaborar mejor en sus proyectos y herramientas internas. El código se comparte y las ideas llegan de todas partes.
version: 0.4
date: 2026-12-23
status: Una base de trabajo que evoluciona con tus contribuciones.
---

# Por qué y cómo {#approach}

## Por qué lo hacemos {#why}

```diagram
alt: A la izquierda, tres equipos hacen cada uno la misma herramienta. A la derecha, comparten una sola.
alone: Cada uno por su lado
together: Abierto
team: Equipo
same: La misma herramienta
shared: Una sola herramienta
alone_note: Tres veces el mismo trabajo.
together_note: Una buena idea sirve a todos.
```

### Cambia lo que te molesta
### Parte de lo que existe
### Aprende con los demás
### Un proyecto sobrevive a sus autores

## El innersource, en claro {#what}

```diagram
alt: Proyecto cerrado: un equipo ve, propone y aprueba. Innersource: todo el grupo ve y propone, el equipo aprueba. Open source: todo el mundo ve y propone, el equipo aprueba.
closed: Proyecto cerrado
inner: Innersource
open: Open source
see: Ver
propose: Proponer
approve: Aprobar
team: equipo
group: grupo
world: mundo
```

[¿Qué es el innersource?](https://about.gitlab.com/es/topics/version-control/what-is-innersource/), de GitLab. [InnerSource Commons](https://innersourcecommons.org/), la comunidad.

## Cómo contribuir {#how}

```diagram
alt: Detectas un bug o una idea. La core team da luz verde en su reunión semanal. Propones una PR. La core team la aprueba. Todo el grupo se beneficia. Si es un bug, puede ir más rápido.
you: Tú
core: Core team
core_note: marca el rumbo
all: Todo el grupo
spot: Detecta
spot_note: un bug, una idea
go: Luz verde
go_note: reunión semanal
propose: Propón
propose_note: una PR, aun en borrador
review: Aprobación
review_note: revisión de la PR
live: En uso
live_note: para todos
fast: ¿un bug? más rápido
```

# La política {#policy}

## Una herramienta para dirigir, un equipo por proyecto {#project}

```diagram
alt: Dispatch dirige todos los temas. Cada proyecto tiene un equipo de Teams y cinco canales: General, Devs, CI/CD, Bugs e ideas, y Core team con acceso restringido.
steer: dirige todos los temas
itself: El propio Dispatch
yours: Tu proyecto
channels: En cada proyecto, un equipo de Teams y 5 canales
general: General
general_note: anuncios
devs_note: conversaciones
ci_note: builds
bugs: Bugs e ideas
bugs_note: avisos
core_note: acceso restringido
```

# Leer la política completa {#full}

## Dispatch en el centro {#dispatch}

Dispatch sirve para dirigir lo mejor posible todos los temas y acciones que queremos llevar a cabo.

## Un equipo de Teams por proyecto {#teams}

Cada proyecto tiene su equipo de Teams, con 5 canales. Dispatch y Passport abren el camino.

| Canal | Para qué |
|---|---|
| General | Todos los anuncios |
| Devs | Las conversaciones entre desarrolladores |
| CI/CD | La CI/CD del proyecto |
| Core team | PO, tech lead, CTO… Acceso restringido |
| Bugs e ideas de features | Los bugs detectados y las ideas de features |

## Las reglas {#rules}

### Todos pueden contribuir

Cualquiera puede contribuir al repo y proponer PR. Cualquiera puede esbozar una nueva feature o informar de un bug.

### La core team marca el rumbo

Reúne a las personas que quieren implicarse más. Define los objetivos, los targets y la roadmap. Es quien aprueba o no las PR.

### Una reunión de la core team cada semana

Decide si se avanza o no en un tema y da luz verde a quien quiere encargarse. El objetivo es evitar desarrollar una feature que ya existe o que otra persona está haciendo.

### Más rápido con los bugs

Nos reservamos el derecho de ir más rápido cuando se trata de un bug.

## De la idea al uso {#flow}

### Un tema, un nombre

Cuando te haces cargo de un tema, lleva tu nombre. Sin noticias durante 10 días laborables, vuelve a quedar libre.

### Una respuesta en una semana

Un bug, una idea o una PR recibe una primera respuesta en 5 días laborables. Un rechazo se explica.

### Enséñalo pronto

Abre tu PR en borrador en cuanto la idea se sostenga. Los tests pasan antes de fusionar.

### Nunca en solitario

Nadie aprueba su propia PR, tampoco en la core team. Incluso en una urgencia, alguien revisa.

### Lo que se decide se escribe

Las decisiones de la reunión se pueden leer después, incluso por quienes no estaban.

### El autor sigue disponible

Corriges los defectos de tu cambio durante los 30 días siguientes a su puesta en producción. Después, se encarga la core team.

### Fusionar no es poner en producción

La puesta en producción sigue en manos de las personas responsables del servicio.

### Tu nombre en las novedades

Las notas de versión citan a las personas que han contribuido.

## Lo que protegemos {#protect}

- **Los clientes.** Ni su código, ni sus datos, ni su nombre en un proyecto común.
- **Los secretos.** Un secreto publicado por error se sustituye de inmediato. Borrarlo no basta.
- **Las vulnerabilidades.** Se comunican en privado a la core team, nunca en un canal abierto.
- **La calidad, también con IA.** Has leído, probado y entendido lo que ha escrito tu asistente. Un agente no sustituye la revisión de una persona.
- **El límite con el exterior.** Innersource significa abierto al grupo. Publicar un proyecto como open source es una decisión aparte.

## Un proyecto listo para acoger {#ready}

Un proyecto interno está abierto por defecto. Si debe seguir cerrado, el motivo se escribe.

- Un README que dice para qué sirve y cómo ejecutarlo.
- Una guía para contribuir.
- Al menos dos personas que pueden aprobar una PR, y sus nombres.
- Algunos temas fáciles para empezar.

## Cada equipo se adapta {#adapt}

Es una base común. Después, cada equipo puede adaptar su forma de trabajar.
