// PowerPointless — Deck-Pack: "Brainrot" (style: chaos)
//
// Vollbild, Impact-Typo, kein Respekt. Layouts: title / bullets / meme /
// bigtext / quote / stats / timeline / table
// Kategorien + Tags siehe data/meta.js

const DECKS_CHAOS = [

  // ============================================================
  // 1 — Der Drucker hasst mich
  // ============================================================
  {
    title: "Mein Drucker hasst mich — eine Beweisführung",
    emoji: "🖨️",
    categories: ["verschwoerung", "alltag"],
    tags: ["technik", "aggro", "paranoia", "eskalation", "arbeit"],
    style: "chaos",
    vibe: "toxic",
    slides: [
      {
        type: "title",
        heading: "Mein Drucker hasst mich",
        subtitle: "Eine Beweisführung in acht Punkten und einem Schrei",
        emoji: "🖨️",
        vibe: "toxic",
        bg: "assets/flickr/robot-broken-146.jpg",
      },
      {
        type: "bullets",
        heading: "Die These",
        emoji: "⚡",
        vibe: "toxic",
        bullets: [
          "Dieses Gerät hat ein Bewusstsein. Und es hat Prioritäten.",
          "Es funktioniert. Es funktioniert nur nie dann, wenn ich es brauche.",
          "Monatelang Ruhe. Dann, 20 Minuten vor der Abgabe: Papierstau.",
          "Papier war keins drin. Es hat einen Stau erfunden. Aus dem Nichts.",
        ],
      },
      {
        type: "meme",
        meme: { top: "GELB IST LEER", bottom: "ICH DRUCKE SCHWARZ-WEISS" },
        bg: "assets/flickr/circuit-electric-149.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Indizienkette",
        emoji: "🔍",
        vibe: "toxic",
        bullets: [
          "Er hört auf zu drucken, sobald ich den Raum verlasse. Jedes Mal.",
          "Er ist offline. Das Kabel ist drin. Das WLAN geht. Er ist offline.",
          "Er druckt eine Testseite in perfekter Qualität, um mich zu verhöhnen.",
          "Seite 1 von 1 wird gedruckt. Es kommen 14 Seiten. Alle leer. Eine mit einem Strich.",
        ],
      },
      {
        type: "bigtext",
        text: "DRUCKAUFTRAG WIRD GESENDET",
        note: "(seit 41 Minuten)",
        vibe: "void",
      },
      {
        type: "bullets",
        heading: "Die Eskalationsstufen",
        emoji: "🌡️",
        vibe: "fire",
        bullets: [
          "Stufe 1: Freundlich neu starten. 'Vielleicht war es ein Versehen.'",
          "Stufe 2: Kabel raus, Kabel rein. Das wirkt bei Menschen auch.",
          "Stufe 3: Treiber neu installieren. 45 Minuten. Keine Verbesserung.",
          "Stufe 4: Mit ihm reden. Laut. Vorwurfsvoll. In vollem Ernst.",
          "Stufe 5: Schlagen. Funktioniert manchmal. Das ist das Schlimmste daran.",
        ],
      },
      {
        type: "meme",
        meme: { top: "PAPIERSTAU", bottom: "ES IST KEIN PAPIER DRIN" },
        bg: "assets/flickr/keyboard-broken-119.jpg",
        vibe: "fire",
      },
      {
        type: "quote",
        quote: "Fehler 0x000006ba.",
        author: "Der Drucker, der genau weiß, dass ich das nicht nachschlagen werde",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Wer steckt dahinter?",
        emoji: "👁️",
        vibe: "noir",
        bullets: [
          "Die Tintenindustrie. Offensichtlich. Tinte kostet pro Liter mehr als alles andere auf diesem Planeten.",
          "Der Hersteller, der nach 3 Jahren einen stillen Schalter umlegt.",
          "Möglicherweise die Tauben. Siehe gesonderte Präsentation.",
          "Aber vor allem: er selbst. Er hat sich radikalisiert.",
        ],
      },
      {
        type: "stats",
        heading: "Bilanz dieses Haushalts",
        vibe: "toxic",
        stats: [
          { value: "4", label: "Drucker in 9 Jahren", note: "alle gleich" },
          { value: "0", label: "Mal auf Anhieb gedruckt", note: "nicht ein einziges Mal" },
          { value: "312 €", label: "Für Tinte", note: "Gerät hat 69 € gekostet" },
        ],
      },
      {
        type: "meme",
        meme: { top: "ICH GEHE JETZT IN DEN COPYSHOP", bottom: "DU HAST GEWONNEN" },
        bg: "assets/flickr/explosion-smoke-99.jpg",
        vibe: "fire",
      },
      {
        type: "title",
        heading: "Danke.",
        subtitle: "Diese Folien konnte ich nicht ausdrucken. Ich denke, Sie verstehen warum.",
        emoji: "🖨️",
        vibe: "toxic",
      },
    ],
  },

  // ============================================================
  // 2 — Mückenjagd um 3 Uhr nachts
  // ============================================================
  {
    title: "Mückenjagd um 3 Uhr nachts — ein Kriegsbericht",
    emoji: "🦟",
    categories: ["alltag"],
    tags: ["tiere", "eskalation", "aggro", "zeit", "wohnen"],
    style: "chaos",
    vibe: "noir",
    slides: [
      {
        type: "title",
        heading: "Mückenjagd um 3 Uhr nachts",
        subtitle: "Ein Kriegsbericht von der Front. Die Front ist mein Schlafzimmer.",
        emoji: "🦟",
        vibe: "noir",
        bg: "assets/flickr/dark-figure-190.jpg",
      },
      {
        type: "bullets",
        heading: "Lagebericht 02:58 Uhr",
        emoji: "🌑",
        vibe: "noir",
        bullets: [
          "Der Feind ist im Raum. Position unbekannt. Absicht eindeutig.",
          "Ich war eingeschlafen. Ich war GLÜCKLICH.",
          "Sie fliegt genau so lange ans Ohr, bis ich wach bin. Dann verschwindet sie.",
          "Das ist keine Nahrungsaufnahme. Das ist psychologische Kriegsführung.",
        ],
      },
      {
        type: "meme",
        meme: { top: "LICHT AN", bottom: "SIE IST WEG" },
        bg: "assets/flickr/silhouette-night-121.jpg",
        vibe: "void",
      },
      {
        type: "bullets",
        heading: "Taktische Analyse des Gegners",
        emoji: "🎯",
        vibe: "noir",
        bullets: [
          "Sie operiert ausschließlich nachts und ausschließlich in Ohrnähe.",
          "Bei Licht: vollständige Tarnung an der weißen Wand. Unauffindbar.",
          "Bei Dunkelheit: sofortiger Angriff, maximale Lautstärke.",
          "Sie kennt meine Schlafposition besser als ich selbst.",
        ],
      },
      {
        type: "bigtext",
        text: "BZZZZZZZ",
        note: "exakt 4 Zentimeter neben dem rechten Ohr",
        vibe: "fire",
      },
      {
        type: "timeline",
        heading: "Chronik der Nacht",
        vibe: "noir",
        steps: [
          { when: "02:58", title: "Erstkontakt", text: "Das Geräusch. Sofortiges Hochfahren aller Systeme." },
          { when: "03:04", title: "Erste Offensive", text: "Licht an. Zeitung in der Hand. Nichts. Absolut nichts." },
          { when: "03:19", title: "Falle", text: "Licht aus, Arm bereit, Atem angehalten. Sie wartet länger als ich." },
          { when: "03:41", title: "Totaler Krieg", text: "Alle Lichter an. Bett abgezogen. Vorhänge geprüft. Nachbarn vermutlich wach." },
          { when: "04:12", title: "Treffer", text: "An der Decke. Mit einem Hausschuh. Über dem Bett. Ein Fleck. MEIN Blut." },
          { when: "04:14", title: "Frieden", text: "Ich lege mich hin. Der Wecker klingelt in 106 Minuten." },
        ],
      },
      {
        type: "bullets",
        heading: "Eingesetzte Waffensysteme",
        emoji: "🔨",
        vibe: "fire",
        bullets: [
          "Hand (ungenau, laut, verletzt hauptsächlich mich selbst)",
          "Kissen (Flächenwirkung, zerstört Frisur und Würde)",
          "Handy-Taschenlampe (verrät meine Position, taktisch fragwürdig)",
          "Das Buch vom Nachttisch, das ich nie gelesen habe (erster sinnvoller Einsatz)",
        ],
      },
      {
        type: "meme",
        meme: { top: "SIE HAT MICH 6 MAL GESTOCHEN", bottom: "ICH HABE SIE EINMAL GETROFFEN" },
        bg: "assets/flickr/crosshair-red-153.jpg",
        vibe: "fire",
      },
      {
        type: "stats",
        heading: "Verlustbilanz",
        vibe: "noir",
        stats: [
          { value: "1 h 16", label: "Schlaf verloren", note: "nicht wiederbringlich" },
          { value: "6", label: "Stiche", note: "davon 4 unerreichbar" },
          { value: "1", label: "Blutfleck an der Decke", note: "bleibt bis zum Auszug" },
        ],
      },
      {
        type: "quote",
        quote: "Es ist doch nur eine Mücke.",
        author: "Jemand, der noch nie um 3 Uhr nachts auf einem Stuhl stand",
        vibe: "void",
      },
      {
        type: "bullets",
        heading: "Lehren für die nächste Nacht",
        emoji: "📜",
        vibe: "noir",
        bullets: [
          "Fenster um 21 Uhr schließen. Immer. Auch bei 29 Grad. Es ist die Hölle, aber es ist eine ruhige Hölle.",
          "Nicht aufstehen. Sie gewinnt, sobald du aufstehst.",
          "Der Hausschuh ist dem Buch überlegen. Griffigkeit schlägt Fläche.",
          "Rache ist kein Konzept bei einem Tier mit 14 Tagen Lebenserwartung. Aber sie fühlt sich gut an.",
        ],
      },
      {
        type: "title",
        heading: "Ende des Berichts.",
        subtitle: "Ich höre sie immer noch. Sie ist tot. Ich höre sie trotzdem.",
        emoji: "🦟",
        vibe: "noir",
      },
    ],
  },

  // ============================================================
  // 3 — Die stille Hierarchie im Fitnessstudio
  // ============================================================
  {
    title: "Die stille Hierarchie im Fitnessstudio",
    emoji: "🏋️",
    categories: ["gesellschaft", "alltag"],
    tags: ["sport", "cringe", "koerper", "absurd", "arbeit"],
    style: "chaos",
    vibe: "vapor",
    slides: [
      {
        type: "title",
        heading: "Die stille Hierarchie im Fitnessstudio",
        subtitle: "Niemand spricht darüber. Jeder kennt seinen Platz.",
        emoji: "🏋️",
        vibe: "vapor",
        bg: "assets/flickr/mirrors-reflection-127.jpg",
      },
      {
        type: "bullets",
        heading: "Die Grundordnung",
        emoji: "📊",
        vibe: "vapor",
        bullets: [
          "Es gibt keine Regeln. Es gibt nur Blicke.",
          "Deine Position ergibt sich aus Gewicht, Lautstärke und Selbstverständlichkeit.",
          "Wer fragt, wie das Gerät funktioniert, verliert. Sofort. Dauerhaft.",
          "Wer ein Handtuch dabeihat, ist mindestens Mittelschicht.",
        ],
      },
      {
        type: "table",
        heading: "Die Kasten",
        vibe: "vapor",
        table: {
          columns: ["Kaste", "Erkennungsmerkmal", "Rechte"],
          rows: [
            ["Der Stammgast", "kennt alle Namen, grüßt niemanden", "alles"],
            ["Der Laute", "stöhnt, knallt Gewichte", "Bankdrücken, immer"],
            ["Die Kompetente", "perfekte Form, kein Blickkontakt", "jedes Gerät"],
            ["Der Cardio-Flüchtling", "Laufband, Kapuze, Blick nach unten", "Laufband 4"],
            ["Der Neue", "Jeansshorts, kein Plan", "keine"],
          ],
        },
      },
      {
        type: "meme",
        meme: { top: "ER MACHT 12 SÄTZE AM HANDY", bottom: "ICH WARTE SEIT 20 MINUTEN" },
        bg: "assets/flickr/phone-scroll-51.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Das Gesetz der Hantelbank",
        emoji: "⚖️",
        vibe: "vapor",
        bullets: [
          "Wer sitzt, besitzt. Unabhängig davon, ob trainiert wird.",
          "'Bist du noch dran?' ist keine Frage, sondern eine Kriegserklärung.",
          "Mitbenutzen ist theoretisch möglich und praktisch undenkbar.",
          "Die Scheiben zurückräumen ist Pflicht. Niemand tut es. Niemand sagt etwas.",
        ],
      },
      {
        type: "stats",
        heading: "Feldbeobachtung, Dienstag 18:30",
        vibe: "vapor",
        stats: [
          { value: "31 %", label: "Trainieren tatsächlich", note: "Rest: Pause, Handy, Spiegel" },
          { value: "0", label: "Gespräche zwischen Fremden", note: "in 90 Minuten" },
          { value: "7", label: "Blicke in den Spiegel pro Satz", note: "als Qualitätskontrolle deklariert" },
        ],
      },
      {
        type: "bullets",
        heading: "Der Spiegel",
        emoji: "🪞",
        vibe: "vapor",
        bullets: [
          "Offiziell dient er der Haltungskontrolle.",
          "Tatsächlich ist er ein soziales Netzwerk mit einem einzigen Nutzer.",
          "Jeder schaut rein. Jeder tut so, als würde er nicht reinschauen.",
          "Beim Blickkontakt im Spiegel verlieren beide. Es gibt keinen Gewinner.",
        ],
      },
      {
        type: "meme",
        meme: { top: "ICH TRAINIERE BRUST", bottom: "SEIT 3 JAHREN, JEDEN MONTAG" },
        bg: "assets/flickr/runner-sprint-75.jpg",
        vibe: "toxic",
      },
      {
        type: "quote",
        quote: "Kannst du mir mal spotten?",
        author: "Die höchste Form von Vertrauen, die dieses Gebäude kennt",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Aufstiegswege",
        emoji: "🪜",
        vibe: "vapor",
        bullets: [
          "Regelmäßigkeit. Nach 6 Monaten nickt dir jemand zu. Nach 12 nickst du zurück.",
          "Eine eigene Trinkflasche mit Namen drauf. Signalisiert Ernsthaftigkeit.",
          "Ein Gewicht bewegen, das lauter klingt, als es ist.",
          "Niemals, unter keinen Umständen, das Personal nach etwas fragen.",
        ],
      },
      {
        type: "bigtext",
        text: "Ein Raum voller Menschen, die alle so tun, als wären sie allein.",
        vibe: "void",
      },
      {
        type: "title",
        heading: "Danke für die Aufmerksamkeit.",
        subtitle: "Ich gehe jetzt. Ich war nur wegen der Sauna hier.",
        emoji: "🧖",
        vibe: "vapor",
      },
    ],
  },

  // ============================================================
  // 4 — Deutsche Bahn als spirituelle Erfahrung
  // ============================================================
  {
    title: "Die Deutsche Bahn als spirituelle Erfahrung",
    emoji: "🚆",
    categories: ["gesellschaft", "therapie"],
    tags: ["verkehr", "deep", "traurig", "zeit", "absurd"],
    style: "chaos",
    vibe: "paper",
    slides: [
      {
        type: "title",
        heading: "Die Bahn als spirituelle Erfahrung",
        subtitle: "Loslassen lernen, 200 km/h, 47 Minuten Verspätung",
        emoji: "🚆",
        vibe: "paper",
        bg: "assets/flickr/clock-running-78.jpg",
      },
      {
        type: "bullets",
        heading: "Die erste Wahrheit: Zeit ist eine Illusion",
        emoji: "⏳",
        vibe: "paper",
        bullets: [
          "Der Fahrplan ist kein Versprechen. Er ist ein Gedicht.",
          "'Voraussichtliche Abfahrt' bedeutet: irgendwann wird sich etwas bewegen.",
          "Minuten verlieren ihre Bedeutung. 10 Minuten sind 30. 30 sind 'wir informieren Sie'.",
          "Wer die Ankunftszeit noch glaubt, hat die Lehre nicht verstanden.",
        ],
      },
      {
        type: "meme",
        meme: { top: "GLEISWECHSEL", bottom: "GLEIS 14, AM ANDEREN ENDE, IN 2 MINUTEN" },
        bg: "assets/flickr/crowd-rally-44.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Die zweite Wahrheit: Du kontrollierst nichts",
        emoji: "🕊️",
        vibe: "paper",
        bullets: [
          "Du hast reserviert. Jemand sitzt auf deinem Platz. Du sagst nichts. Das ist Demut.",
          "Die Anzeige sagt Wagen 12 vorne. Wagen 12 ist hinten. Du läufst. Alle laufen.",
          "Der Zug endet hier. Ohne Begründung. Steigen Sie bitte aus. Es ist 23:40.",
          "Dein Anschluss ist weg. Er war nie wirklich da. Er war eine Hoffnung.",
        ],
      },
      {
        type: "bigtext",
        text: "„Wir bitten um Ihr Verständnis.“",
        note: "Es wird nicht um Entschuldigung gebeten. Es wird um Verständnis gebeten. Das ist ein spiritueller Unterschied.",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Die Stationen des Weges",
        emoji: "🛤️",
        vibe: "paper",
        bullets: [
          "Zorn: 'Das kann doch nicht wahr sein.' Jeder beginnt hier.",
          "Verhandeln: Umsteigeverbindungen suchen, dreimal, mit zitternden Daumen.",
          "Depression: Auf dem Boden im Gang sitzen, neben der Toilette, zwischen zwei Koffern.",
          "Akzeptanz: Ein Bier am Bahnsteigkiosk. Es ist 11 Uhr vormittags. Es ist in Ordnung.",
        ],
      },
      {
        type: "stats",
        heading: "Die Erhebung",
        vibe: "paper",
        stats: [
          { value: "47 min", label: "Ø Verspätung", note: "gefühlt: zwei Jahreszeiten" },
          { value: "3", label: "Durchsagen", note: "davon verständlich: 0" },
          { value: "1", label: "Funktionierende Steckdose", note: "im gesamten Zug" },
        ],
      },
      {
        type: "meme",
        meme: { top: "DER ZUG IST PÜNKTLICH", bottom: "ETWAS IST FURCHTBAR SCHIEFGEGANGEN" },
        bg: "assets/flickr/portal-abstract-9.jpg",
        vibe: "cyber",
      },
      {
        type: "bullets",
        heading: "Die Gemeinschaft der Leidenden",
        emoji: "🫂",
        vibe: "paper",
        bullets: [
          "Auf dem Bahnsteig sprechen Fremde miteinander. Nirgendwo sonst in Deutschland passiert das.",
          "Man teilt Informationen, Ladekabel und Verzweiflung.",
          "Der kollektive Seufzer bei einer neuen Durchsage ist das ehrlichste Geräusch des Landes.",
          "In diesem Moment, auf Gleis 7, sind wir alle gleich. Das ist fast schön.",
        ],
      },
      {
        type: "quote",
        quote: "Aufgrund einer Störung im Betriebsablauf.",
        author: "Die vollständige Erklärung. Mehr erfährst du in diesem Leben nicht.",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Die Erleuchtung",
        emoji: "🌅",
        vibe: "sun",
        bullets: [
          "Irgendwann erwartest du nichts mehr. Und dann kann dich nichts mehr verletzen.",
          "Du planst 3 Stunden Puffer ein und bist zufrieden mit 4 Stunden Fahrt.",
          "Du sitzt im Gang, auf deinem Koffer, und liest ein Buch zu Ende.",
          "Die Bahn hat dir beigebracht, was keine Therapie geschafft hat: Es ist nicht deine Schuld, und du kannst es nicht ändern.",
        ],
      },
      {
        type: "title",
        heading: "Danke.",
        subtitle: "Dieser Vortrag endet hier. Anschlussvorträge können nicht gewährleistet werden.",
        emoji: "🚆",
        vibe: "paper",
      },
    ],
  },

  // ============================================================
  // 5 — Das Treppenhaus-Grüß-Protokoll
  // ============================================================
  {
    title: "Das Treppenhaus-Grüß-Protokoll",
    emoji: "🚪",
    categories: ["alltag"],
    tags: ["wohnen", "cringe", "absurd", "freundschaft"],
    style: "chaos",
    vibe: "void",
    slides: [
      {
        type: "title",
        heading: "Das Treppenhaus-Grüß-Protokoll",
        subtitle: "Ein ungeschriebenes Regelwerk mit tödlichen Konsequenzen für dein Selbstbild",
        emoji: "🚪",
        vibe: "void",
        bg: "assets/flickr/dark-silhouette-174.jpg",
      },
      {
        type: "bullets",
        heading: "Die Ausgangssituation",
        emoji: "👁️",
        vibe: "void",
        bullets: [
          "Du verlässt die Wohnung. Unten geht eine Tür. Jemand kommt.",
          "Du hast jetzt zwischen 2 und 9 Sekunden, um dein Verhalten festzulegen.",
          "Zu früh grüßen: peinlich. Zu spät grüßen: unhöflich. Gar nicht grüßen: Krieg.",
          "Es gibt kein Training. Es gibt keine Handreichung. Es gibt nur dich und die Treppe.",
        ],
      },
      {
        type: "table",
        heading: "Das Protokoll nach Distanz",
        vibe: "void",
        table: {
          columns: ["Distanz", "Korrektes Verhalten", "Fehlerfolge"],
          rows: [
            ["> 2 Etagen", "Nichts tun. Schweigen.", "Verfrühtes 'Hallo' verhallt. Demütigung."],
            ["1 Etage", "Blick senken, bereitmachen", "Zu frühes Lächeln friert ein"],
            ["Gleiche Etage", "'Hallo' in neutraler Tonlage", "Zu laut = aufdringlich"],
            ["Begegnung im Vorbeigehen", "Nicken genügt", "Stehenbleiben erzwingt Gespräch"],
            ["Beide wollen durch dieselbe Tür", "Keine Lösung bekannt", "Totalversagen"],
          ],
        },
      },
      {
        type: "meme",
        meme: { top: "ICH HABE ZU FRÜH HALLO GESAGT", bottom: "ER WAR NOCH 2 ETAGEN WEIT WEG" },
        bg: "assets/flickr/basement-dark-108.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Fortgeschrittene Fehlerbilder",
        emoji: "💀",
        vibe: "void",
        bullets: [
          "Der Doppelgruß: Du grüßt im Treppenhaus und 40 Sekunden später an den Briefkästen nochmal. Beide wissen nicht, was jetzt gilt.",
          "Die Stimmfehlzündung: Du hast heute noch nicht gesprochen. Dein 'Hallo' kommt als Krächzen. Du räusperst dich. Zu spät.",
          "Der Namenlose: Ihr grüßt euch seit 4 Jahren. Du kennst seinen Namen nicht. Fragen ist nicht mehr möglich.",
          "Der Aufzug: Zwei Menschen, 11 Sekunden, kein Fluchtweg. Die härteste Prüfung des Protokolls.",
        ],
      },
      {
        type: "bigtext",
        text: "„Na?“",
        note: "Die vollendete Form. Grußformel, Frage und Gesprächsende in einer Silbe.",
        vibe: "noir",
      },
      {
        type: "stats",
        heading: "Erhebung in meinem Haus",
        vibe: "void",
        stats: [
          { value: "14", label: "Parteien im Haus", note: "Namen bekannt: 2" },
          { value: "6 Jahre", label: "Grußbeziehung zu 3C", note: "Gespräche: keins" },
          { value: "1", label: "Mal geredet", note: "Paketannahme. Es war furchtbar." },
        ],
      },
      {
        type: "bullets",
        heading: "Die Sonderfälle",
        emoji: "🧩",
        vibe: "void",
        bullets: [
          "Der Müllgang in Jogginghose um 23 Uhr: Protokoll ausgesetzt, Blickkontakt verboten.",
          "Der Nachbar mit Hund: Du grüßt den Hund. Das ist erlaubt und löst alles.",
          "Der neue Mieter: 6 Wochen Schonfrist, danach gilt das volle Regelwerk.",
          "Der Vermieter: kein Gruß, sondern ein Nicken mit Vorsicht und latenter Angst.",
        ],
      },
      {
        type: "meme",
        meme: { top: "WIR GEHEN BEIDE ZUM BRIEFKASTEN", bottom: "EINER MUSS WARTEN. KEINER WARTET." },
        bg: "assets/flickr/graffiti-wall-26.jpg",
        vibe: "toxic",
      },
      {
        type: "quote",
        quote: "Ach, Sie wohnen auch hier?",
        author: "Seit sieben Jahren. Direkt über Ihnen.",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Empfehlungen",
        emoji: "✅",
        vibe: "void",
        bullets: [
          "Immer grüßen. Ein überflüssiger Gruß ist besser als ein verweigerter.",
          "Kurz halten. Das Treppenhaus ist kein Ort für Inhalte.",
          "Beim Aufzug: Stockwerk nennen, Knopf drücken, Decke anschauen. Bewährt.",
          "Den Namen nach 4 Jahren einfach nachfragen. Niemand hat je daran gedacht. Es wäre eine Befreiung.",
        ],
      },
      {
        type: "title",
        heading: "Ende.",
        subtitle: "Falls wir uns gleich im Treppenhaus sehen: Ich habe schon gegrüßt. Das zählt für heute.",
        emoji: "🚪",
        vibe: "void",
      },
    ],
  },

  // ============================================================
  // 6 — Sprachnachrichten über 3 Minuten
  // ============================================================
  {
    title: "Sprachnachrichten über 3 Minuten sind Körperverletzung",
    emoji: "🎙️",
    categories: ["internet", "alltag"],
    tags: ["internet", "aggro", "freundschaft", "cringe", "zeit"],
    style: "chaos",
    vibe: "fire",
    slides: [
      {
        type: "title",
        heading: "Sprachnachrichten über 3 Minuten sind Körperverletzung",
        subtitle: "Ein Plädoyer für die Wiedereinführung des Satzzeichens",
        emoji: "🎙️",
        vibe: "fire",
        bg: "assets/flickr/microphone-gaming-163.jpg",
      },
      {
        type: "bullets",
        heading: "Der Tatbestand",
        emoji: "⚖️",
        vibe: "fire",
        bullets: [
          "Du bekommst eine Nachricht. Sie ist 7:42 lang. Es gibt keine Vorschau.",
          "Du weißt nicht, ob jemand gestorben ist oder ob es um einen Bus ging.",
          "Du kannst nicht überfliegen. Du kannst nicht suchen. Du musst erleben.",
          "Der Absender hat 7 Minuten gespart. Du hast 7 Minuten verloren. Das ist kein Austausch, das ist eine Enteignung.",
        ],
      },
      {
        type: "meme",
        meme: { top: "SPRACHNACHRICHT · 11:04", bottom: "WAS HABE ICH DIR GETAN" },
        bg: "assets/flickr/headphones-neon-46.jpg",
        vibe: "void",
      },
      {
        type: "bullets",
        heading: "Anatomie einer 8-Minuten-Nachricht",
        emoji: "🔬",
        vibe: "fire",
        bullets: [
          "0:00–0:40 — 'Hey, also, ähm, ich wollte nur mal kurz...'",
          "0:40–3:10 — Eine vollständige Rekonstruktion des Tagesablaufs, chronologisch, inklusive Wetter",
          "3:10–6:50 — Eine zweite Geschichte, die nichts mit der ersten zu tun hat",
          "6:50–7:55 — Die eigentliche Frage, nebensächlich, in einem Halbsatz",
          "7:55–8:02 — 'Ja, meld dich mal.' Ende. Keine Zusammenfassung.",
        ],
      },
      {
        type: "stats",
        heading: "Die Zahlen",
        vibe: "fire",
        stats: [
          { value: "8:02", label: "Länge", note: "als Text: 4 Sätze" },
          { value: "2×", label: "Abspielgeschwindigkeit", note: "klingt wie ein Verhör" },
          { value: "0", label: "Mal zu Ende gehört", note: "bei mir und bei allen anderen" },
        ],
      },
      {
        type: "bullets",
        heading: "Die Täterprofile",
        emoji: "🕵️",
        vibe: "noir",
        bullets: [
          "Der Spaziergänger: Nimmt auf, während er läuft. Wind, Autos, Hund. Du verstehst 40 %.",
          "Der Denker: Hält mitten im Satz 4 Sekunden inne. Du denkst, es ist vorbei. Es ist nicht vorbei.",
          "Die Serienmörderin: 11 Nachrichten à 40 Sekunden. Zusammen 7 Minuten, aber mit mehr Trauma.",
          "Der Kontextlose: 'Ja genau, wie gesagt.' Du hattest 3 Wochen keinen Kontakt.",
        ],
      },
      {
        type: "bigtext",
        text: "„Kannst du's nicht schreiben?“",
        note: "Die Frage, die eine Freundschaft beendet, aber ein Leben rettet.",
        vibe: "void",
      },
      {
        type: "meme",
        meme: { top: "ER HAT GEANTWORTET", bottom: "MIT EINER 12-MINUTEN-SPRACHNACHRICHT" },
        bg: "assets/flickr/phone-call-172.jpg",
        vibe: "fire",
      },
      {
        type: "table",
        heading: "Verhältnismäßigkeit",
        vibe: "fire",
        table: {
          columns: ["Inhalt", "Angemessene Form", "Tatsächliche Form"],
          rows: [
            ["'Bist du morgen da?'", "4 Wörter", "3:20 Min."],
            ["Eine Adresse", "ein Text", "Sprachnachricht mit Buchstabieren"],
            ["Schlechte Nachrichten", "ein Anruf", "Sprachnachricht um 23:50"],
            ["Eine Uhrzeit", "eine Zahl", "6 Minuten Kontext zur Uhrzeit"],
            ["Nichts", "nichts", "9 Minuten"],
          ],
        },
      },
      {
        type: "quote",
        quote: "Ich red einfach schneller als ich tippe.",
        author: "Der Verteidigungsvortrag des Täters, selbstverständlich als Sprachnachricht",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Forderungskatalog",
        emoji: "📣",
        vibe: "fire",
        bullets: [
          "Verpflichtende Betreffzeile bei allem über 90 Sekunden.",
          "Automatische Transkription. Sofort. Für alle. Ohne Ausnahme.",
          "Eine Taste 'komm zum Punkt', die beim Absender vibriert.",
          "Bei über 5 Minuten: Rückrufpflicht. Wer so viel zu sagen hat, kann auch reden.",
        ],
      },
      {
        type: "title",
        heading: "Danke.",
        subtitle: "Fragen bitte schriftlich. Schriftlich. Bitte.",
        emoji: "✍️",
        vibe: "fire",
      },
    ],
  },

  // ============================================================
  // 7 — Nie wieder "kurz" in den Keller
  // ============================================================
  {
    title: "Warum ich nie wieder 'kurz' in den Keller gehe",
    emoji: "🕯️",
    categories: ["verschwoerung", "alltag"],
    tags: ["paranoia", "wohnen", "eskalation", "absurd"],
    style: "chaos",
    vibe: "noir",
    slides: [
      {
        type: "title",
        heading: "Nie wieder 'kurz' in den Keller",
        subtitle: "Ein Erfahrungsbericht aus 14 Sekunden absoluter Todesangst",
        emoji: "🕯️",
        vibe: "noir",
        bg: "assets/flickr/basement-dark-108.jpg",
      },
      {
        type: "bullets",
        heading: "Der Auftrag",
        emoji: "📦",
        vibe: "noir",
        bullets: [
          "Es sollte eine Kiste Wasser werden. Nichts weiter.",
          "Geschätzte Dauer: 90 Sekunden. Tatsächliche Dauer: eine halbe Ewigkeit.",
          "Das Licht im Keller funktioniert. Theoretisch. Es hat einen Zeitschalter.",
          "Der Zeitschalter ist auf 40 Sekunden eingestellt. Von einem Feind.",
        ],
      },
      {
        type: "meme",
        meme: { top: "DAS LICHT GEHT AUS", bottom: "ICH BIN NOCH NICHT OBEN" },
        bg: "assets/flickr/silhouette-fog-71.jpg",
        vibe: "void",
      },
      {
        type: "bullets",
        heading: "Die Geräuschkulisse",
        emoji: "👂",
        vibe: "noir",
        bullets: [
          "Die Heizung macht ein Geräusch. Sie hat es vorher nicht gemacht.",
          "Irgendwo tropft etwas. In einem Keller ohne Wasseranschluss.",
          "Eine Tür bewegt sich. Es ist kein Wind im Keller. Es gibt keinen Wind im Keller.",
          "Etwas fällt um. Nicht in meinem Abteil. In einem anderen. Da war niemand.",
        ],
      },
      {
        type: "bigtext",
        text: "Ich habe nicht nachgeschaut. Ich bin gerannt.",
        vibe: "fire",
      },
      {
        type: "timeline",
        heading: "Protokoll des Abstiegs",
        vibe: "noir",
        steps: [
          { when: "Sek. 0", title: "Der Mut", text: "Tür auf, Licht an, Treppe runter. Souverän. Erwachsen." },
          { when: "Sek. 12", title: "Erste Zweifel", text: "Der Gang ist länger als in meiner Erinnerung. Deutlich länger." },
          { when: "Sek. 26", title: "Die Kiste", text: "Gefunden. Schwer. Beide Hände belegt. Strategischer Fehler." },
          { when: "Sek. 40", title: "Dunkelheit", text: "Klack. Aus. Vollständig. Das Handy liegt oben, in der Küche." },
          { when: "Sek. 41", title: "Regression", text: "Ich bin wieder 6 Jahre alt. Alles, was ich je gelernt habe, ist weg." },
          { when: "Sek. 54", title: "Flucht", text: "Treppe hoch, Kiste rettet mich nicht, Tür zu, Licht an, Herzfrequenz 160." },
        ],
      },
      {
        type: "bullets",
        heading: "Rationale Einordnung (am nächsten Tag, bei Tageslicht)",
        emoji: "🧠",
        vibe: "paper",
        bullets: [
          "Es war niemand da. Es ist nie jemand da. Es war in 31 Jahren noch nie jemand da.",
          "Das Geräusch war die Heizung. Es ist immer die Heizung.",
          "Ich weiß das alles. Vollständig. Zweifelsfrei.",
          "Es ändert exakt nichts an Sekunde 41.",
        ],
      },
      {
        type: "meme",
        meme: { top: "DIE LETZTEN 3 STUFEN", bottom: "IMMER MIT EINEM SPRUNG" },
        bg: "assets/flickr/dark-figure-190.jpg",
        vibe: "fire",
      },
      {
        type: "stats",
        heading: "Risikobewertung Keller",
        vibe: "noir",
        stats: [
          { value: "40 Sek.", label: "Lichtdauer", note: "Benötigt: 95 Sek." },
          { value: "0", label: "Tatsächliche Vorfälle", note: "seit Hausbau 1974" },
          { value: "100 %", label: "Gefühlte Lebensgefahr", note: "jedes einzelne Mal" },
        ],
      },
      {
        type: "quote",
        quote: "Geh du doch kurz runter.",
        author: "Eine Aufforderung, die Freundschaften beendet",
        vibe: "void",
      },
      {
        type: "bullets",
        heading: "Mein Sicherheitskonzept",
        emoji: "🔦",
        vibe: "noir",
        bullets: [
          "Handy immer mit. Taschenlampe an, bevor die Tür aufgeht.",
          "Musik auf voller Lautstärke. Wer nichts hört, hört auch nichts Falsches.",
          "Nie allein. Jemand bleibt oben an der Tür und redet durchgehend.",
          "Wasser wird fortan oben gelagert. In der Küche. Wie ein Mensch mit Würde.",
        ],
      },
      {
        type: "title",
        heading: "Danke fürs Zuhören.",
        subtitle: "Falls Sie heute noch in einen Keller müssen: Es war schön, Sie gekannt zu haben.",
        emoji: "🕯️",
        vibe: "noir",
      },
    ],
  },

  // ============================================================
  // 8 — Der Supermarkt um 21:50 Uhr
  // ============================================================
  {
    title: "Der Supermarkt um 21:50 Uhr — eine Feldstudie",
    emoji: "🛒",
    categories: ["alltag", "wissenschaft"],
    tags: ["essen", "zeit", "absurd", "geld", "cringe"],
    style: "chaos",
    vibe: "cyber",
    slides: [
      {
        type: "title",
        heading: "Der Supermarkt um 21:50 Uhr",
        subtitle: "Eine teilnehmende Feldstudie unter Menschen ohne Plan",
        emoji: "🛒",
        vibe: "cyber",
        bg: "assets/flickr/market-money-139.jpg",
      },
      {
        type: "bullets",
        heading: "Das Setting",
        emoji: "🕙",
        vibe: "cyber",
        bullets: [
          "Zehn Minuten vor Ladenschluss. Die Musik ist schon aus.",
          "Die Beleuchtung ist identisch, fühlt sich aber feindlicher an.",
          "Ein Mitarbeiter schiebt eine Palette durch den Gang und schaut dich an. Nur kurz. Es reicht.",
          "Niemand hier ist zufällig da. Jeder hier hat versagt.",
        ],
      },
      {
        type: "table",
        heading: "Die Spezies",
        vibe: "cyber",
        table: {
          columns: ["Typ", "Einkaufswagen", "Lebenslage"],
          rows: [
            ["Der Tiefkühlpizza-Mann", "2 Pizzen, 1 Bier", "stabil, aber allein"],
            ["Die Vergessliche", "nur Milch, 17 Min. gesucht", "funktioniert"],
            ["Die Partygruppe", "Chips, Wodka, Eiswürfel", "der Abend beginnt erst"],
            ["Der Wocheneinkäufer", "voller Wagen, 21:52", "soziale Straftat"],
            ["Ich", "Brot, Nutella, Zwiebeln", "ungeklärt"],
          ],
        },
      },
      {
        type: "meme",
        meme: { top: "FRISCHETHEKE GESCHLOSSEN", bottom: "SEIT 20 UHR, WIE JEDEN TAG, DU WUSSTEST DAS" },
        bg: "assets/flickr/fridge-open-16.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Verhaltensbeobachtungen",
        emoji: "📋",
        vibe: "cyber",
        bullets: [
          "Alle gehen schneller. Niemand rennt. Rennen wäre ein Eingeständnis.",
          "Der Blick auf die Uhr über der Kasse erfolgt alle 40 Sekunden, bei allen.",
          "Reduzierte Ware wird mit einer Gier gegriffen, die tagsüber undenkbar wäre.",
          "Niemand vergleicht Preise. Um 21:50 Uhr ist der Markt vollkommen preisunelastisch.",
        ],
      },
      {
        type: "stats",
        heading: "Erhebungsergebnisse",
        vibe: "cyber",
        stats: [
          { value: "3", label: "Geplante Artikel", note: "tatsächlich: 11" },
          { value: "1", label: "Offene Kasse", note: "Schlange: 9 Personen" },
          { value: "0", label: "Mal an die Liste gedacht", note: "Liste liegt zu Hause" },
        ],
      },
      {
        type: "bullets",
        heading: "Die Kasse: ein soziales Experiment",
        emoji: "💳",
        vibe: "cyber",
        bullets: [
          "Die eine offene Kasse wird zum letzten verbliebenen Ort menschlicher Begegnung.",
          "Jemand zahlt bar und sucht Kleingeld. Die Schlange altert sichtbar.",
          "Die Kassiererin fragt nichts mehr. Sie hat heute 900 Menschen gesehen. Sie weiß alles.",
          "'Sammeln Sie Punkte?' Nein. Niemand hier sammelt irgendetwas. Wir überleben nur.",
        ],
      },
      {
        type: "meme",
        meme: { top: "21:58", bottom: "ICH STEHE NOCH VOR DEN JOGHURTS" },
        bg: "assets/flickr/clock-running-78.jpg",
        vibe: "void",
      },
      {
        type: "bigtext",
        text: "„Wir schließen in 2 Minuten.“",
        note: "Die Durchsage trifft jeden im Laden wie ein persönlicher Vorwurf. Weil sie einer ist.",
        vibe: "noir",
      },
      {
        type: "quote",
        quote: "Ich geh nur kurz Milch holen.",
        author: "Ein Mann mit einem vollen Wagen, 21:49 Uhr",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Fazit der Feldstudie",
        emoji: "🔚",
        vibe: "cyber",
        bullets: [
          "Der Supermarkt um 21:50 Uhr ist kein Geschäft, sondern ein Wartesaal für Entscheidungen, die man tagsüber nicht getroffen hat.",
          "Die soziale Ordnung löst sich in den letzten 10 Minuten vollständig auf.",
          "Gekauft wird nicht, was gebraucht wird, sondern was greifbar ist.",
          "Jeder hier kommt morgen wieder. Um 21:50 Uhr.",
        ],
      },
      {
        type: "title",
        heading: "Vielen Dank.",
        subtitle: "Ich muss jetzt los. Es ist 21:43.",
        emoji: "🛒",
        vibe: "cyber",
      },
    ],
  },

  // ============================================================
  // 9 — Mein Gaming-Stuhl und ich
  // ============================================================
  {
    title: "Mein Gaming-Stuhl und ich — eine Freundschaft",
    emoji: "🪑",
    categories: ["therapie", "gaming"],
    tags: ["gaming", "traurig", "wholesome", "deep", "koerper"],
    style: "chaos",
    vibe: "vapor",
    slides: [
      {
        type: "title",
        heading: "Mein Gaming-Stuhl und ich",
        subtitle: "Eine Freundschaft über 4 Jahre, 11.000 Stunden und einen gebrochenen Hebel",
        emoji: "🪑",
        vibe: "vapor",
        bg: "assets/flickr/gamer-headset-116.jpg",
      },
      {
        type: "bullets",
        heading: "Wie wir uns kennenlernten",
        emoji: "📦",
        vibe: "vapor",
        bullets: [
          "Er kam in einem Karton, der größer war als meine Küche.",
          "Der Aufbau dauerte 2 Stunden. Eine Schraube blieb übrig. Sie fehlt bis heute irgendwo.",
          "Er ist rot und schwarz und sieht aus wie ein Rennsitz, obwohl ich keinen Führerschein habe.",
          "Er wurde beworben mit 'ergonomisch'. Das war die erste Lüge zwischen uns.",
        ],
      },
      {
        type: "stats",
        heading: "Unsere gemeinsame Zeit",
        vibe: "vapor",
        stats: [
          { value: "11.400 h", label: "Zusammen verbracht", note: "entspricht 475 Tagen" },
          { value: "3", label: "Beziehungen überlebt", note: "er war immer da" },
          { value: "1", label: "Mal gereinigt", note: "2023, oberflächlich" },
        ],
      },
      {
        type: "meme",
        meme: { top: "ERGONOMISCH", bottom: "ICH SITZE SEIT 2021 SCHIEF" },
        bg: "assets/flickr/headset-gaming-166.jpg",
        vibe: "toxic",
      },
      {
        type: "bullets",
        heading: "Was er alles mitbekommen hat",
        emoji: "👁️",
        vibe: "vapor",
        bullets: [
          "Jeden Clutch. Jeden einzelnen. Er war der Einzige, der sie alle gesehen hat.",
          "Jeden Rage-Quit. Er hat die Tritte abbekommen, die eigentlich dem Teamkiller galten.",
          "Zwei Trennungen, eine Prüfungsphase, die Nacht mit dem Döner auf der Armlehne.",
          "Er hat nie etwas gesagt. Nicht ein einziges Mal. Das ist mehr, als ich von Menschen sagen kann.",
        ],
      },
      {
        type: "bullets",
        heading: "Seine Verletzungen",
        emoji: "🩹",
        vibe: "noir",
        bullets: [
          "Die Armlehne links: wackelt seit Season 4. Festgezogen, hält nie.",
          "Der Höhenhebel: gebrochen. Er sinkt beim Sitzen langsam ab. Wir akzeptieren das beide.",
          "Das Kunstleder am Rücken: blättert. Es sieht aus wie Schuppen. Es ist überall auf dem Boden.",
          "Das Rollen-Set: eines fehlt. Es rollt, aber es rollt mit Charakter.",
        ],
      },
      {
        type: "bigtext",
        text: "Er hat mich getragen, als mich sonst nichts getragen hat.",
        note: "Wörtlich. 11.400 Stunden lang.",
        vibe: "void",
      },
      {
        type: "quote",
        quote: "Du solltest echt mal öfter aufstehen.",
        author: "Alle. Ständig. Er hat es nie gesagt.",
        vibe: "noir",
      },
      {
        type: "meme",
        meme: { top: "MEIN RÜCKEN MIT 26", bottom: "ES WAR DIE BESTE ZEIT MEINES LEBENS" },
        bg: "assets/flickr/angry-gamer-113.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Warum ich ihn nicht ersetze",
        emoji: "🧸",
        vibe: "vapor",
        bullets: [
          "Ein neuer Stuhl kennt mich nicht. Er weiß nicht, wie ich sitze.",
          "Die Mulde im Sitz ist nicht Verschleiß. Sie ist ein Abdruck.",
          "Er sinkt ab, aber er hält. Das ist mehr, als man von den meisten Dingen sagen kann.",
          "Man wirft Freunde nicht weg, nur weil ein Hebel kaputt ist.",
        ],
      },
      {
        type: "title",
        heading: "Danke.",
        subtitle: "Und danke an dich, alter Freund. Ich setz mich gleich wieder.",
        emoji: "🪑",
        vibe: "vapor",
      },
    ],
  },


  // ============================================================
  // 11 — Jede Gruppenarbeit hat genau einen Toten
  // ============================================================
  {
    title: "Jede Gruppenarbeit hat genau einen Toten",
    emoji: "🎓",
    categories: ["alltag", "gesellschaft"],
    tags: ["schule", "aggro", "arbeit", "cringe", "eskalation"],
    style: "chaos",
    vibe: "toxic",
    slides: [
      {
        type: "title",
        heading: "Jede Gruppenarbeit hat genau einen Toten",
        subtitle: "Eine soziologische Bestandsaufnahme von jemandem, der immer der Lebende war",
        emoji: "🎓",
        vibe: "toxic",
        bg: "assets/flickr/classroom-empty-59.jpg",
      },
      {
        type: "bullets",
        heading: "Das Grundgesetz",
        emoji: "📜",
        vibe: "toxic",
        bullets: [
          "Egal wie groß die Gruppe: Die Arbeit verteilt sich nicht. Sie konzentriert sich.",
          "Bei 4 Personen arbeiten 1,5. Die 0,5 ist jemand, der Folien hübsch macht.",
          "Eine Person ist tot. Nicht abwesend — tot. Keine Antwort, keine Spur, kein Lebenszeichen.",
          "Sie erscheint zur Abgabe. Pünktlich. Ausgeruht. Mit Fragen zum Thema.",
        ],
      },
      {
        type: "table",
        heading: "Die Rollenverteilung",
        vibe: "toxic",
        table: {
          columns: ["Rolle", "Beitrag", "Note"],
          rows: [
            ["Der Zugpferd (ich)", "81 %", "2,0"],
            ["Die Zuverlässige", "14 %", "2,0"],
            ["Der Folien-Designer", "4 %", "2,0"],
            ["Der Tote", "0 %", "2,0"],
            ["Der, der 'Fragen stellt'", "1 % (negativ)", "2,0"],
          ],
        },
      },
      {
        type: "meme",
        meme: { top: "'SAGT BESCHEID, WENN ICH WAS MACHEN SOLL'", bottom: "ES STEHT ALLES IM DOKUMENT SEIT 3 WOCHEN" },
        bg: "assets/flickr/phone-scroll-51.jpg",
        vibe: "fire",
      },
      {
        type: "bullets",
        heading: "Die Phasen",
        emoji: "📅",
        vibe: "toxic",
        bullets: [
          "Woche 1: Großer Optimismus. Ein Gruppenchat wird erstellt. Namen werden geklärt.",
          "Woche 2: Ein Dokument wird angelegt. Überschrift: 'Gliederung'. Inhalt: nichts.",
          "Woche 3: Stille. Absolute Stille. Ein Mensch schreibt 'hey, wie läuft's?' und bereut es.",
          "Nacht vor der Abgabe: Ich schreibe alles. Es ist 03:40. Der Tote liked meine Nachricht.",
        ],
      },
      {
        type: "bigtext",
        text: "„Ich hab leider gerade echt viel um die Ohren.“",
        note: "Übersetzung: Ich werde bis zur Abgabe nicht mehr erscheinen.",
        vibe: "void",
      },
      {
        type: "stats",
        heading: "Die Bilanz",
        vibe: "toxic",
        stats: [
          { value: "41 h", label: "Mein Zeitaufwand", note: "geplant: 10 h" },
          { value: "0", label: "Beiträge des Toten", note: "Nachrichten gelesen: alle" },
          { value: "=", label: "Gleiche Note für alle", note: "das ist der eigentliche Skandal" },
        ],
      },
      {
        type: "bullets",
        heading: "Der Vortragstag",
        emoji: "🎤",
        vibe: "toxic",
        bullets: [
          "Der Tote hält den Teil, den er am wenigsten versteht. Freiwillig. Aus Höflichkeit.",
          "Er sagt 'ähm' 14 Mal und liest die Folie vor, die ich um 4 Uhr geschrieben habe.",
          "Die Dozentin fragt nach. Er schaut mich an. Ich antworte. Wie immer.",
          "Danach sagt er: 'Lief gut, oder?' Und meint es ernst.",
        ],
      },
      {
        type: "quote",
        quote: "Danke an das Team, super Zusammenarbeit!",
        author: "Der Tote, in der Abschlussnachricht, als Einziger im Chat",
        vibe: "noir",
      },
      {
        type: "bullets",
        heading: "Warum ich es trotzdem wieder mache",
        emoji: "🔁",
        vibe: "toxic",
        bullets: [
          "Weil ich es nicht aushalte, wenn etwas schlecht abgegeben wird.",
          "Weil Kontrolle angenehmer ist als Vertrauen.",
          "Weil ich mich beschwere, aber nie etwas sage. Nicht einmal.",
          "Weil ich in Wahrheit gern unentbehrlich bin. Das ist die unangenehmste Folie hier.",
        ],
      },
      {
        type: "title",
        heading: "Vielen Dank.",
        subtitle: "Diese Präsentation wurde allein erstellt. Wie immer.",
        emoji: "🎓",
        vibe: "toxic",
      },
    ],
  },

];

window.PRESENTATIONS.push(...DECKS_CHAOS);
