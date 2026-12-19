// PowerPointless — Deck-Pack: "Boardroom" (style: pro)
//
// Diese Decks sehen aus wie ein echtes Quartalsmeeting. Sind sie nicht.
// Layouts: title / agenda / bullets / stats / chart / compare / timeline /
//          table / matrix / quote / bigtext / meme
// Kategorien + Tags siehe data/meta.js

const DECKS_PRO = [

  // ============================================================
  // 1 — Q4-Review: Meine Beziehung
  // ============================================================
  {
    title: "Q4-Review: Meine Beziehung",
    emoji: "💔",
    categories: ["therapie", "business"],
    tags: ["dating", "statistik", "cringe", "traurig", "deep"],
    style: "pro",
    accent: "#2a78d6",
    brand: { org: "Abteilung Zwischenmenschliches", footer: "Vertraulich · Nicht an sie weiterleiten" },
    slides: [
      {
        type: "title",
        kicker: "Quartalsbericht Q4 / Geschäftsjahr 2026",
        heading: "Q4-Review: Meine Beziehung",
        subtitle: "Kennzahlen, Learnings und ein Ausblick, den niemand hören will",
        emoji: "💔",
      },
      {
        type: "agenda",
        heading: "Agenda",
        items: [
          "Management Summary",
          "Entwicklung der Kernkennzahlen",
          "Analyse: Wer hat angefangen",
          "Risikobetrachtung",
          "Maßnahmenkatalog",
          "Fragen (bitte keine)",
        ],
      },
      {
        type: "stats",
        heading: "Management Summary",
        stats: [
          { value: "−38 %", label: "Gute-Morgen-Nachrichten", note: "ggü. Vorquartal" },
          { value: "412", label: "Mal 'ist alles okay?'", note: "Antwortquote: 11 %" },
          { value: "1", label: "Gemeinsame Zukunftsvorstellung", note: "nicht deckungsgleich" },
        ],
        note: "Das Quartal war geprägt von strukturellem Schweigen bei gleichbleibend hohen Erwartungen.",
      },
      {
        type: "chart",
        heading: "Entwicklung Beziehungs-KPIs",
        chart: {
          kind: "column",
          unit: " Pkt.",
          data: [
            { label: "Q1", value: 94 },
            { label: "Q2", value: 81 },
            { label: "Q3", value: 47 },
            { label: "Q4", value: 12 },
          ],
          source: "Eigene Erhebung, n=1, voreingenommen",
        },
        note: "Der Abwärtstrend ab Q3 korreliert auffällig mit dem Kauf einer PlayStation.",
      },
      {
        type: "chart",
        heading: "Wer hat laut interner Analyse angefangen?",
        chart: {
          kind: "pie",
          unit: " %",
          data: [
            { label: "Sie", value: 61 },
            { label: "Die Umstände", value: 27 },
            { label: "Mein Humor", value: 9 },
            { label: "Ich", value: 3 },
          ],
          source: "Selbsterhebung, methodisch einwandfrei (von mir geprüft)",
        },
        note: "Die 3 % sind ein Zugeständnis an die wissenschaftliche Redlichkeit.",
      },
      {
        type: "compare",
        heading: "Soll / Ist",
        compare: {
          left: {
            title: "Geplant",
            items: [
              "Wochenende in Prag",
              "Gemeinsame Serie zu Ende schauen",
              "Ihre Eltern kennenlernen",
              "Wachsen als Mensch",
            ],
          },
          right: {
            title: "Realisiert",
            items: [
              "Wochenende im Bett, allein",
              "Serie allein zu Ende geschaut (Finale war okay)",
              "Ihre Eltern haben mich blockiert",
              "Gewachsen in der Breite",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Es liegt nicht an dir.",
        author: "Sie, 23:14 Uhr, während es offensichtlich an mir lag",
      },
      {
        type: "matrix",
        heading: "Portfolio-Analyse meiner Verhaltensweisen",
        matrix: {
          x: ["harmlos", "beziehungsgefährdend"],
          y: ["selten", "täglich"],
          points: [
            { label: "Sprachnachrichten > 7 Min.", x: 0.78, y: 0.82 },
            { label: "'Hab ich doch gesagt'", x: 0.88, y: 0.64 },
            { label: "Kochen", x: 0.18, y: 0.22 },
            { label: "Ranked bis 3 Uhr", x: 0.7, y: 0.9 },
            { label: "Blumen", x: 0.12, y: 0.06 },
          ],
        },
        note: "Oben rechts liegt der Handlungsbedarf. Dort liegt auch meine Persönlichkeit.",
      },
      {
        type: "timeline",
        heading: "Rückblick: Die entscheidenden Meilensteine",
        steps: [
          { when: "Januar", title: "Hochphase", text: "Wir waren das Paar, über das andere Paare streiten." },
          { when: "April", title: "Erste Warnsignale", text: "Sie fand meine Geschichten nicht mehr lustig. Ich habe sie trotzdem erzählt." },
          { when: "August", title: "Strukturwandel", text: "Getrennte Netflix-Profile. Rückblickend das Signal." },
          { when: "November", title: "Abschluss", text: "Ein Gespräch von 11 Minuten. Ich habe 9 davon geredet." },
        ],
      },
      {
        type: "bullets",
        heading: "Maßnahmenkatalog 2027",
        emoji: "📋",
        bullets: [
          "Implementierung eines Zuhör-Prozesses (Pilotphase, freiwillig)",
          "Reduktion der Nutzung des Wortes 'eigentlich' um 40 %",
          "Aufbau eines Frühwarnsystems für den Satz 'wir müssen reden'",
          "Keine gemeinsamen Streamingdienste mehr. Nie wieder. Schmerzhafte Lektion.",
        ],
        note: "Budget: emotional nicht vorhanden.",
      },
      {
        type: "bigtext",
        text: "Wir sehen das Quartal als Lernerfahrung.",
        note: "Alle anderen sehen es als Warnung.",
      },
      {
        type: "title",
        heading: "Vielen Dank für Ihre Aufmerksamkeit.",
        subtitle: "Rückfragen richten Sie bitte an sie. Sie antwortet nicht.",
        emoji: "🙏",
      },
    ],
  },

  // ============================================================
  // 2 — Der Gruppenchat: eine Organisationsanalyse
  // ============================================================
  {
    title: "Der Gruppenchat — eine Organisationsanalyse",
    emoji: "💬",
    categories: ["internet", "business"],
    tags: ["internet", "freundschaft", "statistik", "cringe", "arbeit"],
    style: "pro",
    accent: "#1baf7a",
    brand: { org: "Institut für digitale Gruppendynamik", footer: "Internes Papier · Screenshot verboten (ihr macht es trotzdem)" },
    slides: [
      {
        type: "title",
        kicker: "Organisationsdiagnostik · Fallstudie",
        heading: "Der Gruppenchat",
        subtitle: "Eine Organisationsanalyse einer Struktur ohne Zweck, Führung oder Ausweg",
        emoji: "💬",
      },
      {
        type: "stats",
        heading: "Die Organisation in Zahlen",
        stats: [
          { value: "14", label: "Mitglieder", note: "aktiv: 3" },
          { value: "9.482", label: "Nachrichten in 2026", note: "davon relevant: 6" },
          { value: "0", label: "beschlossene Treffen", note: "geplante Treffen: 31" },
        ],
      },
      {
        type: "chart",
        heading: "Nachrichtenaufkommen nach Rolle",
        chart: {
          kind: "bar",
          unit: " Nachrichten",
          data: [
            { label: "Der Dauersender", value: 4120 },
            { label: "Der Memeposter", value: 2890 },
            { label: "Die Organisatorin", value: 1740 },
            { label: "Die Daumen-hoch-Fraktion (9 Pers.)", value: 712 },
            { label: "Der Stille (liest alles)", value: 0 },
          ],
          source: "Chatverlauf, manuell ausgezählt, nachts, aus Verzweiflung",
        },
        note: "Der Stille hat seit 2023 nichts geschrieben, aber jedes Bild gespeichert.",
      },
      {
        type: "table",
        heading: "Rollenprofile",
        table: {
          columns: ["Rolle", "Kernkompetenz", "Risiko"],
          rows: [
            ["Der Organisator", "Doodle-Links verschicken", "Erscheint selbst nicht"],
            ["Die Sprachnachricht", "4:38 Minuten über nichts", "Hintergrundgeräusch: Autobahn"],
            ["Der Faktenchecker", "'das stimmt so nicht'", "Hat immer recht, wird gehasst"],
            ["Der Spätzünder", "Reagiert 3 Tage später mit 😂", "Zerstört jeden Kontext"],
            ["Der Admin", "Hat den Chat 2019 erstellt", "Spricht nicht mehr mit uns"],
          ],
        },
      },
      {
        type: "chart",
        heading: "Lebenszyklus einer Terminfindung",
        chart: {
          kind: "line",
          unit: " % Begeisterung",
          data: [
            { label: "Idee", value: 100 },
            { label: "Doodle", value: 74 },
            { label: "Erste Absage", value: 46 },
            { label: "Zweite Absage", value: 21 },
            { label: "'nächste Woche?'", value: 9 },
            { label: "Stille", value: 0 },
          ],
          source: "Längsschnittstudie über 7 gescheiterte Abende",
        },
      },
      {
        type: "compare",
        heading: "Selbstbild vs. Fremdbild der Gruppe",
        compare: {
          left: {
            title: "Wie wir uns sehen",
            items: [
              "Ein enger Kreis fürs Leben",
              "Humor auf hohem Niveau",
              "Wir melden uns, wenn was ist",
              "Spontan und lebendig",
            ],
          },
          right: {
            title: "Wie der Chat es belegt",
            items: [
              "Vier Leute, die sich Reels schicken",
              "Dasselbe Meme, dreimal, von drei Leuten",
              "Letztes 'wie geht's dir?': März",
              "Spontan abgesagt, jedes Mal",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Ich bin raus, mir ist was dazwischengekommen.",
        author: "Nichts. Es ist nichts dazwischengekommen.",
      },
      {
        type: "bullets",
        heading: "Identifizierte Prozessschwächen",
        emoji: "⚠️",
        bullets: [
          "Keine Eskalationsstufe zwischen 'Daumen hoch' und absoluter Funkstille",
          "Entscheidungen werden getroffen, aber nie verkündet",
          "Jede Diskussion endet in einem Screenshot aus einem anderen Chat",
          "Der Gruppenname wurde zuletzt 2021 geändert und ergibt keinen Sinn mehr",
        ],
      },
      {
        type: "meme",
        meme: { top: "14 MITGLIEDER", bottom: "3 HABEN GEANTWORTET" },
        emoji: "📱",
        vibe: "void",
      },
      {
        type: "timeline",
        heading: "Roadmap zur Reaktivierung",
        steps: [
          { when: "Phase 1", title: "Ein konkreter Vorschlag", text: "Mit Datum, Uhrzeit und Ort. Keine Frage, eine Ansage." },
          { when: "Phase 2", title: "Reduktion", text: "Chat auf die 4 Aktiven verkleinern. Die anderen merken es nicht." },
          { when: "Phase 3", title: "Realitätscheck", text: "Wir treffen uns tatsächlich. Es ist schön. Wir sagen das laut." },
          { when: "Phase 4", title: "Rückfall", text: "Drei Wochen später: Funkstille. Zurück zu Phase 1." },
        ],
      },
      {
        type: "bigtext",
        text: "Der Gruppenchat ist kein Kommunikationskanal. Er ist ein Mahnmal.",
      },
      {
        type: "title",
        heading: "Danke.",
        subtitle: "Ich stelle die Folien gleich in den Chat. Niemand wird sie öffnen.",
        emoji: "📎",
      },
    ],
  },

  // ============================================================
  // 3 — Warum mein Konto leer ist
  // ============================================================
  {
    title: "Warum mein Konto leer ist — ein Finanzbericht",
    emoji: "💸",
    categories: ["business", "therapie"],
    tags: ["geld", "statistik", "selbstzerstoerung", "essen", "cringe"],
    style: "pro",
    accent: "#e34948",
    brand: { org: "Private Vermögensverwaltung (Einzelfall)", footer: "Keine Anlageberatung · Eher eine Warnung" },
    slides: [
      {
        type: "title",
        kicker: "Jahresabschluss 2026 · ungeprüft",
        heading: "Warum mein Konto leer ist",
        subtitle: "Ein Finanzbericht mit vollständiger Transparenz und null Konsequenzen",
        emoji: "💸",
      },
      {
        type: "stats",
        heading: "Eckdaten",
        stats: [
          { value: "−2.847 €", label: "Jahresergebnis", note: "Vorjahr: −2.102 €" },
          { value: "73", label: "Lieferando-Bestellungen", note: "'nur noch heute'" },
          { value: "4", label: "Abos, die ich nicht nutze", note: "gefunden: 4 von vermutlich 9" },
        ],
      },
      {
        type: "chart",
        heading: "Ausgabenstruktur 2026",
        chart: {
          kind: "bar",
          unit: " €",
          data: [
            { label: "Essen, das ich hätte kochen können", value: 1840 },
            { label: "Dinge im Angebot (deshalb gekauft)", value: 960 },
            { label: "Abos", value: 612 },
            { label: "Taxi statt letzte Bahn", value: 430 },
            { label: "Sinnvolles", value: 95 },
          ],
          source: "Kontoauszug, gelesen mit einem Auge",
        },
        note: "Die Kategorie 'Sinnvolles' besteht vollständig aus einer Zahnarztrechnung.",
      },
      {
        type: "chart",
        heading: "Kontostand im Monatsverlauf",
        chart: {
          kind: "line",
          unit: " €",
          data: [
            { label: "1.", value: 1400 },
            { label: "3.", value: 880 },
            { label: "7.", value: 610 },
            { label: "14.", value: 240 },
            { label: "21.", value: 60 },
            { label: "28.", value: 4 },
          ],
          source: "Wiederholt sich jeden Monat, identisch, wie ein Naturgesetz",
        },
        note: "Der Knick am 3. ist die Miete. Der Rest bin ich.",
      },
      {
        type: "compare",
        heading: "Finanzplan vs. Finanzrealität",
        compare: {
          left: {
            title: "Der Plan (Januar)",
            items: [
              "300 € im Monat sparen",
              "Notgroschen aufbauen",
              "Haushaltsbuch führen",
              "Bewusster konsumieren",
            ],
          },
          right: {
            title: "Die Umsetzung",
            items: [
              "300 € im Monat, aber andersrum",
              "Notgroschen existiert, heißt jetzt Dispo",
              "Haushaltsbuch: 2 Einträge, 11. Januar",
              "Bewusst konsumiert: ja. Trotzdem konsumiert: auch ja.",
            ],
          },
        },
      },
      {
        type: "table",
        heading: "Top-Fehlinvestitionen",
        table: {
          columns: ["Position", "Kosten", "Nutzungsdauer"],
          rows: [
            ["Fitnessstudio-Jahresvertrag", "468 €", "3 Besuche"],
            ["Nudelmaschine", "89 €", "einmal, Ergebnis mittelmäßig"],
            ["Zweites Paar identischer Schuhe", "120 €", "noch im Karton"],
            ["Domain für eine Geschäftsidee", "14 €", "Idee vergessen"],
            ["Cocktails, Runde für alle", "92 €", "4 Sekunden Ansehen"],
          ],
        },
      },
      {
        type: "quote",
        quote: "Ich bin nicht schlecht mit Geld, ich habe nur zu wenig davon.",
        author: "Jemand, der schlecht mit Geld ist",
      },
      {
        type: "bullets",
        heading: "Ursachenanalyse",
        emoji: "🔍",
        bullets: [
          "Das Gehalt kommt monatlich. Meine Entscheidungen kommen sekündlich.",
          "Jede Bestellung einzeln war günstig. Das war der Trick.",
          "'Ich gönn mir das' ist keine Finanzstrategie, sondern ein Geräusch.",
          "Sparen funktioniert nur, wenn man danach nichts kauft. Das wurde mir nie gesagt.",
        ],
      },
      {
        type: "matrix",
        heading: "Ausgaben nach Reue und Betrag",
        matrix: {
          x: ["kein Bedauern", "tiefes Bedauern"],
          y: ["klein", "groß"],
          points: [
            { label: "Fitnessstudio", x: 0.9, y: 0.78 },
            { label: "Kaffee unterwegs", x: 0.35, y: 0.3 },
            { label: "Taxi 4 Uhr", x: 0.82, y: 0.45 },
            { label: "Geschenk für Mama", x: 0.06, y: 0.5 },
            { label: "Nudelmaschine", x: 0.68, y: 0.26 },
          ],
        },
      },
      {
        type: "timeline",
        heading: "Sanierungsplan",
        steps: [
          { when: "Woche 1", title: "Bestandsaufnahme", text: "Alle Abos kündigen. Außer zwei. Gut, drei." },
          { when: "Woche 2", title: "Kochen", text: "Einkaufen für 40 €, davon 6 Tage leben. Tag 3: Lieferando." },
          { when: "Monat 2", title: "Disziplin", text: "Funktioniert überraschend gut, bis ein Freund Geburtstag hat." },
          { when: "Monat 6", title: "Evaluation", text: "Kontostand identisch. Aber ich weiß jetzt, warum." },
        ],
      },
      {
        type: "bigtext",
        text: "Am Ende des Geldes ist noch so viel Monat übrig.",
        note: "Diesen Satz habe ich nicht erfunden, aber ich lebe ihn am intensivsten.",
      },
      {
        type: "title",
        heading: "Fragen?",
        subtitle: "Ich kann sie beantworten. Bezahlen kann ich nichts.",
        emoji: "🧾",
      },
    ],
  },

  // ============================================================
  // 4 — Die WG-Spülmaschine
  // ============================================================
  {
    title: "Die WG-Spülmaschine: Prozessoptimierung im Fokus",
    emoji: "🍽️",
    categories: ["alltag", "business"],
    tags: ["wohnen", "haushalt", "aggro", "statistik", "eskalation"],
    style: "pro",
    accent: "#eb6834",
    brand: { org: "WG Hinterhaus 3. OG · Qualitätsmanagement", footer: "Bitte diesen Ausdruck nicht an den Kühlschrank hängen" },
    slides: [
      {
        type: "title",
        kicker: "Prozessaudit · Küche · Q4",
        heading: "Die WG-Spülmaschine",
        subtitle: "Prozessoptimierung in einem System, das seit 14 Monaten keiner versteht",
        emoji: "🍽️",
      },
      {
        type: "agenda",
        heading: "Agenda",
        items: [
          "Ausgangslage",
          "Prozessanalyse: Der Zyklus",
          "Kennzahlen zur Beteiligung",
          "Konfliktpotenziale",
          "Zielbild 2027",
        ],
      },
      {
        type: "bullets",
        heading: "Ausgangslage",
        emoji: "📦",
        bullets: [
          "Die Spülmaschine ist voll. Sie ist seit Dienstag voll.",
          "Niemand weiß, ob sie sauber oder dreckig ist. Es gibt kein Protokoll.",
          "Neben der Maschine: ein zweiter, informeller Geschirrstapel. Er wächst.",
          "Zwei Bewohner behaupten, 'gestern erst ausgeräumt' zu haben. Beide lügen.",
        ],
      },
      {
        type: "chart",
        heading: "Beteiligung am Ausräumprozess",
        chart: {
          kind: "pie",
          unit: " %",
          data: [
            { label: "Ich", value: 64 },
            { label: "Lena", value: 28 },
            { label: "Jonas", value: 7 },
            { label: "Besuch, aus Höflichkeit", value: 1 },
          ],
          source: "Eigene Strichliste, hinter dem Brotkasten, seit Mai",
        },
        note: "Jonas' 7 % bestehen ausschließlich aus dem Entnehmen seiner eigenen Tasse.",
      },
      {
        type: "chart",
        heading: "Zeit bis zum Ausräumen nach Programmende",
        chart: {
          kind: "column",
          unit: " Std.",
          data: [
            { label: "Besuch angekündigt", value: 1 },
            { label: "Normalbetrieb", value: 31 },
            { label: "Niemand braucht Teller", value: 58 },
            { label: "Streit vorausgegangen", value: 96 },
          ],
          source: "Messung über 40 Zyklen",
        },
      },
      {
        type: "table",
        heading: "Sondermüll: Teile, die niemand einräumt",
        table: {
          columns: ["Gegenstand", "Begründung", "Standzeit"],
          rows: [
            ["Die große Pfanne", "'passt nicht rein'", "9 Tage"],
            ["Das scharfe Messer", "'muss man von Hand'", "permanent"],
            ["Der Pürierstab", "Angst", "seit Einzug"],
            ["Die Thermoskanne", "niemand weiß, wem sie gehört", "unbekannt"],
            ["Ein Brett", "Holz. Angeblich.", "ewig"],
          ],
        },
      },
      {
        type: "compare",
        heading: "Offizielle Regelung vs. gelebte Praxis",
        compare: {
          left: {
            title: "WG-Vertrag, Anlage 2",
            items: [
              "Wer zuletzt entnimmt, räumt aus",
              "Rotation im Wochenrhythmus",
              "Dreckiges Geschirr direkt einräumen",
              "Konflikte im WG-Plenum klären",
            ],
          },
          right: {
            title: "Tatsächlich",
            items: [
              "Wer es nicht mehr aushält, räumt aus",
              "Rotation: ich, ich, ich, Lena, ich",
              "Direkt einräumen = ins Becken stellen",
              "Konflikte werden passiv-aggressiv im Chat geklärt",
            ],
          },
        },
      },
      {
        type: "quote",
        quote: "Ich wollte das gleich machen.",
        author: "Jonas, über etwas, das er vor 4 Tagen gleich machen wollte",
      },
      {
        type: "meme",
        meme: { top: "SAUBER ODER DRECKIG", bottom: "NIEMAND WEISS ES. ALLE RIECHEN DRAN." },
        bg: "assets/flickr/dishwasher-kitchen-69.jpg",
        vibe: "toxic",
      },
      {
        type: "timeline",
        heading: "Eskalationsstufen",
        steps: [
          { when: "Stufe 1", title: "Der Hinweis", text: "'Die Maschine ist übrigens fertig.' Freundlich. Wirkungslos." },
          { when: "Stufe 2", title: "Der Zettel", text: "Am Schrank. Mit Ausrufezeichen. Wird gelesen und ignoriert." },
          { when: "Stufe 3", title: "Der Streik", text: "Ich räume nichts mehr aus. Die Küche wird unbenutzbar. Ich gebe nach Tag 3 auf." },
          { when: "Stufe 4", title: "Das Plenum", text: "90 Minuten. Ergebnis: ein Plan. Der Plan hält 6 Tage." },
        ],
      },
      {
        type: "stats",
        heading: "Zielbild 2027",
        stats: [
          { value: "< 12 Std.", label: "Ausräumzeit", note: "aktuell: 31 Std." },
          { value: "33 %", label: "Beteiligung je Person", note: "aktuell: 64 / 28 / 7" },
          { value: "0", label: "Zettel am Schrank", note: "aktuell: 4, davon 2 in Großbuchstaben" },
        ],
      },
      {
        type: "bigtext",
        text: "Eine Spülmaschine kann 12 Maßgedecke fassen. Eine WG keine einzige Absprache.",
      },
      {
        type: "title",
        heading: "Danke für Ihre Zeit.",
        subtitle: "Die Maschine ist übrigens immer noch fertig.",
        emoji: "🧽",
      },
    ],
  },

  // ============================================================
  // 5 — Schlaf-Audit
  // ============================================================
  {
    title: "Schlaf-Audit 2026 — Findings & Maßnahmen",
    emoji: "😴",
    categories: ["wissenschaft", "therapie"],
    tags: ["koerper", "zeit", "statistik", "selbstzerstoerung", "internet"],
    style: "pro",
    accent: "#4a3aa7",
    brand: { org: "Zentrum für Schlafforschung (Schlafzimmer)", footer: "Peer-Review ausstehend · dauerhaft" },
    slides: [
      {
        type: "title",
        kicker: "Audit-Bericht · Erhebungszeitraum: ein Jahr, jede Nacht",
        heading: "Schlaf-Audit 2026",
        subtitle: "Findings, Ursachen und ein Maßnahmenpaket, das ab morgen gilt. Also übermorgen.",
        emoji: "😴",
      },
      {
        type: "stats",
        heading: "Zentrale Befunde",
        stats: [
          { value: "5 h 12 min", label: "Ø Schlafdauer", note: "Empfehlung: 8 h" },
          { value: "01:47", label: "Ø Einschlafzeit", note: "Geplant: 23:00" },
          { value: "11", label: "Mal 'nur noch ein Video'", note: "pro Nacht" },
        ],
      },
      {
        type: "chart",
        heading: "Was zwischen Bett und Schlaf passiert",
        chart: {
          kind: "bar",
          unit: " Min.",
          data: [
            { label: "Handy, ziellos", value: 74 },
            { label: "Gedanken an 2014", value: 28 },
            { label: "Rechnen, wie viel Schlaf noch bleibt", value: 19 },
            { label: "Wasser holen (unnötig)", value: 6 },
            { label: "Tatsächliches Einschlafen", value: 4 },
          ],
          source: "Selbstbeobachtung, teilweise im Halbschlaf protokolliert",
        },
      },
      {
        type: "chart",
        heading: "Müdigkeit im Tagesverlauf",
        chart: {
          kind: "line",
          unit: " / 10",
          data: [
            { label: "07:00", value: 10 },
            { label: "10:00", value: 8 },
            { label: "14:00", value: 9 },
            { label: "18:00", value: 5 },
            { label: "22:00", value: 2 },
            { label: "01:00", value: 0 },
          ],
          source: "Eigenes Empfinden, stündlich erhoben",
        },
        note: "Um 01:00 Uhr bin ich der wachste, klügste und lustigste Mensch des Tages. Das ist das Problem.",
      },
      {
        type: "compare",
        heading: "Abendroutine: Anspruch und Wirklichkeit",
        compare: {
          left: {
            title: "Die empfohlene Routine",
            items: [
              "Kein Bildschirm ab 21:00",
              "Kamillentee",
              "Lesen, 20 Seiten",
              "Licht aus um 22:30",
            ],
          },
          right: {
            title: "Die gelebte Routine",
            items: [
              "Bildschirm 4 cm vor dem Gesicht",
              "Energy, 22:40, 'um wach zu bleiben für den Film'",
              "Gelesen: Kommentare unter einem Reel",
              "Licht aus um 01:30. Handy an bis 02:10.",
            ],
          },
        },
      },
      {
        type: "table",
        heading: "Gedanken nach Mitternacht, nach Relevanz",
        table: {
          columns: ["Gedanke", "Relevanz", "Bearbeitungszeit"],
          rows: [
            ["Peinliche Szene aus der 8. Klasse", "keine", "22 Min."],
            ["Habe ich den Herd aus?", "theoretisch hoch", "4 Min."],
            ["Wie Delfine schlafen", "null", "17 Min."],
            ["Was ich hätte antworten sollen", "vorbei", "31 Min."],
            ["Morgen wird alles anders", "sehr niedrig", "2 Min."],
          ],
        },
      },
      {
        type: "quote",
        quote: "Ich gehe jetzt schlafen.",
        author: "Ich, 23:10 Uhr, zwei Stunden vor dem Schlafen",
      },
      {
        type: "bullets",
        heading: "Identifizierte Risiken",
        emoji: "⚠️",
        bullets: [
          "Der Mittagsschlaf ist kein Ausgleich, sondern eine Investition in die nächste schlechte Nacht.",
          "Die Snooze-Taste wurde 2026 insgesamt 1.940 Mal betätigt. Sie hat nie geholfen.",
          "Koffein nach 16 Uhr wirkt. Darauf verlasse ich mich leider.",
          "Das Wochenende dient nicht der Erholung, sondern der Zeitzonenverschiebung.",
        ],
      },
      {
        type: "matrix",
        heading: "Maßnahmen nach Wirkung und Umsetzbarkeit",
        matrix: {
          x: ["leicht umsetzbar", "unrealistisch"],
          y: ["wenig Wirkung", "hohe Wirkung"],
          points: [
            { label: "Handy aus dem Zimmer", x: 0.86, y: 0.95 },
            { label: "Feste Schlafenszeit", x: 0.74, y: 0.8 },
            { label: "Vorhang zu", x: 0.1, y: 0.2 },
            { label: "Teurere Matratze", x: 0.5, y: 0.35 },
            { label: "Früher aufstehen", x: 0.92, y: 0.55 },
          ],
        },
        note: "Alles Wirksame liegt rechts. Rechts ist für mich nicht erreichbar.",
      },
      {
        type: "timeline",
        heading: "Umsetzungsplan",
        steps: [
          { when: "Tag 1", title: "Hochmotivierte Phase", text: "Handy im Flur. Um 23:00 im Bett. Ich fühle mich großartig." },
          { when: "Tag 2", title: "Erste Abweichung", text: "Handy im Flur, ich aber auch." },
          { when: "Tag 4", title: "Rückfall", text: "02:30. Ich schaue eine Doku über Zugunglücke. Freiwillig." },
          { when: "Tag 9", title: "Neustart", text: "Ab Montag. Montag ist ein guter Tag für so etwas." },
        ],
      },
      {
        type: "bigtext",
        text: "Ich bin nicht müde, weil ich zu wenig schlafe. Ich schlafe zu wenig, weil ich mir selbst nicht gehorche.",
      },
      {
        type: "title",
        heading: "Ende des Audits.",
        subtitle: "Nächste Prüfung: nächstes Jahr, gleiche Ergebnisse.",
        emoji: "🛏️",
      },
    ],
  },

  // ============================================================
  // 6 — Kundenzufriedenheitsanalyse: Meine Mutter
  // ============================================================
  {
    title: "Kundenzufriedenheitsanalyse: Meine Mutter",
    emoji: "📞",
    categories: ["therapie", "business"],
    tags: ["familie", "statistik", "cringe", "wholesome", "traurig"],
    style: "pro",
    accent: "#e87ba4",
    brand: { org: "Customer Success · Segment Familie", footer: "Sie liest das nie. Sie fragt aber nach, ob es gut lief." },
    slides: [
      {
        type: "title",
        kicker: "Kundenzufriedenheit · Key Account",
        heading: "Kundenzufriedenheitsanalyse: Meine Mutter",
        subtitle: "Der wichtigste Kunde im Portfolio. Betreuung: mangelhaft.",
        emoji: "📞",
      },
      {
        type: "stats",
        heading: "Account-Übersicht",
        stats: [
          { value: "26 J.", label: "Kundenbeziehung", note: "ununterbrochen" },
          { value: "NPS 92", label: "Weiterempfehlungsrate", note: "sie erzählt allen von mir" },
          { value: "11 %", label: "Rückrufquote meinerseits", note: "Ziel: 100 %" },
        ],
      },
      {
        type: "chart",
        heading: "Kontaktaufnahme nach Initiator",
        chart: {
          kind: "pie",
          unit: " %",
          data: [
            { label: "Sie ruft an", value: 71 },
            { label: "Sie schreibt", value: 22 },
            { label: "Ich melde mich", value: 6 },
            { label: "Ich brauche etwas", value: 1 },
          ],
          source: "Anrufliste, ehrlich ausgewertet, mit schlechtem Gewissen",
        },
        note: "Die 1 % 'ich brauche etwas' erzeugen 100 % der Hilfsbereitschaft.",
      },
      {
        type: "chart",
        heading: "Reaktionszeit auf eingehende Nachrichten",
        chart: {
          kind: "bar",
          unit: " Std.",
          data: [
            { label: "Freunde", value: 2 },
            { label: "Fremde im Internet", value: 1 },
            { label: "Arbeitgeber", value: 1 },
            { label: "Mama", value: 31 },
          ],
          source: "Eigene Chatverläufe. Das Ergebnis war nicht angenehm.",
        },
      },
      {
        type: "table",
        heading: "Leistungsbilanz",
        table: {
          columns: ["Leistung", "Von ihr", "Von mir"],
          rows: [
            ["Nachfragen, wie es geht", "wöchentlich", "an Geburtstagen"],
            ["Essen", "unaufgefordert, dreifache Menge", "einmal Pasta, versalzen"],
            ["Geduld", "unbegrenzt", "endet nach 4 Minuten"],
            ["Technischer Support", "nicht benötigt", "verweigert mit Seufzen"],
            ["Bedingungslose Unterstützung", "immer", "wenn es passt"],
          ],
        },
      },
      {
        type: "quote",
        quote: "Ich will ja gar nichts, ich wollte nur mal hören, wie's dir geht.",
        author: "Sie, nach 19 Tagen ohne Lebenszeichen von mir",
      },
      {
        type: "compare",
        heading: "Erwartung vs. Lieferung",
        compare: {
          left: {
            title: "Was sie sich wünscht",
            items: [
              "Ein Anruf, einfach so",
              "Dass ich mich gesund ernähre",
              "Ein Foto von meiner Wohnung",
              "Dass ich glücklich bin",
            ],
          },
          right: {
            title: "Was geliefert wird",
            items: [
              "Ein Anruf, wenn ich etwas brauche",
              "Ein Foto von Pasta als Beweis",
              "Ein Foto von einer aufgeräumten Ecke",
              "Ein 'läuft alles' per Sprachnachricht",
            ],
          },
        },
      },
      {
        type: "chart",
        heading: "Zufriedenheit nach Besuchsdauer",
        chart: {
          kind: "line",
          unit: " / 10",
          data: [
            { label: "Ankunft", value: 10 },
            { label: "Tag 1", value: 10 },
            { label: "Tag 2", value: 9 },
            { label: "Tag 3", value: 6 },
            { label: "Tag 4", value: 4 },
            { label: "Abreise", value: 10 },
          ],
          source: "Beidseitig erhoben, Ergebnisse decken sich erstaunlich",
        },
        note: "Der Abfall ab Tag 3 ist keine Kritik, sondern Physik.",
      },
      {
        type: "bullets",
        heading: "Handlungsempfehlungen",
        emoji: "✅",
        bullets: [
          "Einführung eines festen Anruftermins. Sonntags. Ohne Anlass.",
          "Reaktionszeit auf unter 6 Stunden senken. Das ist keine große Bitte.",
          "Bei Anrufen nicht nebenbei zocken. Sie hört die Tastatur. Sie hat es immer gehört.",
          "Mindestens einmal im Quartal fragen, wie es IHR geht. Zuhören. Nachfragen.",
        ],
      },
      {
        type: "bigtext",
        text: "Der treueste Kunde meines Lebens wurde seit 26 Jahren nie betreut, nur beliefert.",
      },
      {
        type: "title",
        heading: "Vielen Dank.",
        subtitle: "Ich rufe sie gleich an. Wirklich. Diesmal wirklich.",
        emoji: "☎️",
      },
    ],
  },

  // ============================================================
  // 7 — Der Döner-Index
  // ============================================================
  {
    title: "Der Döner-Index — eine volkswirtschaftliche Betrachtung",
    emoji: "🥙",
    categories: ["business", "gesellschaft"],
    tags: ["essen", "geld", "statistik", "politik", "pseudoscience"],
    style: "pro",
    accent: "#eda100",
    brand: { org: "Institut für angewandte Imbisswirtschaft", footer: "Methodik auf Nachfrage · es gibt keine" },
    slides: [
      {
        type: "title",
        kicker: "Volkswirtschaftliche Analyse · Jahresgutachten",
        heading: "Der Döner-Index",
        subtitle: "Warum ein Fladenbrot der ehrlichste Konjunkturindikator dieses Landes ist",
        emoji: "🥙",
      },
      {
        type: "agenda",
        heading: "Gliederung",
        items: [
          "Definition und Erkenntnisinteresse",
          "Preisentwicklung im Zeitverlauf",
          "Regionale Disparitäten",
          "Die Soße als sozialer Marker",
          "Politische Handlungsempfehlungen",
        ],
      },
      {
        type: "bullets",
        heading: "Erkenntnisinteresse",
        emoji: "📐",
        bullets: [
          "Der Verbraucherpreisindex misst 700 Güter. Der Döner-Index misst das Gefühl.",
          "Niemand merkt, wenn Versicherungen teurer werden. Jeder merkt den Sprung von 7 auf 8 Euro.",
          "Der Döner ist das letzte Produkt mit vollständiger Preistransparenz: Es steht auf einem Pappschild.",
          "Hypothese: Die Stimmung einer Nation ist eine Funktion des Dönerpreises.",
        ],
      },
      {
        type: "chart",
        heading: "Preisentwicklung (Standard, mit allem)",
        chart: {
          kind: "line",
          unit: " €",
          data: [
            { label: "2015", value: 3.5 },
            { label: "2018", value: 4 },
            { label: "2021", value: 5 },
            { label: "2023", value: 6.5 },
            { label: "2025", value: 7.5 },
            { label: "2026", value: 8 },
          ],
          source: "Vier Imbisse im Umkreis von 900 Metern",
        },
        note: "Der Knick 2021 markiert den Moment, in dem wir aufgehört haben, uns zu wundern.",
      },
      {
        type: "chart",
        heading: "Regionale Disparität 2026",
        chart: {
          kind: "bar",
          unit: " €",
          data: [
            { label: "München, Innenstadt", value: 9.5 },
            { label: "Hamburg", value: 8.5 },
            { label: "Berlin, touristisch", value: 8 },
            { label: "Berlin, der eine Laden", value: 5.5 },
            { label: "Kleinstadt, Betriebsblind GmbH", value: 6 },
          ],
          source: "Feldforschung während eines Umzugs",
        },
      },
      {
        type: "table",
        heading: "Preisaufschläge nach Komponente",
        table: {
          columns: ["Komponente", "Aufschlag", "Volkswirtschaftliche Bewertung"],
          rows: [
            ["Extra Fleisch", "+2,50 €", "Luxussegment"],
            ["Käse", "+1,00 €", "Mittelschicht-Signal"],
            ["Nur Salat", "±0,00 €", "wird stumm verurteilt"],
            ["Soße extra im Becher", "+0,50 €", "Oberschicht"],
            ["'Kannst du mehr Zwiebeln machen'", "+0,00 €", "soziales Kapital"],
          ],
        },
      },
      {
        type: "chart",
        heading: "Soßenwahl als sozialer Marker",
        chart: {
          kind: "pie",
          unit: " %",
          data: [
            { label: "Kräuter", value: 44 },
            { label: "Scharf", value: 31 },
            { label: "Cocktail", value: 19 },
            { label: "Alle drei", value: 6 },
          ],
          source: "Teilnehmende Beobachtung in der Warteschlange",
        },
        note: "'Alle drei' korreliert signifikant mit Alkoholkonsum und Selbstüberschätzung.",
      },
      {
        type: "quote",
        quote: "Acht Euro. Für einen Döner. Mein Opa hat ein Haus gebaut.",
        author: "Ein Mann in der Schlange, 2026, vollkommen zu Recht",
      },
      {
        type: "matrix",
        heading: "Imbiss-Positionierung",
        matrix: {
          x: ["günstig", "teuer"],
          y: ["mäßig", "herausragend"],
          points: [
            { label: "Der Laden am Bahnhof", x: 0.3, y: 0.12 },
            { label: "Der mit der Schlange", x: 0.42, y: 0.92 },
            { label: "Der mit Instagram-Account", x: 0.9, y: 0.4 },
            { label: "Der um 4 Uhr nachts", x: 0.55, y: 0.75 },
            { label: "Der im Einkaufszentrum", x: 0.8, y: 0.2 },
          ],
        },
        note: "'Der um 4 Uhr nachts' ist methodisch schwer zu erfassen, da die Erhebung dort regelmäßig scheitert.",
      },
      {
        type: "bullets",
        heading: "Politische Handlungsempfehlungen",
        emoji: "🏛️",
        bullets: [
          "Aufnahme des Döner-Index in die offizielle Berichterstattung der Bundesregierung",
          "Preisbremse bei 7,00 €, gegenfinanziert durch eine Abgabe auf Trüffelöl",
          "Verpflichtende Angabe der Soßenmenge in Milliliter",
          "Staatliche Anerkennung des Satzes 'mit allem, aber ohne Zwiebeln' als Kulturgut",
        ],
      },
      {
        type: "bigtext",
        text: "Wer den Dönerpreis kennt, braucht keine Konjunkturprognose.",
        note: "Und wer ihn bezahlt, braucht keine Rücklagen mehr.",
      },
      {
        type: "title",
        heading: "Vielen Dank für Ihre Aufmerksamkeit.",
        subtitle: "Das Gutachten liegt zur Einsicht aus. Beim Imbiss. Neben der Kasse.",
        emoji: "🧾",
      },
    ],
  },

  // ============================================================
  // 8 — Risikoanalyse: Nachricht an den Ex um 02:41 Uhr
  // ============================================================
  {
    title: "Risikoanalyse: Nachricht an den Ex um 02:41 Uhr",
    emoji: "📲",
    categories: ["therapie", "business"],
    tags: ["dating", "selbstzerstoerung", "statistik", "alkohol", "cringe", "internet"],
    style: "pro",
    accent: "#e34948",
    brand: { org: "Risikomanagement · Abteilung Nachtschicht", footer: "Freigabe verweigert · wurde trotzdem gesendet" },
    slides: [
      {
        type: "title",
        kicker: "Risikobewertung · Dringlichkeitsstufe: maximal",
        heading: "Nachricht an den Ex um 02:41 Uhr",
        subtitle: "Eine Risikoanalyse, erstellt um 02:39 Uhr, ignoriert um 02:41 Uhr",
        emoji: "📲",
      },
      {
        type: "stats",
        heading: "Ausgangslage",
        stats: [
          { value: "02:39", label: "Zeitpunkt der Analyse", note: "Entscheidungsfenster: 2 Min." },
          { value: "4", label: "Getränke", note: "selbst gezählt, also 6" },
          { value: "0 %", label: "Wahrscheinlichkeit eines guten Ausgangs", note: "robuste Schätzung" },
        ],
      },
      {
        type: "chart",
        heading: "Risikomatrix: mögliche Antworten",
        chart: {
          kind: "bar",
          unit: " %",
          data: [
            { label: "Keine Antwort", value: 52 },
            { label: "'Was willst du?'", value: 24 },
            { label: "Gelesen, keine Reaktion", value: 18 },
            { label: "Freundliche Antwort", value: 5 },
            { label: "Sie will auch reden", value: 1 },
          ],
          source: "Historische Daten aus 7 vergleichbaren Nächten",
        },
        note: "Das eine Prozent ist der Grund, warum diese Analyse jedes Mal scheitert.",
      },
      {
        type: "compare",
        heading: "Erwartete vs. tatsächliche Wirkung",
        compare: {
          left: {
            title: "Was ich glaube zu senden",
            items: [
              "Einen reifen, abgeklärten Text",
              "Ein Zeichen von Größe",
              "'Ich hoffe, dir geht's gut'",
              "Abschluss für uns beide",
            ],
          },
          right: {
            title: "Was tatsächlich ankommt",
            items: [
              "Drei Nachrichten, zwei Tippfehler",
              "Ein Hilferuf im Mantel der Reife",
              "'ich hoff dir gehts gut :)'",
              "Abschluss für niemanden",
            ],
          },
        },
      },
      {
        type: "timeline",
        heading: "Ablauf des Vorfalls",
        steps: [
          { when: "02:11", title: "Trigger", text: "Ein Lied. Es war nur ein Lied. Es hat gereicht." },
          { when: "02:34", title: "Recherche", text: "Profil aufgerufen. Keine neuen Informationen. Trotzdem 20 Minuten." },
          { when: "02:39", title: "Risikoanalyse", text: "Diese Folien. Ergebnis eindeutig: nicht senden." },
          { when: "02:41", title: "Senden", text: "Gesendet." },
          { when: "02:42", title: "Erkenntnis", text: "Sofortige, vollständige Klarheit. Zwei Minuten zu spät." },
          { when: "09:15", title: "Nachbereitung", text: "Gelesen um 07:02. Keine Antwort. Der Tag beginnt mit Demut." },
        ],
      },
      {
        type: "quote",
        quote: "Ich schreib ihr nur kurz was Nettes, das ist nichts Großes.",
        author: "Der gefährlichste Satz der deutschen Sprache",
      },
      {
        type: "table",
        heading: "Kontrollmechanismen und ihr Versagen",
        table: {
          columns: ["Maßnahme", "Status", "Warum gescheitert"],
          rows: [
            ["Nummer gelöscht", "umgangen", "auswendig gelernt"],
            ["Freund als Vier-Augen-Prinzip", "umgangen", "schlief"],
            ["Handy in anderen Raum", "umgangen", "aufgestanden, extra"],
            ["Instagram blockiert", "umgangen", "entblockt, 02:28"],
            ["Selbstbeherrschung", "nicht vorhanden", "siehe Getränke"],
          ],
        },
      },
      {
        type: "meme",
        meme: { top: "DIE ANALYSE SAGTE NEIN", bottom: "ICH HABE TROTZDEM GESENDET" },
        bg: "assets/flickr/phone-call-172.jpg",
        vibe: "fire",
      },
      {
        type: "chart",
        heading: "Selbstachtung im Nachtverlauf",
        chart: {
          kind: "line",
          unit: " %",
          data: [
            { label: "22:00", value: 80 },
            { label: "00:00", value: 65 },
            { label: "02:00", value: 40 },
            { label: "02:41", value: 38 },
            { label: "02:42", value: 4 },
            { label: "09:00", value: 2 },
          ],
          source: "Rekonstruiert aus Erinnerungsfragmenten",
        },
      },
      {
        type: "bullets",
        heading: "Empfohlene Maßnahmen für das nächste Mal",
        emoji: "🛑",
        bullets: [
          "Nachrichten nach 1 Uhr in die Entwürfe. Morgens lesen. Morgens lachen. Morgens löschen.",
          "Einführung einer verbindlichen Freigabeinstanz (eine nüchterne Person mit Rückgrat).",
          "Das Lied aus allen Playlists entfernen. Alle. Auch die von 2019.",
          "Akzeptieren, dass 'kurz was Nettes' nie kurz, nie nett und nie nur eine Nachricht ist.",
        ],
      },
      {
        type: "bigtext",
        text: "Das Risiko war vollständig bekannt, sauber quantifiziert und exakt dokumentiert.",
        note: "Und dann habe ich auf Senden gedrückt.",
      },
      {
        type: "title",
        heading: "Ende der Analyse.",
        subtitle: "Nächste Risikobewertung: vermutlich Samstag, gleiche Uhrzeit.",
        emoji: "🌙",
      },
    ],
  },

  // ============================================================
  // 9 — R6: Jahresbericht an die Aktionäre
  // ============================================================
  {
    title: "Rainbow Six Siege — Jahresbericht an die Aktionäre",
    emoji: "📈",
    categories: ["gaming", "business"],
    tags: ["r6", "gaming", "statistik", "buzzwords", "aggro", "selbstzerstoerung"],
    style: "pro",
    accent: "#2a78d6",
    brand: { org: "Siege Holding AG · Investor Relations", footer: "Zukunftsgerichtete Aussagen · insbesondere 'nächste Season wird besser'" },
    slides: [
      {
        type: "title",
        kicker: "Geschäftsbericht 2026 · Hauptversammlung",
        heading: "Jahresbericht an die Aktionäre",
        subtitle: "Mein Rainbow-Six-Jahr in Zahlen, vorgetragen mit dem Ernst eines Vorstands",
        emoji: "📈",
      },
      {
        type: "agenda",
        heading: "Tagesordnung",
        items: [
          "Bericht des Vorstands",
          "Entwicklung der operativen Kennzahlen",
          "Segmentbericht: Attack / Defend",
          "Sonderthema: das Team",
          "Ausblick und Dividende",
        ],
      },
      {
        type: "stats",
        heading: "Geschäftsjahr auf einen Blick",
        stats: [
          { value: "1.284", label: "Gespielte Matches", note: "+18 % ggü. Vorjahr" },
          { value: "0,91", label: "K/D-Ratio", note: "Prognose war 1,4" },
          { value: "412 h", label: "Zeitinvestment", note: "entspricht 10 Arbeitswochen" },
        ],
      },
      {
        type: "chart",
        heading: "Todesursachen im Portfolio",
        chart: {
          kind: "bar",
          unit: " %",
          data: [
            { label: "Zu schnell geöffnete Tür", value: 34 },
            { label: "Teamkill (erlitten)", value: 21 },
            { label: "Teamkill (verursacht)", value: 17 },
            { label: "Rotation ohne Plan", value: 15 },
            { label: "Fairer Gunfight", value: 13 },
          ],
          source: "Eigene Replays, teilweise unter Tränen gesichtet",
        },
        note: "Nur 13 % der Verluste waren spielerisch begründet. Der Rest war Charakter.",
      },
      {
        type: "chart",
        heading: "Winrate nach Tageszeit",
        chart: {
          kind: "column",
          unit: " %",
          data: [
            { label: "14 Uhr", value: 58 },
            { label: "18 Uhr", value: 54 },
            { label: "21 Uhr", value: 47 },
            { label: "00 Uhr", value: 38 },
            { label: "03 Uhr", value: 19 },
          ],
          source: "Vollerhebung, schmerzhaft eindeutig",
        },
        note: "Der Vorstand empfiehlt die Einstellung des Nachtgeschäfts. Der Vorstand wird sich nicht daran halten.",
      },
      {
        type: "compare",
        heading: "Segmentbericht",
        compare: {
          left: {
            title: "Attack",
            items: [
              "Strategie wird im Vorbereitungsfenster besprochen",
              "Strategie wird in Sekunde 3 verworfen",
              "Drohne stirbt früh, Informationen auch",
              "Winrate: 44 %",
            ],
          },
          right: {
            title: "Defend",
            items: [
              "Ich verstärke die falsche Wand",
              "Ich roame und sterbe als Erster",
              "Ich komme zurück, der Site ist weg",
              "Winrate: 51 %",
            ],
          },
        },
      },
      {
        type: "table",
        heading: "Risikobericht: das Team",
        table: {
          columns: ["Risiko", "Eintritt", "Gegenmaßnahme"],
          rows: [
            ["Der Mikro-Atmer", "jedes Match", "keine"],
            ["Der Pre-Round-Leaver", "28 %", "keine"],
            ["Der stille Carry", "4 %", "nicht ansprechen, nicht erschrecken"],
            ["Der Kommentator ('das war Lag')", "61 %", "stumm schalten, aber spät"],
            ["Ich selbst", "100 %", "nicht lösbar"],
          ],
        },
      },
      {
        type: "quote",
        quote: "Letztes Match, dann gehe ich schlafen.",
        author: "Vorstandsmitteilung, 23:10 Uhr, Geschäftsjahr 2026, täglich wiederholt",
      },
      {
        type: "timeline",
        heading: "Wesentliche Ereignisse des Geschäftsjahres",
        steps: [
          { when: "Q1", title: "Aufstieg", text: "Platin erreicht. Screenshot gemacht. Familie informiert." },
          { when: "Q2", title: "Korrektur", text: "Zurück zu Gold. Screenshot gelöscht." },
          { when: "Q3", title: "Restrukturierung", text: "Neue Maus gekauft. Keine messbare Wirkung. Teure Erkenntnis." },
          { when: "Q4", title: "Stabilisierung", text: "Erwartungen an mich selbst gesenkt. Erstmals Freude am Spiel." },
        ],
      },
      {
        type: "bullets",
        heading: "Ausblick 2027",
        emoji: "🎯",
        bullets: [
          "Konsequente Nutzung der Drohne vor dem Betreten des Gebäudes (Pilotprojekt)",
          "Kommunikation in ganzen Sätzen statt in Geräuschen",
          "Reduktion der Selbstgespräche um 30 % (sie helfen nicht, sie dokumentieren nur)",
          "Keine Ranked-Matches nach Mitternacht. Diese Zusage gilt wie jedes Jahr.",
        ],
      },
      {
        type: "bigtext",
        text: "Die Dividende beträgt null. Ausgeschüttet wird ausschließlich Erfahrung.",
      },
      {
        type: "title",
        heading: "Vielen Dank, meine Damen und Herren.",
        subtitle: "Die Aussprache findet im Voice-Chat statt. Schreien Sie durcheinander.",
        emoji: "🎮",
      },
    ],
  },

  // ============================================================
  // 10 — Machbarkeitsstudie: Ich stehe morgen um 6 Uhr auf
  // ============================================================
  {
    title: "Machbarkeitsstudie: Ich stehe morgen um 6 Uhr auf",
    emoji: "⏰",
    categories: ["business", "alltag"],
    tags: ["zeit", "arbeit", "selbstzerstoerung", "statistik", "koerper"],
    style: "pro",
    accent: "#1baf7a",
    brand: { org: "Projektbüro Morgenroutine", footer: "Projektstatus: rot · seit 2019" },
    slides: [
      {
        type: "title",
        kicker: "Machbarkeitsstudie · Projekt 'Frühaufsteher'",
        heading: "Ich stehe morgen um 6 Uhr auf",
        subtitle: "Eine Machbarkeitsstudie zu einem Vorhaben, das bereits 340 Mal gescheitert ist",
        emoji: "⏰",
      },
      {
        type: "bullets",
        heading: "Projektziel",
        emoji: "🎯",
        bullets: [
          "Aufstehen um 06:00 Uhr. Einmalig. Als Nachweis der grundsätzlichen Möglichkeit.",
          "Danach: Sport, Frühstück, Lesen — in dieser Reihenfolge, vor 08:00 Uhr.",
          "Ich werde ein anderer Mensch sein. Ein besserer. Einer, der Vorhänge öffnet.",
          "Projektlaufzeit: eine Nacht. Projektrisiko: ich.",
        ],
      },
      {
        type: "stats",
        heading: "Historische Projektbilanz",
        stats: [
          { value: "340", label: "Versuche seit 2019", note: "dokumentiert: 12" },
          { value: "3", label: "Erfolge", note: "zweimal wegen Flug, einmal Zahnarzt" },
          { value: "0,9 %", label: "Erfolgsquote", note: "ohne externen Zwang: 0,0 %" },
        ],
      },
      {
        type: "chart",
        heading: "Weckerverhalten im Zeitverlauf",
        chart: {
          kind: "column",
          unit: " Min. nach 06:00",
          data: [
            { label: "Wecker 1", value: 0 },
            { label: "Snooze 1", value: 9 },
            { label: "Snooze 2", value: 18 },
            { label: "Snooze 3", value: 27 },
            { label: "Panik-Aufwachen", value: 94 },
          ],
          source: "Protokoll von 14 aufeinanderfolgenden Werktagen",
        },
        note: "Die eigentliche Weckfunktion übernimmt nicht der Wecker, sondern die Angst.",
      },
      {
        type: "compare",
        heading: "Der Abend davor",
        compare: {
          left: {
            title: "Was geplant war",
            items: [
              "22:00 Uhr Licht aus",
              "Klamotten rausgelegt",
              "Wecker ans andere Ende des Zimmers",
              "Kein Koffein nach 15 Uhr",
            ],
          },
          right: {
            title: "Was geschah",
            items: [
              "01:20 Uhr, noch eine Folge",
              "Klamotten: der Stuhl, wie immer",
              "Wecker: in der Hand, beim Einschlafen",
              "Eistee um 23:40, 'ist ja kein Kaffee'",
            ],
          },
        },
      },
      {
        type: "matrix",
        heading: "Erfolgsfaktoren",
        matrix: {
          x: ["unter meiner Kontrolle", "außerhalb"],
          y: ["irrelevant", "entscheidend"],
          points: [
            { label: "Einschlafzeit", x: 0.14, y: 0.93 },
            { label: "Ein Termin, der wehtut", x: 0.85, y: 0.88 },
            { label: "Gute Absichten", x: 0.2, y: 0.08 },
            { label: "Wetter", x: 0.95, y: 0.3 },
            { label: "Neue Wecker-App", x: 0.1, y: 0.12 },
          ],
        },
        note: "Der einzige verlässliche Faktor liegt außerhalb meiner Kontrolle: Fremdverschulden.",
      },
      {
        type: "quote",
        quote: "Morgen fange ich richtig an.",
        author: "Projektleitung, jeden Abend, seit sieben Jahren",
      },
      {
        type: "table",
        heading: "Ausreden nach Qualität",
        table: {
          columns: ["Ausrede", "Glaubwürdigkeit", "Verwendet"],
          rows: [
            ["'Ich habe schlecht geschlafen'", "hoch", "132 ×"],
            ["'Mein Körper braucht das'", "mittel", "88 ×"],
            ["'Ich bin eher ein Abendmensch'", "wissenschaftlich klingend", "61 ×"],
            ["'Der Wecker ist nicht gegangen'", "niedrig", "40 ×"],
            ["'Es war dunkel draußen'", "im Winter zutreffend", "19 ×"],
          ],
        },
      },
      {
        type: "timeline",
        heading: "Ablauf des Projekttages (Prognose)",
        steps: [
          { when: "06:00", title: "Weckruf", text: "Der Plan ist aktiv. Ich bin wach. Theoretisch." },
          { when: "06:09", title: "Erste Abweichung", text: "'Nur neun Minuten' ist der Anfang vom Ende." },
          { when: "07:34", title: "Projektabbruch", text: "Aufwachen, Panik, kein Frühstück, kein Sport, kein Buch." },
          { when: "22:00", title: "Lessons Learned", text: "Ursachen analysiert. Erkenntnisse klar. Morgen wieder 6 Uhr." },
        ],
      },
      {
        type: "bullets",
        heading: "Fazit der Machbarkeitsstudie",
        emoji: "📄",
        bullets: [
          "Das Projekt ist technisch machbar. Der Wecker funktioniert einwandfrei.",
          "Das Projekt ist organisatorisch machbar. Der Abend ist steuerbar.",
          "Das Projekt scheitert ausschließlich an der Projektleitung.",
          "Empfehlung: Projektleitung austauschen. Alternative Kandidaten: keine.",
        ],
      },
      {
        type: "bigtext",
        text: "Machbar: ja. Wahrscheinlich: nein. Geplant: trotzdem.",
      },
      {
        type: "title",
        heading: "Ende der Präsentation.",
        subtitle: "Ich gehe jetzt schlafen. Es ist 01:50 Uhr. Der Wecker steht auf 6.",
        emoji: "😶",
      },
    ],
  },

];

window.PRESENTATIONS.push(...DECKS_PRO);
