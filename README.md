# open

How the Diametral group does innersource: why, how, and the policy. Published at <https://open.diametral.com>.

| Folder | What is in it |
|---|---|
| [`content/`](content/) | The text and the words of the drawings, in French, English, Portuguese and Spanish. |
| [`site/`](site/) | The scripts that draw the diagrams and build the page. |

## Suggest a change

To fix a sentence, edit it on GitHub and open a pull request. To see the result first:

```bash
npm ci
npm run build                             # checks that the languages match, then writes dist/
python3 -m http.server -d dist 8080       # http://localhost:8080
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the rest.

## This repository is public

That includes files, history, issues and pull requests. Never write a client name, an internal address or anything about our access here.

## Licence

Text: [CC BY 4.0](LICENSE). Scripts in `site/`: [MIT](site/LICENSE). The Diametral brand, the photograph in `site/photo/` and the Ufficio typeface are not covered.
