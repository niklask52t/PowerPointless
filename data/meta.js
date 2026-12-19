// PowerPointless — Registry: Kategorien, Tags, Vibes
// ============================================================
// Jede Präsentation hat:
//   categories: ["x"] oder ["x","y"]   → 1–2 FESTE Kategorien (Hauptschublade)
//   tags:       ["a","b","c", ...]     → beliebig viele Tags (Feinfilter)
//   style:      "pro" | "chaos"        → Deck-Look (Boardroom vs. Brainrot)
// ============================================================

const CATEGORIES = [
  {
    id: "gaming",
    emoji: "🎮",
    title: "Gaming & R6",
    desc: "Strats, Operator, Brainrot. Lord Tachanka erbarme dich.",
    color: "#ff6b3b",
  },
  {
    id: "alltag",
    emoji: "🤡",
    title: "Alltagswahnsinn",
    desc: "Ketchup auf Spaghetti, Streit mit dem Kühlschrank, Montage abschaffen.",
    color: "#ffb13b",
  },
  {
    id: "therapie",
    emoji: "🛋️",
    title: "Therapie-Slot",
    desc: "Spotify Wrapped, der Ex, dein Lebenslauf als Heldenepos. Vortragen unter Tränen.",
    color: "#7a6bff",
  },
  {
    id: "verschwoerung",
    emoji: "👁️",
    title: "Verschwörung",
    desc: "Tauben sind Drohnen. Socken sind Quantenobjekte. Wache auf.",
    color: "#3bffb1",
  },
  {
    id: "business",
    emoji: "💼",
    title: "Business & Bullshit",
    desc: "Quartalszahlen über Dinge, die keine Zahlen haben. Mit Chart.",
    color: "#3b9bff",
  },
  {
    id: "wissenschaft",
    emoji: "🔬",
    title: "Pseudo-Wissenschaft",
    desc: "Peer-reviewed von niemandem. Methodik: Vibes. Signifikanz: gefühlt.",
    color: "#2bd4c4",
  },
  {
    id: "internet",
    emoji: "📱",
    title: "Internet & Online",
    desc: "Gruppenchats, Algorithmen, Leute die 'Hä?' auf eine Sprachnachricht antworten.",
    color: "#ff3bd0",
  },
  {
    id: "gesellschaft",
    emoji: "🏛️",
    title: "Gesellschaft & Politik",
    desc: "Reformvorschläge von Leuten ohne Mandat, Ahnung oder Hemmungen.",
    color: "#ffd93b",
  },
];

// Tags — frei kombinierbar, beliebig viele pro Präsentation
const TAGS = [
  { id: "neu",               label: "Neu",               emoji: "✨" },
  { id: "r6",                label: "Rainbow Six",       emoji: "🎯" },
  { id: "gaming",            label: "Gaming",            emoji: "🕹️" },
  { id: "essen",             label: "Essen",             emoji: "🍝" },
  { id: "tiere",             label: "Tiere",             emoji: "🐾" },
  { id: "haushalt",          label: "Haushalt",          emoji: "🧺" },
  { id: "technik",           label: "Technik",           emoji: "🔌" },
  { id: "arbeit",            label: "Arbeit",            emoji: "🗂️" },
  { id: "schule",            label: "Schule & Uni",      emoji: "🎓" },
  { id: "dating",            label: "Dating",            emoji: "💔" },
  { id: "freundschaft",      label: "Freundschaft",      emoji: "🫂" },
  { id: "familie",           label: "Familie",           emoji: "👪" },
  { id: "geld",              label: "Geld",              emoji: "💸" },
  { id: "politik",           label: "Politik",           emoji: "🗳️" },
  { id: "paranoia",          label: "Paranoia",          emoji: "🕳️" },
  { id: "pseudoscience",     label: "Pseudo-Beweis",     emoji: "📐" },
  { id: "buzzwords",         label: "Buzzwords",         emoji: "🫧" },
  { id: "statistik",         label: "Statistik",         emoji: "📊" },
  { id: "cringe",            label: "Cringe",            emoji: "😬" },
  { id: "eskalation",        label: "Eskalation",        emoji: "💥" },
  { id: "aggro",             label: "Aggro",             emoji: "🤬" },
  { id: "deep",              label: "Fake-Deep",         emoji: "🧠" },
  { id: "traurig",           label: "Traurig",           emoji: "🥀" },
  { id: "wholesome",         label: "Wholesome",         emoji: "🧸" },
  { id: "absurd",            label: "Absurd",            emoji: "🌀" },
  { id: "selbstzerstoerung", label: "Selbstzerstörung",  emoji: "🔥" },
  { id: "alkohol",           label: "Alkohol",           emoji: "🍺" },
  { id: "internet",          label: "Internet",          emoji: "📶" },
  { id: "koerper",           label: "Körper",            emoji: "🦴" },
  { id: "zeit",              label: "Zeit",              emoji: "⏰" },
  { id: "wohnen",            label: "Wohnen & WG",       emoji: "🏚️" },
  { id: "verkehr",           label: "Verkehr",           emoji: "🚇" },
  { id: "sport",            label: "Sport",             emoji: "🏃" },
];

// Deck-Looks
const STYLES = {
  pro:   { id: "pro",   label: "Boardroom", emoji: "💼", desc: "Sieht aus wie ein echtes Meeting. Ist es nicht." },
  chaos: { id: "chaos", label: "Brainrot",  emoji: "🤡", desc: "Impact-Schrift, Vollbild, kein Respekt." },
};

// Globaler Deck-Speicher — jede data/decks-*.js schiebt hier rein
const PRESENTATIONS = [];

window.CATEGORIES    = CATEGORIES;
window.TAGS          = TAGS;
window.STYLES        = STYLES;
window.PRESENTATIONS = PRESENTATIONS;
