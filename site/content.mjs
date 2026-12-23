// Reads content/<lang>.md: front matter, then "# part {#id}" > "## section {#id}" > "### item".
// In a section, text above a ```diagram block introduces the drawing. The block holds the words of a drawing, one "key: text" per line. site/diagrams.mjs draws it.
import { readFileSync } from "node:fs";

export const LANGS = ["fr", "en", "pt", "es"];
export const REFERENCE = "fr";

const HEADING = /^(#{1,2}) (.+?) \{#([a-z-]+)\}$/;

const pairs = (text) => Object.fromEntries(
  text.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]),
);

export function read(lang) {
  const raw = readFileSync(new URL(`../content/${lang}.md`, import.meta.url), "utf8");
  const [, head, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = pairs(head);
  const parts = [];
  let target;
  for (const line of body.split("\n")) {
    const h = line.match(HEADING);
    if (h) {
      target = { title: h[2], id: h[3], text: "", items: [] };
      if (h[1] === "#") parts.push(Object.assign(target, { sections: [] }));
      else parts.at(-1).sections.push(target);
    } else if (line.startsWith("### ")) {
      target.items.push({ title: line.slice(4), text: "" });
    } else if (target) {
      const into = target.items.at(-1) ?? target;
      into.text += `${line}\n`;
    }
  }
  for (const s of parts.flatMap((p) => p.sections))
    s.text = s.text.replace(/^([\s\S]*?)```diagram\n([\s\S]*?)\n```\n/, (_, intro, words) => { s.intro = intro; s.diagram = pairs(words); return ""; });
  return { meta, parts };
}
