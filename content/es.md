---
title: Lo usas. Mejóralo.
name: El innersource en Diametral
lede: Diametral ha adoptado un enfoque y una cultura open source para colaborar mejor en sus proyectos y herramientas internas. El código se comparte y las ideas llegan de todas partes.
version: 0.5
date: 2026-12-23
status: Una base de trabajo que evoluciona con tus contribuciones.
---

# Por qué y cómo {#approach}

## Por qué lo hacemos {#why}

En un grupo como el nuestro, varios equipos suelen tener la misma necesidad al mismo tiempo. Si cada proyecto está cerrado, cada uno la resuelve por su cuenta. Si está abierto, una sola buena idea sirve a todos.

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

Un cálculo erróneo, una pantalla confusa, un paso de más. Ya no tienes que esperar a que alguien se ocupe: puedes proponer la corrección.

### Parte de lo que existe

Antes de escribir una línea, miramos lo que ya han hecho los compañeros. Partimos de su trabajo y les devolvemos el nuestro.

### Aprende con los demás

Leer el código de otros y que revisen el tuyo es una de las mejores formas de aprender. Aquí lo hacemos con personas de otras profesiones, otras ciudades y otros países.

### Un proyecto sobrevive a sus autores

La gente cambia de misión, de equipo, de país. Cuando varias personas conocen un proyecto, sigue adelante sin ellas.

## El innersource, en claro {#what}

Son las prácticas del open source aplicadas dentro de una empresa. El código sigue siendo del grupo. Lo que cambia es quién puede tocarlo.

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

No hace falta saber programar: una idea o una frase que reescribir ya es una contribución. Dilo en el canal «Bugs e ideas de features» del proyecto, o abre directamente una PR. Si es una feature grande, pide antes la opinión de la core team: evitarás trabajar para nada.

```diagram
alt: Detectas un bug o una idea y propones directamente una PR. Si tienes dudas, pides antes la opinión de la core team en su reunión semanal. La core team aprueba la PR o te la devuelve para retocarla. Una vez aprobada, sirve a todo el grupo.
you: Tú
core: Core team
core_note: marca el rumbo
all: Todo el grupo
spot: Detecta
spot_note: un bug, una idea
ask: ¿Dudas?
ask_note: opinión en la reunión
propose: Propón
propose_note: una PR, aun en borrador
review: Aprobación
review_note: revisión de la PR
rework: para retocar
live: En uso
live_note: para todos
```

## Por dónde empezar {#start}

- **Dispatch** y **Passport**, los dos primeros proyectos en abrirse.
- **[El design system](https://github.com/DiametralGroup/design-system)**, que ya es open source. Esta página lo usa.
- **[Esta página](https://github.com/DiametralGroup/open)**. ¿Te molesta una frase? Ahí tienes tu primera contribución.

# La política {#policy}

## Una herramienta para dirigir, un equipo por proyecto {#project}

Dispatch sirve para dirigir lo mejor posible todos los temas y acciones que queremos llevar a cabo.

Cada proyecto tiene su equipo de Teams, con 5 canales. Dispatch y Passport abren el camino. El canal Core team (PO, tech lead, CTO…) tiene acceso restringido.

```diagram
alt: Dispatch dirige todos los temas. Cada proyecto tiene un equipo de Teams y cinco canales: General, Devs, CI/CD, Bugs e ideas, y Core team con acceso restringido.
steer: dirige todos los temas
itself: El propio Dispatch
yours: Tu proyecto
channels: En cada proyecto, un equipo de Teams y 5 canales
general: General
general_note: todos los anuncios
devs_note: entre desarrolladores
ci_note: la del proyecto
bugs: Bugs e ideas
bugs_note: bugs avisados, ideas
core_note: acceso restringido
```

## Las reglas {#rules}

### Todos pueden contribuir

Cualquiera puede contribuir al repo y proponer PR. Cualquiera puede esbozar una nueva feature o informar de un bug. No hace falta esperar luz verde.

### Una PR nunca se pierde

Si no encaja, la retocas o se rechaza. En ambos casos sigue visible: quien tenga la misma idea la encontrará y podrá apoyarla con un pulgar arriba.

### La core team marca el rumbo

Define los objetivos, los targets y la roadmap. Es quien aprueba o no las PR.

### La core team elige a sus miembros

Acoge a las personas implicadas, que quieren dedicar tiempo al proyecto, y a las que designa el grupo.

### Una reunión de la core team cada semana

Decide si se avanza o no en un tema y da luz verde a quien quiere encargarse. El objetivo es evitar desarrollar una feature que ya existe o que otra persona está haciendo. Si es una feature grande, pasa por ella antes de programar: una PR que el proyecto no necesita puede rechazarse.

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
