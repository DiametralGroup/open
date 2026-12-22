// Reads policy/<lang>.md: front matter, headings with explicit {#id}, rules "**R12. …**".
import { readFileSync } from "node:fs";

export const LANGS = ["fr", "en"];

export function readPolicy(lang) {
  const raw = readFileSync(new URL(`../policy/${lang}.md`, import.meta.url), "utf8");
  const [, head, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(
    head.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]),
  );
  return {
    meta,
    body,
    sections: [...body.matchAll(/^## (.+?) \{#([a-z-]+)\}$/gm)].map(([, title, id]) => ({ title, id })),
    rules: [...body.matchAll(/^\*\*(R\d+)\. /gm)].map((m) => m[1]),
    refs: [...body.matchAll(/\]\(#([a-z0-9-]+)\)/g)].map((m) => m[1]),
    mandatory: body.match(/R3, R11[^.\n]*/)?.[0].match(/R\d+/g) ?? [],
  };
}
