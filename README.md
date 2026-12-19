# PowerPointless

> Das Browser-Game, bei dem du auf Knopfdruck eine völlig zufällige, absolut sinnlose Präsentation halten musst.

## Was ist das?

PowerPointless ist ein Party-Spiel für den Browser. Ein Mitspieler klickt, bekommt ein absurdes Thema mit fertigen Folien — und muss das Ganze dann ernsthaft (oder eben nicht) seinen Freunden vorstellen.

**44 Präsentationen · 452 Slides · 8 Kategorien · 33 Tags.**

Die Decks gibt es in zwei Sorten:

- 💼 **Boardroom** (15) — sieht aus wie ein echtes Quartalsmeeting. Agenda, KPI-Kacheln, Diagramme, Portfolio-Matrix, Fußzeile mit "Vertraulich". Der Witz steckt im Inhalt, nicht im Layout. *("Incident Report: Ich habe auf ‚Allen antworten' geklickt", "Obduktionsbericht: Die Gruppe ‚Mallorca 2019 🌴'", "Risikoanalyse: Nachricht an den Ex um 02:41 Uhr")*
- 🤡 **Brainrot** (29) — Vollbild, Impact-Typo, kein Respekt. *("Die vier Sekunden, in denen ich ‚Du auch!' zum Kellner gesagt habe", "Die Sprachnachricht von 01:12 Uhr, gelöscht um 01:13 Uhr", "Mückenjagd um 3 Uhr nachts")*

## Die Tafel

Die Auswahl ist eine **Abfahrtstafel**, keine Kachelgalerie: eine Zeile pro Präsentation, alle im selben Maßstab, alles Gezählte in Tabellenziffern. 44 Decks werden dadurch vergleichbar statt dekorativ.

- Spalten **Nr / Folien / Thema / Kategorie / Klasse**; die Folienzahl steht als Zahl *und* als gezeichnetes Maß, damit man 5 gegen 16 Folien sieht, ohne zu lesen
- Filter annullieren, statt zu löschen: ein Tag ohne Treffer verschwindet nicht, er wird durchgestrichen und zeigt seine echte Null
- Jede Schaltfläche trägt ihre Live-Trefferzahl — Kategorien, Klassen, Tags
- Die Tag-Leiste zeigt eine Zeile; der Schalter rechts (`+13`) klappt die restlichen auf
- ✨ **Neu** markiert die zuletzt dazugekommenen Decks — ein Klick zeigt nur die
- Ein in dieser Sitzung schon gehaltenes Deck bekommt einen Stempel
- **Zufall ziehen** klappert durch die gefilterte Tafel wie ein Fallblattanzeiger und bleibt auf einer Zeile stehen. Ein Tastendruck überspringt das; unter `prefers-reduced-motion` entfällt es ganz

### Tastatur

Alles geht ohne Maus.

| Taste | Wirkung |
|---|---|
| `↑` `↓` | Zeile wählen |
| `↵` / `␣` | Präsentation halten |
| `R` | Zufall ziehen |
| `/` oder einfach lostippen | Suche |
| `0`–`9` | Tafelnummer anspringen |
| `Pos1` `Ende` `Bild↑` `Bild↓` | Springen |
| `Esc` | Suche leeren → Filter zurücksetzen |

In der laufenden Präsentation: `→` `␣` `↵` weiter, `←` zurück, `F` Vollbild, `Esc` zurück zur Tafel.

Kategorie- und Tag-Leiste sind je **ein** Tabstopp; innen bewegt man sich mit den Pfeiltasten. Zwischen Suchfeld und Liste liegen acht Stopps, nicht sechsundvierzig.

## Die Folien

- Feste **16:9-Bühne (1600 × 900)**, die als Ganzes skaliert wird — echte Folien-Proportionen statt Website-Gezappel
- **12 Slide-Layouts**: Cover, Agenda, Bullets, KPI-Kacheln, Diagramm (Balken / Säulen / Kreis / Linie), Gegenüberstellung, Timeline, Tabelle, 2×2-Matrix, Zitat, Abschnittsfolie, Meme
- Diagramm-Farben nach geprüfter, farbfehlsichtigkeits-tauglicher Palette, immer mit direkten Wertelabels
- 8 visuelle Vibes für die Brainrot-Decks (fire, vapor, toxic, cyber, noir, sun, void, paper)
- Die Bedienung liegt in eigenen Bändern über und unter der Bühne — nie über der Folie

## Wie spielt man?

1. Öffne `index.html` im Browser
2. Filtern — oder direkt **Zufall ziehen**
3. Steh auf
4. Halte die Präsentation. Mit Überzeugung. Egal was da steht.
5. Die Mitspieler bewerten / lachen / weinen

## Projektstruktur

```
index.html             Drei Schirme: Tafel, Präsentation, Ankunft
styles.css             Bedien-UI + kompletter Folien-Master
game.js                Filterlogik, Tastatur, Renderer für alle 12 Layouts
data/meta.js           Kategorien, Tags, Styles  (Registry)
data/decks-classic.js  12 Klassiker (Brainrot)
data/decks-pro.js      10 Boardroom-Decks
data/decks-chaos.js    10 Brainrot-Decks
data/decks-sharp.js    12 Decks mit konkreter Szene statt allgemeinem Thema
preview.html           Dev-Tool: alle Folien als Kontaktbogen
tools/validate-decks.js  Dev-Tool: prüft Tags, Layouts, Bildpfade
PRODUCT.md             Produktwahrheit: Nutzer, Zweck, Grenzen
DESIGN.md              Visuelles System der Bedienoberfläche
```

## Eigene Präsentation hinzufügen

In eine `data/decks-*.js` ein Objekt einhängen:

```js
{
  title: "...",
  emoji: "🎯",
  categories: ["alltag"],          // 1–2 feste Kategorien aus data/meta.js
  tags: ["cringe", "essen"],       // mind. 3 Tags aus data/meta.js
  style: "pro",                    // "pro" (Boardroom) oder "chaos" (Brainrot)
  accent: "#2a78d6",               // nur pro: Akzentfarbe des Decks
  brand: { org: "...", footer: "..." },  // nur pro: Fußzeile
  slides: [ { type: "title", heading: "...", subtitle: "..." } ],
}
```

Danach `node tools/validate-decks.js` — das meckert über unbekannte Tags, kaputte Bildpfade, fehlende Felder und überfüllte Tabellen. Layout anschauen mit `preview.html?deck=<index>`.

**Was ein gutes Deck ausmacht:** eine konkrete Szene mit Uhrzeit, Betrag oder Anzahl, kein allgemeines Thema. "Mein Drucker hasst mich" ist eine Prämisse. "Incident Report: Ich habe auf ‚Allen antworten' geklickt" ist eine Situation, die jemand erlebt hat.

## Tech

Vanilla HTML / CSS / JS. Kein Framework, kein Build, kein Drama. Schriften (Anton, Inter) und Bilder liegen lokal — läuft offline, auch vom USB-Stick auf einem fremden Laptop.

## Branches

- `main` — stable
- `dev` — work in progress

## License

Mach was du willst. Aber wenn du Tachanka disst, sind wir hier fertig.
