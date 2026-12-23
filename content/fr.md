---
title: Vous l'utilisez. Améliorez-le.
name: L'innersource chez Diametral
lede: Diametral a adopté une approche et une culture open source pour mieux collaborer sur ses projets et ses outils internes. Le code se partage et les idées viennent de partout.
version: 0.4
date: 2026-12-23
status: Une base de travail, qui évolue avec vos contributions.
---

# Pourquoi et comment {#approach}

## Pourquoi nous le faisons {#why}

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
### Partez de ce qui existe
### Progressez ensemble
### Un projet survit à ses auteurs

## L'innersource, en clair {#what}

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

```diagram
alt: Vous repérez un bug ou une idée. La core team donne le feu vert à sa réunion de la semaine. Vous proposez une PR. La core team la valide. Tout le groupe en profite. Pour un bug, cela peut aller plus vite.
you: Vous
core: Core team
core_note: fixe le cap
all: Tout le groupe
spot: Repérez
spot_note: un bug, une idée
go: Feu vert
go_note: réunion chaque semaine
propose: Proposez
propose_note: une PR, même brouillon
review: Validation
review_note: relecture de la PR
live: En service
live_note: pour tous
fast: un bug ? plus vite
```

# La politique {#policy}

## Un pilote, une équipe par projet {#project}

```diagram
alt: Dispatch pilote tous les sujets. Chaque projet a une équipe Teams et cinq canaux : Général, Devs, CI/CD, Bugs et idées, et Core team en accès restreint.
steer: pilote tous nos sujets
itself: Dispatch lui-même
yours: Votre projet
channels: Dans chaque projet, une équipe Teams et 5 canaux
general: Général
general_note: annonces
devs_note: échanges
ci_note: builds
bugs: Bugs & idées
bugs_note: remontées
core_note: accès restreint
```

# Lire la politique complète {#full}

## Dispatch au cœur du dispositif {#dispatch}

Dispatch sert à piloter au mieux l'ensemble des sujets et des actions que nous voulons mener.

## Une équipe Teams par projet {#teams}

Chaque projet a son équipe Teams, avec 5 canaux. Dispatch et Passport ouvrent la voie.

| Canal | Pour quoi |
|---|---|
| Général | Toutes les annonces |
| Devs | Les échanges entre développeurs |
| CI/CD | La CI/CD du projet |
| Core team | PO, tech lead, CTO… Accès restreint |
| Bugs & idées de features | Les bugs remontés et les idées de features |

## Les règles {#rules}

### Tout le monde peut contribuer

Chacun peut contribuer au repo et proposer des PR. Chacun est libre de drafter une nouvelle feature ou de remonter un bug.

### La core team fixe le cap

Elle réunit les personnes qui veulent s'investir davantage. Elle définit les objectifs, les targets et la roadmap. C'est elle qui valide ou non les PR.

### Une réunion core team chaque semaine

Elle décide si on avance ou non sur un sujet, et donne le feu vert à la personne qui veut le prendre. Le but est d'éviter de développer une feature déjà faite ou en doublon.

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
