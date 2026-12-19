# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Eine Gruppe von Freunden in einem Wohnzimmer, einer Küche oder einer WG — Party-Kontext, nicht Büro. Eine Person ("der Klicker") sitzt am Laptop und sucht in der Auswahl-Oberfläche eine Präsentation aus. Die anderen sehen diese Auswahl ausdrücklich **nicht** mit; erst die fertige Präsentation geht an Beamer oder Fernseher. Der Klicker bedient mit Maus und Tastatur und will in Sekunden entscheiden, nicht recherchieren.

Daraus folgt für die Bedien-Oberfläche: Entscheidungstempo vor Vollständigkeit, Tastatur als vollwertiger Pfad, und die Auswahl darf die Pointe der Präsentation ruhig verraten — sie sieht ja nur eine Person.

## Product Purpose

PowerPointless ist PowerPoint-Karaoke mit fertigen Decks. Der Spieler drückt einen Knopf, bekommt ein absurdes Thema samt kompletter Foliensätze — und muss es seinen Freunden mit ernstem Gesicht vortragen. Erfolg heißt: Zwischen "wir sollten was spielen" und "jemand steht und redet" vergehen unter zehn Sekunden, und niemand musste erklären, wie das Spiel funktioniert.

## Positioning

Die Decks sind echte Folien, kein Prompt und kein Themenzettel: 44 Präsentationen, 429 handgeschriebene Slides, in 12 Folien-Layouts, auf einer festen 16:9-Bühne von 1600 × 900 px, die als Ganzes skaliert wird. Zwei Deck-Looks tragen den Witz auf zwei Arten: **Boardroom** (sieht aus wie ein echtes Quartalsmeeting — Agenda, KPI-Kacheln, Portfolio-Matrix, "Vertraulich" in der Fußzeile; der Witz steckt ausschließlich im Inhalt) und **Brainrot** (Vollbild, Impact-Typo, kein Respekt). Ein Konkurrent mit einem Themen-Generator kann das nicht nachbauen: hier liegt die Arbeit in den Folien selbst.

## Operating Context

Läuft komplett offline durch Öffnen von `index.html` — kein Build, kein Server, kein Framework, kein Paketmanager. Schriften (Anton, Inter) und alle Bilder liegen lokal unter `assets/`.

Ablauf im Spiel: Home → Kategorie wählen → Liste filtern/suchen → Präsentation läuft (Pfeiltasten / Leertaste) → End-Screen → nächstes Opfer. Querweg: "Einfach irgendwas" überspringt die Auswahl ganz.

Entwickler-Werkzeuge gehören zum Projekt und müssen weiter funktionieren: `preview.html` baut die Spiel-DOM unsichtbar nach und ruft `window.PPL.buildSlide(pres, index)` auf — jede Umbenennung von Element-IDs oder eine Änderung an dieser Signatur bricht die Vorschau. `node tools/validate-decks.js` prüft Tags, Kategorien, Pflichtfelder, Bildpfade und Datenmengen pro Layout.

## Capabilities and Constraints

- **Stack ist gesetzt:** Vanilla HTML / CSS / JS, drei Dateien plus `data/`. Kein Build-Schritt, keine externe Abhängigkeit, keine CDN-Last zur Laufzeit. Das ist Produktwahrheit, nicht Bequemlichkeit: das Spiel soll von einem USB-Stick auf einem fremden Laptop starten.
- **Inhalt:** 44 Decks, 452 Slides, 8 feste Kategorien, 33 Tags, 2 Deck-Looks, 12 Slide-Layouts, 8 Vibes (nur Brainrot).
- **Sortierung ist zweistufig:** `categories` (1–2 feste Hauptschubladen pro Deck) und `tags` (beliebig viele, frei kombinierbar). Die Tag-Chips zeigen Live-Trefferzahlen und verschwinden, wenn sie nichts mehr übrig ließen.
- **Nicht im Umbau:** Der komplette Folien-Master — beide Deck-Looks, alle 12 Layouts, die Vibes, die Diagramm-Palette, die 16:9-Bühne. Die Folien sind das Produkt; nur die Oberfläche davor wird ersetzt.
- **Sprache:** Deutsch, durchgehend, inklusive aller Microcopy und Fehlertexte.

## Brand Commitments

- **Name:** PowerPointless.
- **Bindend:** Das Logo-Wortspiel — "Power", "Point" durchgestrichen, "less" betont. Der Gag bleibt, seine Ausführung ist frei.
- **Freigegeben zum Ersetzen:** Alles andere an der alten Oberfläche — Signalrot `#ff3b3b`, Anton in Versalien als UI-Schrift, der dunkle Grund mit den Radial-Gradienten. Der Nutzer hat das ausdrücklich freigegeben.
- **Tonfall:** Trocken, respektlos, nie erklärend. Das Spiel duzt, droht milde und entschuldigt sich nie ("Steh auf.", "Nächstes Opfer", "Niemand klatscht. Aber alle erinnern sich."). Die bestehenden Abschluss-Sprüche und Kategorie-Beschreibungen sind in diesem Ton geschrieben und bleiben inhaltlich erhalten.

## Evidence on Hand

- `data/decks-classic.js` (23 Decks), `data/decks-pro.js` (10), `data/decks-chaos.js` (11) — echte, fertige Inhalte, keine Platzhalter.
- `data/meta.js` — Registry mit 8 Kategorien (je Emoji, Titel, Beschreibung, Farbe) und 33 Tags (je Emoji, Label).
- `assets/flickr/` (80 CC-Bilder), `assets/karaoke/{diet,startup,delfine}/` (Bilder aus PPT-Karaoke-Vorlagen), `assets/fonts/` (Anton, Inter, lokal).
- `CHANGELOG.md` dokumentiert fünf Versionen Produktgeschichte.
- **Nicht vorhanden und nicht zu erfinden:** Nutzerzahlen, Bewertungen, Spielstände, Accounts, Mehrspieler-Backend, Analytics. Das Spiel kennt keine Nutzer und speichert nichts.

## Product Principles

1. **Der Weg zum Knopf ist das Produkt.** Jede Interaktion vor "jemand steht und redet" ist Reibung. Die Oberfläche darf reich sein, aber nie langsam.
2. **Die Folien gewinnen jeden Konflikt.** Die Bedien-Oberfläche ist Vorzimmer, nicht Hauptsache — sie macht sich nicht wichtiger als das, was sie ausliefert.
3. **Zwei Looks, ein Spiel.** Boardroom und Brainrot sind gleichwertige Hälften desselben Witzes; die Oberfläche bevorzugt keine von beiden.
4. **Kein Build, niemals.** Eine Lösung, die einen Paketmanager braucht, ist für dieses Projekt keine Lösung.
5. **Trocken, nicht albern.** Der Humor liegt im Inhalt und im Understatement der Oberfläche, nicht in Ausrufezeichen.
