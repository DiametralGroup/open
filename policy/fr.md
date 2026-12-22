---
title: Politique innersource du groupe Diametral
lede: Les logiciels que nous faisons pour nous-mêmes sont ouverts à tout le groupe. Chacun peut les lire, s'en servir et les améliorer. Pour chaque projet, une équipe connue répond de ce qui y entre.
version: 0.1
date: 2026-12-22
status: Proposition en discussion. Cette politique n'est pas encore en vigueur.
---

## En bref {#en-bref}

1. Vous voyez un défaut : proposez la correction, sans demander la permission.
2. Vous voulez une nouvelle fonction : ouvrez un ticket avant de coder. Vous avez une réponse sous 5 jours ouvrés.
3. Un mainteneur relit et fusionne. Personne ne valide son propre changement.
4. Une décision qui n'est pas écrite dans le ticket n'est pas prise.
5. Rien qui vienne d'un client, aucun secret, aucune donnée personnelle.

## Ce qui est concerné {#perimetre}

**R1. Un projet interne est ouvert par défaut.** Cela vaut pour le code, la documentation, les modèles et les outils que le groupe fait pour son propre usage. Tout salarié peut lire le dépôt et proposer un changement.

**R2. Une exception s'écrit.** Un projet reste fermé s'il contient des données personnelles, un secret encore valide, une information utile à un attaquant ou un projet commercial confidentiel. Le lead note le motif et une date de réexamen, à six mois au plus. Sans motif écrit, le projet est ouvert.

**R3. Rien d'un client n'y entre.** Ni son code, ni ses données, ni ses documents, ni son nom dans un exemple. Cela vaut aussi pour ce que nous avons écrit pour lui. Seul un accord écrit du client lève cette règle.

**R4. Innersource ne veut pas dire open source.** Un projet innersource est visible dans le groupe, pas au-dehors. Le publier est une autre décision, décrite en [R27](#r27).

## Qui fait quoi {#roles}

| Rôle | Qui | Ce qu'il peut faire |
|---|---|---|
| Contributeur | Tout salarié du groupe | Lire, ouvrir un ticket, proposer un changement, relire celui d'un autre |
| Mainteneur | Un contributeur reconnu par le projet | Relire, fusionner, trier les tickets, aider les contributeurs |
| Product owner | Une personne par projet, parfois le lead | Fixer les priorités et la feuille de route |
| Lead | Une personne, nommée | Trancher, et répondre du projet |

Le lead, le product owner et les mainteneurs forment la **core team**.

**R5. Un lead et au moins deux mainteneurs.** Le lead peut être l'un des deux. Leurs noms sont dans le dépôt, dans `MAINTAINERS.md`. Un projet qui n'a qu'un mainteneur le signale et en cherche un second : il ne peut pas appliquer [R11](#r11) correctement.

**R6. On entre dans la core team par ses contributions, pas par son titre.** Un mainteneur propose la personne, en général après trois contributions acceptées. Sans objection des autres mainteneurs sous 5 jours ouvrés, elle est nommée.

**R7. On en sort sans drame.** Un mainteneur sans activité depuis trois mois rend ses droits. Il les retrouve sur simple demande.

## Proposer un changement {#proposer}

**R8. L'accord demandé dépend de la taille du changement.**

| Changement | Avant de coder | Qui décide |
|---|---|---|
| **Petit** : bug, test, documentation, coquille | Rien. Ouvrez directement la pull request. | Un mainteneur, à la relecture |
| **Moyen** : nouvelle fonction, comportement modifié | Un ticket. Sans réponse sous 5 jours ouvrés, vous pouvez commencer. | Un mainteneur, dans le ticket |
| **Grand** : architecture, schéma de données, interface publique, nouvelle dépendance lourde, coût récurrent | Une [RFC](https://github.com/DiametralGroup/open/blob/main/templates/RFC.md) d'une page, ouverte aux commentaires pendant 10 jours ouvrés | Le lead, par écrit |

Le silence permet de commencer. Il ne permet jamais de fusionner.

**R9. Dites que vous vous en chargez.** Cherchez d'abord un ticket existant, puis attribuez-le-vous avant de coder. C'est ce qui évite de faire deux fois la même chose. Un ticket sans nouvelles depuis 10 jours ouvrés redevient libre.

**R10. Montrez tôt.** Ouvrez une pull request en brouillon dès que l'idée tient. Une remarque sur vingt lignes coûte moins cher que sur deux mille.

## Relire et fusionner {#fusionner}

**R11. Un mainteneur approuve, et ce n'est pas l'auteur.** La règle vaut pour les mainteneurs et pour le lead. Personne ne pousse directement sur la branche principale.

**R12. Les tests passent avant la fusion.** Ils tournent sur la pull request, pas après. Un changement de comportement arrive avec son test et sa documentation.

**R13. Une première réponse sous 5 jours ouvrés.** Le délai vaut pour les tickets et pour les pull requests. Passé ce délai, relancez le lead. Un projet qui ne tient pas ce délai pendant un mois l'affiche dans son README.

**R14. Un refus s'explique.** Il est écrit, il donne la raison et, si possible, une autre voie. Un projet a le droit de dire non.

**R15. Une urgence va plus vite, pas sans relecture.** Est urgent ce qui arrête la production, perd des données ou ouvre une faille. Un mainteneur relit tout de suite, et le ticket s'écrit après. Un bug ordinaire suit la voie du petit changement.

**R16. L'auteur reste joignable 30 jours.** Il corrige les défauts de son changement pendant les 30 jours qui suivent la mise en production. Ensuite, la core team en a la charge. S'il part en mission entre-temps, il le dit et la core team prend le relais.

**R17. Fusionner n'est pas mettre en production.** La mise en production reste aux personnes responsables du service. Une branche de contribution n'a jamais accès aux secrets de déploiement.

## Décider et se parler {#decider}

**R18. Un seul outil de suivi par projet.** Il porte les tickets, les décisions et la feuille de route. Par défaut, c'est l'outil de gestion de projets du groupe. Le README donne le lien.

**R19. On discute dans la messagerie, on décide dans le ticket.** Ce qui a été dit en réunion ou en message privé y est recopié en deux lignes. Un absent doit pouvoir comprendre la décision.

**R20. La réunion débloque, elle n'autorise pas.** La core team se réunit chaque semaine si elle a des sujets en attente, 30 minutes au plus. Personne n'attend cette réunion pour commencer. Son ordre du jour et ses décisions sont lisibles par tous.

**R21. Un canal ouvert par projet pour commencer.** On en ajoute un quand le premier devient illisible. Un canal réservé à la core team ne sert qu'aux sujets sur des personnes, des contrats ou une faille.

## Temps et reconnaissance {#temps}

**R22. Contribuer est du travail.** Cela se fait sur le temps de travail, jamais sur du temps facturé à un client. Une petite correction ne demande rien. Au-delà d'une journée par mois, le temps est convenu avec le manager et déclaré comme les autres activités.

**R23. Le travail se voit.** Les notes de version nomment les contributeurs. Le rôle de mainteneur et les contributions comptent dans l'évaluation annuelle.

## Sécurité et outils d'IA {#securite}

**R24. Une faille se signale en privé.** Écrivez au lead, jamais dans un ticket ni dans un canal ouvert. Un secret publié par erreur est remplacé tout de suite : l'effacer de l'historique ne suffit pas.

**R25. L'humain répond de ce que l'agent écrit.** Le code produit avec une IA est bienvenu et signalé dans la pull request. Celui qui la propose l'a lu, testé et sait l'expliquer. Un agent ne compte pas comme relecteur au sens de [R11](#r11). Un mainteneur peut refuser un lot trop gros pour être relu.

## Propriété et licence {#licence}

**R26. Chaque dépôt dit à qui il est et ce qu'on peut en faire.**

- Un fichier `LICENSE` est obligatoire. Sans licence intragroupe publiée, il porte la mention « Usage interne au groupe Diametral. Tous droits réservés. »
- Une personne qui n'est pas salariée du groupe contribue seulement si son contrat prévoit par écrit la cession de ses droits.
- Une dépendance sous licence MIT, BSD ou Apache-2.0 ne demande rien. Pour une licence GPL, AGPL ou non libre, demandez au lead avant.

**R27. Publier en open source est une décision à part.** Elle ne se défait pas. Elle demande un accord écrit de la direction technique et quatre vérifications :

1. L'historique complet, les tickets et les pull requests ne contiennent ni secret, ni client, ni donnée personnelle, ni détail de notre organisation.
2. Le groupe détient les droits sur tout le contenu, polices et images comprises.
3. La licence est choisie. Par défaut, Apache-2.0.
4. Deux mainteneurs s'engagent pour un an, et `SECURITY.md` dit comment signaler une faille.

## Vie d'un projet {#vie}

**R28. Le minimum pour se dire innersource.** Un projet qui ne coche pas tout est ouvert à la lecture, mais n'invite pas encore à contribuer.

- `README.md` : à quoi il sert, pour qui, comment le lancer sur son poste.
- `CONTRIBUTING.md` : comment proposer un changement. Un [modèle](https://github.com/DiametralGroup/open/tree/main/templates) existe.
- `MAINTAINERS.md`, `LICENSE` et `SECURITY.md`.
- Une branche principale protégée et des tests sur chaque pull request.
- Trois tickets accessibles à un nouveau venu.

**R29. Un projet a le droit de finir.** Sans mainteneur, il cherche un repreneur pendant un mois. S'il n'en trouve pas, il est archivé en lecture seule, avec une note qui dit quoi utiliser à la place.

**R30. On mesure les projets, pas les personnes.** Quatre chiffres par trimestre, publics dans le groupe :

- la part des changements fusionnés qui viennent d'en dehors de la core team ;
- le délai médian de première réponse ;
- le nombre de projets qui ont au moins deux mainteneurs ;
- le nombre de personnes qui ont contribué à un projet qui n'est pas le leur.

Aucun classement individuel.

## Cette politique {#politique}

**R31. Elle suit ses propres règles.** Toute modification passe par une pull request sur [ce dépôt](https://github.com/DiametralGroup/open), ouverte aux commentaires pendant 10 jours ouvrés. Un projet peut adapter sa façon de travailler dans son `CONTRIBUTING.md`. Il ne peut pas alléger R3, R11, R17, R22, R24, R26 et R27.

**R32. Un désaccord monte d'un cran à la fois.** D'abord dans le ticket, puis auprès du lead, puis devant les leads des projets innersource réunis. La direction technique tranche en dernier.

**R33. On commence petit.** Deux projets pilotes l'appliquent pendant trois mois. Leurs quatre chiffres décident de la suite : étendre, corriger ou arrêter. La politique est ensuite relue tous les six mois.

## D'où viennent ces règles {#sources}

Nous n'avons pas tout inventé. Ces pages nous ont servi :

- InnerSource Commons : [garantie de 30 jours](https://patterns.innersourcecommons.org/p/30-day-warranty), [core team](https://patterns.innersourcecommons.org/p/core-team), [RFC](https://patterns.innersourcecommons.org/p/transparent-cross-team-decision-making-using-rfcs), [canaux de communication](https://patterns.innersourcecommons.org/p/communication-tooling), [licence innersource](https://patterns.innersourcecommons.org/p/innersource-license), [commencer par un essai](https://patterns.innersourcecommons.org/p/start-as-experiment).
- [Trimble](https://devguide.trimble.com/innersource/introduction/) : branche protégée et relecture obligatoire.
- [Zalando](https://github.com/zalando/zalando-howto-open-source) : deux mainteneurs nommés, droit de refuser.
- [Bosch](https://opensource.bosch.com/manifesto/) et [Siemens](https://opensource.siemens.com/manifesto/) : regarder ce qui existe avant d'écrire du neuf.
