// content/*.md -> dist/ : static pages, no third-party request.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { marked } from "marked";
import { LANGS, read } from "./content.mjs";

const HOST = "open.diametral.com";
const REPO = "https://github.com/DiametralGroup/open";
const DEFAULT = "en"; // served at "/" when the browser asks for none of our languages
// Commercial typeface: never committed here, absent from the npm package. Fetched from the design
// system at a pinned commit, for Diametral's own site only. Without it, titles use Geist.
const UFFICIO = {
  url: "https://raw.githubusercontent.com/DiametralGroup/design-system/1475539bc188ec34cf92b09bf49373b5e461dfbc/assets/fonts/Ufficio-300.woff2",
  sha256: "99aaf8cd9be790e5b2ba16e30c67353b5be4e521460ce817f8ac75a801acc5b6",
};
const UI = {
  fr: { html: "fr", locale: "fr-FR", label: "Français", langs: "Langues", skip: "Aller au contenu", edit: "Modifier ce texte", foot: "Texte sous licence CC BY 4.0. Marque et polices exclues." },
  en: { html: "en", locale: "en-GB", label: "English", langs: "Languages", skip: "Skip to content", edit: "Edit this text", foot: "Text under CC BY 4.0. Brand and fonts excluded." },
  pt: { html: "pt-BR", locale: "pt-BR", label: "Português", langs: "Idiomas", skip: "Ir para o conteúdo", edit: "Editar este texto", foot: "Texto sob licença CC BY 4.0. Marca e fontes excluídas." },
  es: { html: "es", locale: "es-ES", label: "Español", langs: "Idiomas", skip: "Ir al contenido", edit: "Editar este texto", foot: "Texto con licencia CC BY 4.0. Marca y tipografías excluidas." },
};

const root = new URL("..", import.meta.url);
const at = (p) => new URL(p, root);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
// Typography on text only, never inside a tag: curly apostrophes, and in French no line break before : ; ? ! »
const typo = (lang, html) => html.replace(/(<(?:script|style)[\s\S]*?<\/(?:script|style)>|<[^>]+>)|([^<]+)/g, (_, tag, text) =>
  tag ?? (lang === "fr" ? text.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0") : text)
    .replace(/(\p{L})(?:'|&#39;)(?=\p{L}|\s)/gu, "$1\u2019").replace(/&quot;([^&]+)&quot;/g, "\u201c$1\u201d"));

// One drawing for the whole page: circle = the group, square = the project, line = the contribution.
const svg = (cls, inner) => `<svg class="${cls}" viewBox="0 0 120 120" fill="none" stroke="currentColor" aria-hidden="true">${inner}</svg>`;
const CIRCLE = '<circle cx="60" cy="60" r="56"/>';
const SQUARE = '<rect x="34" y="34" width="52" height="52"/>';
const FIGURE = svg("figure", `${CIRCLE}${SQUARE}<line class="in" x1="20.4" y1="99.6" x2="86" y2="34"/><line class="faint" x1="99.6" y1="99.6" x2="86" y2="86"/><line class="faint" x1="20.4" y1="20.4" x2="34" y2="34"/><line class="faint" x1="60" y1="4" x2="60" y2="34"/><line class="faint" x1="4" y1="60" x2="34" y2="60"/><line class="faint" x1="116" y1="60" x2="86" y2="60"/><line class="faint" x1="60" y1="116" x2="60" y2="86"/>`);
const STEPS = [
  `${CIRCLE}${SQUARE}<circle class="dot" cx="24" cy="96" r="4"/>`,
  `${CIRCLE}${SQUARE}<line x1="20.4" y1="99.6" x2="34" y2="86"/><circle class="dot" cx="34" cy="86" r="4"/>`,
  `${CIRCLE}${SQUARE}<line x1="20.4" y1="99.6" x2="86" y2="34"/>`,
  `<circle class="fill" cx="60" cy="60" r="56"/>${SQUARE}<line x1="20.4" y1="99.6" x2="86" y2="34"/>`,
].map((s) => svg("glyph", s));
const KEY = {
  circle: svg("key", '<circle cx="60" cy="60" r="52"/>'),
  square: svg("key", '<rect x="14" y="14" width="92" height="92"/>'),
  line: svg("key", '<line x1="12" y1="108" x2="108" y2="12"/>'),
};
const MARK = '<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="28" cy="28" r="24"/><rect x="12" y="12" width="32" height="32"/><line x1="12" y1="44" x2="44" y2="12"/></svg>';

const table = (html) => html.replace(/<table>[\s\S]*?<\/table>/g, (t) => {
  // On a phone each row becomes a block: a cell then carries its column name.
  const heads = [...t.matchAll(/<th>(.*?)<\/th>/g)].map((m) => m[1]);
  let i = 0;
  return t.replace(/<th><\/th>/, "<td></td>").replace(/<th>/g, '<th scope="col">')
    .replace(/<tr>\s*<td>(?!<\/td>\s*<th)/g, (m) => { i = 0; return m; })
    .replace(/<td>(?!<\/td>\s*<th)/g, () => `<td data-label="${heads[i++ % heads.length]}">`);
});
const md = (text) => table(marked.parse(text));
const section = (s) => `<section class="block" id="${s.id}">
<h3 class="title">${s.title}</h3>
<div class="body">${md(s.text)}${s.items.length ? `<div class="items">${s.items.map((it, i) =>
    `<div class="item">${s.id === "how" ? STEPS[i] : ""}<h4>${it.title}</h4>${md(it.text)}</div>`).join("")}</div>` : ""}</div>
</section>`;

rmSync(at("dist"), { recursive: true, force: true });
mkdirSync(at("dist/assets"), { recursive: true });
const ds = "node_modules/@diametral/design-system";
for (const f of ["geist-latin-wght-normal.woff2", "geist-latin-ext-wght-normal.woff2"])
  copyFileSync(at(`node_modules/@fontsource-variable/geist/files/${f}`), at(`dist/assets/${f}`));
copyFileSync(at(`${ds}/assets/logo/favicon.svg`), at("dist/assets/favicon.svg"));

let title = "";
try {
  const res = await fetch(UFFICIO.url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const font = Buffer.from(await res.arrayBuffer());
  const sum = createHash("sha256").update(font).digest("hex");
  if (sum !== UFFICIO.sha256) throw new Error(`unexpected checksum ${sum}`);
  writeFileSync(at("dist/assets/ufficio-300.woff2"), font);
  title = '@font-face{font-family:"Ufficio";src:url("ufficio-300.woff2") format("woff2");font-weight:300;font-display:swap}\n';
} catch (e) {
  console.warn(`Ufficio not available (${e.message}): titles use Geist`);
}
const css = title + [`${ds}/css/tokens.css`, `${ds}/css/base/reset.css`, "site/style.css"].map((f) => readFileSync(at(f), "utf8")).join("\n");
const cssName = `site.${createHash("sha256").update(css).digest("hex").slice(0, 8)}.css`; // Pages caches assets
writeFileSync(at(`dist/assets/${cssName}`), css);

const page = (lang, { redirect = false } = {}) => {
  const { meta, parts } = read(lang);
  const t = UI[lang];
  const [approach, policy] = parts;
  const find = (id) => parts.flatMap((p) => p.sections).find((s) => s.id === id).title;
  const date = new Date(meta.date).toLocaleDateString(t.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const go = redirect ? `<script>
for (const l of navigator.languages ?? []) { const k = l.slice(0, 2).toLowerCase(); if (k === "${DEFAULT}") break; if (${JSON.stringify(LANGS)}.includes(k)) { location.replace("/" + k + "/" + location.hash); break; } }
</script>` : "";
  return typo(lang, `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.name)}</title>
<meta name="description" content="${esc(meta.lede)}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.lede)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://${HOST}/${lang}/">
<link rel="canonical" href="https://${HOST}/${lang}/">
${LANGS.map((l) => `<link rel="alternate" hreflang="${UI[l].html}" href="https://${HOST}/${l}/">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="https://${HOST}/">
<link rel="icon" href="/assets/favicon.svg">
<link rel="stylesheet" href="/assets/${cssName}">
${go}
</head>
<body>
<a class="skip" href="#${approach.id}">${t.skip}</a>
<div class="band hero">
  <header class="wrap top">
    <a class="brand" href="/${lang}/">${MARK}<span>Diametral</span></a>
    <nav class="langs" aria-label="${t.langs}">${LANGS.map((l) => `<a href="/${l}/" lang="${UI[l].html}" hreflang="${UI[l].html}"${l === lang ? ' aria-current="page"' : ""}><span class="long">${UI[l].label}</span><abbr class="short" title="${UI[l].label}">${l.toUpperCase()}</abbr></a>`).join("")}</nav>
  </header>
  <div class="wrap opening">
    <div>
      <h1>${meta.title}</h1>
      <p class="lede">${meta.lede}</p>
      <p class="actions"><a class="go" href="#how">${find("how")}</a><a href="#${policy.id}">${policy.title}</a></p>
    </div>
    <div class="drawing">
      ${FIGURE}
      <ul>${["circle", "square", "line"].map((k) => `<li>${KEY[k]}${meta[k]}</li>`).join("")}</ul>
    </div>
  </div>
</div>
<main>
  <div class="wrap" id="${approach.id}">
    <h2 class="visually-hidden">${approach.title}</h2>
    ${approach.sections.map(section).join("\n")}
  </div>
  <div class="band dark" id="${policy.id}">
    <div class="wrap">
      <h2>${policy.title}</h2>
      <p>${meta.status} Version ${meta.version}, <time datetime="${meta.date}">${date}</time>.</p>
    </div>
  </div>
  <div class="wrap">
    ${policy.sections.map(section).join("\n")}
  </div>
</main>
<footer class="wrap"><div>
  <p><a href="${REPO}/edit/main/content/${lang}.md">${t.edit}</a><a href="${REPO}">GitHub</a><a href="https://www.diametral.com">diametral.com</a></p>
  <p>${t.foot}</p>
</div></footer>
</body>
</html>
`);
};
for (const lang of LANGS) {
  mkdirSync(at(`dist/${lang}`), { recursive: true });
  writeFileSync(at(`dist/${lang}/index.html`), page(lang));
}
writeFileSync(at("dist/index.html"), page(DEFAULT, { redirect: true }));
writeFileSync(at("dist/404.html"), page(DEFAULT));
writeFileSync(at("dist/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${LANGS.map((l) => `<url><loc>https://${HOST}/${l}/</loc></url>`).join("")}</urlset>\n`);
writeFileSync(at("dist/CNAME"), `${HOST}\n`);
writeFileSync(at("dist/.nojekyll"), "");
console.log("dist/ ready");
