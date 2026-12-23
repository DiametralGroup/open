// Every language must have the same structure as the reference: a page that says more in one
// language than in another is a page people stop trusting.
import { LANGS, REFERENCE, read } from "./content.mjs";

const count = (text, re) => (text.match(re) ?? []).length;
const shape = ({ meta, parts }) => ({
  "front matter": Object.keys(meta),
  version: meta.version,
  date: meta.date,
  "empty fields": Object.entries(meta).filter(([, v]) => !v).map(([k]) => k),
  structure: parts.flatMap((p) => p.sections.map((s) => ({
    at: `${p.id}/${s.id}`,
    diagram: Object.entries(s.diagram ?? {}).map(([k, v]) => (v ? k : `${k} (empty)`)),
    paragraphs: count(s.intro ?? "", /^\S/gm),
    items: s.items.length,
    "empty items": s.items.filter((i) => !i.text.trim()).length,
    bullets: count(s.text, /^- /gm),
    rows: count(s.text, /^\|/gm),
    links: count(s.text + s.items.map((i) => i.text).join(""), /\]\(/g),
  }))),
});

const errors = [];
const ref = shape(read(REFERENCE));
if (!ref.structure.length) errors.push(`${REFERENCE}: no section found`);
for (const lang of LANGS.filter((l) => l !== REFERENCE)) {
  const other = shape(read(lang));
  for (const k of Object.keys(ref).filter((k) => k !== "structure"))
    if (JSON.stringify(ref[k]) !== JSON.stringify(other[k])) errors.push(`${lang}: "${k}" differs from ${REFERENCE}`);
  const n = Math.max(ref.structure.length, other.structure.length);
  for (let i = 0; i < n; i++)
    if (JSON.stringify(ref.structure[i]) !== JSON.stringify(other.structure[i]))
      errors.push(`${lang}: expected ${JSON.stringify(ref.structure[i])}\n    found ${JSON.stringify(other.structure[i])}`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`content ${ref.version}: ${ref.structure.length} sections, ${LANGS.join(" ")} aligned`);
