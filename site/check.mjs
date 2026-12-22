// The two languages must say the same thing in the same place: same sections, same rules, same links.
import { existsSync } from "node:fs";
import { LANGS, readPolicy } from "./policy.mjs";

const errors = [];
const fail = (m) => errors.push(m);
const [ref, ...others] = LANGS.map((lang) => ({ lang, ...readPolicy(lang) }));

for (const p of [ref, ...others]) {
  p.rules.forEach((r, i) => r === `R${i + 1}` || fail(`${p.lang}: rule ${i + 1} is numbered ${r}`));
  if (!p.rules.length) fail(`${p.lang}: no rule found`);
  if (!p.mandatory.length) fail(`${p.lang}: the list of rules a project cannot relax was not found`);
  const targets = new Set([...p.sections.map((s) => s.id), ...p.rules.map((r) => r.toLowerCase())]);
  for (const r of p.refs) targets.has(r) || fail(`${p.lang}: link to unknown anchor #${r}`);
  for (const r of p.mandatory) p.rules.includes(r) || fail(`${p.lang}: ${r} is mandatory but does not exist`);
  for (const [, path] of p.body.matchAll(/DiametralGroup\/open\/(?:blob|tree)\/main\/([^)\s]+)/g))
    existsSync(new URL(`../${path}`, import.meta.url)) || fail(`${p.lang}: link to missing file ${path}`);
}
const shape = (p) => ({
  version: p.meta.version, date: p.meta.date, sections: p.sections.map((s) => s.id),
  rules: p.rules, refs: p.refs, mandatory: p.mandatory,
  items: (p.body.match(/^(- |\d+\. |\|)/gm) ?? []).length,
});
for (const p of others)
  for (const [k, v] of Object.entries(shape(ref)))
    JSON.stringify(v) === JSON.stringify(shape(p)[k]) || fail(`${ref.lang} and ${p.lang} differ on "${k}"`);

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`policy ${ref.meta.version}: ${ref.rules.length} rules, ${LANGS.join(" + ")} aligned`);
