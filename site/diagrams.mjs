// The drawings. Words come from the content files, so each language gets its own.
// Each one exists twice: "wide" for a desktop, "tall" for a phone. CSS shows one of them.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const range = (n) => [...Array(n).keys()];

function svg(cls, id, w, h, alt, draw) {
  let out = "";
  const pen = {
    // Text breaks on words when it is given a width. SVG cannot measure: 0.52em is about Geist's average.
    text(x, y, s, { size = 17, at = "start", cls = "", max = Infinity } = {}) {
      const lines = s.split(" ").reduce((a, word) => {
        const next = a.at(-1) ? `${a.at(-1)} ${word}` : word;
        if (a.at(-1) && next.length * size * 0.52 > max) a.push(word);
        else a[a.length - 1] = next;
        return a;
      }, [""]);
      const top = y - ((lines.length - 1) * size * 1.2) / 2;
      lines.forEach((l, i) => { out += `<text x="${x}" y="${top + i * size * 1.2}" font-size="${size}" text-anchor="${at}" class="${cls}"${max < Infinity ? ` data-max="${max}"` : ""}>${esc(l)}</text>`; });
    },
    rect(x, y, width, height, cls = "box") { out += `<rect x="${x}" y="${y}" width="${width}" height="${height}" class="${cls}"/>`; },
    // A labelled box, with an optional second line.
    box(x, y, bw, bh, label, { note, cls = "box", tone = "", size = 17, small = 14, strong = false } = {}) {
      pen.rect(x, y, bw, bh, cls);
      const mid = x + bw / 2, base = y + bh / 2, max = bw - 12;
      pen.text(mid, note ? y + (bh > 72 ? 26 : bh * 0.42) : base + size * 0.35, label, { size, at: "middle", cls: `${tone} ${strong ? "strong" : ""}`, max: note ? Infinity : max });
      if (note) pen.text(mid, bh > 72 ? y + 26 + (bh - 26) / 2 + 2 : y + bh * 0.75, note, { size: small, at: "middle", cls: tone || "soft", max });
    },
    link(d, cls = "") { out += `<path d="${d}" class="link ${cls}" marker-end="url(#${id}-${cls.includes("hot") ? "hot" : "ink"})"/>`; },
    path(d, cls) { out += `<path d="${d}" class="${cls}"/>`; },
  };
  draw(pen);
  const heads = ["ink", "hot"].map((k) => `<marker id="${id}-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 9 5 1 9" class="link${k === "hot" ? " hot" : ""}"/></marker>`).join("");
  return `<svg class="dia ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}"><defs>${heads}</defs>${out}</svg>`;
}
const both = (id, alt, wide, tall) => svg("wide", `${id}-w`, ...wide.size, alt, wide.draw) + svg("tall", `${id}-t`, ...tall.size, alt, tall.draw);

// Three teams, three copies of a tool; or three teams, one tool.
function why(w) {
  const panel = (p, x, y, open, { bw, gap, bh, size }) => {
    const width = bw * 3 + gap * 2, low = y + 32 + bh + 78;
    p.text(x, y + 20, open ? w.together : w.alone, { size: 24, cls: "head" });
    range(3).forEach((i) => {
      const bx = x + i * (bw + gap), mid = bx + bw / 2, top = y + 38;
      p.box(bx, top, bw, bh, `${w.team} ${"ABC"[i]}`, { size });
      if (!open) {
        p.link(`M${mid} ${top + bh}V${low - 3}`);
        p.box(bx, low, bw, bh, w.same, { cls: "ghost", tone: "soft", size });
      } else {
        const end = x + width / 2 + (i - 1) * 40;
        p.link(i === 1 ? `M${mid} ${top + bh}V${low - 3}` : `M${mid} ${top + bh}V${(top + bh + low) / 2}H${end}V${low - 3}`, "hot");
      }
    });
    if (open) p.box(x + width / 2 - 125, low, 250, bh, w.shared, { cls: "pale edge", size, strong: true });
    p.text(x, low + bh + 36, open ? w.together_note : w.alone_note, { size: 17, cls: "soft" });
  };
  const large = { bw: 158, gap: 18, bh: 54, size: 16 }, small = { bw: 105, gap: 12, bh: 54, size: 14.5 };
  return both("why", w.alt,
    { size: [1144, 270], draw: (p) => { panel(p, 0, 0, false, large); panel(p, 634, 0, true, large); } },
    { size: [340, 570], draw: (p) => { panel(p, 0, 0, false, small); panel(p, 0, 300, true, small); } });
}

// How far each right reaches: the team, the group, the world.
function what(w) {
  const MODELS = [["closed", 1], ["inner", 2], ["open", 3]];
  const panel = (p, x, y, [name, reach], { label, unit, bar, step }) => {
    const top = y + 64, bottom = top + step * 3 - (step - bar), right = x + label + unit * 3;
    if (name === "inner") p.rect(x - 16, y, right - x + 32, bottom - y + 48, "pale");
    p.text(x, y + 36, w[name], { size: 24, cls: "head" });
    range(3).forEach((i) => p.path(`M${x + label + unit * (i + 1)} ${top - 8}V${bottom + 6}`, "grid"));
    ["see", "propose", "approve"].forEach((right, i) => {
      p.text(x, top + i * step + bar / 2 + 6, w[right], { size: 16 });
      p.rect(x + label, top + i * step, unit * (right === "approve" ? 1 : reach), bar, right === "approve" ? "ink" : name === "inner" ? "orange" : "grey");
    });
    ["team", "group", "world"].forEach((k, i) => p.text(x + label + unit * (i + 0.5), bottom + 28, w[k], { size: 14, at: "middle", cls: "soft" }));
  };
  const large = { label: 88, unit: 84, bar: 34, step: 52 }, small = { label: 84, unit: 80, bar: 26, step: 38 };
  return both("what", w.alt,
    { size: [1144, 252], draw: (p) => MODELS.forEach((m, i) => panel(p, [0, 402, 804][i], 0, m, large)) },
    { size: [340, 690], draw: (p) => MODELS.forEach((m, i) => panel(p, 0, i * 235, m, small)) });
}

// The path of a contribution, between you, the core team and the group.
function how(w) {
  const LANES = [w.you, w.core, w.all];
  const STEPS = [["spot", 0, "1. "], ["ask", 1, ""], ["propose", 0, "2. "], ["review", 1, "3. "], ["live", 2, "4. "]];
  // Asking first is optional: a dashed box, outside the numbering.
  const step = (p, [key, , number], x, y, bw, bh, o) => p.box(x, y, bw, bh, `${number}${w[key]}`, { note: w[`${key}_note`], cls: key === "live" ? "pale edge" : key === "ask" ? "box ghost" : "box", strong: true, ...o });
  const wide = (p) => {
    const H = 124, W = 184, B = 68, X = (i) => 164 + i * 199, Y = (r) => r * H + (H - B) / 2, mid = (r) => Y(r) + B / 2;
    p.rect(0, H, 1144, H, "lane");
    p.path(`M0 .5H1144M0 ${3 * H - 0.5}H1144`, "link");
    LANES.forEach((l, r) => p.text(16, mid(r) + (r === 1 ? 0 : 7), l, { size: 20, cls: "head" }));
    p.text(16, mid(1) + 21, w.core_note, { size: 14, cls: "soft" });
    STEPS.forEach((s, i) => step(p, s, X(i), Y(s[1]), W, B));
    p.link(`M${X(0) + W} ${mid(0)}H${X(2) - 3}`);
    p.link(`M${X(0) + 60} ${Y(0) + B}V${mid(1)}H${X(1) - 3}`, "dashed");
    p.link(`M${X(1) + W} ${mid(1)}H${X(2) + 60}V${Y(0) + B + 3}`, "dashed");
    p.link(`M${X(2) + 124} ${Y(0) + B}V${mid(1)}H${X(3) - 3}`);
    p.link(`M${X(3) + W / 2} ${Y(1) + B}V${mid(2)}H${X(4) - 3}`);
    p.link(`M${X(3) + W / 2} ${Y(1)}V${mid(0)}H${X(2) + W + 3}`, "hot");
    p.text(X(3) + W / 2 + 12, mid(0) + 5, w.rework, { size: 15, cls: "fast" });
  };
  const tall = (p) => {
    const C = 114, W = 106, B = 84, G = 116, X = (c) => c * C + (C - W) / 2, Y = (i) => 56 + i * G, bottom = Y(4) + B + 16;
    p.rect(C, 0, C, bottom, "lane");
    p.path(`M0 .5H342M0 ${bottom - 0.5}H342`, "link");
    LANES.forEach((l, c) => p.text(c * C + C / 2, c === 1 ? 22 : 28, l, { size: 16.5, at: "middle", cls: "head" }));
    p.text(C * 1.5, 40, w.core_note, { size: 12, at: "middle", cls: "soft" });
    STEPS.forEach((s, i) => step(p, s, X(s[1]), Y(i), W, B, { size: 14, small: 12.5 }));
    p.link(`M${X(0) + W / 2} ${Y(0) + B}V${Y(2) - 3}`);
    p.link(`M${X(0) + W} ${Y(0) + B / 2}H${X(1) + W / 2}V${Y(1) - 3}`, "dashed");
    p.link(`M${X(1) + 34} ${Y(1) + B}V${Y(2) + 24}H${X(0) + W + 3}`, "dashed");
    p.link(`M${X(0) + W / 2} ${Y(2) + B}V${Y(3) + B / 2}H${X(1) - 3}`);
    p.link(`M${X(1) + W / 2} ${Y(3) + B}V${Y(4) + B / 2}H${X(2) - 3}`);
    p.link(`M${X(1) + 60} ${Y(3)}V${Y(2) + 60}H${X(0) + W + 3}`, "hot");
    p.text(X(1) + 68, Y(2) + 64, w.rework, { size: 13, cls: "fast" });
  };
  return both("how", w.alt, { size: [1144, 372], draw: wide }, { size: [342, 56 + 4 * 116 + 84 + 16], draw: tall });
}

// Dispatch steers the projects; each project has the same five channels.
function project(w) {
  const PROJECTS = [w.itself, "Passport", w.yours];
  const CHANNELS = [[w.general, w.general_note], ["Devs", w.devs_note], ["CI/CD", w.ci_note], [w.bugs, w.bugs_note], ["Core team", w.core_note]];
  const look = (i) => (i === 4 ? { cls: "ink", tone: "light" } : { cls: "box" });
  const wide = (p) => {
    p.rect(0, 0, 1144, 60, "ink");
    p.text(24, 38, "Dispatch", { size: 22, cls: "head light" });
    p.text(1120, 36, w.steer, { size: 16, at: "end", cls: "light" });
    PROJECTS.forEach((n, i) => { p.link(`M${i * 392 + 180} 60V97`); p.box(i * 392, 100, 360, 54, n, { cls: i === 2 ? "pale edge" : "box", strong: true }); });
    p.text(0, 206, w.channels, { size: 17, cls: "soft" });
    CHANNELS.forEach(([n, note], i) => p.box(i * 233, 226, 212, 70, n, { note, strong: true, ...look(i) }));
  };
  const tall = (p) => {
    p.rect(0, 0, 340, 68, "ink");
    p.text(16, 30, "Dispatch", { size: 21, cls: "head light" });
    p.text(16, 53, w.steer, { size: 14.5, cls: "light" });
    PROJECTS.forEach((n, i) => { p.link(`M${i * 117.5 + 52} 68V97`); p.box(i * 117.5, 100, 105, 56, n, { cls: i === 2 ? "pale edge" : "box", strong: true, size: 14.5 }); });
    p.text(0, 200, w.channels, { size: 15, cls: "soft", max: 340 });
    CHANNELS.forEach(([n, note], i) => {
      const y = 226 + i * 52, light = i === 4 ? "light" : "";
      p.rect(0, y, 340, 44, i === 4 ? "ink" : "box");
      p.text(14, y + 28, n, { size: 16, cls: `strong ${light}` });
      p.text(326, y + 28, note, { size: 14.5, at: "end", cls: light || "soft" });
    });
  };
  return both("project", w.alt, { size: [1144, 297], draw: wide }, { size: [340, 480], draw: tall });
}

export const DIAGRAMS = { why, what, how, project };
