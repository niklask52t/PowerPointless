// PowerPointless — Deck-Pack: "Scharf"
//
// Entstanden aus einer Kritik: die alten Themen waren zu naheliegend.
// Regel für dieses Pack: jedes Deck hat eine konkrete Szene mit Uhrzeit,
// Betrag oder Anzahl — kein allgemeines Thema. Und es soll beim Vortragen
// ein bisschen wehtun.
//
// Layouts: title / agenda / bullets / stats / chart / compare / timeline /
//          table / matrix / quote / bigtext / meme
// Kategorien + Tags siehe data/meta.js

const DECKS_SHARP = [

  // ============================================================
  // 1 — Incident Report: "Allen antworten"
  // ============================================================
  {
    title: "Incident Report: Ich habe auf „Allen antworten“ geklickt",
    emoji: "📧",
    categories: ["business", "therapie"],
    tags: ["neu", "arbeit", "cringe", "eskalation", "technik", "selbstzerstoerung"],
    style: "pro",
    accent: "#2a78d6",
    brand: { org: "Interne Revision", footer: "Vertraulich · Verteiler: 1.240 Personen" },
    slides: [
      {
        type: "title",
        kicker: "Störungsbericht INC-2026-0417",
        heading: "Incident Report: „Allen antworten“",
        subtitle: "Klassifizierung: Schwerwiegend · Betroffene: das gesamte Unternehmen · Dauer: anhaltend",
        emoji: "📧",
      },
      {
        type: "agenda",
        heading: "Agenda",
        items: [
          "Was passiert ist",
          "Zeitlicher Ablauf der ersten 90 Sekunden",
          "Reichweite und Streuverlust",
          "Reaktionen nach Abteilung",
          "Warum „Nachricht zurückrufen“ nicht half",
          "Maßnahmen und Konsequenzen",
        ],
      },
      {
        type: "stats",
        heading: "Kennzahlen des Vorfalls",
        stats: [
          { value: "1.240", label: "Empfänger", note: "beabsichtigt: 1" },
          { value: "4 Sek.", label: "bis zur Erkenntnis", note: "Rückrufversuch: Sek. 9" },
          { value: "0", label: "erfolgreiche Rückrufe", note: "Outlook meldete Erfolg. Outlook log." },
        ],
        note: "Der Inhalt der Nachricht ist in Anlage B dokumentiert und wird hier nicht wiederholt.",
      },
      {
        type: "timeline",
        heading: "Ablauf der ersten 90 Sekunden",
        steps: [
          { when: "0 Sek.", title: "Senden", text: "Die Maus war schneller als das Gewissen." },
          { when: "4 Sek.", title: "Erkenntnis", text: "Das Wort „Allen“ im Verlauf wird gelesen. Der Raum wird still." },
          { when: "9 Sek.", title: "Rückruf", text: "Rechtsklick, „Nachricht zurückrufen“, Hoffnung." },
          { when: "22 Sek.", title: "Erstes Lachen", text: "Zwei Reihen weiter. Nicht meine Abteilung." },
          { when: "47 Sek.", title: "Erste Antwort an alle", text: "„Ich glaube, das war nicht für uns bestimmt.“ An alle." },
          { when: "90 Sek.", title: "Lawine", text: "Elf Personen antworten allen, um zu bitten, nicht allen zu antworten." },
        ],
      },
      {
        type: "chart",
        heading: "Antworten pro Minute nach Vorfall",
        chart: {
          kind: "line",
          unit: " Mails",
          source: "Postfach, manuell gezählt, bis die Zählung sinnlos wurde",
          data: [
            { label: "Min. 1", value: 11 },
            { label: "Min. 2", value: 38 },
            { label: "Min. 5", value: 96 },
            { label: "Min. 15", value: 142 },
            { label: "Min. 60", value: 23 },
            { label: "Tag 2", value: 4 },
          ],
        },
        note: "Der Rückgang nach Minute 15 ist kein Abklingen, sondern eine Mail der IT-Leitung.",
      },
      {
        type: "table",
        heading: "Reaktionen nach Abteilung",
        table: {
          columns: ["Abteilung", "Erste Reaktion", "Haltung heute"],
          rows: [
            ["Vertrieb", "Lachender Daumen", "erzählt es Neukunden"],
            ["Buchhaltung", "keine", "keine"],
            ["IT", "„Bitte nicht allen antworten“", "an alle gesendet"],
            ["Geschäftsführung", "Lesebestätigung", "unklar, aber gelesen"],
            ["Mein Team", "Blickkontakt vermieden", "vermeidet weiterhin"],
          ],
        },
      },
      {
        type: "compare",
        heading: "Was ich sagen wollte / Was ankam",
        compare: {
          left: {
            title: "Gedacht als",
            items: [
              "Eine kurze Rückfrage an eine Person",
              "Ein kollegialer Seitenhieb",
              "Nicht zur Veröffentlichung bestimmt",
              "Innerhalb von Sekunden vergessen",
            ],
          },
          right: {
            title: "Angekommen als",
            items: [
              "Eine Positionsbestimmung vor 1.240 Zeugen",
              "Eine Charakterstudie meiner Person",
              "Ein Screenshot in mindestens vier Chats",
              "Ein Running Gag mit Jahresbestand",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Der Rückruf einer Nachricht ist nur möglich, wenn sie noch nicht gelesen wurde.",
        author: "Hilfeseite, gelesen um 09:14 Uhr, zu spät",
      },
      {
        type: "stats",
        heading: "Schadensbilanz",
        stats: [
          { value: "0 €", label: "Materieller Schaden", note: "wäre mir lieber gewesen" },
          { value: "1", label: "Ruf", note: "Status: neu kalibriert" },
          { value: "14 Mon.", label: "Erwartete Halbwertszeit", note: "Schätzung der Kollegin aus Reihe 3" },
        ],
      },
      {
        type: "bullets",
        heading: "Maßnahmen",
        bullets: [
          "Senden-Verzögerung auf 30 Sekunden gesetzt. Reicht nicht, hilft aber beim Schlafen.",
          "Interne Regel: keine Meinungen vor dem zweiten Kaffee.",
          "Der Verteiler „Alle“ wurde nicht entfernt. Ich wurde entfernt.",
          "Kein Schuldeingeständnis. Dieser Bericht ist eins.",
        ],
        emoji: "🧯",
      },
      {
        type: "bigtext",
        text: "Ich arbeite immer noch hier.",
        note: "Das ist das Beeindruckende an dieser Geschichte.",
      },
    ],
  },

  // ============================================================
  // 2 — Obduktion eines Gruppenchats
  // ============================================================
  {
    title: "Obduktionsbericht: Die Gruppe „Mallorca 2019 🌴“",
    emoji: "⚰️",
    categories: ["internet", "therapie"],
    tags: ["neu", "internet", "freundschaft", "traurig", "statistik", "zeit"],
    style: "pro",
    accent: "#2f7d6a",
    brand: { org: "Institut für digitale Pathologie", footer: "Obduktion abgeschlossen · Angehörige verständigt" },
    slides: [
      {
        type: "title",
        kicker: "Befund 2026/112",
        heading: "Obduktionsbericht: „Mallorca 2019 🌴“",
        subtitle: "Gegründet 14.06.2019 · Letztes Lebenszeichen 03.01.2021 · 9 Mitglieder, 0 Austritte",
        emoji: "⚰️",
      },
      {
        type: "agenda",
        heading: "Untersuchungsgang",
        items: [
          "Identifikation und Todeszeitpunkt",
          "Verlauf der Aktivität",
          "Beteiligung nach Mitglied",
          "Die letzten vier Nachrichten",
          "Todesursache",
          "Verbleib des Namens",
        ],
      },
      {
        type: "stats",
        heading: "Identifikation",
        stats: [
          { value: "9", label: "Mitglieder", note: "7 davon seit 2021 stumm" },
          { value: "4.118", label: "Nachrichten gesamt", note: "3.902 davon in 11 Tagen" },
          { value: "1.847", label: "Tage ohne Nachricht", note: "ununterbrochen" },
        ],
        note: "Die Gruppe ist nicht gelöscht. Niemand traut sich, als Erster zu gehen.",
      },
      {
        type: "chart",
        heading: "Nachrichten pro Jahr",
        chart: {
          kind: "column",
          source: "Chatverlauf, exportiert und sofort bereut",
          data: [
            { label: "2019", value: 3902 },
            { label: "2020", value: 189 },
            { label: "2021", value: 27 },
            { label: "2022", value: 0 },
            { label: "2026", value: 0 },
          ],
        },
        note: "Der Wert für 2021 besteht zu 24 von 27 Nachrichten aus Geburtstagsglückwünschen.",
      },
      {
        type: "chart",
        heading: "Beteiligung nach Rolle",
        chart: {
          kind: "bar",
          unit: " Nachrichten",
          source: "Rollennamen vom Obduzenten vergeben",
          data: [
            { label: "Der Dauersender", value: 4120 },
            { label: "Der Memeposter", value: 2880 },
            { label: "Die Organisatorin", value: 1740 },
            { label: "Die Daumen-hoch-Fraktion (5 Pers.)", value: 712 },
            { label: "Der Stille (liest alles)", value: 0 },
          ],
        },
        note: "Der Stille hat seit 2019 nichts geschrieben, aber jedes Bild gespeichert.",
      },
      {
        type: "table",
        heading: "Die letzten vier Nachrichten",
        table: {
          columns: ["Datum", "Absender", "Inhalt"],
          rows: [
            ["21.12.2020", "Organisatorin", "„Machen wir das nochmal?“"],
            ["21.12.2020", "Dauersender", "„auf jeden fall“"],
            ["22.12.2020", "Memeposter", "👍"],
            ["03.01.2021", "Organisatorin", "„Also wann?“"],
          ],
        },
        note: "Auf die letzte Nachricht folgte keine Antwort. Sie steht bis heute allein da.",
      },
      {
        type: "matrix",
        heading: "Mitglieder nach Nähe und Aktivität",
        matrix: {
          x: ["selten geschrieben", "viel geschrieben"],
          y: ["kaum noch Kontakt", "noch echte Freunde"],
          points: [
            { label: "Organisatorin", x: 0.72, y: 0.84 },
            { label: "Dauersender", x: 0.93, y: 0.22 },
            { label: "Memeposter", x: 0.81, y: 0.35 },
            { label: "Der Stille", x: 0.04, y: 0.61 },
            { label: "Die anderen fünf", x: 0.22, y: 0.11 },
          ],
        },
        note: "Der Mann, der am meisten geschrieben hat, ist der, den heute niemand mehr trifft.",
      },
      {
        type: "compare",
        heading: "Diagnose",
        compare: {
          left: {
            title: "Nicht die Ursache",
            items: [
              "Streit",
              "Ein konkretes Ereignis",
              "Böse Absicht",
              "Eine bessere Gruppe",
            ],
          },
          right: {
            title: "Die Ursache",
            items: [
              "Niemand hatte mehr einen Anlass",
              "Jeder wartete auf den Ersten",
              "Alle sind einfach weitergegangen",
              "Es war nie als Dauerzustand gedacht",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Todesursache: natürliche Ursachen. Niemand hat etwas falsch gemacht. Das ist der traurige Teil.",
        author: "Abschlussbefund, Absatz 4",
      },
      {
        type: "bullets",
        heading: "Verbleib",
        bullets: [
          "Die Gruppe bleibt bestehen. Ganz unten, unter zwei Gruppen für Paketabholung.",
          "Das Gruppenbild ist ein Sonnenuntergang, den keiner von uns fotografiert hat.",
          "Zwei Mitglieder haben inzwischen Kinder. Die Gruppe weiß davon nichts.",
          "Jemand wird sie irgendwann für einen Geburtstag reaktivieren. Es wird schlimm.",
        ],
        emoji: "🕯️",
      },
      {
        type: "bigtext",
        text: "Es war wirklich eine gute Woche.",
        note: "Das steht so im Befund. Wörtlich.",
      },
    ],
  },

  // ============================================================
  // 3 — Mitgliedschafts-Audit Fitnessstudio
  // ============================================================
  {
    title: "Mitgliedschafts-Audit: 14 Monate Studio, 6 Besuche",
    emoji: "🏋️",
    categories: ["business", "therapie"],
    tags: ["neu", "sport", "geld", "koerper", "statistik", "selbstzerstoerung"],
    style: "pro",
    accent: "#b4551f",
    brand: { org: "Controlling, Abteilung Selbstbetrug", footer: "Nur für den internen Gebrauch · Nicht an die Mutter" },
    slides: [
      {
        type: "title",
        kicker: "Wirtschaftlichkeitsprüfung 2025/2026",
        heading: "Mitgliedschafts-Audit",
        subtitle: "14 Monate Laufzeit · 6 dokumentierte Besuche · Kündigungsfrist verpasst",
        emoji: "🏋️",
      },
      {
        type: "agenda",
        heading: "Prüfungsgegenstand",
        items: [
          "Ausgangslage im Januar",
          "Besuche im Zeitverlauf",
          "Kosten je Trainingseinheit",
          "Was stattdessen finanziert wurde",
          "Die Kündigungsfrist",
          "Empfehlung des Prüfers",
        ],
      },
      {
        type: "stats",
        heading: "Eckdaten",
        stats: [
          { value: "39,90 €", label: "Monatsbeitrag", note: "zzgl. 49 € Aufnahme" },
          { value: "6", label: "Besuche gesamt", note: "davon 2 nur Sauna" },
          { value: "101,48 €", label: "Kosten je Besuch", note: "Physiotherapie wäre günstiger" },
        ],
        note: "Die Aufnahmegebühr wurde bezahlt, weil sie „diese Woche entfällt“, wenn man sofort unterschreibt.",
      },
      {
        type: "chart",
        heading: "Besuche je Monat",
        chart: {
          kind: "column",
          source: "Drehkreuz-Protokoll, auf Nachfrage ausgedruckt",
          data: [
            { label: "Jan", value: 4 },
            { label: "Feb", value: 1 },
            { label: "Mär", value: 1 },
            { label: "Apr–Nov", value: 0 },
            { label: "Dez", value: 0 },
          ],
        },
        note: "Der Januar-Wert enthält den Probetermin und die Einweisung.",
      },
      {
        type: "chart",
        heading: "Verwendung des Beitrags, kumuliert",
        chart: {
          kind: "pie",
          unit: " €",
          source: "eigene Berechnung, mehrfach überprüft, leider korrekt",
          data: [
            { label: "Nicht genutzte Geräte", value: 418 },
            { label: "Nicht genutzte Kurse", value: 96 },
            { label: "Tatsächliches Training", value: 38 },
            { label: "Sauna", value: 57 },
          ],
        },
      },
      {
        type: "timeline",
        heading: "Verlauf der Mitgliedschaft",
        steps: [
          { when: "02. Jan", title: "Unterschrift", text: "Im Mantel, ohne Lesen, mit großen Plänen." },
          { when: "09. Jan", title: "Einweisung", text: "Ein 23-Jähriger erklärt mir meinen Körper. Er hat recht." },
          { when: "28. Feb", title: "Letztes echtes Training", text: "Beine. Danach drei Tage Treppenhausvermeidung." },
          { when: "11. Mai", title: "Sauna", text: "Als Besuch gezählt. Vom Prüfer beanstandet." },
          { when: "30. Sep", title: "Kündigungsfrist", text: "Drei Monate zum Laufzeitende. Verpasst um einen Tag." },
          { when: "02. Jan", title: "Verlängerung", text: "Automatisch. Um zwölf Monate." },
        ],
      },
      {
        type: "table",
        heading: "Was der Beitrag sonst hätte sein können",
        table: {
          columns: ["Alternative", "Betrag", "Nutzung"],
          rows: [
            ["Mitgliedschaft (Ist)", "608,60 €", "6 Besuche"],
            ["Laufschuhe", "129,00 €", "stünden auch nur rum"],
            ["Ein Wochenende weg", "340,00 €", "hätte stattgefunden"],
            ["Nichts tun", "0,00 €", "identisches Ergebnis"],
          ],
        },
      },
      {
        type: "compare",
        heading: "Die Erzählung / Die Buchung",
        compare: {
          left: {
            title: "Was ich Leuten sage",
            items: [
              "„Ich geh schon, aber unregelmäßig.“",
              "„Gerade ist beruflich viel los.“",
              "„Ab Januar wieder richtig.“",
              "„Ich zahl's halt, damit ich hingehe.“",
            ],
          },
          right: {
            title: "Was das Drehkreuz sagt",
            items: [
              "Zuletzt: 11. Mai, 19:42 Uhr",
              "Beruflich unauffällig im Mai",
              "Dieser Januar war der zweite Januar",
              "Der Hebel funktioniert nachweislich nicht",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Die Mitgliedschaft ist kein Fitnessprodukt. Sie ist eine monatliche Spende an die Person, die ich sein wollte.",
        author: "Prüfbericht, Randnotiz",
      },
      {
        type: "bullets",
        heading: "Empfehlung des Prüfers",
        bullets: [
          "Kündigung zum nächstmöglichen Termin. Kalendereintrag gesetzt, mit Erinnerung.",
          "Keine Mitgliedschaft mehr ohne Monatsfrist.",
          "Die Sauna war das Beste daran. Das sollte zu denken geben.",
          "Der Vorsatz bleibt gültig. Nur die Finanzierung ändert sich.",
        ],
        emoji: "📉",
      },
      {
        type: "bigtext",
        text: "608,60 € für sechs Mal duschen.",
        note: "Zwei davon ohne vorheriges Training.",
      },
    ],
  },

  // ============================================================
  // 4 — Rechenschaftsbericht über eine Nacht
  // ============================================================
  {
    title: "Rechenschaftsbericht: 340 € in einer Nacht, 9 € nachvollziehbar",
    emoji: "🧾",
    categories: ["business", "alltag"],
    tags: ["neu", "geld", "alkohol", "eskalation", "statistik", "selbstzerstoerung"],
    style: "pro",
    accent: "#7a3fb8",
    brand: { org: "Kassenprüfung in eigener Sache", footer: "Belege unvollständig · Zeugen unzuverlässig" },
    slides: [
      {
        type: "title",
        kicker: "Prüfbericht zur Nacht vom 18. auf den 19.",
        heading: "340 € in einer Nacht",
        subtitle: "Davon nachvollziehbar: 9 € · Erinnerung ab 01:30 Uhr lückenhaft",
        emoji: "🧾",
      },
      {
        type: "agenda",
        heading: "Prüfungsablauf",
        items: [
          "Ausgangsbestand und Vorsatz",
          "Abbuchungen nach Uhrzeit",
          "Zuordenbare und nicht zuordenbare Posten",
          "Befragung der Zeugen",
          "Der Posten um 03:14 Uhr",
          "Konsequenzen",
        ],
      },
      {
        type: "stats",
        heading: "Ausgangslage",
        stats: [
          { value: "„Zwei Bier“", label: "Erklärter Vorsatz", note: "22:10 Uhr, nüchtern geäußert" },
          { value: "340,18 €", label: "Tatsächlicher Abfluss", note: "17 Einzelbuchungen" },
          { value: "9,00 €", label: "Belegt und erinnert", note: "die ersten zwei Bier" },
        ],
      },
      {
        type: "chart",
        heading: "Ausgaben nach Uhrzeit",
        chart: {
          kind: "line",
          unit: " €",
          source: "Kontoauszug, gelesen am Sonntag um 14 Uhr im Dunkeln",
          data: [
            { label: "22 Uhr", value: 9 },
            { label: "0 Uhr", value: 41 },
            { label: "1 Uhr", value: 88 },
            { label: "2 Uhr", value: 174 },
            { label: "3 Uhr", value: 297 },
            { label: "5 Uhr", value: 340 },
          ],
        },
        note: "Die Steigung zwischen 1 und 3 Uhr fällt mit dem Satz „Ich geb einen aus“ zusammen.",
      },
      {
        type: "chart",
        heading: "Aufteilung der Posten",
        chart: {
          kind: "pie",
          unit: " €",
          source: "eigene Zuordnung, wo möglich",
          data: [
            { label: "Getränke für andere", value: 158 },
            { label: "Nicht zuordenbar", value: 94 },
            { label: "Taxi", value: 61 },
            { label: "Eigene Getränke", value: 27 },
          ],
        },
      },
      {
        type: "table",
        heading: "Die Posten ohne Erklärung",
        table: {
          columns: ["Uhrzeit", "Betrag", "Ort laut Beleg"],
          rows: [
            ["01:52", "38,00 €", "Bar, in der ich laut eigener Aussage nie war"],
            ["03:14", "44,00 €", "unleserlich"],
            ["04:02", "12,00 €", "Automat, Produkt unbekannt"],
            ["05:31", "61,00 €", "Taxi, Richtung stimmt nicht"],
          ],
        },
        note: "Der Posten 03:14 ist Gegenstand einer gesonderten Untersuchung.",
      },
      {
        type: "compare",
        heading: "Zeugenaussagen",
        compare: {
          left: {
            title: "Zeuge A",
            items: [
              "„Du warst super drauf.“",
              "„Du hast allen was ausgegeben.“",
              "„Irgendwann warst du weg.“",
              "„Frag mal den anderen.“",
            ],
          },
          right: {
            title: "Zeuge B",
            items: [
              "„Du warst ziemlich laut.“",
              "„Du hast gesagt, das Geld ist egal.“",
              "„Du bist mit jemandem mitgegangen.“",
              "„Frag lieber nicht weiter.“",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Der Prüfer stellt fest: Die Ausgaben waren nicht gerechtfertigt. Die Stimmung war es.",
        author: "Prüfbericht, abschließende Würdigung",
      },
      {
        type: "stats",
        heading: "Ertragsseite",
        stats: [
          { value: "4", label: "Neue Kontakte im Telefon", note: "3 ohne Nachnamen, 1 nur Emoji" },
          { value: "1", label: "Erinnerungswürdiger Moment", note: "wird nie wieder erwähnt" },
          { value: "0", label: "Wiederholungsabsicht", note: "Stand: Sonntag. Freitag abweichend." },
        ],
      },
      {
        type: "bullets",
        heading: "Maßnahmen",
        bullets: [
          "Karte bleibt künftig zu Hause. Bargeldgrenze: 60 €.",
          "Der Satz „Ich geb einen aus“ wird ab 1 Uhr nicht mehr verwendet.",
          "Der Posten 03:14 wird nicht weiter aufgeklärt. Beschluss der Prüfungsleitung.",
          "Keine Beanstandung des Taxis. Es war kalt.",
        ],
        emoji: "💸",
      },
      {
        type: "bigtext",
        text: "Es war ein Dienstag.",
      },
    ],
  },

  // ============================================================
  // 5 — Lagebericht Suchverlauf
  // ============================================================
  {
    title: "Lagebericht: Mein Suchverlauf vom 14. Februar, 23:47 Uhr",
    emoji: "🔍",
    categories: ["internet", "therapie"],
    tags: ["neu", "internet", "dating", "traurig", "paranoia", "zeit"],
    style: "pro",
    accent: "#4a4f8c",
    brand: { org: "Eigenbeobachtung", footer: "Verlauf nicht gelöscht · Das ist Teil des Problems" },
    slides: [
      {
        type: "title",
        kicker: "Auswertung eines Zeitfensters",
        heading: "Suchverlauf, 14. Februar, 23:47 bis 02:16 Uhr",
        subtitle: "61 Anfragen in 149 Minuten · keine davon beantwortbar",
        emoji: "🔍",
      },
      {
        type: "agenda",
        heading: "Gliederung",
        items: [
          "Rahmenbedingungen des Abends",
          "Anfragen nach Kategorie",
          "Die Eskalationskurve",
          "Vier Anfragen im Wortlaut",
          "Was die Suchmaschine nicht wusste",
          "Bewertung",
        ],
      },
      {
        type: "stats",
        heading: "Rahmen",
        stats: [
          { value: "61", label: "Suchanfragen", note: "in 149 Minuten" },
          { value: "0", label: "Brauchbare Antworten", note: "Trefferquote bemerkenswert stabil" },
          { value: "23:47", label: "Beginn", note: "unmittelbar nach dem Schließen einer App" },
        ],
      },
      {
        type: "chart",
        heading: "Anfragen nach Kategorie",
        chart: {
          kind: "bar",
          unit: " Anfragen",
          source: "Browserverlauf, eigene Kategorisierung",
          data: [
            { label: "Fragen über eine bestimmte Person", value: 24 },
            { label: "Fragen über mich selbst", value: 17 },
            { label: "Symptome", value: 11 },
            { label: "Flüge, irgendwohin", value: 6 },
            { label: "Rezepte", value: 3 },
          ],
        },
        note: "Die drei Rezeptanfragen fallen auf 01:58 Uhr und gelten als Erholungsphase.",
      },
      {
        type: "chart",
        heading: "Anfragen je halber Stunde",
        chart: {
          kind: "column",
          data: [
            { label: "23:45", value: 4 },
            { label: "0:15", value: 9 },
            { label: "0:45", value: 14 },
            { label: "1:15", value: 19 },
            { label: "1:45", value: 11 },
            { label: "2:15", value: 4 },
          ],
        },
        note: "Der Rückgang nach 1:45 Uhr ist kein Erkenntnisgewinn, sondern Akkustand 4 %.",
      },
      {
        type: "table",
        heading: "Vier Anfragen im Wortlaut",
        table: {
          columns: ["Uhrzeit", "Anfrage", "Ergebnis"],
          rows: [
            ["00:21", "„wie lange dauert es bis man drüber weg ist“", "zwischen 3 Wochen und 7 Jahren"],
            ["01:09", "„bedeutet ein daumen hoch was“", "Forenbeitrag von 2014"],
            ["01:38", "„bin ich das problem test“", "Ergebnis nicht gespeichert"],
            ["02:04", "„flüge lissabon einfach“", "189 €, nicht gebucht"],
          ],
        },
      },
      {
        type: "compare",
        heading: "Gesucht / Gemeint",
        compare: {
          left: {
            title: "Eingegeben",
            items: [
              "Dauer von Liebeskummer",
              "Bedeutung eines Emojis",
              "Selbsttest",
              "Einfacher Flug ins Ausland",
            ],
          },
          right: {
            title: "Gemeint",
            items: [
              "Wann hört das auf",
              "Hat sie noch an mich gedacht",
              "Sag mir, dass ich okay bin",
              "Kann ich hier einfach weg",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Die Suchmaschine beantwortet jede Frage außer der, die man stellt.",
        author: "Auswertung, Fußnote 2",
      },
      {
        type: "bullets",
        heading: "Bewertung",
        bullets: [
          "Keine der 61 Anfragen hätte ein Mensch beantworten können. Ein Mensch hätte trotzdem geholfen.",
          "Der Verlauf wurde nicht gelöscht. Er ist der einzige Beleg, dass die Nacht stattgefunden hat.",
          "Die Flüge nach Lissabon kosten heute 211 €.",
          "Der Selbsttest wurde nie zu Ende ausgefüllt. Vermutlich die richtige Entscheidung.",
        ],
        emoji: "🌙",
      },
      {
        type: "bigtext",
        text: "Am nächsten Morgen ging es mir gut.",
        note: "Bis 23:47 Uhr.",
      },
    ],
  },

  // ============================================================
  // 6 — Vier Sekunden im Restaurant
  // ============================================================
  {
    title: "Die vier Sekunden, in denen ich „Du auch!“ zum Kellner gesagt habe",
    emoji: "🍽️",
    categories: ["alltag", "therapie"],
    tags: ["neu", "cringe", "essen", "koerper", "zeit", "selbstzerstoerung"],
    style: "chaos",
    vibe: "sun",
    slides: [
      {
        type: "title",
        kicker: "Rekonstruktion eines Totalschadens",
        heading: "„Du auch!“",
        subtitle: "19:42 Uhr. Vier Sekunden. Kein Weg zurück.",
        emoji: "🍽️",
        bg: "assets/flickr/italy-pasta-6.jpg",
      },
      {
        type: "bigtext",
        text: "Er sagte: „Guten Appetit.“",
        note: "Ein Satz, auf den es genau eine richtige Antwort gibt. Ich kannte sie.",
        vibe: "sun",
      },
      {
        type: "timeline",
        heading: "Die vier Sekunden",
        steps: [
          { when: "Sek. 0", title: "Der Teller landet", text: "Er sagt es. Freundlich. Routiniert. Harmlos." },
          { when: "Sek. 1", title: "Der Mund öffnet sich", text: "Das Gehirn ist noch nicht beteiligt. Es wird nachgereicht." },
          { when: "Sek. 2", title: "„Du auch!“", text: "Laut. Mit Betonung. Mit einem Nicken, das es schlimmer macht." },
          { when: "Sek. 3", title: "Die Erkenntnis", text: "Er isst nicht. Er arbeitet. Er hat noch sieben Stunden." },
          { when: "Sek. 4", title: "Sein Gesicht", text: "Er lächelt. Er hat das heute schon dreimal gehört. Das hilft nicht." },
        ],
      },
      {
        type: "stats",
        heading: "Schadensbild",
        stats: [
          { value: "4", label: "Zeugen am Tisch", note: "alle haben es gehört" },
          { value: "0", label: "Rettungsversuche", note: "es gibt keine" },
          { value: "7 J.", label: "Erwartete Rückrufdauer", note: "nachts, ohne Vorwarnung" },
        ],
      },
      {
        type: "compare",
        heading: "Mögliche Antworten",
        compare: {
          left: {
            title: "Was man sagt",
            items: ["„Danke.“", "„Danke schön.“", "Nicken", "Gar nichts"],
          },
          right: {
            title: "Was ich sagte",
            items: ["„Du auch!“", "Laut", "Mit Nicken", "Mit Blickkontakt"],
          },
        },
      },
      {
        type: "meme",
        meme: { top: "Er: Guten Appetit", bottom: "Mein Mund, eigenmächtig: DU AUCH" },
        bg: "assets/flickr/angry-gamer-113.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Die Sammlung",
        bullets: [
          "„Du auch!“ zum Kellner. Der Klassiker.",
          "„Tschüss!“ zum Arzt, der gerade „Alles Gute“ gesagt hat.",
          "„Dir auch ein schönes Wochenende!“ am Dienstag.",
          "Winken zu jemandem, der jemand anderem gewunken hat.",
          "„Ja, gerne!“ auf eine Frage, die keine Frage war.",
        ],
        emoji: "💀",
        vibe: "noir",
      },
      {
        type: "quote",
        quote: "Das Gehirn hat vier Sekunden gebraucht. Der Mund null.",
        author: "Abschlussbericht, 19:42 Uhr",
        vibe: "noir",
      },
      {
        type: "bigtext",
        text: "Das Essen war gut.",
        note: "Ich habe nichts davon geschmeckt.",
        vibe: "void",
      },
    ],
  },

  // ============================================================
  // 7 — "In der Beratung"
  // ============================================================
  {
    title: "Warum ich auf dem Klassentreffen gesagt habe, ich sei „in der Beratung“",
    emoji: "🎓",
    categories: ["therapie", "gesellschaft"],
    tags: ["neu", "arbeit", "schule", "cringe", "geld", "selbstzerstoerung", "buzzwords"],
    style: "chaos",
    vibe: "noir",
    slides: [
      {
        type: "title",
        kicker: "Zehn Jahre danach, Gasthaus Zur Post",
        heading: "„Ich bin in der Beratung“",
        subtitle: "Ein Satz, der nichts bedeutet, und genau deshalb funktioniert",
        emoji: "🎓",
        bg: "assets/flickr/classroom-empty-59.jpg",
      },
      {
        type: "bullets",
        heading: "Die Lage um 20:15 Uhr",
        bullets: [
          "Zwölf Leute im Nebenraum, alle mit einem Satz zu ihrem Leben bereit.",
          "Der, der immer gut war, hat ein Haus. Mit Garten. Mit Fotos.",
          "Die, die nie da war, ist Ärztin. In Hamburg. Mit Hund.",
          "Ich bin an Platz neun. Ich habe noch sieben Minuten.",
        ],
        emoji: "🪑",
      },
      {
        type: "bigtext",
        text: "„Und du?“",
        note: "Zwei Wörter. Der ganze Abend hängt daran.",
        vibe: "void",
      },
      {
        type: "compare",
        heading: "Die Optionen in diesen zwei Sekunden",
        compare: {
          left: {
            title: "Die Wahrheit",
            items: [
              "Befristet, dritte Verlängerung",
              "Aufgaben, die ich nicht erklären kann",
              "Ich weiß nicht, ob ich das will",
              "Montag ist schwer",
            ],
          },
          right: {
            title: "„In der Beratung“",
            items: [
              "Klingt nach Anzug",
              "Niemand fragt nach",
              "Könnte alles heißen",
              "Könnte viel Geld heißen",
            ],
          },
        },
      },
      {
        type: "stats",
        heading: "Wirkung",
        stats: [
          { value: "0", label: "Rückfragen", note: "das ist der Punkt" },
          { value: "2", label: "Anerkennende Nicken", note: "beide unverdient" },
          { value: "1", label: "Person, die wirklich berät", note: "saß zwei Plätze weiter" },
        ],
      },
      {
        type: "timeline",
        heading: "Der Rest des Abends",
        steps: [
          { when: "20:18", title: "Es hält", text: "Das Gespräch geht weiter. Ich habe es überstanden." },
          { when: "21:04", title: "Nachfrage", text: "„Beratung in welchem Bereich?“ — „Querschnitt.“ Er nickt." },
          { when: "22:30", title: "Die Bestätigung", text: "Jemand stellt mich jemandem als „den Berater“ vor." },
          { when: "23:50", title: "Draußen", text: "Jemand fragt im Rauchen, ehrlich, wie es mir geht. Ich sage: geht so." },
          { when: "00:10", title: "Heimweg", text: "Die ehrliche Antwort hat dreißig Sekunden gedauert und war leichter." },
        ],
      },
      {
        type: "quote",
        quote: "Niemand auf diesem Klassentreffen wollte wissen, was ich mache. Alle wollten wissen, ob es mir gut geht.",
        author: "Erkenntnis, 00:10 Uhr, zu spät für den Nebenraum",
        vibe: "void",
      },
      {
        type: "meme",
        meme: { top: "Und du, was machst du so?", bottom: "Ich: BERATUNG (erfunden)" },
        bg: "assets/flickr/microphone-podium-38.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Das Baukastensystem",
        bullets: [
          "„Was mit Prozessen.“ — unangreifbar.",
          "„Schnittstelle zwischen Technik und Fachbereich.“ — niemand fragt nach der Schnittstelle.",
          "„Gerade viel im Projektgeschäft.“ — klingt nach Flughafen.",
          "„Läuft gut, ist anstrengend.“ — der Satz, der alles abschließt.",
        ],
        emoji: "🧩",
        vibe: "cyber",
      },
      {
        type: "bigtext",
        text: "Nächstes Mal sage ich es einfach.",
        note: "Das Treffen ist in fünf Jahren. Ich habe Zeit, mir was auszudenken.",
        vibe: "noir",
      },
    ],
  },

  // ============================================================
  // 8 — Die Serie
  // ============================================================
  {
    title: "Ich tue seit vier Jahren so, als hätte ich die Serie gesehen",
    emoji: "📺",
    categories: ["internet", "therapie"],
    tags: ["neu", "internet", "cringe", "freundschaft", "paranoia", "zeit"],
    style: "chaos",
    vibe: "cyber",
    slides: [
      {
        type: "title",
        kicker: "Ein Geständnis in zehn Folien",
        heading: "Ich habe sie nie gesehen",
        subtitle: "Vier Jahre. Ungefähr 200 Gespräche. Null Folgen.",
        emoji: "📺",
        bg: "assets/flickr/matrix-code-159.jpg",
      },
      {
        type: "timeline",
        heading: "Wie es dazu kam",
        steps: [
          { when: "Jahr 0", title: "Der Fehler", text: "„Hast du die gesehen?“ — „Jaa.“ Reflex. Ohne Grund." },
          { when: "Jahr 0, Woche 2", title: "Das Fenster", text: "Ich hätte es sagen können. Ich habe stattdessen gelacht." },
          { when: "Jahr 1", title: "Die Festigung", text: "Ich habe eine Lieblingsfigur. Ich kenne sie aus einem Meme." },
          { when: "Jahr 2", title: "Das Geschenk", text: "Jemand schenkt mir eine Tasse mit einem Zitat daraus." },
          { when: "Jahr 4", title: "Heute", text: "Es ist zu spät. Die Wahrheit wäre jetzt die größere Lüge." },
        ],
      },
      {
        type: "stats",
        heading: "Aufwand",
        stats: [
          { value: "0", label: "Gesehene Folgen", note: "eine halbe, auf einem Zugbildschirm" },
          { value: "~200", label: "Gespräche überstanden", note: "ohne Enttarnung" },
          { value: "41 Min.", label: "Zeit für Zusammenfassungen", note: "pro Monat" },
        ],
        note: "Die Serie hat 38 Stunden Laufzeit. Das Ausweichen hat mich inzwischen mehr gekostet.",
      },
      {
        type: "bullets",
        heading: "Die Manöver",
        bullets: [
          "„Ich will nicht spoilern“ — funktioniert in beide Richtungen.",
          "„Das war echt ein Moment“ — passt zu jeder Szene jeder Serie.",
          "Laut auflachen, wenn andere lachen. Eine halbe Sekunde später.",
          "„Ich hab's ewig nicht mehr gesehen, ich bin raus.“ — der Notausgang.",
          "Das Handy nehmen, wenn es zu konkret wird.",
        ],
        emoji: "🎭",
      },
      {
        type: "compare",
        heading: "Zwei Beinahe-Enttarnungen",
        compare: {
          left: {
            title: "Küchenparty, Jahr 2",
            items: [
              "„Welche Staffel war die beste?“",
              "Ich: „Die zweite.“",
              "Er: „Da passiert nichts.“",
              "Ich: „Genau deswegen.“",
            ],
          },
          right: {
            title: "Zug nach Köln, Jahr 3",
            items: [
              "„Du magst doch die Serie!“",
              "Sie zeigt mir eine Szene",
              "Ich kenne niemanden im Bild",
              "Ich sage: „Oh, die Stelle.“",
            ],
          },
        },
      },
      {
        type: "meme",
        meme: { top: "Hast du die neue Staffel gesehen", bottom: "Ich, der nicht mal die erste gesehen hat: JA KRASS" },
        bg: "assets/flickr/gamer-headset-116.jpg",
        vibe: "vapor",
      },
      {
        type: "chart",
        heading: "Aufwand pro Jahr",
        chart: {
          kind: "column",
          unit: " Min.",
          source: "Schätzung, eher konservativ",
          data: [
            { label: "Jahr 1", value: 90 },
            { label: "Jahr 2", value: 210 },
            { label: "Jahr 3", value: 340 },
            { label: "Jahr 4", value: 492 },
          ],
        },
        note: "Die Kurve steigt, weil immer mehr Leute glauben, wir hätten etwas gemeinsam.",
      },
      {
        type: "quote",
        quote: "Ich könnte sie jetzt einfach sehen. Dann wäre es keine Lüge mehr, nur eine sehr lange Verzögerung.",
        author: "Der naheliegende Ausweg, bisher nicht genommen",
        vibe: "void",
      },
      {
        type: "bigtext",
        text: "Die Tasse benutze ich jeden Morgen.",
        note: "Ich weiß bis heute nicht, wer das gesagt hat.",
        vibe: "noir",
      },
    ],
  },

  // ============================================================
  // 9 — Die gelöschte Sprachnachricht
  // ============================================================
  {
    title: "Die Sprachnachricht von 01:12 Uhr, gelöscht um 01:13 Uhr",
    emoji: "🎙️",
    categories: ["internet", "therapie"],
    tags: ["neu", "internet", "dating", "alkohol", "traurig", "selbstzerstoerung", "zeit"],
    style: "chaos",
    vibe: "void",
    slides: [
      {
        type: "title",
        kicker: "Eine Minute, die es offiziell nicht gibt",
        heading: "01:12 bis 01:13",
        subtitle: "2:47 Minuten aufgenommen. 61 Sekunden online. „Diese Nachricht wurde gelöscht.“",
        emoji: "🎙️",
        bg: "assets/flickr/phone-call-172.jpg",
      },
      {
        type: "timeline",
        heading: "Ablauf",
        steps: [
          { when: "00:48", title: "Der Gedanke", text: "Ich sollte ihr einfach mal sagen, wie das damals war." },
          { when: "01:09", title: "Aufnahme", text: "Mikrofon gedrückt. 2 Minuten 47. Ohne Pause. Mit Nachdruck." },
          { when: "01:12", title: "Senden", text: "Der Daumen entscheidet schneller, als das Gehirn widersprechen kann." },
          { when: "01:13", title: "Löschen", text: "„Für alle löschen.“ Erleichterung. Für vier Sekunden." },
          { when: "01:14", title: "Das Problem", text: "Da steht jetzt: Diese Nachricht wurde gelöscht. Das ist lauter als jede Nachricht." },
          { when: "09:30", title: "Antwort", text: "„alles ok bei dir?“ — Drei Wörter. Vernichtend freundlich." },
        ],
      },
      {
        type: "bigtext",
        text: "„Diese Nachricht wurde gelöscht.“",
        note: "Der einzige Satz, der mehr verrät als das, was drinstand.",
        vibe: "noir",
      },
      {
        type: "stats",
        heading: "Die Zahlen",
        stats: [
          { value: "2:47", label: "Länge der Aufnahme", note: "ohne eine einzige Pause" },
          { value: "61 Sek.", label: "Online", note: "genug" },
          { value: "1", label: "Haken grau geworden", note: "um 01:12:40 Uhr" },
        ],
        note: "Ein grauer Haken bedeutet zugestellt. Nicht gehört. Das ist der Teil, der nachts hilft.",
      },
      {
        type: "compare",
        heading: "Was drinstand",
        compare: {
          left: {
            title: "Die ersten 40 Sekunden",
            items: [
              "Ruhig",
              "„Ich wollte nur mal sagen“",
              "Freundlich",
              "Hätte man senden können",
            ],
          },
          right: {
            title: "Die restlichen zwei Minuten",
            items: [
              "Nicht mehr ruhig",
              "Eine Jahreszahl",
              "Ein Name, der nichts damit zu tun hat",
              "Ein Satz, der mit „ehrlich gesagt“ anfängt",
            ],
          },
        },
      },
      {
        type: "meme",
        meme: { top: "01:12 — die Welt muss das hören", bottom: "01:13 — die Welt muss das nicht hören" },
        bg: "assets/flickr/headphones-neon-46.jpg",
        vibe: "vapor",
      },
      {
        type: "bullets",
        heading: "Was ich seitdem geändert habe",
        bullets: [
          "Sprachnachrichten nach Mitternacht werden aufgenommen und als Entwurf behandelt.",
          "Der Chat ist nach oben gepinnt, damit ich sehe, was ich angerichtet habe.",
          "Auf „alles ok bei dir?“ habe ich nach elf Stunden „ja alles gut 😅“ geantwortet.",
          "Das Emoji war die zweite Lüge dieser Woche.",
        ],
        emoji: "🧊",
        vibe: "cyber",
      },
      {
        type: "quote",
        quote: "Man kann eine Nachricht löschen. Man kann nicht löschen, dass man sie geschickt hat.",
        author: "Nutzungsbedingungen, sinngemäß",
        vibe: "void",
      },
      {
        type: "bigtext",
        text: "Sie hat nie nachgefragt, was drinstand.",
        note: "Das war die größte Freundlichkeit des Jahres.",
        vibe: "noir",
      },
    ],
  },

  // ============================================================
  // 10 — Die Frau aus dem dritten Stock
  // ============================================================
  {
    title: "Die Frau aus dem dritten Stock, deren Namen ich seit 2019 nicht kenne",
    emoji: "🚪",
    categories: ["alltag", "therapie"],
    tags: ["neu", "wohnen", "cringe", "freundschaft", "zeit", "absurd"],
    style: "chaos",
    vibe: "paper",
    slides: [
      {
        type: "title",
        kicker: "Sieben Jahre Nachbarschaft ohne Anrede",
        heading: "Dritter Stock, links",
        subtitle: "Sie kennt meinen Namen. Sie benutzt ihn. Jedes Mal.",
        emoji: "🚪",
        bg: "assets/flickr/graffiti-wall-26.jpg",
      },
      {
        type: "timeline",
        heading: "Der Punkt ohne Rückkehr",
        steps: [
          { when: "2019, Tag 1", title: "Einzug", text: "Sie hilft beim Sofa. Sie sagt ihren Namen. Ich höre ihn und verliere ihn sofort." },
          { when: "2019, Woche 3", title: "Das letzte Fenster", text: "Ich hätte fragen können. Es wäre noch normal gewesen." },
          { when: "2020", title: "Pakete", text: "Sie nimmt vier Pakete an. Auf allen steht mein Name. Auf keinem ihrer." },
          { when: "2022", title: "Der Aufzug", text: "Vier Minuten Stillstand. Ein ganzes Gespräch. Keine Anrede möglich." },
          { when: "2026", title: "Stand heute", text: "Es ist nicht mehr peinlich, es ist strukturell." },
        ],
      },
      {
        type: "bullets",
        heading: "Die Ausweichtechnik",
        bullets: [
          "Nie „Hallo“ allein — immer „Hallo, na?“, damit die Lücke gefüllt ist.",
          "Beim Klingelschild schnell gehen. Zweimal hingesehen, zweimal nicht gelesen.",
          "Den Briefkasten kenne ich. Da steht nur der Nachname. Das reicht nicht.",
          "Andere nach ihr fragen: „Die aus dem Dritten?“ — alle sagen genau das.",
          "Einmal „Frau Nachbarin“ gesagt. Als Scherz getarnt. Es war keiner.",
        ],
        emoji: "🕵️",
      },
      {
        type: "stats",
        heading: "Bestandsaufnahme",
        stats: [
          { value: "7", label: "Jahre Nachbarschaft", note: "ununterbrochen" },
          { value: "∼400", label: "Begegnungen", note: "keine mit Anrede" },
          { value: "11", label: "Angenommene Pakete", note: "alle für mich" },
        ],
      },
      {
        type: "compare",
        heading: "Was sie über mich weiß / Was ich über sie weiß",
        compare: {
          left: {
            title: "Sie über mich",
            items: [
              "Vor- und Nachname",
              "Dass ich spät nach Hause komme",
              "Was ich bestelle",
              "Dass ich im Juni krank war",
            ],
          },
          right: {
            title: "Ich über sie",
            items: [
              "Ein Nachname am Briefkasten",
              "Dass sie dienstags Müll rausbringt",
              "Dass sie nett ist",
              "Mehr nicht",
            ],
          },
        },
      },
      {
        type: "meme",
        meme: { top: "Sie: Hallo Mark!", bottom: "Ich, seit sieben Jahren: HALLO :)" },
        bg: "assets/flickr/dark-silhouette-174.jpg",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Der gescheiterte Rettungsversuch",
        bullets: [
          "Plan: beiläufig nach der WhatsApp-Nummer fürs Hausflur-Thema fragen.",
          "Sie gibt sie mir. Als Kontakt gespeichert: „Nachbarin 3. OG“.",
          "Ihr Profilname ist ein Foto von einem Berg.",
          "Der Berg heißt auch nicht wie sie.",
        ],
        emoji: "⛰️",
        vibe: "toxic",
      },
      {
        type: "quote",
        quote: "Irgendwann zieht eine von uns beiden aus. Dann ist es gelöst. So plane ich das.",
        author: "Aktueller Stand der Strategie",
        vibe: "paper",
      },
      {
        type: "bigtext",
        text: "Sie heißt wahrscheinlich Andrea.",
        note: "Darauf setze ich seit 2021. Überprüft habe ich es nie.",
        vibe: "void",
      },
    ],
  },

  // ============================================================
  // 11 — Der vergessene Geburtstag
  // ============================================================
  {
    title: "Warum ich den Geburtstag meiner Mutter vergessen habe",
    emoji: "🎂",
    categories: ["therapie", "alltag"],
    tags: ["neu", "familie", "traurig", "cringe", "zeit", "selbstzerstoerung"],
    style: "chaos",
    vibe: "noir",
    slides: [
      {
        type: "title",
        kicker: "Eine Verteidigungsschrift ohne Verteidigung",
        heading: "Den 11. habe ich übersehen",
        subtitle: "Nicht vergessen im Sinne von nicht gewusst. Vergessen im Sinne von nicht daran gedacht.",
        emoji: "🎂",
        bg: "assets/flickr/mother-family-169.jpg",
      },
      {
        type: "stats",
        heading: "Der Tag in Zahlen",
        stats: [
          { value: "3", label: "Kalendererinnerungen", note: "alle weggewischt, alle morgens" },
          { value: "19:40", label: "Uhrzeit der Erkenntnis", note: "durch eine Nachricht meiner Schwester" },
          { value: "1", label: "Anrufe von ihr an diesem Tag", note: "um 09:12 Uhr, nicht abgenommen" },
        ],
        note: "Der Anruf um 09:12 Uhr war nicht, um mich zu erinnern. Sie wollte nur reden.",
      },
      {
        type: "timeline",
        heading: "Der Tag",
        steps: [
          { when: "07:30", title: "Erinnerung 1", text: "Weggewischt im Halbschlaf. Als wäre es Werbung." },
          { when: "09:12", title: "Ihr Anruf", text: "Ich war in einem Termin. Ich dachte: ruf ich später zurück." },
          { when: "12:00", title: "Erinnerung 2", text: "Weggewischt beim Essen. Mit der gleichen Bewegung wie alles andere." },
          { when: "19:40", title: "Die Nachricht", text: "Schwester: „War ein schöner Tag bei Mama, schade dass du nicht konntest.“" },
          { when: "19:41", title: "Stille", text: "Ich konnte. Ich wusste nur nichts davon." },
          { when: "20:15", title: "Der Anruf", text: "Sie geht beim zweiten Klingeln ran. Sie klingt, als wäre nichts." },
        ],
      },
      {
        type: "bigtext",
        text: "„Ach, ich dachte mir schon, dass du viel hast.“",
        note: "Das hat sie gesagt. Freiwillig. Sie hat mir die Ausrede geschenkt.",
        vibe: "void",
      },
      {
        type: "compare",
        heading: "Was ich sagte / Was stimmte",
        compare: {
          left: {
            title: "Am Telefon",
            items: [
              "„Es war echt viel los.“",
              "„Ich wollte dich heute Abend anrufen.“",
              "„Dein Geschenk kommt später.“",
              "„Tut mir leid, Mama.“",
            ],
          },
          right: {
            title: "Tatsächlich",
            items: [
              "Ein normaler Mittwoch",
              "Ich wusste es bis 19:40 nicht",
              "Es gab kein Geschenk",
              "Das stimmte",
            ],
          },
        },
      },
      {
        type: "bullets",
        heading: "Die Wiedergutmachung",
        bullets: [
          "Blumen am Donnerstag. Sie hat sich sehr gefreut. Das macht es schlimmer.",
          "Besuch am Wochenende. Zum ersten Mal seit vier Monaten.",
          "Erinnerung jetzt auf drei Tage vorher gestellt, mit Ton.",
          "Der eigentliche Fehler war nicht der 11. Es waren die vier Monate davor.",
        ],
        emoji: "💐",
        vibe: "paper",
      },
      {
        type: "quote",
        quote: "Sie hat den Anruf um 09:12 Uhr nicht erwähnt. Ich habe ihn im Verlauf gesehen. Dauer: null Sekunden.",
        author: "Später am Abend, allein",
        vibe: "void",
      },
      {
        type: "bigtext",
        text: "Sie wird 63 nächstes Jahr.",
        note: "Das weiß ich jetzt auswendig. Das hätte ich vorher auch gekonnt.",
        vibe: "noir",
      },
    ],
  },

  // ============================================================
  // 12 — Selbstanzeige wegen Unpünktlichkeit
  // ============================================================
  {
    title: "Ich bin der Freund, der immer zu spät kommt. Eine Selbstanzeige.",
    emoji: "⏰",
    categories: ["therapie", "gesellschaft"],
    tags: ["neu", "freundschaft", "zeit", "cringe", "verkehr", "selbstzerstoerung"],
    style: "chaos",
    vibe: "toxic",
    slides: [
      {
        type: "title",
        kicker: "Vorgetragen von der beschuldigten Person",
        heading: "Ich bin der, auf den ihr wartet",
        subtitle: "Durchschnittliche Verspätung: 23 Minuten. Durchschnittliche Ankündigung: „bin unterwegs“.",
        emoji: "⏰",
        bg: "assets/flickr/clock-running-78.jpg",
      },
      {
        type: "stats",
        heading: "Geständnis in Zahlen",
        stats: [
          { value: "23 Min.", label: "Durchschnitt", note: "über 40 protokollierte Termine" },
          { value: "4 %", label: "Pünktlich erschienen", note: "alle beim Zahnarzt" },
          { value: "„5 Min.“", label: "Meine Standardangabe", note: "unabhängig von der Lage" },
        ],
      },
      {
        type: "chart",
        heading: "Verspätung nach Anlass",
        chart: {
          kind: "bar",
          unit: " Min.",
          source: "Eigenprotokoll, ehrlich geführt, erstmals",
          data: [
            { label: "Treffen mit Freunden", value: 31 },
            { label: "Kino", value: 18 },
            { label: "Essen bei jemandem zu Hause", value: 24 },
            { label: "Flughafen", value: -95 },
            { label: "Zahnarzt", value: 0 },
          ],
        },
        note: "Der negative Wert beweist, dass ich es kann. Das ist der belastende Teil.",
      },
      {
        type: "bullets",
        heading: "Die Lügen, nach Häufigkeit",
        bullets: [
          "„Bin unterwegs.“ — gesendet aus der Dusche.",
          "„Die Bahn kommt nicht.“ — die Bahn kam, ich war nicht da.",
          "„Noch fünf Minuten!“ — der Satz hat keinen Zeitbezug mehr, er ist ein Gruß.",
          "„Fahr schon mal vor.“ — heißt: ich habe noch nicht angefangen.",
          "„Sorry, war echt chaotisch heute.“ — war es nicht.",
        ],
        emoji: "🚨",
      },
      {
        type: "bigtext",
        text: "Ihr habt aufgehört, mir die echte Uhrzeit zu sagen.",
        note: "Ich habe es im Februar gemerkt. Ich war trotzdem zu spät.",
        vibe: "fire",
      },
      {
        type: "compare",
        heading: "Was ich denke / Was ihr erlebt",
        compare: {
          left: {
            title: "In meinem Kopf",
            items: [
              "Es sind nur 20 Minuten",
              "Alle kommen später",
              "Ich schreibe ja Bescheid",
              "Niemand nimmt das persönlich",
            ],
          },
          right: {
            title: "Am Tisch",
            items: [
              "Zwei Leute haben schon bestellt",
              "Der Platz neben euch ist leer",
              "Die Nachricht kam nach der Uhrzeit",
              "Ihr habt euch dran gewöhnt",
            ],
          },
        },
      },
      {
        type: "timeline",
        heading: "Ein typischer Freitag",
        steps: [
          { when: "19:00", title: "Verabredet", text: "Ich bin zu Hause und finde die Lage entspannt." },
          { when: "19:05", title: "Noch kurz", text: "Eine Sache noch. Sie dauert elf Minuten." },
          { when: "19:22", title: "„bin unterwegs“", text: "Ich stehe in der Wohnung, mit einer Jacke in der Hand." },
          { when: "19:48", title: "Ankunft", text: "Alle begrüßen mich freundlich. Niemand sagt etwas. Das ist das Schlimmste." },
        ],
      },
      {
        type: "quote",
        quote: "Zu spät zu kommen heißt zu sagen: Meine Zeit war wichtiger als deine. Ich sage das etwa dreimal die Woche.",
        author: "Der unangenehme Teil der Selbstanzeige",
        vibe: "void",
      },
      {
        type: "meme",
        meme: { top: "19:00 verabredet", bottom: "19:48 „sorry, bahn“ (ich bin gelaufen)" },
        bg: "assets/flickr/runner-sprint-75.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Was ab jetzt gilt",
        bullets: [
          "Ich sage die Uhrzeit, zu der ich losgehe, nicht die, zu der ich ankomme.",
          "„Bin unterwegs“ nur noch, wenn ich wirklich draußen bin.",
          "Wenn ich zu spät bin, sage ich den echten Grund. Auch wenn er peinlich ist.",
          "Ihr dürft mir weiter die falsche Uhrzeit sagen. Verdient habe ich es.",
        ],
        emoji: "🧭",
        vibe: "paper",
      },
      {
        type: "bigtext",
        text: "Heute war ich der Erste.",
        note: "Das Lokal hatte noch zu. Aber ich war da.",
        vibe: "sun",
      },
    ],
  },

];

window.PRESENTATIONS.push(...DECKS_SHARP);
