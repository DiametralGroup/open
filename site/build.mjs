// policy/*.md -> dist/ (static, no JavaScript in the page, no third-party request).
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { marked } from "marked";
import { LANGS, readPolicy } from "./policy.mjs";

const HOST = "open.diametral.com";
const REPO = "https://github.com/DiametralGroup/open";
// Commercial typeface: never committed here, never in the npm package. Fetched from the design
// system at a pinned commit and served on Diametral's own site only. Without it, titles use Geist.
const UFFICIO = {
  url: "https://raw.githubusercontent.com/DiametralGroup/design-system/1475539bc188ec34cf92b09bf49373b5e461dfbc/assets/fonts/Ufficio-300.woff2",
  sha256: "99aaf8cd9be790e5b2ba16e30c67353b5be4e521460ce817f8ac75a801acc5b6",
};
const root = new URL("..", import.meta.url);
const at = (p) => new URL(p, root);
const T = {
  fr: { path: "/", other: "en", otherLabel: "English", toc: "Sommaire", version: "Version", propose: "Proposer une modification", templates: "Modèles pour votre projet", rule: "Lien vers la règle", foot: "Texte sous licence CC BY 4.0. Marque et polices exclues." },
  en: { path: "/en/", other: "fr", otherLabel: "Français", toc: "Contents", version: "Version", propose: "Propose a change", templates: "Templates for your project", rule: "Link to rule", foot: "Text under CC BY 4.0. Brand and fonts excluded." },
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// French typography, on text only (never inside a tag or a URL): no line break before : ; ? ! », curly apostrophes.
const typo = (lang, html) => html.replace(/(<[^>]+>)|([^<]+)/g, (_, tag, text) =>
  tag ?? (lang === "fr" ? text.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0") : text).replace(/(\p{L})(?:'|&#39;)(\p{L})/gu, "$1\u2019$2"));

rmSync(at("dist"), { recursive: true, force: true });
mkdirSync(at("dist/en"), { recursive: true });
mkdirSync(at("dist/assets"), { recursive: true });

const ds = "node_modules/@diametral/design-system";
const geist = "node_modules/@fontsource-variable/geist/files";
for (const f of ["geist-latin-wght-normal.woff2", "geist-latin-ext-wght-normal.woff2"]) copyFileSync(at(`${geist}/${f}`), at(`dist/assets/${f}`));
copyFileSync(at(`${ds}/assets/logo/favicon.svg`), at("dist/assets/favicon.svg"));

let title = "";
try {
  const res = await fetch(UFFICIO.url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const font = Buffer.from(await res.arrayBuffer());
  const sum = createHash("sha256").update(font).digest("hex");
  if (sum !== UFFICIO.sha256) throw new Error(`unexpected checksum ${sum}`);
  writeFileSync(at("dist/assets/ufficio-300.woff2"), font);
  title = `@font-face{font-family:"Ufficio";src:url("ufficio-300.woff2") format("woff2");font-weight:300;font-display:swap}\n`;
} catch (e) {
  console.warn(`Ufficio not available (${e.message}): titles use Geist`);
}
const css = [`${ds}/css/tokens.css`, `${ds}/css/base/reset.css`, "site/style.css"].map((f) => readFileSync(at(f), "utf8"));
writeFileSync(at("dist/assets/site.css"), title + css.join("\n"));

for (const lang of LANGS) {
  const { meta, body, sections } = readPolicy(lang);
  const t = T[lang];
  let html = marked.parse(body.replace(/^## (.+?) \{#([a-z-]+)\}$/gm, '<h2 id="$2">$1</h2>\n'))
    .replace(/<p><strong>(R\d+)\. /g, (_, r) => `<p class="rule" id="${r.toLowerCase()}"><a class="num" href="#${r.toLowerCase()}" aria-label="${t.rule} ${r}">${r}</a><strong>`)
    .replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, "</table></div>");
  // Tables become stacked cards on a phone: each cell carries its column name.
  html = html.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    const heads = [...table.matchAll(/<th>(.*?)<\/th>/g)].map((m) => m[1]);
    return table.replace(/<tr>\s*(<td>[\s\S]*?)<\/tr>/g, (row) => { let i = 0; return row.replace(/<td>/g, () => `<td data-label="${heads[i++]}">`); });
  });
  const page = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.lede)}">
<link rel="canonical" href="https://${HOST}${t.path}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="https://${HOST}${T[l].path}">`).join("\n")}
<link rel="icon" href="/assets/favicon.svg">
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<header class="top">
  <a class="brand" href="${t.path}"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="28" cy="28" r="24"/><rect x="12" y="12" width="32" height="32"/><line x1="12" y1="44" x2="44" y2="12"/></svg><span>Diametral</span></a>
  <nav><a href="${T[t.other].path}" lang="${t.other}" hreflang="${t.other}">${t.otherLabel}</a><a href="${REPO}">GitHub</a></nav>
</header>
<div class="intro">
  <h1>${meta.title}</h1>
  <p class="lede">${meta.lede}</p>
  <p class="status">${t.version} ${meta.version}, <time datetime="${meta.date}">${new Date(meta.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>. ${meta.status}</p>
</div>
<div class="layout">
  <nav class="toc" aria-label="${t.toc}"><ol>${sections.map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`).join("")}</ol></nav>
  <main>
${html}
  </main>
</div>
<footer>
  <p><a href="${REPO}/edit/main/policy/${lang}.md">${t.propose}</a> <a href="${REPO}/tree/main/templates">${t.templates}</a></p>
  <p>${t.foot}</p>
</footer>
</body>
</html>
`;
  writeFileSync(at(`dist${t.path}index.html`), typo(lang, page));
}
writeFileSync(at("dist/CNAME"), `${HOST}\n`);
writeFileSync(at("dist/.nojekyll"), "");
copyFileSync(at("dist/index.html"), at("dist/404.html"));
console.log("dist/ ready");
