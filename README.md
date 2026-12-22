# open

La politique innersource du groupe Diametral.

*The Diametral group innersource policy. English version: [policy/en.md](policy/en.md).*

> Version 0.2, base de travail en discussion.

| Dossier | Contenu |
|---|---|
| [`policy/`](policy/) | Le texte. [`fr.md`](policy/fr.md) fait référence, [`en.md`](policy/en.md) le traduit. |
| [`site/`](site/) | Le script qui produit la page <https://open.diametral.com>. |

## Proposer une modification

Modifiez les deux langues dans la même pull request.

```bash
npm ci
npm run build                             # vérifie que fr et en se correspondent, puis écrit dist/
python3 -m http.server -d dist 8080       # http://localhost:8080
```

Le détail est dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Avant de publier quoi que ce soit ici

Ce dépôt est fait pour être public : fichiers, historique, tickets et pull requests. N'y mettez ni nom de client, ni adresse interne, ni détail sur nos accès.

## Licence

Textes sous [CC BY 4.0](LICENSE), scripts du dossier `site/` sous licence MIT. La marque Diametral et la police Ufficio ne sont pas couvertes.
