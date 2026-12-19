---
name: PowerPointless
description: Bedien-Oberfläche als Fallblatt-Abfahrtstafel — helle Knochenkarton-Tafel in lackiertem Stahlgehäuse.
world: "8d51d8ba7745d961"
colors:
  steel: "#24282a"
  steel-deep: "#191c1d"
  steel-lip: "#2d3234"
  steel-rule: "#343a3c"
  steel-ink: "#e9e4d7"
  steel-mute: "#9a9488"
  flap: "#e9e4d7"
  flap-hi: "#f4f1e7"
  flap-2: "#ded9cb"
  flap-edge: "#cfc9ba"
  ink: "#17191a"
  ink-mute: "#5f5a4e"
  lacquer: "#c0291d"
  lacquer-hi: "#d4352a"
  lamp: "#e8a020"
typography:
  logo:
    fontFamily: "Anton, Inter, sans-serif"
    fontSize: "31px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.012em"
  screen-title:
    fontFamily: "Anton, sans-serif"
    fontSize: "clamp(44px, 7vw, 76px)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.012em"
  empty-head:
    fontFamily: "Anton, sans-serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1
  row-title:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "-0.008em"
  body:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  total-value:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tabular-nums"
  row-number:
    fontFamily: "Inter, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tabular-nums"
  column-head:
    fontFamily: "Inter, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.18em"
  label-caps:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
  action-caps:
    fontFamily: "Inter, sans-serif"
    fontSize: "11.5px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.12em"
  stamp:
    fontFamily: "Inter, sans-serif"
    fontSize: "9px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  chip-gap: "5px"
  cat-gap: "6px"
  ctl-row-gap: "9px"
  ctl-gap: "10px"
  board-top: "12px"
  cell-gap: "14px"
  pad-x: "20px"
components:
  draw:
    backgroundColor: "{colors.lacquer}"
    textColor: "#ffffff"
    typography: "{typography.action-caps}"
    rounded: "{rounded.none}"
    padding: "0 13px"
    height: "30px"
  draw-hover:
    backgroundColor: "{colors.lacquer-hi}"
  draw-disabled:
    backgroundColor: "{colors.steel-rule}"
    textColor: "{colors.steel-mute}"
  draw-big:
    height: "42px"
    padding: "0 22px"
  seg-btn:
    backgroundColor: "transparent"
    textColor: "{colors.steel-mute}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: "0 13px"
    height: "32px"
  seg-btn-pressed:
    backgroundColor: "{colors.steel-ink}"
    textColor: "{colors.steel}"
  cat-btn:
    backgroundColor: "transparent"
    textColor: "{colors.steel-mute}"
    rounded: "{rounded.none}"
    padding: "0 11px"
    height: "30px"
  cat-btn-pressed:
    textColor: "{colors.steel-deep}"
  tag-chip:
    backgroundColor: "transparent"
    textColor: "{colors.steel-mute}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: "0 9px"
    height: "26px"
  tag-chip-pressed:
    backgroundColor: "{colors.lacquer}"
    textColor: "#ffffff"
  tag-chip-disabled:
    textColor: "#77807f"
  ctl-reset:
    backgroundColor: "transparent"
    textColor: "{colors.steel-mute}"
    typography: "{typography.label-caps}"
    padding: "0 13px"
    height: "32px"
  field:
    backgroundColor: "{colors.steel-deep}"
    textColor: "{colors.steel-ink}"
    rounded: "{rounded.none}"
    padding: "0 9px"
    height: "32px"
  leaf:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "38px"
  leaf-selected:
    backgroundColor: "#fbf9f2"
  leaf-hover:
    backgroundColor: "{colors.flap-hi}"
  run-btn:
    backgroundColor: "transparent"
    textColor: "{colors.steel-ink}"
    rounded: "{rounded.none}"
    padding: "0 15px"
    height: "32px"
  run-btn-primary:
    backgroundColor: "{colors.lacquer}"
    textColor: "#ffffff"
    typography: "{typography.action-caps}"
    padding: "0 19px"
  run-icon:
    backgroundColor: "transparent"
    textColor: "{colors.steel-mute}"
    rounded: "{rounded.none}"
    size: "28px"
  link-btn:
    backgroundColor: "transparent"
    textColor: "{colors.ink-mute}"
    padding: "8px 10px"
---

# Design System: PowerPointless

## Overview

**Creative North Star: „Die Abfahrtstafel"**

Die Bedien-Oberfläche ist ein Fallblattanzeiger am Hauptbahnhof: ein lackiertes
Stahlgehäuse, in dem eine helle Tafel aus Knochenkarton hängt. 44 Präsentationen
stehen als gleichwertige Zeilen untereinander wie Züge — eine pro Zeile, mit
Nummer, Folienzahl, Thema, Kategorie und Klasse, in Tabellenziffern auf einem
Raster, dessen Haarlinien man sieht. Die Grundfigur ist *helle Datenfläche im
dunklen Gehäuse*, nicht dunkles UI mit Akzentfarbe: alles Bedienbare lebt auf
Stahl an den Rändern, alles Lesbare auf Karton in der Mitte.

Die Tafel verweigert ausdrücklich das Kachelraster aus Deck-Karten mit
Emoji-Kachel, Badge und weichem Schatten, das diese Produktkategorie immer baut.
Kacheln machen 44 Optionen unvergleichbar, Zeilen machen sie vergleichbar. Die
Kategorie-Registry führt Emoji — die Oberfläche zeigt sie nicht; Kategorien und
Tags erscheinen als Textknöpfe mit echter Trefferzahl. Es gibt keinen Verlauf,
keine runden Ecken und keinen weichen Schatten im Inhalt; die einzige Weichheit
im ganzen System ist der Schlagschatten, mit dem die Tafel im Gehäuse hängt.

Farbe ist rationiert bis zur Härte. Lackrot trägt genau eine Sache — die
Hauptaktion und den laufenden Zustand. Bernstein ist die Lampe und markiert die
ausgewählte Zeile, sonst nichts. Alles andere ist Stahl, Karton, Tinte.

**Key Characteristics:**

- Eine sichtbare Rasterdeklaration (`--cols`, `--row-h`, `--cell-gap`, `--pad-x`) trägt Kopf, Zeilen und Fuß gleichermaßen.
- Jede Zeile hat denselben Maßstab und denselben Grund — kein Deck bekommt mehr Fläche.
- Alles Gezählte steht in Tabellenziffern sichtbar auf der Tafel.
- Null Ecken, null Verlauf, null weicher Schatten im Inhalt.
- Genau eine Bewegung im ganzen Produkt: der Zufallszug.
- Tastatur ist gleichwertiger Pfad, nicht Zugabe.

## Colors

Zwei Materialien und zwei Lichter: lackierter Stahl, Knochenkarton — darauf
Lackrot und Bernstein, jeweils mit genau einer Aufgabe.

### Primary

- **Lackrot** (#c0291d): Trägt genau eine Sache — die Hauptaktion („Zufall ziehen", „Nächstes Opfer", „Weiter") und den laufenden Zustand (Fortschrittsbalken, aktiver Tag-Chip, Durchstreichung im Logo, Oberkante der Ankunftskarte). Nie dekorativ, nie als Fläche hinter Text, der nicht anklickbar ist.
- **Lackrot hell** (#d4352a): Ausschließlich Hover auf einer lackroten Fläche.

### Secondary

- **Bernstein** (#e8a020): Die Lampe. Liegt auf der Nummernzelle der ausgewählten Zeile, auf dem betonten „less" im Logo, auf der Textauswahl (`::selection`) und als Rahmenfarbe des fokussierten Suchfelds. Markiert Auswahl — niemals Warnung, niemals Status.

### Neutral — Gehäuse

- **Stahl** (#24282a): Grund von Kopfband, Filterleiste und den Bedienbändern der laufenden Präsentation.
- **Stahl tief** (#191c1d): Der Grund hinter allem, dazu Feldinnenflächen und jede Trennfuge zwischen Gehäuseteilen.
- **Stahl-Lippe** (#2d3234): Nur die dunkle Tafelkante über den Zeilen und der Hover-Grund sekundärer Lauf-Knöpfe.
- **Stahl-Linie** (#343a3c): Jede Umrandung auf Gehäusegrund — Felder, Segmente, Chips, Icon-Knöpfe.
- **Stahl-Tinte** (#e9e4d7): Schrift auf Stahl und der Fokusring auf dunklem Grund.
- **Stahl-Stumm** (#9a9488): Ruhezustand jeder Beschriftung auf Stahl — Spaltenlabels, inaktive Knöpfe, Platzhalter, Nebenzahlen.

### Neutral — Tafel

- **Knochenkarton** (#e9e4d7): Die Tafelfläche selbst und der Grund der Ankunftskarte. Wertgleich mit Stahl-Tinte — dasselbe Material, einmal als Fläche, einmal als Schrift.
- **Karton hell** (#f4f1e7): Nur Zeilen-Hover.
- **Karton dunkel** (#ded9cb): Spaltenkopf- und Statusband — die beiden eingefassten Bänder der Tafel.
- **Blattkante** (#cfc9ba): Die Haarlinie zwischen den Zeilen, der Trennstrich in der Ankunftskarte, der Scrollbalken-Daumen und die Unterstreichung der Textknöpfe.
- **Tinte** (#17191a): Zeilentitel und jede Kante, die ein Band gegen die Zeilen abgrenzt.
- **Tinte stumm** (#5f5a4e): Spaltenköpfe, Nebenzahlen, Kategorietext, Statusband.

### Named Rules

**Die Ein-Ding-Regel.** Lackrot und Bernstein tragen je genau eine Aufgabe —
Hauptaktion/Lauf und Auswahl. Audit: Gibt es auf einem Schirm zwei lackrote
Flächen, von denen eine nicht die Hauptaktion ist, ist eine zu viel.

**Die Helle-Fläche-Regel.** Daten liegen auf Karton, Bedienung liegt auf Stahl.
Ein Knopf, der mitten in der Tafel auf Kartongrund sitzt, ist ein Fehler — die
einzige Ausnahme ist der Leerzustand, in dem keine Daten da sind.

**Die Zahl-steht-da-Regel.** Jede Zahl, die das System kennt, steht sichtbar und
tabellarisch: Summen im Kopfband, Trefferzahlen an Kategorien, Klassen und Tags,
Treffer- und Folienzahl im Statusband. Keine Zahl wird hinter „viele" versteckt.

## Typography

**Display-Schrift:** Anton (lokal, 400, Fallback Inter → sans-serif). Eine fette,
schmale Versalschrift — im Produkt streng rationiert: Logo, Schirmtitel der
Ankunft und die Überschrift des Leerzustands. Nirgends sonst.

**Lauf- und Labelschrift:** Inter 400/600/800 (lokal, Fallback Segoe UI →
system-ui → sans-serif). Trägt die gesamte Oberfläche. Alles Gezählte bekommt
`font-variant-numeric: tabular-nums`, damit Ziffern in Spalten stehen statt zu
tanzen — Summen, Zeilennummern, Folienzahlen, Chip-Zahlen, Folienzähler,
Deckzeile der Ankunft.

**Versalien sind reglementiert:** gesperrte Versalien gehören Spaltenköpfen,
Klein-Labels und Knopfbeschriftungen auf Gehäusegrund. Fließtext, Zeilentitel und
Kategorietexte stehen nie in Versalien.

### Hierarchy

- **Logo** (Anton 400, 31px/1, −0.012em, Versalien): Nur die Wortmarke. „Point" durchgestrichen in Lackrot (4px Strichstärke) auf Stahl-Stumm, „less" in Bernstein.
- **Screen Title** (Anton 400, clamp(44px, 7vw, 76px)/0.96, −0.012em): Nur der Ankunftstitel.
- **Empty Head** (Anton 400, 30px, Versalien): Nur die Überschrift des leeren Zustands.
- **Row Title** (Inter 600, 15px, −0.008em; ausgewählt 800): Das Thema in der Deck-Zeile — die einzige Stelle, an der Inhalt mehr Gewicht bekommt, wenn die Lampe auf ihm steht.
- **Body** (Inter 400, 14px Basis; Ankunftszeile 17px/1.45, max. 34ch): Die wenigen ganzen Sätze im System.
- **Total Value** (Inter 600, 16px/1, tabular): Die vier echten Summen im Kopfband.
- **Row Number** (Inter 600, 12.5px/1, tabular, zentriert, min. 30px): Die Tafelnummer — stabil pro Deck, unabhängig vom Filter.
- **Column Head** (Inter 600, 10px, 0.18em, Versalien): Nur die fünf Spaltenköpfe.
- **Label Caps** (Inter 600, 10–11.5px, 0.10–0.17em, Versalien): Segment- und Reset-Knöpfe, Tafelkanten-Status, Statusband, Lauf-Bänder.
- **Action Caps** (Inter 800, 11.5px, 0.12em, Versalien): Hauptaktion und primärer Lauf-Knopf.
- **Stamp** (Inter 800, 9px, 0.14em, Versalien, −3° gedreht): Der Stempel „gehalten" auf einer in dieser Sitzung bereits gehaltenen Zeile.
- **Kbd** (Inter 600, 10px/1, 1px Rahmen in `currentColor`, min. 17px, Opazität 0.75): Tastenkürzel stehen im Interface, nicht in einer Hilfe.

## Layout

Ein einziges deklariertes Raster trägt die ganze Tafel. Die Spalten sind Token
und werden von Spaltenkopf und Zeile gleichermaßen benutzt — Nr (54px), Folien
(126px), Thema (`minmax(0, 1fr)`), Kategorie (236px), Klasse (112px), mit 14px
Spaltenabstand und 20px Seitenrand. Die Zeilenhöhe ist fest (38px); jede Zeile
ist exakt gleich hoch, ganz gleich wie lang ihr Titel ist.

Die Schirme stapeln sich absolut im Vollbild (`#app` = 100vw × 100vh,
`.screen` = `position: absolute; inset: 0`, nur `.active` ist `display: flex`).
Nichts an der Oberfläche scrollt außer der Blattliste selbst und dem
Kategorienstreifen. Der Tag-Streifen scrollt bewusst nicht: er schneidet auf
ganze Chips ab (`.tag-chip.is-clipped` → `visibility: hidden`), und ein
Schalter am rechten Ende beziffert die weggelassenen (`+17`) und klappt sie
auf. Ein halb abgeschnittener Chip am Rand liest sich als Fehler, nicht als
Hinweis.

**Vertikaler Aufbau der Tafel:** Kopfband 66px (Logo + vier Summen) → Filterleiste
auf Stahl (drei Reihen: Suchfeld/Klassen-Segment/Reset, Kategorienstreifen,
Tag-Streifen) → Tafel mit 12px Luft oben und 20px rundum → Tafelkante 42px
(Filter-Stand links, lackrote Hauptaktion rechts) → Spaltenkopf 32px → Zeilen →
Statusband 30px. Die Bildmitte gehört dem Inhalt; Bedienelemente sitzen an den
Rändern.

**Dichte:** Kompakt ohne Polsterfeigheit. Knopfhöhen sind gestaffelt nach Rang —
Felder und Segmente 32px, Hauptaktion und Kategorieknöpfe 30px, Tag-Chips 26px,
Icon-Knöpfe 28 × 28px.

**Breakpoints.** Die Tafel klappt Spalten weg, nie Inhalt:

- **1180px:** Kategoriespalte verschwindet (`--col-kat: 0`), Folienspalte schrumpft auf 104px, nur die ersten zwei Summen bleiben im Kopfband.
- **860px:** Folien- und Klassenspalte verschwinden, Seitenrand 12px, Nummernspalte 44px, Zellabstand 10px; die Zeile wächst auf 56px und der Titel darf auf zwei Zeilen umbrechen. Kopfband wird umbrechend und höhenlos, Suchfeld volle Breite, Tastenkürzel-Leiste und Deckname im Laufband entfallen.
- **Zeigerklasse** (`(hover: none) and (pointer: coarse)`): Ziele wachsen (Felder/Segmente/Reset 42px, Kategorieknöpfe 38px, Chips 34px, Zeilen 46px) und alle Tastenhinweise verschwinden.

### Named Rules

**Die Rasterregel.** Spaltenbreiten, Zeilenhöhe und Seitenrand sind Token in
`:root`; Kopf, Zeilen und Fuß lesen dieselben. Audit: Wo ein `grid-template-columns`
oder ein Seitenrand nicht aus `--cols` bzw. `--pad-x` kommt, sitzt etwas daneben.

**Die Spalten-vor-Inhalt-Regel.** Enge Schirme entfernen Spalten, nie Informationen
aus einer Zeile. Was in der Zeile bleibt, bleibt vollständig.

## Elevation & Depth

Flach mit einer einzigen Ausnahme. Tiefe entsteht durch Material und Haarlinie:
Gehäuseteile trennen sich durch 1px Fugen in Stahl-tief, die Tafelbänder durch
1px Tinte, die Zeilen durch 1px Blattkante. Keine Elevation-Stufen, keine
Schattenskala, kein Schatten im Inhalt.

Die Ausnahme ist die Tafel selbst: sie *hängt* im Gehäuse und wirft dafür einen
echten Schatten. Dieselbe Figur wiederholt die Ankunftskarte.

**Shadow Vocabulary**

- `inset 0 1px 0 rgba(0,0,0,0.5), 0 1px 0 var(--steel-rule), 0 14px 38px rgba(0,0,0,0.42)` — Die Tafel im Gehäuse: dunkle Innenkante oben, Lichtkante unten, weicher Fall nach unten.
- `0 1px 0 var(--steel-rule), 0 18px 48px rgba(0,0,0,0.5)` — Die Ankunftskarte, freistehend auf Stahl-tief.
- `inset 0 -1px 0 var(--steel-rule)` — Lichtkante unter dem Kopfband.
- `inset 0 0 0 1px var(--flap-edge)` — Die Einfassung der ausgewählten Zeile (Rahmen ohne Layoutsprung).
- `inset 0 0 0 1px var(--ink)` — Die Klassenmarke „Boardroom" als Kontur statt Fläche.

### Named Rules

**Die Hängende-Tafel-Regel.** Weicher Schatten beschreibt genau ein Verhältnis:
eine Kartonfläche hängt in einem Stahlgehäuse. Innerhalb der Tafel ist jede Kante
eine Haarlinie. Audit: Ein `box-shadow` mit Unschärfe auf etwas, das kleiner ist
als die Tafel oder die Ankunftskarte, gehört nicht ins System.

## Shapes

Rechtwinklig, ausnahmslos. Kein Element im Bedien-UI hat einen Eckenradius —
Knöpfe, Chips, Felder, Segmente, Karten und Bänder sind Rechtecke. Form entsteht
durch Fläche, Kontur und Einfassung:

- **Kontur:** 1px Rahmen in Stahl-Linie auf Gehäusegrund ist der Ruhezustand aller sekundären Bedienelemente.
- **Fläche:** Der aktive Zustand füllt — Stahl-Tinte beim Klassensegment, Kategoriefarbe beim Kategorieknopf, Lackrot beim Tag-Chip.
- **Stempel:** Zustände werden gestempelt, nicht gelöscht. „gehalten" ist eine konturierte Lackrot-Marke, −3° gedreht; ein Tag-Chip mit null Treffern wird durchgestrichen statt entfernt.
- **Balken:** Die Länge eines Decks wird gezeichnet — ein 7px hoher Stahlbalken proportional zur Folienzahl (12–78px), neben der Zahl.
- **Ikonografie:** Ein Strichsatz als Inline-SVG-Symbolbibliothek, überall dieselbe Stärke (1.6, `stroke-linecap: square`, `stroke-linejoin: miter`, Größe 1em, `fill: none`). Keine Icon-Schrift, keine Emoji als Icon, keine Füllungen.

## Components

### Hauptaktion (`.draw`)

Der einzige lackrote Knopf auf der Tafel. Rechteckige Vollfläche in Lackrot,
weiße Versalien in Inter 800 mit 0.12em Sperrung, 30px hoch, Zeichen links und
Tastenkürzel `R` rechts im Knopf. *Hover* (nur bei feinem Zeiger) wechselt auf
Lackrot hell, *Active* staucht auf `scale(0.97)` in 140ms, *Focus* legt einen 2px
Ring in Stahl-Tinte **außen** an (auf gefüllter Fläche verschwände ein innerer
Ring), *Disabled* fällt auf Stahl-Linie mit stummer Schrift, verliert die
Stauchung und blendet das Tastenkürzel aus. Variante `.draw.big` (42px, 13px) ist
die Hauptaktion der Ankunft.

### Klassen-Segment (`.seg-btn`)

Drei zusammenhängende Knöpfe in einem gemeinsamen 1px-Rahmen, getrennt durch
dieselbe Linie, 32px hoch, Label in gesperrten Versalien plus Trefferzahl in
Tabellenziffern. Der gewählte Zustand ist `aria-pressed="true"` und kehrt um:
Stahl-Tinte als Fläche, Stahl als Schrift, Zahl gedämpft (#5a5f61). Ein zweiter
Klick auf die aktive Option fällt auf „Alle" zurück. Fokusring wechselt auf dem
gefüllten Zustand zu Stahl-tief.

### Kategorieknopf (`.cat-btn`)

Konturknopf, 30px, Titel in Inter 600 11.5px plus Trefferzahl. Der aktive Zustand
füllt mit der Kategoriefarbe aus der Registry (`--cat-color`, Fallback
Stahl-Tinte) und setzt die Schrift auf Stahl-tief — die einzige Stelle im
Bedien-UI, an der datengetriebene Farbe erscheint. Emoji der Registry werden
nicht gezeigt.

### Tag-Chip (`.tag-chip`)

Das kleinste Bedienelement, 26px, mehrfach wählbar. Aktiv: Lackrot gefüllt, weiße
Schrift, Zahl in #fbe3e0. **Null Treffer heißt annulliert, nicht gelöscht:** der
Chip bleibt stehen, wird `disabled`, durchgestrichen (1px), auf #77807f gesetzt
und zeigt seine echte Null. Ein aktiver Chip wird nie deaktiviert, sonst käme man
aus dem Filter nicht mehr heraus.

### Suchfeld (`.field`)

32px hoher Kasten in Stahl-tief mit 1px Rahmen, Lupe links, `/`-Taste rechts.
`:focus-within` setzt den Rahmen auf Bernstein und blendet den Tastenhinweis aus.
Das Eingabefeld füllt die volle Höhe, damit der ganze Kasten antippbar ist; der
Textcursor ist lackrot, die native Such-Löschtaste ist entfernt.

### Deck-Zeile (`.leaf`)

Das Signature-Element. Ein `role="option"` im Listbox-Container, fünf
Rasterspalten, 38px hoch, getrennt durch eine Haarlinie in Blattkante (die letzte
Zeile trägt keine). Inhalt: Nummer (tabellarisch, zentriert), Folienzahl als
Balken plus Ziffer, Thema (gekürzt mit Ellipse, optional Stempel), Kategorien mit
„·" verbunden, Klassenmarke — „Brainrot" als Tintenfläche, „Boardroom" als
Tintenkontur. *Hover* hebt auf Karton hell. *Ausgewählt* (`aria-selected="true"`)
ist der Lampenzustand: Grund #fbf9f2, Einfassung in Blattkante, Titel auf 800,
Nummernzelle in Bernstein auf Tinte. *Focus* der ganzen Liste legt einen 2px
Ring in Stahl-Tinte innen an; eine einzelne fokussierte Zeile bekommt einen
Tintenring. Alles Gezählte in der Zeile steht in Tabellenziffern.

### Lauf-Bänder (`.run-bar` / `.run-foot`)

Die Bedienung der laufenden Präsentation liegt **neben** der Folie, nie darüber:
oben ein 42px-Stahlband mit Folienzähler links und zwei 28px-Icon-Knöpfen
(`.run-icon`, Konturquadrat) rechts, unten ein 3px-Fortschrittsbalken in Lackrot
auf Stahl-Linie und darunter eine 49px-Reihe mit „Zurück" (`.run-btn`, Kontur),
Deckname (zentriert, gesperrte Versalien) und „Weiter" (`.run-btn.primary`,
Lackrot, Inter 800). Hover hellt Konturknöpfe auf Stahl-Lippe auf, Active staucht
auf 0.97, Disabled senkt auf 0.32 Opazität und nimmt die Stauchung.

### Textknopf (`.link-btn`)

Die leiseste Aktion, nur auf Kartongrund (Ankunft). Inter 600 12px in Tinte
stumm, unterstrichen in Blattkante mit 3px Abstand; Hover setzt Schrift auf Tinte
und Unterstreichung auf Lackrot.

### Zustandsregeln für alle Bedienelemente

- **Hover ist eine Fähigkeit, kein Zustand:** jede Hover-Regel steht hinter `@media (hover: hover) and (pointer: fine)`. Auf Touch gibt es keinen hängenden Hover.
- **Umschalter sagen, was sie sind:** Klassen-, Kategorie- und Tag-Zustand hängen an `aria-pressed`; die Lampe an `aria-selected` plus `aria-activedescendant` am Container.
- **Der Fokusring folgt dem Grund:** Stahl-Tinte auf Gehäuse, Stahl-tief auf gefüllten Umschaltern, Tinte auf Kartongrund (Leerzustand, Ankunft). Immer 2px, innen bei Flächen, außen bei der gefüllten Hauptaktion.
- **Eine Gruppe, ein Tabstopp:** Kategorie- und Tag-Streifen sind Roving-Tabindex-Gruppen; Pfeile bewegen sich darin, der aktive Knopf hält den Tabstopp.
- **Waagerechte Leisten zeigen, dass sie weitergehen:** `.has-more-left/right` legt eine 36px-Maskenblende an die Kante — aber nur, wenn wirklich mehr da ist.
- **Ansagen kommen verzögert:** Filteränderungen gehen 400ms gedrosselt an ein `role="status"`-Element, damit Tippen nicht zum Dauerfeuer wird.

## Motion

Genau eine Bewegung im ganzen Produkt. Beim Zufallszug klappern die Zeilen wie
Fallblätter durch die gefilterte Auswahl und kommen auf einer Zeile zum Stehen:
`@keyframes flap` (120ms, `--ease-out`), ausschließlich auf `.leaf.is-flapping`
und dort nur auf Titel und Nummer, mit zehn beschleunigenden Schritten
(46 → 144ms). Die Landung zündet die Lampe: `@keyframes lamp-on` (420ms) blendet
die Nummernzelle von Lackrot auf Bernstein. Nirgendwo sonst klappt etwas.

Zwei eigene Kurven statt der eingebauten: `--ease-out`
`cubic-bezier(0.23, 1, 0.32, 1)` für alles Eintretende und
`--ease-in-out` `cubic-bezier(0.77, 0, 0.175, 1)`. Zustandsübergänge an
Bedienelementen sind kurz und nur auf Farbe, Rahmen und `transform`
(140ms, Zeilengrund 120ms, Fortschritt 180ms).

### Named Rules

**Die Tastatur-animiert-nie-Regel.** Vom Nutzer hundertfach ausgelöste Aktionen
bekommen keine Bewegung — das Weiterblättern der Folien hat keinen Übergang. Nur
seltene Zustandswechsel dürfen Bewegung tragen. Jeder Tastendruck und jeder Klick
während des Zufallszugs bricht ihn ab und springt sofort ans Ergebnis; Warten ist
keine Pointe.

**Die Reduced-Motion-Regel.** Unter `prefers-reduced-motion: reduce` entfallen
`flap` und `lamp-on` ersatzlos, und der Zufallszug setzt das Ergebnis sofort
(auch bei weniger als drei Zeilen oder wenn die Tafel nicht sichtbar ist).

## Do's and Don'ts

### Do:

- **Do** jede gezählte Zahl in Inter mit `font-variant-numeric: tabular-nums` setzen — Summen, Zeilennummern, Folienzahlen, Chip-Zahlen, Zähler.
- **Do** neue Spalten und Abstände aus den Rastertoken in `:root` nehmen (`--cols`, `--row-h`, `--cell-gap`, `--pad-x`) statt aus eigenen Werten.
- **Do** Bedienelemente an den Rändern auf Stahl halten und die Tafelfläche den Daten lassen.
- **Do** jede Hover-Regel hinter `@media (hover: hover) and (pointer: fine)` stellen.
- **Do** Zustände stempeln statt löschen: durchgestrichener Chip mit echter Null, Stempel „gehalten" statt verschwundener Zeile.
- **Do** den Fokusring nach dem Grund wählen (Stahl-Tinte auf Gehäuse, Tinte auf Karton) und bei gefüllten Flächen nach außen legen.
- **Do** Anton auf Logo, Schirmtitel und Leerzustands-Überschrift beschränken.
- **Do** neue Icons als Inline-SVG-Symbol mit Strichstärke 1.6, `square`/`miter` und `fill: none` ergänzen.

### Don't:

- **Don't** Eckenradien einführen — nichts im Bedien-UI ist über 0px gerundet, und der Weltvertrag deckelt bei 2px.
- **Don't** weiche Schatten im Inhalt setzen; Unschärfe gehört allein der hängenden Tafel und der Ankunftskarte.
- **Don't** Verläufe verwenden (Maskenblenden der Scroll-Leisten sind kein Farbverlauf).
- **Don't** Lackrot auf etwas legen, das weder Hauptaktion noch laufender Zustand ist, und Bernstein auf etwas, das nicht die Auswahl ist.
- **Don't** eine zweite Animation einführen: der Zufallszug ist der einzige Bewegungsmoment, Tastaturaktionen animieren nie.
- **Don't** Versalien außerhalb von Spaltenköpfen, Klein-Labels und Knopfbeschriftungen verwenden — Zeilentitel und Sätze bleiben gemischt.
- **Don't** die Deck-Liste zu Kacheln machen oder einer Zeile mehr Fläche geben, weil ihr Titel länger ist.
- **Don't** Emoji als Icon oder Schmuck einsetzen, auch nicht die Emoji aus der Kategorie-Registry.
- **Don't** Elemente wegen eines Filters entfernen, wenn ein annullierter Zustand dieselbe Information behält.

## Known Gaps

Zwei bewusst unbezahlte Posten aus der Finish-Review (Verdikt: ship):

1. **Die Fallblatt-Fuge** zwischen zwei Zeilen ist `border-bottom: 1px solid var(--flap-edge)` — die ehrliche Code-Antwort. Eine gerasterte Fugenplatte könnte sie ersetzen, falls Bilderzeugung verfügbar wird; bis dahin bleibt die Haarlinie die kanonische Fuge.
2. **Die Filterleiste erreicht die vertraglichen 52px nicht.** Drei Reihen (Feld/Segment/Reset, Kategorien, Tags) ergeben zusammen ~115px, die Tafelkante sitzt bei 1440 × 900 auf y ≈ 210 statt y ≈ 180. Als dokumentierter Ist-Zustand gültig, nicht als Zielwert.

## Outside This System

Der Folien-Master — beide Deck-Looks (`.style-pro`, `.style-chaos`), alle 12
Layouts, die 8 Vibes, die Diagramm-Palette und die feste 1600 × 900-Bühne, in
`styles.css` ab „PRÄSENTATIONS-SCREEN" und in `game.js` ab „SLIDE-RENDERER" —
ist ein eigenes, älteres System (ein PowerPoint-Master, der als Ganzes skaliert
wird). Es wird gesondert geführt; seine Token gehören nicht hierher, und dieses
Dokument gilt nicht für es.
