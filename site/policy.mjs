// Reads policy/<lang>.md: front matter and headings with an explicit {#id}.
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
    refs: [...body.matchAll(/\]\(#([a-z0-9-]+)\)/g)].map((m) => m[1]),
  };
}
