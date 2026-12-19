// PowerPointless — Spiel-Logik: Tafel, Filter, Slide-Renderer
//
// Die Auswahl ist eine Abfahrtstafel: eine Zeile pro Präsentation, alle im
// selben Maßstab, alles Gezählte in Tabellenziffern. Filter annullieren
// Einträge, sie löschen sie nicht.
//
// Slides laufen auf einer festen 16:9-Bühne (1600 × 900) und werden als Ganzes
// skaliert — wie eine echte PowerPoint-Folie im Präsentationsmodus. Dadurch
// stimmen Proportionen, Raster und Typo-Größen auf jedem Bildschirm.
(() => {
  const CATS   = window.CATEGORIES;
  const TAGS   = window.TAGS;
  const STYLES = window.STYLES;
  const DECKS  = window.PRESENTATIONS;

  const STAGE_W = 1600;
  const STAGE_H = 900;

  const TAG_BY_ID = {};
  TAGS.forEach((t) => { TAG_BY_ID[t.id] = t; });
  const CAT_BY_ID = {};
  CATS.forEach((c) => { CAT_BY_ID[c.id] = c; });

  // Stabile Tafelnummer pro Deck — bleibt gleich, egal wie gefiltert wird,
  // damit „7 tippen" immer dasselbe Deck meint.
  const NR_BY_TITLE = {};
  DECKS.forEach((p, i) => { NR_BY_TITLE[p.title] = i + 1; });
  const nrOf = (p) => String(NR_BY_TITLE[p.title]).padStart(2, "0");

  const $ = (id) => document.getElementById(id);
  const on = (el, ev, fn, opts) => { if (el) el.addEventListener(ev, fn, opts); };

  const screens = {
    board:        $("board"),
    presentation: $("presentation"),
    end:          $("end"),
  };

  const homeStats    = $("home-stats");
  const searchInput  = $("search-input");
  const styleFilter  = $("style-filter");
  const catGrid      = $("cat-grid");
  const tagBar       = $("tag-bar");
  const tagToggle    = $("tag-toggle");
  const clearFilters = $("clear-filters");
  const drawBtn      = $("random-from-cat");
  const leavesEl     = $("pres-grid");
  const emptyEl      = $("board-empty");
  const emptyReset   = $("empty-reset");
  const resultCount  = $("result-count");
  const boardStatus  = $("board-status");
  const listTitle    = $("list-title");
  const stageEl      = $("stage");
  const slideEl      = $("slide");
  const slideCounter = $("slide-counter");
  const runDeck      = $("run-deck");
  const progressFill = $("progress-fill");
  const prevBtn      = $("prev-btn");
  const nextBtn      = $("next-btn");
  const exitBtn      = $("exit-btn");
  const fullBtn      = $("full-btn");
  const againBtn     = $("again-btn");
  const endBackBtn   = $("end-back-btn");
  const endListBtn   = $("end-list-btn");
  const endLine      = $("end-line");
  const endDeck      = $("end-deck");

  const END_LINES = [
    "Wir bewerten still. Sehr still.",
    "Niemand klatscht. Aber alle erinnern sich.",
    "Das war... eine Präsentation. Definitiv eine.",
    "Du hast etwas in uns ausgelöst. Wir hassen es nicht.",
    "Du wirst dich morgen schämen. Heute nicht.",
    "Bewerber:in der Zukunft.",
    "TED-Talk-Niveau, wenn TED in einer Keller-Bar wäre.",
    "Wir geben dir eine 4. Aber liebevoll.",
    "Das Gremium zieht sich zur Beratung zurück. Für immer.",
    "Deine Eltern wären stolz. Sie dürfen das nie sehen.",
    "Inhaltlich: nichts. Vortragstechnisch: alles.",
    "Bitte reichen Sie die Folien nicht nach. Bitte.",
  ];

  const ALL_CATEGORY = {
    id: "all",
    title: "Alle Präsentationen",
    desc: "Jede Präsi im Spiel. Filter dir was zusammen.",
  };

  /* ---------------- STATE ---------------- */
  const filter = { category: "all", style: "all", tags: new Set(), query: "" };
  let pool = [];            // aktuell sichtbare Decks, in Tafelreihenfolge
  let selected = 0;         // Position der Lampe innerhalb von pool
  let currentPres = null;
  let slideIndex = 0;
  let lastTitle = null;
  const played = new Set(); // in dieser Sitzung schon gehalten → Stempel
  let drawing = null;       // läuft gerade ein Zufallszug?
  let numBuffer = "";
  let numTimer = 0;
  let statusTimer = 0;
  let tagsOpen = false;

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- HELPERS ---------------- */
  function esc(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }
  const escAttr = (s) => esc(s).replaceAll('"', "&quot;");
  const fmtNum = (n) => (Number.isInteger(n) ? String(n) : String(n).replace(".", ","));
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  function showScreen(name) {
    Object.values(screens).forEach((el) => { if (el) el.classList.remove("active"); });
    if (screens[name]) screens[name].classList.add("active");
    if (name === "presentation") fitStage();
    if (name === "board" && leavesEl) leavesEl.focus({ preventScroll: true });
  }

  /* ---------------- BÜHNE SKALIEREN ---------------- */
  function fitStage() {
    if (!stageEl || !slideEl) return;
    const w = stageEl.clientWidth  || window.innerWidth;
    const h = stageEl.clientHeight || window.innerHeight;
    const scale = Math.min(w / STAGE_W, h / STAGE_H);
    slideEl.style.setProperty("--slide-scale", scale.toFixed(4));
  }
  window.addEventListener("resize", fitStage);
  document.addEventListener("fullscreenchange", fitStage);

  /* ---------------- FILTER ---------------- */
  const inCategory = (p, catId) => catId === "all" || (p.categories || []).includes(catId);

  function matchesQuery(p, q) {
    if (!q) return true;
    const hay = [
      p.title,
      nrOf(p),
      (p.tags || []).map((t) => (TAG_BY_ID[t] ? TAG_BY_ID[t].label : t)).join(" "),
      (p.categories || []).map((c) => (CAT_BY_ID[c] ? CAT_BY_ID[c].title : c)).join(" "),
      STYLES[p.style] ? STYLES[p.style].label : "",
    ].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
  }

  // Ein Prädikat, das jeweils eine Filterachse ausklammert — damit jede
  // Schaltfläche zeigt, wie viele Treffer SIE übrig ließe.
  function matches(p, skip) {
    if (skip !== "category" && !inCategory(p, filter.category)) return false;
    if (skip !== "style" && filter.style !== "all" && p.style !== filter.style) return false;
    if (skip !== "query" && !matchesQuery(p, filter.query)) return false;
    if (skip !== "tags") {
      for (const t of filter.tags) if (!(p.tags || []).includes(t)) return false;
    }
    return true;
  }

  const filtered = () => DECKS.filter((p) => matches(p));

  const countInCategory = (catId) =>
    DECKS.filter((p) => matches(p, "category") && inCategory(p, catId)).length;

  const countInStyle = (styleId) =>
    DECKS.filter((p) => matches(p, "style") && (styleId === "all" || p.style === styleId)).length;

  // Treffer, wenn dieser Tag zusätzlich aktiv wäre (bzw. weiterhin aktiv bleibt)
  function countWithTag(tagId) {
    return DECKS.filter((p) => {
      if (!inCategory(p, filter.category)) return false;
      if (filter.style !== "all" && p.style !== filter.style) return false;
      if (!matchesQuery(p, filter.query)) return false;
      if (!(p.tags || []).includes(tagId)) return false;
      for (const t of filter.tags) if (t !== tagId && !(p.tags || []).includes(t)) return false;
      return true;
    }).length;
  }

  const activeFilterCount = () =>
    filter.tags.size +
    (filter.style !== "all" ? 1 : 0) +
    (filter.query ? 1 : 0) +
    (filter.category !== "all" ? 1 : 0);

  function resetFilters() {
    filter.category = "all";
    filter.style = "all";
    filter.tags.clear();
    filter.query = "";
    if (searchInput) searchInput.value = "";
  }

  /* ---------------- GEHÄUSE-SUMMEN ---------------- */
  function buildTotals() {
    if (!homeStats) return;
    const slides = DECKS.reduce((n, p) => n + p.slides.length, 0);
    const rows = [
      [DECKS.length, "Präsentationen"],
      [slides,       "Folien"],
      [CATS.length,  "Kategorien"],
      [TAGS.length,  "Tags"],
    ];
    homeStats.innerHTML = rows
      .map(([v, l]) => `<div><dd>${v}</dd><dt>${l}</dt></div>`)
      .join("");
  }

  /* ---------------- FILTERLEISTE ----------------
     Die Schaltflächen werden einmal gebaut und danach nur noch
     aktualisiert. Sonst springt die Leiste bei jedem Tastendruck
     unter dem Mauszeiger weg.                                      */
  const styleBtns = [];
  const catBtns   = [];
  const tagBtns   = [];

  function buildStyleFilter() {
    if (!styleFilter) return;
    const options = [
      { id: "all",   label: "Alle",              desc: "Beide Deck-Looks." },
      { id: "pro",   label: STYLES.pro.label,    desc: STYLES.pro.desc },
      { id: "chaos", label: STYLES.chaos.label,  desc: STYLES.chaos.desc },
    ];
    styleFilter.innerHTML = "";
    options.forEach((o) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "seg-btn";
      b.id = "seg-" + o.id;
      b.title = o.desc;
      b.innerHTML = `${esc(o.label)} <span class="n"></span>`;
      on(b, "click", () => {
        filter.style = filter.style === o.id ? "all" : o.id;
        renderBoard();
      });
      styleFilter.appendChild(b);
      styleBtns.push({ id: o.id, el: b, n: b.querySelector(".n") });
    });
  }

  function buildCatStrip() {
    if (!catGrid) return;
    catGrid.innerHTML = "";
    [ALL_CATEGORY].concat(CATS).forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cat-btn";
      b.id = "cat-" + cat.id;
      if (cat.color) b.style.setProperty("--cat-color", cat.color);
      b.title = cat.desc;
      b.innerHTML = `${esc(cat.title)} <span class="n"></span>`;
      on(b, "click", () => {
        filter.category = filter.category === cat.id ? "all" : cat.id;
        renderBoard();
      });
      catGrid.appendChild(b);
      catBtns.push({ id: cat.id, el: b, n: b.querySelector(".n") });
    });
  }

  function buildTagBar() {
    if (!tagBar) return;
    tagBar.innerHTML = "";
    TAGS.forEach((tag) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tag-chip";
      b.id = "tag-" + tag.id;
      b.innerHTML = `${esc(tag.label)} <span class="n"></span>`;
      on(b, "click", () => {
        if (filter.tags.has(tag.id)) filter.tags.delete(tag.id);
        else filter.tags.add(tag.id);
        renderBoard();
      });
      tagBar.appendChild(b);
      tagBtns.push({ id: tag.id, el: b, n: b.querySelector(".n") });
    });
  }

  // Eine Gruppe = ein Tabstopp. Pfeile bewegen sich darin.
  function makeRovingGroup(container) {
    if (!container) return;
    const items = () =>
      Array.prototype.filter.call(container.children,
        (b) => !b.disabled && !b.classList.contains("is-clipped"));

    const focusAt = (list, i) => {
      const j = (i + list.length) % list.length;
      list.forEach((b) => { b.tabIndex = -1; });
      list[j].tabIndex = 0;
      list[j].focus();
    };

    container.addEventListener("keydown", (e) => {
      const list = items();
      const i = list.indexOf(document.activeElement);
      if (i < 0) return;
      const move = (to) => {
        e.preventDefault();
        e.stopPropagation();   // sonst wandert zusätzlich die Lampe in der Tafel
        focusAt(list, to);
      };
      if (e.key === "ArrowRight" || e.key === "ArrowDown")   move(i + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") move(i - 1);
      else if (e.key === "Home")                             move(0);
      else if (e.key === "End")                              move(list.length - 1);
    });
  }

  // Genau ein Knopf jeder Gruppe bleibt im Tabstopp — am liebsten der aktive.
  function syncRoving(container) {
    if (!container) return;
    const list = Array.prototype.filter.call(container.children,
      (b) => !b.disabled && !b.classList.contains("is-clipped"));
    if (!list.length) return;
    const holder = list.find((b) => b.contains(document.activeElement)) ||
                   list.find((b) => b.getAttribute("aria-pressed") === "true") ||
                   list[0];
    Array.prototype.forEach.call(container.children, (b) => { b.tabIndex = -1; });
    holder.tabIndex = 0;
  }

  function syncControls() {
    styleBtns.forEach((o) => {
      const active = filter.style === o.id;
      o.el.setAttribute("aria-pressed", String(active));
      o.n.textContent = countInStyle(o.id);
    });

    catBtns.forEach((o) => {
      const active = filter.category === o.id;
      o.el.setAttribute("aria-pressed", String(active));
      o.n.textContent = countInCategory(o.id);
    });

    // Null Treffer heißt annulliert, nicht gelöscht: der Chip bleibt stehen,
    // wird durchgestrichen und zeigt seine echte Null.
    tagBtns.forEach((o) => {
      const active = filter.tags.has(o.id);
      const n = countWithTag(o.id);
      o.el.setAttribute("aria-pressed", String(active));
      o.el.disabled = n === 0 && !active;
      o.n.textContent = n;
    });

    if (clearFilters) clearFilters.hidden = activeFilterCount() === 0;

    syncRoving(catGrid);
    syncRoving(tagBar);
    syncOverflow(catGrid);
    syncTagToggle();
  }

  // Eine waagerecht laufende Leiste muss zeigen, dass sie weiterläuft.
  function syncOverflow(el) {
    if (!el) return;
    if (el.classList.contains("is-open")) {
      el.classList.remove("has-more-right", "has-more-left");
      return;
    }
    const more = el.scrollWidth - el.clientWidth;
    el.classList.toggle("has-more-right", more > 1 && el.scrollLeft < more - 1);
    el.classList.toggle("has-more-left", more > 1 && el.scrollLeft > 1);
  }

  function syncTagToggle() {
    if (!tagToggle || !tagBar) return;

    if (tagsOpen) {
      Array.prototype.forEach.call(tagBar.children, (c) =>
        c.classList.remove("is-clipped"));
      tagToggle.hidden = false;
      tagToggle.textContent = "Weniger";
      tagToggle.title = "Tag-Leiste wieder einklappen";
      tagToggle.setAttribute("aria-expanded", "true");
      return;
    }

    // Was nicht ganz in die Zeile passt, wird gar nicht gezeigt — ein halber
    // Chip am Rand liest sich als Fehler, nicht als Hinweis.
    const right = tagBar.getBoundingClientRect().right;
    let clipped = 0;
    Array.prototype.forEach.call(tagBar.children, (c) => {
      c.classList.remove("is-clipped");
      if (c.getBoundingClientRect().right > right + 0.5) {
        c.classList.add("is-clipped");
        clipped++;
      }
    });

    tagToggle.hidden = clipped === 0;
    tagToggle.textContent = "+" + clipped;
    tagToggle.title = clipped + " weitere Tags anzeigen";
    tagToggle.setAttribute("aria-expanded", "false");
  }

  function toggleTags() {
    tagsOpen = !tagsOpen;
    tagBar.classList.toggle("is-open", tagsOpen);
    if (!tagsOpen) tagBar.scrollLeft = 0;
    syncTagToggle();
  }

  /* ---------------- DIE BLÄTTER ---------------- */
  const SLIDE_MIN = Math.min.apply(null, DECKS.map((p) => p.slides.length));
  const SLIDE_MAX = Math.max.apply(null, DECKS.map((p) => p.slides.length));

  // Länge wird gezeichnet, nicht nur beziffert.
  function barWidth(n) {
    const span = SLIDE_MAX - SLIDE_MIN || 1;
    return Math.round(12 + ((n - SLIDE_MIN) / span) * 66);
  }

  function leafEl(pres, i) {
    const n = pres.slides.length;
    const style = STYLES[pres.style];
    const cats = (pres.categories || [])
      .map((c) => (CAT_BY_ID[c] ? CAT_BY_ID[c].title : c))
      .join(" · ");
    const stamped = played.has(pres.title);

    const el = document.createElement("div");
    el.className = "leaf";
    el.id = "leaf-" + i;
    el.setAttribute("role", "option");
    el.setAttribute("aria-selected", "false");
    el.setAttribute("aria-label",
      `Nummer ${nrOf(pres)}. ${pres.title}. ${plural(n, "Folie", "Folien")}. ` +
      `${cats}. ${style.label}.${stamped ? " Schon gehalten." : ""}`);
    el.innerHTML = `
      <span class="leaf-nr">${nrOf(pres)}</span>
      <span class="leaf-dur">
        <span class="leaf-bar" style="width:${barWidth(n)}px"></span>
        <span class="leaf-n">${n}</span>
      </span>
      <span class="leaf-th">
        <span class="title">${esc(pres.title)}</span>
        ${stamped ? '<span class="leaf-stamp">gehalten</span>' : ""}
      </span>
      <span class="leaf-kat">${esc(cats)}</span>
      <span class="leaf-kl is-${pres.style}">${esc(style.label)}</span>
    `;
    on(el, "click", () => { select(i); startWithPresentation(pres); });
    return el;
  }

  function renderLeaves() {
    if (!leavesEl) return;
    const frag = document.createDocumentFragment();
    pool.forEach((p, i) => frag.appendChild(leafEl(p, i)));
    leavesEl.innerHTML = "";
    leavesEl.appendChild(frag);
  }

  function select(i, scroll) {
    if (!leavesEl) return;
    if (pool.length === 0) {
      selected = 0;
      leavesEl.setAttribute("aria-activedescendant", "");
      return;
    }
    selected = Math.max(0, Math.min(i, pool.length - 1));
    const rows = leavesEl.children;
    for (let k = 0; k < rows.length; k++) {
      rows[k].setAttribute("aria-selected", k === selected ? "true" : "false");
    }
    leavesEl.setAttribute("aria-activedescendant", "leaf-" + selected);
    if (scroll !== false && rows[selected]) {
      rows[selected].scrollIntoView({ block: "nearest" });
    }
  }

  // Was gerade gefiltert ist — nicht wie viel. Die Zahlen stehen unten.
  function filterState() {
    const parts = [];
    parts.push(filter.category === "all"
      ? "Alle Kategorien"
      : CAT_BY_ID[filter.category].title);
    if (filter.style !== "all") parts.push(STYLES[filter.style].label);
    filter.tags.forEach((t) => parts.push(TAG_BY_ID[t] ? TAG_BY_ID[t].label : t));
    if (filter.query) parts.push("„" + filter.query + "“");
    return parts.join(" · ");
  }

  function announce(text) {
    if (!boardStatus) return;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { boardStatus.textContent = text; }, 400);
  }

  function renderBoard() {
    cancelDraw();
    if (listTitle) listTitle.textContent = filterState();

    const keepTitle = pool[selected] ? pool[selected].title : null;
    pool = filtered();
    renderLeaves();
    syncControls();

    const empty = pool.length === 0;
    if (emptyEl)  emptyEl.hidden = !empty;
    if (leavesEl) leavesEl.hidden = empty;
    if (drawBtn)  drawBtn.disabled = empty;

    // Die Lampe bleibt möglichst auf demselben Deck stehen
    const again = keepTitle ? pool.findIndex((p) => p.title === keepTitle) : -1;
    select(again >= 0 ? again : 0, again >= 0);

    const slides = pool.reduce((n, p) => n + p.slides.length, 0);
    const active = activeFilterCount();
    if (resultCount) {
      resultCount.innerHTML = empty
        ? "Keine Treffer"
        : `<em>${pool.length}</em> von ${DECKS.length} Präsentationen · ` +
          `<em>${slides}</em> Folien` +
          (active ? ` · ${plural(active, "Filter", "Filter")} aktiv` : "");
    }

    announce(empty
      ? "Keine Treffer. " + filterState()
      : `${plural(pool.length, "Präsentation", "Präsentationen")} von ${DECKS.length}. ` +
        filterState());
  }

  /* ---------------- ABLAUF ---------------- */
  function pickRandomIndex() {
    if (pool.length === 0) return -1;
    if (pool.length === 1) return 0;
    // Nicht zweimal hintereinander dasselbe — ohne Endlosschleife, falls
    // mehrere Decks denselben Titel tragen.
    const choices = pool
      .map((p, i) => i)
      .filter((i) => pool[i].title !== lastTitle);
    const from = choices.length ? choices : pool.map((p, i) => i);
    return from[Math.floor(Math.random() * from.length)];
  }

  function startWithPresentation(pres) {
    if (!pres) return;
    currentPres = pres;
    lastTitle = pres.title;
    slideIndex = 0;
    renderSlide();
    showScreen("presentation");
  }

  /* ----- Der eine Signature-Move -----
     Der Zufallszug klappert durch die gefilterte Tafel und kommt auf einer
     Zeile zum Stehen. Jeder Tastendruck und jeder Klick bricht ab und
     springt sofort ans Ergebnis — Warten ist keine Pointe.            */
  const FLAP_STEPS = [46, 50, 56, 63, 71, 81, 93, 107, 124, 144];

  function drawRandom() {
    if (drawing) { finishDraw(); return; }
    const target = pickRandomIndex();
    if (target < 0) return;

    const boardVisible = screens.board && screens.board.classList.contains("active");
    if (!boardVisible || reducedMotion() || pool.length < 3) {
      select(target);
      startWithPresentation(pool[target]);
      return;
    }

    const len = pool.length;
    const steps = Math.min(FLAP_STEPS.length, len);
    const delays = FLAP_STEPS.slice(FLAP_STEPS.length - steps);
    let k = 0;

    drawing = { target, timer: 0 };
    if (drawBtn) drawBtn.disabled = true;

    const tick = () => {
      if (!drawing) return;
      const i = ((target - (steps - 1 - k)) % len + len) % len;
      select(i);
      const row = leavesEl.children[i];
      if (row) {
        row.classList.remove("is-flapping");
        void row.offsetWidth;        // Neustart der Klappe erzwingen
        row.classList.add("is-flapping");
      }
      k++;
      if (k < steps) {
        drawing.timer = setTimeout(tick, delays[k - 1]);
      } else {
        const landed = leavesEl.children[target];
        if (landed) landed.classList.add("is-landed");
        drawing.timer = setTimeout(finishDraw, 380);
      }
    };
    tick();
  }

  // Abbrechen, ohne zu starten — z. B. beim Verlassen der Tafel.
  function cancelDraw() {
    if (!drawing) return null;
    const target = drawing.target;
    clearTimeout(drawing.timer);
    drawing = null;
    if (drawBtn) drawBtn.disabled = pool.length === 0;
    if (leavesEl) {
      Array.prototype.forEach.call(leavesEl.children, (r) =>
        r.classList.remove("is-flapping", "is-landed"));
    }
    return target;
  }

  // Überspringen: sofort ans Ergebnis.
  function finishDraw() {
    const target = cancelDraw();
    if (target === null || !pool[target]) return;
    select(target);
    startWithPresentation(pool[target]);
  }

  function backToBoard() {
    cancelDraw();
    renderBoard();
    showScreen("board");
  }


  /* ============================================================
     SLIDE-RENDERER
     Jeder Renderer liefert { head, body, foot } — head = Titelband,
     body = Inhaltsfläche (füllt die Folie), foot = Quelle / Kommentar.
     full: true → Layout nutzt die ganze Folie ohne Titelband.
     ============================================================ */

  const head = (s, pres) => `
    ${s.kicker ? `<div class="kicker">${esc(s.kicker)}</div>` : ""}
    <h2>${esc(s.heading)}</h2>
  `;

  const foot = (s, source) => {
    const parts = [];
    if (source) parts.push(`<p class="chart-source">Quelle: ${esc(source)}</p>`);
    if (s.note) parts.push(`<p class="slide-note">${esc(s.note)}</p>`);
    return parts.join("");
  };

  function titleSlide(s, pres) {
    const brand = pres.brand ? `<div class="cover-brand">${esc(pres.brand.org)}</div>` : "";
    return {
      full: true,
      body: `
        <div class="cover">
          <div class="cover-main">
            ${brand}
            ${s.kicker ? `<div class="kicker">${esc(s.kicker)}</div>` : ""}
            <h2>${esc(s.heading)}</h2>
            ${s.subtitle ? `<p class="subtitle">${esc(s.subtitle)}</p>` : ""}
          </div>
          <div class="cover-side"><div class="cover-emoji">${s.emoji || pres.emoji || "📊"}</div></div>
        </div>
      `,
    };
  }

  function agendaSlide(s, pres) {
    return {
      head: head(s, pres),
      body: `<ol class="agenda-list">` + s.items.map((it, i) => `
        <li><span class="agenda-n">${String(i + 1).padStart(2, "0")}</span><span class="agenda-text">${esc(it)}</span></li>
      `).join("") + `</ol>`,
      foot: foot(s),
    };
  }

  function bulletsSlide(s, pres) {
    return {
      head: head(s, pres),
      body: `
        <div class="bullets-wrap">
          <ul class="bullet-list">${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          ${s.emoji ? `<div class="bullets-emoji">${s.emoji}</div>` : ""}
        </div>
      `,
      foot: foot(s),
    };
  }

  function statsSlide(s, pres) {
    return {
      head: head(s, pres),
      body: `<div class="stat-row">` + s.stats.map((st) => `
        <div class="stat-tile">
          <div class="stat-value">${esc(st.value)}</div>
          <div class="stat-label">${esc(st.label)}</div>
          ${st.note ? `<div class="stat-note">${esc(st.note)}</div>` : ""}
        </div>
      `).join("") + `</div>`,
      foot: foot(s),
    };
  }

  function compareSlide(s, pres) {
    const col = (c, side) => `
      <div class="compare-col ${side}">
        <div class="compare-title">${esc(c.title)}</div>
        <ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
    `;
    return {
      head: head(s, pres),
      body: `
        <div class="compare-wrap">
          ${col(s.compare.left, "left")}
          <div class="compare-vs"><span>vs.</span></div>
          ${col(s.compare.right, "right")}
        </div>
      `,
      foot: foot(s),
    };
  }

  function timelineSlide(s, pres) {
    const horizontal = pres.style === "pro" && s.steps.length <= 6;
    const items = s.steps.map((st) => `
      <li>
        <div class="tl-when">${esc(st.when)}</div>
        <div class="tl-body">
          <div class="tl-title">${esc(st.title)}</div>
          <div class="tl-text">${esc(st.text)}</div>
        </div>
      </li>
    `).join("");
    return {
      head: head(s, pres),
      body: `<ol class="timeline ${horizontal ? "timeline-h" : "timeline-v"}">${items}</ol>`,
      foot: foot(s),
    };
  }

  function quoteSlide(s, pres) {
    return {
      full: true,
      body: `
        <div class="quote-slide">
          <div class="quote-mark">„</div>
          <blockquote class="pull-quote">
            <p>${esc(s.quote)}</p>
            <footer>${esc(s.author)}</footer>
          </blockquote>
        </div>
      `,
    };
  }

  function bigtextSlide(s, pres) {
    return {
      full: true,
      body: `
        <div class="bigtext-slide">
          <div class="bigtext">${esc(s.text)}</div>
          ${s.note ? `<p class="bigtext-note">${esc(s.note)}</p>` : ""}
        </div>
      `,
    };
  }

  function tableSlide(s, pres) {
    const cols = s.table.columns.map((c) => `<th>${esc(c)}</th>`).join("");
    const rows = s.table.rows.map(
      (r) => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="first"' : ""}>${esc(c)}</td>`).join("")}</tr>`
    ).join("");
    return {
      head: head(s, pres),
      body: `<table class="deck-table"><thead><tr>${cols}</tr></thead><tbody>${rows}</tbody></table>`,
      foot: foot(s),
    };
  }

  function matrixSlide(s, pres) {
    const m = s.matrix;
    const pts = m.points.map((p, i) => `
      <div class="mx-point" style="left:${(p.x * 100).toFixed(1)}%; bottom:${(p.y * 100).toFixed(1)}%;">
        <span class="mx-dot"></span>
        <span class="mx-label mx-label-${i % 2 ? "b" : "a"}">${esc(p.label)}</span>
      </div>
    `).join("");
    return {
      head: head(s, pres),
      body: `
        <div class="matrix-wrap">
          <!-- vertical-rl + rotate(180deg) dreht die Reihenfolge: unten zuerst -->
          <div class="mx-axis-y"><span>${esc(m.y[0])}</span><span>${esc(m.y[1])}</span></div>
          <div class="mx-main">
            <div class="mx-plot">
              <div class="mx-quad"></div>
              ${pts}
            </div>
            <div class="mx-axis-x"><span>${esc(m.x[0])}</span><span>${esc(m.x[1])}</span></div>
          </div>
        </div>
      `,
      foot: foot(s),
    };
  }

  /* ----- Charts ----- */
  const chartMax = (c) => c.max || Math.max.apply(null, c.data.map((d) => d.value));
  const valueLabel = (d, c) => fmtNum(d.value) + (c.unit || "");

  function barChart(c) {
    const max = chartMax(c);
    return `<div class="bars">` + c.data.map((d) => `
      <div class="bar-row" title="${escAttr(d.label + ": " + valueLabel(d, c))}">
        <div class="bar-label">${esc(d.label)}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.max((d.value / max) * 100, 1.5).toFixed(1)}%"></div>
        </div>
        <div class="bar-value">${esc(valueLabel(d, c))}</div>
      </div>
    `).join("") + `</div>`;
  }

  function columnChart(c) {
    const max = chartMax(c);
    return `<div class="columns">` + c.data.map((d) => `
      <div class="col-item" title="${escAttr(d.label + ": " + valueLabel(d, c))}">
        <div class="col-value">${esc(valueLabel(d, c))}</div>
        <div class="col-track">
          <div class="col-fill" style="height:${Math.max((d.value / max) * 100, 1.5).toFixed(1)}%"></div>
        </div>
        <div class="col-label">${esc(d.label)}</div>
      </div>
    `).join("") + `</div>`;
  }

  function pieChart(c) {
    const total = c.data.reduce((n, d) => n + d.value, 0) || 1;
    const GAP = 0.4; // schmaler Spalt zwischen den Segmenten
    let acc = 0;
    const stops = c.data.map((d, i) => {
      const from = (acc / total) * 100;
      acc += d.value;
      const to = (acc / total) * 100;
      const cut = Math.max(from, to - GAP);
      return `var(--series-${i + 1}) ${from.toFixed(2)}% ${cut.toFixed(2)}%, ` +
             `var(--pie-gap) ${cut.toFixed(2)}% ${to.toFixed(2)}%`;
    }).join(", ");
    const legend = c.data.map((d, i) => `
      <li>
        <span class="swatch" style="background: var(--series-${i + 1})"></span>
        <span class="legend-label">${esc(d.label)}</span>
        <span class="legend-value">${esc(valueLabel(d, c))}</span>
      </li>
    `).join("");
    return `
      <div class="pie" style="background: conic-gradient(${stops});" role="img"
           aria-label="${escAttr(c.data.map((d) => d.label + " " + valueLabel(d, c)).join(", "))}"></div>
      <ul class="pie-legend">${legend}</ul>
    `;
  }

  function lineChart(c) {
    const max = chartMax(c);
    const lo = Math.min(0, Math.min.apply(null, c.data.map((d) => d.value)));
    const span = max - lo || 1;
    const W = 1320, H = 440, padX = 46, padY = 56;
    const x = (i) => padX + (i * (W - padX * 2)) / (c.data.length - 1);
    const y = (v) => H - padY - ((v - lo) / span) * (H - padY * 2);
    const pts = c.data.map((d, i) => [x(i), y(d.value)]);
    const path = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const area = `${padX},${H - padY} ${path} ${W - padX},${H - padY}`;
    const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
      const gy = padY + f * (H - padY * 2);
      return `<line x1="${padX}" y1="${gy}" x2="${W - padX}" y2="${gy}" class="grid-line" />`;
    }).join("");
    const dots = pts.map((p, i) => `
      <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="8" class="line-dot">
        <title>${escAttr(c.data[i].label + ": " + valueLabel(c.data[i], c))}</title>
      </circle>
      <text x="${p[0].toFixed(1)}" y="${(p[1] - 22).toFixed(1)}" class="line-val">${esc(valueLabel(c.data[i], c))}</text>
    `).join("");
    const labels = pts.map((p, i) => `
      <text x="${p[0].toFixed(1)}" y="${H - 14}" class="line-cat">${esc(c.data[i].label)}</text>
    `).join("");
    return `
      <svg class="line-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img"
           aria-label="${escAttr(c.data.map((d) => d.label + " " + valueLabel(d, c)).join(", "))}">
        ${grid}
        <polygon points="${area}" class="line-area" />
        <polyline points="${path}" class="line-path" />
        ${dots}${labels}
      </svg>
    `;
  }

  function chartSlide(s, pres) {
    const c = s.chart;
    const body =
      c.kind === "bar"    ? barChart(c) :
      c.kind === "column" ? columnChart(c) :
      c.kind === "pie"    ? pieChart(c) :
                            lineChart(c);
    return {
      head: head(s, pres),
      body: `<div class="chart-wrap kind-${c.kind}">${body}</div>`,
      foot: foot(s, c.source),
    };
  }

  function memeSlide(s, pres) {
    const top    = s.meme && s.meme.top    ? `<div class="meme-text top">${esc(s.meme.top)}</div>` : "<div></div>";
    const bottom = s.meme && s.meme.bottom ? `<div class="meme-text bottom">${esc(s.meme.bottom)}</div>` : "<div></div>";
    const middle = s.bg ? "<div></div>" : `<div class="meme-emoji">${s.emoji || pres.emoji || "💀"}</div>`;
    return { full: true, body: `<div class="meme-slide">${top}${middle}${bottom}</div>` };
  }

  const RENDERERS = {
    title: titleSlide, agenda: agendaSlide, bullets: bulletsSlide, stats: statsSlide,
    chart: chartSlide, compare: compareSlide, timeline: timelineSlide, quote: quoteSlide,
    bigtext: bigtextSlide, table: tableSlide, matrix: matrixSlide, meme: memeSlide,
  };

  // Baut Klassen + HTML einer Folie — von renderSlide und der Vorschau genutzt
  function buildSlide(pres, index) {
    const slide = pres.slides[index];
    const total = pres.slides.length;
    const type  = slide.type || "bullets";
    const vibe  = slide.vibe || pres.vibe || "noir";
    const isPro = pres.style === "pro";

    const classes = ["slide", "style-" + pres.style, "layout-" + type];
    // Meme-Slides bleiben immer dunkel und bildlastig — auch in Boardroom-Decks
    if (!isPro || type === "meme") classes.push("vibe-" + vibe);

    const out = (RENDERERS[type] || bulletsSlide)(slide, pres);
    if (out.full) classes.push("is-full");

    const bg = slide.bg
      ? `<div class="slide-bg" style="background-image:url('${slide.bg}')"></div>`
      : `<div class="slide-bg"></div>`;

    const brand = pres.brand || {};
    const chrome = (type !== "meme" && type !== "title") ? `
      <div class="slide-footer-band">
        <span class="deck-org">${esc(brand.org || pres.title)}</span>
        <span class="deck-note">${esc(brand.footer || "PowerPointless")}</span>
        <span class="deck-page">${index + 1} / ${total}</span>
      </div>
    ` : "";

    return {
      className: classes.join(" "),
      accent: pres.accent || null,
      html: bg + `
        <div class="slide-content">
          ${out.head ? `<header class="slide-head">${out.head}</header>` : ""}
          <div class="slide-body">${out.body}</div>
          ${out.foot ? `<div class="slide-foot">${out.foot}</div>` : ""}
        </div>
      ` + chrome,
    };
  }
  function renderSlide() {
    const pres  = currentPres;
    const total = pres.slides.length;
    const built = buildSlide(pres, slideIndex);

    if (slideCounter) {
      slideCounter.innerHTML = `<em>${slideIndex + 1}</em> / ${total}`;
    }
    if (runDeck) {
      runDeck.textContent = `${nrOf(pres)} · ${pres.title}`;
    }
    if (progressFill) {
      progressFill.style.width = `${((slideIndex + 1) / total) * 100}%`;
    }

    slideEl.className = built.className;
    if (built.accent) slideEl.style.setProperty("--accent-deck", built.accent);
    else slideEl.style.removeProperty("--accent-deck");
    slideEl.innerHTML = built.html;

    fitStage();
    if (prevBtn) prevBtn.disabled = slideIndex === 0;
    if (nextBtn) {
      const last = slideIndex === total - 1;
      nextBtn.querySelector("span").textContent = last ? "Fertig" : "Weiter";
    }
  }

  /* ---------------- NAVIGATION ---------------- */
  function next() {
    if (!currentPres) return;
    const total = currentPres.slides.length;
    if (slideIndex === total - 1) {
      played.add(currentPres.title);   // erst durchgehalten, dann gestempelt
      if (endLine) endLine.textContent = END_LINES[Math.floor(Math.random() * END_LINES.length)];
      if (endDeck) {
        endDeck.textContent =
          `${nrOf(currentPres)} · ${currentPres.title} · ${plural(total, "Folie", "Folien")}`;
      }
      showScreen("end");
      return;
    }
    slideIndex++;
    renderSlide();
  }

  function prev() {
    if (slideIndex === 0) return;
    slideIndex--;
    renderSlide();
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  function syncFullBtn() {
    if (!fullBtn) return;
    const out = !!document.fullscreenElement;
    const label = out ? "Vollbild verlassen (F)" : "Vollbild (F)";
    fullBtn.title = label;
    fullBtn.setAttribute("aria-label", label);
    fullBtn.setAttribute("aria-pressed", String(out));
  }
  document.addEventListener("fullscreenchange", syncFullBtn);

  /* ---------------- EVENTS ---------------- */
  on(drawBtn,     "click", drawRandom);
  on(exitBtn,     "click", backToBoard);
  on(fullBtn,     "click", toggleFullscreen);
  on(nextBtn,     "click", next);
  on(prevBtn,     "click", prev);
  on(againBtn,    "click", drawRandom);
  on(endBackBtn,  "click", () => showScreen("presentation"));
  on(endListBtn,  "click", backToBoard);

  on(searchInput, "input", (e) => {
    filter.query = e.target.value.trim();
    renderBoard();
  });

  const doReset = () => {
    resetFilters();
    renderBoard();
    if (searchInput) searchInput.focus();
  };
  on(clearFilters, "click", doReset);
  on(emptyReset,   "click", doReset);

  // Nummer tippen: „7" springt auf Blatt 07 der Tafel.
  function numberJump(digit) {
    numBuffer = (numBuffer + digit).slice(-2);
    clearTimeout(numTimer);
    numTimer = setTimeout(() => { numBuffer = ""; }, 900);
    const want = parseInt(numBuffer, 10);
    const i = pool.findIndex((p) => NR_BY_TITLE[p.title] === want);
    if (i >= 0) select(i);
  }

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // Eine fokussierte Schaltfläche bedient sich selbst — auf JEDEM Schirm.
    const onButton = document.activeElement &&
                     document.activeElement.tagName === "BUTTON";
    const onBoard = screens.board && screens.board.classList.contains("active");
    const onRun   = screens.presentation && screens.presentation.classList.contains("active");
    const onEnd   = screens.end && screens.end.classList.contains("active");
    const typing  = document.activeElement === searchInput;

    /* ----- Tafel ----- */
    if (onBoard) {
      switch (e.key) {
        case "ArrowDown": e.preventDefault(); select(selected + 1); return;
        case "ArrowUp":   e.preventDefault(); select(selected - 1); return;
        case "PageDown":  e.preventDefault(); select(selected + 10); return;
        case "PageUp":    e.preventDefault(); select(selected - 10); return;
        case "Home":      if (!typing) { e.preventDefault(); select(0); } return;
        case "End":       if (!typing) { e.preventDefault(); select(pool.length - 1); } return;
        case "Enter":
          if (onButton) return;
          e.preventDefault();
          if (pool[selected]) startWithPresentation(pool[selected]);
          return;
        case "Escape":
          e.preventDefault();
          if (filter.query) { filter.query = ""; searchInput.value = ""; renderBoard(); }
          else if (activeFilterCount()) doReset();
          else if (typing) searchInput.blur();
          return;
        case "/":
          if (!typing) { e.preventDefault(); searchInput.focus(); searchInput.select(); }
          return;
      }
      if (typing) return;
      if (e.key === "r" || e.key === "R") { e.preventDefault(); drawRandom(); return; }
      if (e.key === " ") {
        if (onButton) return;
        e.preventDefault();
        if (pool[selected]) startWithPresentation(pool[selected]);
        return;
      }
      if (e.key >= "0" && e.key <= "9")   { e.preventDefault(); numberJump(e.key); return; }
      // Lostippen landet in der Suche, ohne erst „/" zu drücken. Das Zeichen
      // muss dabei selbst eingesetzt werden: ein Fokuswechsel im keydown
      // kommt zu spät, sonst schluckt die Tafel den ersten Buchstaben.
      if (e.key.length === 1 && /\S/.test(e.key) && searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.value += e.key;
        filter.query = searchInput.value.trim();
        renderBoard();
        return;
      }
      return;
    }

    /* ----- Ankunft ----- */
    if (onEnd) {
      if (e.key === "ArrowLeft") { e.preventDefault(); showScreen("presentation"); }
      else if (e.key === "Enter" && !onButton) { e.preventDefault(); drawRandom(); }
      else if (e.key === "Escape") { e.preventDefault(); backToBoard(); }
      return;
    }

    /* ----- Laufende Präsentation ----- */
    if (!onRun) return;
    if (e.key === "ArrowRight" ||
        ((e.key === " " || e.key === "Enter") && !onButton)) {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "Escape") {
      e.preventDefault();
      backToBoard();
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  // Render-Hook (Vorschau / Layout-Checks)
  window.PPL = { buildSlide };

  /* ---------------- BOOT ---------------- */
  buildTotals();
  buildStyleFilter();
  buildCatStrip();
  buildTagBar();
  makeRovingGroup(catGrid);
  makeRovingGroup(tagBar);
  on(catGrid, "scroll", () => syncOverflow(catGrid), { passive: true });
  on(tagToggle, "click", toggleTags);
  window.addEventListener("resize", () => {
    syncOverflow(catGrid);
    syncTagToggle();
  });
  syncFullBtn();
  renderBoard();
  if (leavesEl) leavesEl.focus({ preventScroll: true });
})();
