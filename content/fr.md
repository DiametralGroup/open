---
title: Vous l'utilisez. Améliorez-le.
name: L'innersource chez Diametral
lede: Diametral a adopté une approche et une culture open source pour mieux collaborer sur ses projets et ses outils internes. Le code se partage et les idées viennent de partout.
version: 0.5
date: 2026-12-23
status: Une base de travail, qui évolue avec vos contributions.
---

# Pourquoi et comment {#approach}

## Pourquoi nous le faisons {#why}

Dans un groupe comme le nôtre, plusieurs équipes ont souvent le même besoin au même moment. Si chaque projet reste fermé, chacune le résout dans son coin. S'il est ouvert, une seule bonne idée sert à tout le monde.

```diagram
alt: À gauche, trois équipes font chacune le même outil. À droite, elles en partagent un seul.
alone: Chacun dans son coin
together: Ouvert
team: Équipe
same: Le même outil
shared: Un seul outil, partagé
alone_note: Trois fois le même travail.
together_note: Une bonne idée sert à tout le monde.
```

### Changez ce qui vous gêne

Un calcul faux, un écran confus, une étape de trop. Plus besoin d'attendre que quelqu'un s'en occupe : vous pouvez proposer la correction.

### Partez de ce qui existe

Avant d'écrire une ligne, on regarde ce que les collègues ont déjà fait. On part de leur travail, et on leur rend le nôtre.

### Progressez ensemble

Lire le code des autres et faire relire le sien, c'est une des meilleures façons d'apprendre. Ici, on le fait avec des gens d'autres métiers, d'autres villes et d'autres pays.

### Un projet survit à ses auteurs

On change de mission, d'équipe, de pays. Quand plusieurs personnes connaissent un projet, il continue sans elles.

## L'innersource, en clair {#what}

Ce sont les pratiques de l'open source, appliquées à l'intérieur d'une entreprise. Le code reste au groupe. Ce qui change, c'est qui peut y toucher.

```diagram
alt: Projet fermé : une équipe voit, propose et valide. Innersource : tout le groupe voit et propose, l'équipe valide. Open source : tout le monde voit et propose, l'équipe valide.
closed: Projet fermé
inner: Innersource
open: Open source
see: Voir
propose: Proposer
approve: Valider
team: équipe
group: groupe
world: monde
```

[Qu'est-ce que l'innersource ?](https://about.gitlab.com/fr-fr/topics/version-control/what-is-innersource/), par GitLab. [InnerSource Commons](https://innersourcecommons.org/), la communauté.

## Comment contribuer {#how}

Pas besoin de savoir coder : une idée ou une phrase à réécrire, c'est déjà une contribution. Dites-le dans le canal « Bugs & idées de features » du projet, ou ouvrez directement une PR. Pour une grosse feature, demandez d'abord son avis à la core team : vous éviterez de travailler pour rien.

```diagram
alt: Vous repérez un bug ou une idée, et vous proposez directement une PR. En cas de doute, vous demandez d'abord l'avis de la core team à sa réunion de la semaine. La core team valide la PR, ou vous la rend à retravailler. Une fois validée, elle sert à tout le groupe.
you: Vous
core: Core team
core_note: fixe le cap
all: Tout le groupe
spot: Repérez
spot_note: un bug, une idée
ask: Un doute ?
ask_note: avis en réunion
propose: Proposez
propose_note: une PR, même brouillon
review: Validation
review_note: relecture de la PR
rework: à retravailler
live: En service
live_note: pour tous
```

## Par où commencer {#start}

- **Dispatch** et **Passport**, les deux premiers projets à s'ouvrir.
- **[Le design system](https://github.com/DiametralGroup/design-system)**, déjà open source. Cette page l'utilise.
- **[Cette page](https://github.com/DiametralGroup/open)**. Une phrase vous gêne ? C'est une première contribution toute trouvée.

# La politique {#policy}

## Un pilote, une équipe par projet {#project}

Dispatch sert à piloter au mieux l'ensemble des sujets et des actions que nous voulons mener.

Chaque projet a son équipe Teams, avec 5 canaux. Dispatch et Passport ouvrent la voie. Le canal Core team (PO, tech lead, CTO…) est en accès restreint.

```diagram
alt: Dispatch pilote tous les sujets. Chaque projet a une équipe Teams et cinq canaux : Général, Devs, CI/CD, Bugs et idées, et Core team en accès restreint.
steer: pilote tous nos sujets
itself: Dispatch lui-même
yours: Votre projet
channels: Dans chaque projet, une équipe Teams et 5 canaux
general: Général
general_note: toutes les annonces
devs_note: entre développeurs
ci_note: celle du projet
bugs: Bugs & idées
bugs_note: bugs remontés, idées
core_note: accès restreint
```

## Les règles {#rules}

### Tout le monde peut contribuer

Chacun peut contribuer au repo et proposer des PR. Chacun est libre de drafter une nouvelle feature ou de remonter un bug. Pas besoin d'attendre un feu vert.

### Une PR n'est jamais perdue

Si elle ne convient pas, vous la retravaillez, ou elle est refusée. Dans les deux cas, elle reste visible : la personne qui aura la même idée la retrouvera, et pourra la soutenir d'un pouce.

### La core team fixe le cap

Elle définit les objectifs, les targets et la roadmap. C'est elle qui valide ou non les PR.

### La core team choisit ses membres

Elle accueille les personnes investies, qui veulent passer du temps sur le projet, et celles que le groupe désigne.

### Une réunion core team chaque semaine

Elle décide si on avance ou non sur un sujet, et donne le feu vert à la personne qui veut le prendre. Le but est d'éviter de développer une feature déjà faite ou en doublon. Pour une grosse feature, passez par là avant de coder : une PR dont le projet n'a pas besoin peut être refusée.

### Plus vite sur les bugs

On se réserve le droit d'aller plus vite quand il s'agit d'un bug.

## De l'idée à la mise en service {#flow}

### Un sujet, un nom

Quand vous prenez un sujet, votre nom est dessus. Sans nouvelles pendant 10 jours ouvrés, il redevient libre.

### Une réponse en une semaine

Un bug, une idée ou une PR reçoit une première réponse sous 5 jours ouvrés. Un refus s'explique.

### Montrez tôt

Ouvrez votre PR en brouillon dès que l'idée tient. Les tests passent avant la fusion.

### Jamais seul

Personne ne valide sa propre PR, core team comprise. Même en urgence, quelqu'un relit.

### Ce qui est décidé est écrit

Les décisions de la réunion se lisent après coup, même par ceux qui n'y étaient pas.

### L'auteur reste joignable

Vous corrigez les défauts de votre changement pendant les 30 jours qui suivent sa mise en production. Ensuite, la core team s'en charge.

### Fusionner n'est pas livrer

La mise en production reste aux personnes responsables du service.

### Votre nom dans les nouveautés

Les notes de version citent les personnes qui ont contribué.

## Ce que nous protégeons {#protect}

- **Les clients.** Ni leur code, ni leurs données, ni leur nom dans un projet commun.
- **Les secrets.** Un secret publié par erreur est remplacé tout de suite. L'effacer ne suffit pas.
- **Les failles.** Elles se signalent en privé à la core team, jamais dans un canal ouvert.
- **La qualité, avec l'IA aussi.** Vous avez lu, testé et compris ce que votre assistant a écrit. Un agent ne remplace pas la relecture d'une personne.
- **La limite avec l'extérieur.** Innersource veut dire ouvert au groupe. Publier un projet en open source est une décision à part.

## Un projet prêt à accueillir {#ready}

Un projet interne est ouvert par défaut. S'il doit rester fermé, la raison est écrite.

- Un README qui dit à quoi il sert et comment le lancer.
- Un guide pour contribuer.
- Au moins deux personnes qui peuvent valider une PR, et leurs noms.
- Quelques sujets faciles pour commencer.

## Chaque équipe s'adapte {#adapt}

C'est une base commune. Chaque équipe peut ensuite adapter sa façon de travailler.
