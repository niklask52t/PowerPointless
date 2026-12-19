// Prüft alle Deck-Packs: Kategorien, Tags, Slide-Typen, Pflichtfelder, Bildpfade.
const fs = require("fs");
const vm = require("vm");

const ctx = { window: {}, console };
vm.createContext(ctx);
const files = [
  "data/meta.js",
  "data/decks-classic.js",
  "data/decks-pro.js",
  "data/decks-chaos.js",
  "data/decks-sharp.js",
];
for (const f of files) {
  vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f });
}

const { CATEGORIES, TAGS, PRESENTATIONS, STYLES } = ctx.window;
const catIds = new Set(CATEGORIES.map((c) => c.id));
const tagIds = new Set(TAGS.map((t) => t.id));
const styleIds = new Set(Object.keys(STYLES));
const KNOWN_TYPES = new Set([
  "title", "agenda", "bullets", "stats", "chart", "compare",
  "timeline", "quote", "bigtext", "table", "matrix", "meme",
]);

const problems = [];
const tagUse = {};
const catUse = {};
const typeUse = {};
let slideTotal = 0;

PRESENTATIONS.forEach((p, i) => {
  const id = `#${i} "${(p.title || "").slice(0, 40)}"`;
  if (!p.title) problems.push(`${id}: kein title`);
  if (!p.emoji) problems.push(`${id}: kein emoji`);
  if (!styleIds.has(p.style)) problems.push(`${id}: style ungültig (${p.style})`);
  if (!Array.isArray(p.categories) || p.categories.length < 1 || p.categories.length > 2) {
    problems.push(`${id}: categories muss 1–2 Einträge haben`);
  }
  (p.categories || []).forEach((c) => {
    if (!catIds.has(c)) problems.push(`${id}: unbekannte Kategorie "${c}"`);
    catUse[c] = (catUse[c] || 0) + 1;
  });
  if (!Array.isArray(p.tags) || p.tags.length < 3) problems.push(`${id}: mind. 3 Tags erwartet`);
  (p.tags || []).forEach((t) => {
    if (!tagIds.has(t)) problems.push(`${id}: unbekannter Tag "${t}"`);
    tagUse[t] = (tagUse[t] || 0) + 1;
  });
  if (!Array.isArray(p.slides) || p.slides.length < 4) problems.push(`${id}: zu wenig Slides`);

  (p.slides || []).forEach((s, j) => {
    slideTotal++;
    const sid = `${id} slide ${j + 1} (${s.type})`;
    if (!KNOWN_TYPES.has(s.type)) problems.push(`${sid}: unbekannter Typ`);
    typeUse[s.type] = (typeUse[s.type] || 0) + 1;
    if (s.bg && !fs.existsSync(s.bg)) problems.push(`${sid}: bg fehlt → ${s.bg}`);
    switch (s.type) {
      case "title": if (!s.heading) problems.push(`${sid}: heading fehlt`); break;
      case "agenda": if (!Array.isArray(s.items) || !s.items.length) problems.push(`${sid}: items fehlen`); break;
      case "bullets": if (!s.heading || !Array.isArray(s.bullets)) problems.push(`${sid}: heading/bullets fehlen`); break;
      case "stats":
        if (!Array.isArray(s.stats) || s.stats.length < 2) problems.push(`${sid}: stats fehlen`);
        (s.stats || []).forEach((x) => { if (!x.value || !x.label) problems.push(`${sid}: stat unvollständig`); });
        break;
      case "chart": {
        const c = s.chart;
        if (!c || !c.kind || !Array.isArray(c.data)) { problems.push(`${sid}: chart unvollständig`); break; }
        if (!["bar", "column", "pie", "line"].includes(c.kind)) problems.push(`${sid}: chart.kind "${c.kind}"`);
        if (c.data.length < 2) problems.push(`${sid}: zu wenig Datenpunkte`);
        if (c.data.length > 6) problems.push(`${sid}: zu viele Datenpunkte (${c.data.length})`);
        if (c.kind === "pie" && c.data.length > 4) problems.push(`${sid}: pie mit >4 Slices`);
        c.data.forEach((d) => {
          if (typeof d.value !== "number" || !d.label) problems.push(`${sid}: Datenpunkt unvollständig`);
        });
        break;
      }
      case "compare":
        if (!s.compare || !s.compare.left || !s.compare.right) problems.push(`${sid}: compare unvollständig`);
        else if (s.compare.left.items.length !== s.compare.right.items.length) problems.push(`${sid}: Spalten ungleich lang`);
        break;
      case "timeline":
        if (!Array.isArray(s.steps) || s.steps.length < 3) problems.push(`${sid}: steps fehlen`);
        (s.steps || []).forEach((x) => { if (!x.when || !x.title || !x.text) problems.push(`${sid}: step unvollständig`); });
        break;
      case "quote": if (!s.quote || !s.author) problems.push(`${sid}: quote/author fehlt`); break;
      case "bigtext": if (!s.text) problems.push(`${sid}: text fehlt`); break;
      case "table": {
        const t = s.table;
        if (!t || !Array.isArray(t.columns) || !Array.isArray(t.rows)) { problems.push(`${sid}: table unvollständig`); break; }
        t.rows.forEach((r, k) => { if (r.length !== t.columns.length) problems.push(`${sid}: Zeile ${k + 1} hat ${r.length} statt ${t.columns.length} Spalten`); });
        if (t.rows.length > 6) problems.push(`${sid}: zu viele Zeilen (${t.rows.length})`);
        break;
      }
      case "matrix": {
        const m = s.matrix;
        if (!m || !m.x || !m.y || !Array.isArray(m.points)) { problems.push(`${sid}: matrix unvollständig`); break; }
        m.points.forEach((pt) => {
          if (!pt.label || typeof pt.x !== "number" || typeof pt.y !== "number") problems.push(`${sid}: Punkt unvollständig`);
          else if (pt.x < 0 || pt.x > 1 || pt.y < 0 || pt.y > 1) problems.push(`${sid}: Punkt außerhalb 0–1`);
        });
        break;
      }
      case "meme":
        if (!s.meme || (!s.meme.top && !s.meme.bottom)) problems.push(`${sid}: meme-Text fehlt`);
        break;
    }
  });
});

const byStyle = {};
PRESENTATIONS.forEach((p) => { byStyle[p.style] = (byStyle[p.style] || 0) + 1; });

console.log(`Decks: ${PRESENTATIONS.length} · Slides: ${slideTotal} · Ø ${(slideTotal / PRESENTATIONS.length).toFixed(1)} Slides/Deck`);
console.log("Styles:", byStyle);
console.log("Kategorien:", catUse);
console.log("Slide-Typen:", typeUse);
const unused = TAGS.map((t) => t.id).filter((t) => !tagUse[t]);
console.log("Ungenutzte Tags:", unused.length ? unused.join(", ") : "keine");
if (problems.length) {
  console.log(`\n${problems.length} PROBLEME:`);
  problems.forEach((p) => console.log("  - " + p));
  process.exit(1);
} else {
  console.log("\nAlles sauber.");
}
