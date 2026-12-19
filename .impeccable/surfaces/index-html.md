---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","game.js"]
---

## Scope

Das komplette Bedien-UI vor und um die Präsentation: Home, Kategorie-Auswahl, Deck-Liste mit Suche/Stil-Umschalter/Tag-Filter, das Navigations-Overlay über den laufenden Folien, und der End-Screen. Dateien: `index.html`, der Menü-Teil von `styles.css`, der UI-Teil von `game.js`.

**Ausdrücklich nicht im Scope:** der Folien-Master. Beide Deck-Looks (Boardroom, Brainrot), alle 12 Slide-Layouts, die 8 Vibes, die Diagramm-Palette und die 1600 × 900-Bühne bleiben Zeichen für Zeichen, wie sie sind. `window.PPL.buildSlide(pres, index)` behält seine Signatur, damit `preview.html` weiter läuft.

## Mode

Operate. Der Besucher erledigt eine Aufgabe: aus 44 Decks in Sekunden eines wählen und starten.

## Audience and job

Eine Person am Laptop, Maus und Tastatur, Freunde warten im Raum und sehen diesen Bildschirm **nicht** mit. Ihre Aufgabe: scannen, filtern, entscheiden, starten. Nicht stöbern, nicht lesen, nicht vergleichen wollen — entscheiden.

## Proof

44 Decks, 429 Folien, 8 Kategorien, 32 Tags, 2 Deck-Klassen, alles real in `data/`. Keine erfundenen Zahlen, keine Nutzerzahlen, keine Bewertungen — das Spiel kennt keine Nutzer und speichert nichts.

## Constraints

Vanilla HTML/CSS/JS, kein Build, keine Laufzeit-Abhängigkeit, komplett offline. Nur die lokal vorliegenden Schriften Anton und Inter. Deutsch durchgehend. Das Logo-Wortspiel (Power / durchgestrichenes Point / less) ist bindend.

## Direction contract

**THESIS:** Die Deck-Liste ist eine Abfahrtstafel, keine Galerie. 44 Präsentationen stehen als gleichwertige Zeilen untereinander wie Züge am Hauptbahnhof — eine pro Zeile, mit Nummer, Dauer, Ziel, Kategorie und Klasse, in Tabellenziffern auf einem Raster, das man sieht. Sie verweigert das Kachelraster aus Deck-Karten mit Emoji-Kachel, Badge und weichem Schatten, das diese Kategorie immer baut und das gerade dasteht: Kacheln machen 44 Optionen unvergleichbar, Zeilen machen sie vergleichbar.

**OWN-WORLD:** Lackiertes Stahlgehäuse `#24282a` als Rahmen und Kopfband, darin die Tafel selbst als Knochenkarton `#e9e4d7` mit Tinte `#17191a` — eine helle Datenfläche in einem dunklen Gehäuse, nicht ein dunkles UI mit Akzent. Lackrot `#c0291d` trägt genau eine Sache: die Hauptaktion und den laufenden Zustand. Bernstein `#e8a020` ist die Lampe: markiert die ausgewählte Zeile und sonst nichts. Blattkante `#cfc9ba` als Haarlinie zwischen den Zeilen, Grauoliv `#6a6557` für Spaltenköpfe und Nebenzahlen. Anton nur für Logo, Schirmtitel und den großen Zähler; Inter 400/600/800 mit `font-variant-numeric: tabular-nums` für alles Gezählte. Spaltenköpfe in gesperrten Versalien, 10 px, sonst nichts in Versalien. Keine runden Ecken über 2 px, keine weichen Schatten im Inhalt, kein Verlauf.

**STORY:** Der Klicker landet auf einer Tafel, auf der schon etwas steht — keine leere Startseite, die erst einen Knopf anbietet. Er sieht sofort, wie viel es gibt und wie es sortiert ist, filtert mit Tastatur oder Maus auf ein Dutzend Zeilen herunter, und startet entweder gezielt eine Zeile oder lässt die Tafel per Zufallszug eine auswürfeln. Dann steht er auf.

**FIRST VIEWPORT:** Oben ein 64 px hohes Gehäuseband: links das Logo in Anton, rechts die vier echten Summen (44 Präsentationen · 429 Folien · 8 Kategorien · 32 Tags) als Tabellenziffern über gesperrten Kleinlabels. Darunter eine 52 px hohe Filterleiste auf Gehäusegrund: Suchfeld links, Kategorie-Auswahl, Klassen-Umschalter Alle / Boardroom / Brainrot mit Trefferzahlen, dann die Tag-Chips mit Live-Zahlen, waagerecht scrollend. Der gesamte Rest der Höhe gehört der Tafel: oben eine dunkle Tafelkante mit dem Filter-Stand links und der lackroten Hauptaktion „Zufall ziehen" rechts, darunter die Zeilen mit den Spalten Nr / Dauer / Thema / Kategorie / Klasse, unten ein Statusband mit Trefferzahl, Folienzahl, aktiven Filtern und den Tastenkürzeln. Die Hauptaktion sitzt rechts oben in der Tafelkante, die Zeilen beginnen direkt darunter — ohne Zwischenüberschrift.

**FORM:** Fallblattanzeiger (Solari-Abfahrtstafel am Hauptbahnhof), Platz 5 meiner nach Resonanz geordneten Kandidatenliste, vom Nutzer auf der Entscheidungsseite bestätigt. seed:8d51d8ba7745d961

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

### Raises (jede von der Hand, die sie verloren hat)

- **Von Rasterspezimen (Crouwel):** Ein einziges deklariertes, sichtbares Raster trägt alles. Spaltenbreiten, Zeilenhöhe und Grundlinie sind Token, Haarlinien zeigen sie, nichts in der Oberfläche sitzt daneben.
- **Von Tanzpartitur (Labanotation):** Die Länge eines Decks wird gezeichnet, nicht nur beziffert. Jede Zeile trägt ihre Folienzahl zusätzlich als proportionalen Balken, damit 5 Folien gegen 16 ohne Lesen sichtbar sind.
- **Von Pflanzenfolio:** Jede Deck-Zeile hat exakt denselben Maßstab und Grund. Kein Deck bekommt mehr Fläche, weil sein Titel länger ist oder es gerade passt.
- **Von Ticketmappe:** Zustände werden gestempelt, nicht gelöscht. Ein Tag-Chip mit null Treffern verschwindet nicht mehr, er wird durchgestrichen und zeigt seine echte Null. Ein in dieser Sitzung schon gehaltenes Deck bekommt einen Stempel statt zu verschwinden.
- **Von Datenfeld (Ikeda):** Volle Datendichte. Alle echten Zahlen stehen sichtbar auf der Tafel — Kategorien-, Tag-, Treffer- und Folienzahlen — klein, tabellarisch, ohne Polster-Feigheit.
- **Von Hochkant-Feed:** Null Latenz zwischen Entscheidung und Inhalt. Enter auf einer Zeile startet sofort, der Zufallszug zeigt nie einen Lade- oder Leerzustand, und die Bildmitte gehört dem Inhalt — Bedienelemente leben an den Rändern.

### Signature move

Genau einer: Beim Zufallszug klappern die Zeilen der Tafel wie Fallblätter durch die gefilterte Auswahl und kommen auf einer Zeile zum Stehen. Nirgendwo sonst klappt etwas. Unter `prefers-reduced-motion` entfällt das Klappern und das Ergebnis steht sofort.

### Motion-Grammatik

Tastatur-ausgelöste Aktionen animieren nie — das Weiterblättern der Folien passiert hunderte Male und bekommt keine Übergangsanimation. Nur Zustandswechsel, die der Nutzer selten sieht, dürfen Bewegung tragen: der Zufallszug, das Öffnen eines Schirms, der End-Screen. Eigene Kurven statt CSS-Vorgaben, Austritte schneller als Eintritte, nur `transform` und `opacity`, Hover nur hinter `(hover: hover) and (pointer: fine)`.

## Open decisions

Keine. Nutzungsszene, Markenbindung und Fehlersuche sind beantwortet; die Richtung ist auf der Entscheidungsseite bestätigt.
