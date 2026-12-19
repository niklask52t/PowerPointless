# Changelog

Alle nennenswerten Änderungen an PowerPointless landen hier.

## [0.6.1] — 2026-12-19

### Aufgeräumt: unbenutzte Bilder entfernt

- **51 Bilder gelöscht (~36 MB)**, die nach dem Deck-Austausch in 0.6.0 keine Folie mehr benutzt hat. Der Projektordner (z. B. für den USB-Stick) schrumpft damit von 44 auf knapp 8 MB; in der Git-Historie bleiben die Dateien erhalten
  - `assets/karaoke/` komplett (28 Bilder aus den PPT-Karaoke-Vorlagen der entfernten Decks Ernährung, Start-up und Delfine, darunter ein einzelnes 16-MB-PNG)
  - 23 Bilder aus `assets/flickr/` der entfernten Decks (Tauben, Socken, Ketchup, Kühlschrank, Montag, Bundeskanzler, Lebenslauf, Drohnen …)
- `assets/flickr/` enthält jetzt nur noch die 57 Bilder, auf die eine Folie zeigt
- `PRODUCT.md`: Deck-Zahlen pro Datei und Asset-Liste auf den aktuellen Stand gebracht

## [0.6.0] — 2026-12-19

### Die Bedienoberfläche ist jetzt eine Abfahrtstafel

**Auswahl**

- Die drei Schirme Home, Kategorien und Liste sind zu **einer Tafel** verschmolzen. Man landet nicht mehr auf einer leeren Startseite mit einem Knopf, sondern direkt auf der Auswahl — Filter und Ergebnis in einem Bild, kein Hin und Her
- Aus dem Kachelraster wird eine **Tabelle**: eine Zeile je Präsentation, Spalten Nr / Folien / Thema / Kategorie / Klasse, alle Zeilen im selben Maßstab. 44 Decks sind damit vergleichbar statt dekorativ
- Die Folienzahl steht zusätzlich als **gezeichnetes Maß**, damit man 5 gegen 16 Folien sieht, ohne zu lesen
- Jede Schaltfläche trägt ihre **Live-Trefferzahl** — Kategorien, Klassen und Tags, auf einen Blick
- **Filter annullieren statt löschen**: ein Tag ohne Treffer verschwindet nicht mehr, er wird durchgestrichen und zeigt seine echte Null. Die Leiste springt dadurch nicht mehr unter dem Mauszeiger weg
- Ein in dieser Sitzung schon gehaltenes Deck bekommt einen **Stempel**
- Die Tag-Leiste läuft in einer Zeile; ein Schalter am rechten Ende sagt, wie viele Tags gerade nicht zu sehen sind, und klappt sie auf
- Neuer Marker-Tag ✨ **Neu** — ein Klick zeigt nur die zuletzt dazugekommenen Decks
- **Zufall ziehen** klappert durch die gefilterte Tafel wie ein Fallblattanzeiger und bleibt auf einer Zeile stehen. Ein Tastendruck überspringt das; unter `prefers-reduced-motion` entfällt es

**Tastatur**

- Das Spiel ist vollständig ohne Maus bedienbar: `↑` `↓` wählen, `↵` / `␣` halten, `R` Zufall, `/` oder einfach lostippen für die Suche, `0`–`9` springt auf eine Tafelnummer, `Esc` räumt Suche und Filter ab
- Kategorie- und Tag-Leiste sind je **ein** Tabstopp mit Pfeilnavigation innen — zwischen Suchfeld und Liste liegen acht Stopps statt sechsundvierzig
- In der Präsentation: `F` schaltet Vollbild

**Präsentation**

- Die Bedienung liegt jetzt in **eigenen Bändern** über und unter der Bühne. Vorher lagen Verlaufsschleier, Zähler und Fortschrittsbalken über der Folie und verdeckten Titelband und Fußzeile
- Der Folienwechsel animiert nicht mehr. Er passiert per Tastendruck, hunderte Male pro Runde — jede Animation darauf macht das Spiel langsamer, nicht schöner

**Inhalt**

- **12 neue Präsentationen** mit konkreter Szene statt allgemeinem Thema: Incident Report über "Allen antworten", Obduktion eines toten Gruppenchats, Mitgliedschafts-Audit über 14 Monate Fitnessstudio mit 6 Besuchen, Rechenschaftsbericht über 340 € in einer Nacht, Lagebericht über einen Suchverlauf um 23:47 Uhr, die vier Sekunden nach "Guten Appetit", das Klassentreffen, die ungesehene Serie, die gelöschte Sprachnachricht, die namenlose Nachbarin, der vergessene Geburtstag, die Selbstanzeige wegen Unpünktlichkeit
- **12 abgedroschene Decks entfernt** — Tauben als Drohnen, Socken in der Waschmaschine, Ketchup auf Spaghetti, Streit mit dem Kühlschrank, Montage abschaffen, Bundeskanzler in 7 Schritten, Lebenslauf als Heldenepos, Drohnen als wahre Helden, der TED-Talk über Ernährung, der Start-up-Pitch, die Delfine und IKEA als Metapher
- Unterm Strich: weiterhin 44 Decks, aber 452 statt 429 Slides, und das Verhältnis Boardroom zu Brainrot geht von 10:34 auf 15:29

**Gefundene und behobene Fehler**

- Beim Ausblenden einer Spalte auf schmalen Schirmen rutschten alle folgenden Zellen eine Spalte nach links — der Deck-Titel landete in einer 0px-Spalte und war unsichtbar
- Die Spaltenüberschrift hieß "Dauer", zählte aber Folien
- Der erste Buchstabe ging verloren, wenn man auf der Liste lostippte, um zu suchen
- Zurück zur Liste zerstörte genau das Element, das gerade den Fokus bekommen hatte
- "Nächstes Opfer" ließ den Zufallszug unsichtbar laufen — das Spiel wirkte 1,4 Sekunden eingefroren
- Enter und Leertaste feuerten doppelt, wenn eine Schaltfläche den Fokus hatte; auf dem Folien- und Ankunftsschirm war die Bedienung dadurch per Tastatur gar nicht erreichbar
- Der "gehalten"-Stempel kam schon beim Öffnen statt nach der letzten Folie
- Die Live-Zahlen in der Filterleiste standen bei 2,7:1 Kontrast und waren praktisch unlesbar
- Der Fokusring war auf hellen Flächen unsichtbar
- Die Trefferzahl wurde Vorleseprogrammen bei jedem Tastendruck komplett neu vorgelesen
- `aria-activedescendant` zeigte bei leerer Tafel weiter auf eine gelöschte Zeile
- Der Zufallszug konnte sich in einer Endlosschleife verfangen, wenn mehrere Decks denselben Titel trugen
- Der Vollbild-Knopf hieß in beide Richtungen "Vollbild"

**Technik**

- `PRODUCT.md` (Produktwahrheit) und `DESIGN.md` (visuelles System) ergänzt
- Neues Deck-Pack `data/decks-sharp.js`, in Spiel, Vorschau und Validator verdrahtet
- Ein einziges deklariertes Raster trägt Tafelkopf und Zeilen; jede Zelle hat ihre Spalte fest zugewiesen
- Alle Symbole sind gezeichnete SVGs in einer Strichstärke statt Emoji

## [0.5.0] — 2026-12-19

### Doppelt so viele Decks, echtes Folien-Layout, Tag-System

**Inhalt**

- **21 neue Präsentationen** (44 statt 23, 429 Slides insgesamt), davon:
  - 10 Decks im neuen **Boardroom-Look** — Quartalsberichte über Dinge, die keine Quartalsberichte verdienen: Q4-Review der Beziehung, Finanzbericht des leeren Kontos, Prozessaudit der WG-Spülmaschine, Schlaf-Audit, Kundenzufriedenheitsanalyse Mutter, Döner-Index, Risikoanalyse der Ex-Nachricht um 02:41, R6-Jahresbericht an die Aktionäre, Machbarkeitsstudie Frühaufstehen
  - 11 neue **Brainrot-Decks** — Drucker-Verschwörung, Mückenjagd, Fitnessstudio-Hierarchie, Bahn als spirituelle Erfahrung, Treppenhaus-Grüß-Protokoll, Sprachnachrichten, Kellergang, Supermarkt um 21:50, Gaming-Stuhl, IKEA, Gruppenarbeit
- Decks sind spürbar länger: Ø 9,8 Slides statt 7,8

**Sortierung**

- **8 Kategorien** statt 4 — neu: 💼 Business & Bullshit, 🔬 Pseudo-Wissenschaft, 📱 Internet & Online, 🏛️ Gesellschaft & Politik. Jedes Deck hängt an 1–2 festen Kategorien
- **32 Tags** als zweite, freie Ebene (Cringe, Eskalation, Fake-Deep, Selbstzerstörung, Statistik, Alkohol, Rainbow Six …) — beliebig kombinierbar, Chips zeigen die Live-Trefferzahl und verschwinden, wenn sie nichts mehr übrig lassen
- Volltextsuche über Titel, Tags und Kategorien; Stil-Umschalter Alle / 💼 Boardroom / 🤡 Brainrot; "Zufällig" respektiert die aktive Filterung

**Folien sehen jetzt aus wie Folien**

- Feste **16:9-Bühne (1600 × 900 px)**, die als Ganzes skaliert wird — Proportionen, Raster und Schriftgrößen stimmen auf jedem Bildschirm, statt sich wie eine Webseite zu verbiegen
- Randlose Titelbänder, durchgehende Fußzeilen-Bänder mit Organisation, Vertraulichkeitsfloskel und Seitenzahl im Akzentfeld
- **9 neue Layouts**: Agenda, KPI-Kacheln, Diagramm (Balken / Säulen / Kreis / Linie), Gegenüberstellung, Timeline (waagerecht im Boardroom, senkrecht im Brainrot), Tabelle, 2×2-Portfolio-Matrix, Zitat, Abschnittsfolie
- Jedes Layout füllt die Folie aus, statt Text in die Mitte zu legen
- Diagramme nutzen eine auf Farbfehlsichtigkeit geprüfte Palette und beschriften jeden Wert direkt

**Bilder**

- Alle 80 Bild-Assets geprüft: 14 davon waren LoremFlickr-Platzhalter mit knallrotem Rahmen und briefmarkengroßem Foto in der Mitte — automatisch freigestellt
- Hintergrundbilder laufen jetzt randlos über die ganze Folie (`cover` statt `contain`)

**Technik**

- `presentations.js` aufgeteilt in `data/meta.js` (Registry) + drei Deck-Packs
- `preview.html` — zeigt alle Folien als Kontaktbogen zum Layout-Prüfen
- `tools/validate-decks.js` — prüft Tags, Kategorien, Pflichtfelder, Bildpfade und Datenmengen pro Layout
- Fortschrittsbalken, Deck-Angabe auf dem Endscreen, mehr Abschlusssprüche

## [0.4.1] — 2026-05-06

### Umbau, bessere Bilder, 100 % offline

*Nachgetragen: Diese Änderungen waren schon auf `main`, standen aber noch nicht im Changelog.*

- **Zufall als Button statt Kategorie**: 🎲 Komplett Random ist keine Kategorie mehr, stattdessen zwei große Buttons im Kategorie-Screen — Zufall und Alle anzeigen
- **Caveira-Präsi komplett ersetzt**: jetzt "Caveira-Mains — psychologisches Profil" (10 Slides)
- Abschluss-Title-Slides für Sledge, Tachanka, R6-Toiletten, Rage-Quit, Mira, Att-vs-Def, Drohnen, Ash und Mama
- Hintergrundbilder werden nicht mehr aufgezoomt (`contain` statt `cover`)
- Meme-Slides ohne Bild zeigen ein riesiges Emoji als Visual
- End-Screen: Button "zurück zur letzten Slide", `←` funktioniert dort jetzt
- Passendere Hintergrundbilder für 16 Meme-Slides, bei denen das Bild bisher zufällig wirkte
- Werbe- und Markenbilder (Logos, Wasserzeichen) aus den Karaoke-Decks entfernt und durch saubere Bilder ersetzt
- **100 % offline**: alle 80 LoremFlickr-Bilder liegen lokal unter `assets/flickr/`, die Schriften Anton und Inter unter `assets/fonts/` statt bei Google Fonts — keine externe URL mehr

## [0.4.0] — 2026-05-06

### Präsentations-Liste + Lesbarkeits-Fix

- **Neuer Screen: Präsentations-Liste** zwischen Kategorie-Auswahl und Slides
  - Pro Kategorie wird jetzt eine Liste aller Präsentationen angezeigt
  - Großer "🎲 Zufällige aus dieser Kategorie"-Button bleibt für die Random-Variante
  - Jede Präsentation als kompakte Karte mit Emoji, Titel und Slide-Count
- **Esc** und **× im Slide** gehen jetzt zur Präsentations-Liste statt zur Kategorie-Auswahl
- End-Screen hat jetzt 3 Optionen: Nächstes Opfer (random) / andere Präsentation wählen / andere Kategorie
- **Lesbarkeit verbessert** — Text ist jetzt auf jedem Background sauber lesbar:
  - Vibe-Overlays alle deutlich dunkler (alpha 0.78–0.92 statt 0.35–0.85)
  - Bullet-Slides bekommen einen halbtransparenten dunklen Backdrop mit Blur als Card unter dem Text
  - Stärkere `text-shadow` auf Headings, Bullets und Subtitles
  - Meme-Slides bleiben absichtlich heller (Image dominiert, weil der Caption-Text eh dicke schwarze Outline hat)

## [0.3.1] — 2026-05-06

### Karaoke-Kategorie entfernt — alles ist Karaoke

- Die Kategorie **🎤 PowerPoint Karaoke** wurde wieder entfernt: Das ganze Game IST schon PowerPoint Karaoke, eine eigene Sub-Kategorie ergibt keinen Sinn
- Die 3 importierten Decks wurden in passende bestehende Kategorien umgehängt:
  - **Ernährung & Gesundheit** → Alltag + Therapie-Slot
  - **Dein nächstes Start-up** → Alltag + Therapie-Slot
  - **Die Welt der Delfine** → Alltag + Verschwörung
- Bilder bleiben unter `assets/karaoke/{diet,startup,delfine}/` (Pfad behalten, weil Inhalte aus PPT-Karaoke-Vorlagen kommen)

## [0.3.0] — 2026-05-06

### PowerPoint Karaoke Decks importiert

- 3 neue Präsentationen mit ~9 Slides je Deck:
  - **Ernährung & Gesundheit** — TED-Talk-Style-Vorlesung über Diäten, Avocados und Schuldgefühle
  - **Dein nächstes Start-up** — Ein Pitch ohne Substanz mit allen Buzzwords (TAM, Pivot, Synergie)
  - **Die Welt der Delfine** — Ozeanische Tiefenanalyse, vorgetragen von einer Person ohne Meereskontakt
- Bilder aus den Originalvorlagen unter `assets/karaoke/{diet,startup,delfine}/` als Slide-Hintergründe
- Alle Bullet-Texte und Meme-Captions sind 100% selbstgeschrieben im Game-Stil

## [0.2.0] — 2026-05-06

### Major Visual Overhaul

- **Kategorien-Auswahl** als eigener Screen mit 5 Kategorien:
  - 🎲 Komplett Random
  - 🎮 Gaming & R6
  - 🤡 Alltagswahnsinn
  - 🛋️ Therapie-Slot
  - 👁️ Verschwörung
- **Vollbild-Präsentationen** — jede Slide nimmt das ganze Viewport ein
- **3 Slide-Layouts**: `title` (Cover), `bullets` (Content), `meme` (Klassisches Top/Bottom-Meme mit Impact-Style-Typografie)
- **8 Vibes** als CSS-Themen: fire, vapor, toxic, cyber, noir, sun, void, paper — jede Slide kann einen eigenen Vibe haben
- **Echte Bilder aus dem Internet** via LoremFlickr (CC-Bilder von Flickr) als Slide-Hintergründe — topisch wo's passt
- **Anton-Font** als Display-Schrift für maximale Meme-Energie
- **Floating Title-Slide-Emoji**, Bullet-Slide mit großem Seiten-Emoji, Meme-Slides mit klassischer weiß-mit-schwarzem-Stroke-Optik
- Über 120 Slides quer durch alle 20 Präsentationen, mit zusätzlichen Meme- und Title-Slides für visuelle Vielfalt
- Navigations-Overlay mit transparenter Topbar/Footer, blendet sich nicht in den Content ein

### Tech

- Schema-Update in `presentations.js`: `categories[]`, `vibe`, `slides[].type`, `slides[].emoji`, `slides[].bg`, `slides[].meme`
- Renderer in `game.js` schaltet pro Slide zwischen Layouts
- Kategorienscreen wird dynamisch aus `CATEGORIES` + Counts gebaut
- Esc → zurück zur Kategorie-Auswahl statt zur Home-Screen

## [0.1.0] — 2026-05-06

### Initial Release

- Browser-basiertes Präsentationsspiel — keine Installation, einfach `index.html` öffnen
- 20 absurde Präsentationen mit jeweils 4–5 Slides
  - 10 Themen aus dem Alltagswahnsinn (Tauben-Drohnen, Sockenquantenphysik, Klograffiti, etc.)
  - 10 Gaming / Rainbow Six Siege Themen (Sledge-Rush, Tachanka-Lobgesang, Mira-Klimawandel, R6-Toiletten-Ranking, etc.)
- Tastatursteuerung: ← / → / Leertaste / Enter / Esc
- Title-Slide + Content-Slides + Outro-Screen mit zufälligem End-Spruch
- Vermeidet die zuletzt gezeigte Präsentation, damit nicht zweimal hintereinander dasselbe kommt
- Pures Vanilla HTML / CSS / JS — kein Build, kein Framework
