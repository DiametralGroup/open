// The two languages must say the same thing in the same place: same sections, same lists, same links.
import { existsSync } from "node:fs";
import { LANGS, readPolicy } from "./policy.mjs";

const errors = [];
const fail = (m) => errors.push(m);
const [ref, ...others] = LANGS.map((lang) => ({ lang, ...readPolicy(lang) }));

for (const p of [ref, ...others]) {
  if (!p.sections.length) fail(`${p.lang}: no section found`);
  const targets = new Set(p.sections.map((s) => s.id));
  for (const r of p.refs) targets.has(r) || fail(`${p.lang}: link to unknown anchor #${r}`);
  for (const [, path] of p.body.matchAll(/DiametralGroup\/open\/(?:blob|tree)\/main\/([^)\s]+)/g))
    existsSync(new URL(`../${path}`, import.meta.url)) || fail(`${p.lang}: link to missing file ${path}`);
}
const shape = (p) => ({
  version: p.meta.version, date: p.meta.date, sections: p.sections.map((s) => s.id),
  refs: p.refs,
  items: (p.body.match(/^(- |\d+\. |\|)/gm) ?? []).length,
});
for (const p of others)
  for (const [k, v] of Object.entries(shape(ref)))
    JSON.stringify(v) === JSON.stringify(shape(p)[k]) || fail(`${ref.lang} and ${p.lang} differ on "${k}"`);

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`policy ${ref.meta.version}: ${ref.sections.length} sections, ${LANGS.join(" + ")} aligned`);
