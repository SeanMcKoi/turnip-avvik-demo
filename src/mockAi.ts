import type { PlanFinding, Suggestion } from "./types";

// SIMULERT AI
// Ingenting sendes til en ekte AI-tjeneste. Svarene velges ut fra nøkkelord i
// teksten, så demoen alltid gir et troverdig resultat. README.md forklarer
// hvordan dette ville vært bygget på ekte.

export function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function has(text: string, words: string[]) {
  const lower = text.toLowerCase();
  return words.some((word) => lower.includes(word));
}

// Byggeplass: foreslår tittel, type og alvorlighetsgrad ut fra tale og bilde.
// Ekte løsning: bilde og transkripsjon sendes til en multimodal språkmodell
// som svarer med JSON i akkurat dette formatet.
export function suggestFromReport(text: string, hasImage: boolean): Suggestion {
  const description = text.trim();

  if (has(description, ["rekkverk", "stillas", "fall"])) {
    return {
      title: "Manglende fallsikring på stillas",
      description,
      category: "HMS",
      severity: "Kritisk",
    };
  }
  if (has(description, ["kabel", "strøm", "elektr"])) {
    return {
      title: "Eksponert elektrisk anlegg",
      description,
      category: "Elektro",
      severity: "Kritisk",
    };
  }
  if (has(description, ["lekk", "vann", "fukt", "rør"])) {
    return {
      title: "Lekkasje eller fuktskade",
      description,
      category: "Rør og VVS",
      severity: "Medium",
    };
  }
  if (has(description, ["søppel", "avfall", "rot"])) {
    return {
      title: "Avfall ikke sortert",
      description,
      category: "Avfall",
      severity: "Lav",
    };
  }
  if (description) {
    return {
      title: "Avvik meldt fra byggeplass",
      description,
      category: "Sikkerhet – bygg",
      severity: "Medium",
    };
  }

  return {
    title: hasImage
      ? "Manglende fallsikring på stillas"
      : "Avvik uten beskrivelse",
    description: hasImage ? "AI fant et stillas uten rekkverk i bildet." : "",
    category: "HMS",
    severity: hasImage ? "Kritisk" : "Medium",
  };
}

// Kontor: avvik som passer demo-plantegningen (A-20-102).
// Ekte løsning: tegningen og notatene sendes til en multimodal språkmodell
// sammen med relevante krav fra TEK17 og tidligere avvik fra Turnip.
const ALWAYS: PlanFinding[] = [
  {
    id: "romning",
    title: "Rømningsvei for smal ved sjakt",
    description:
      "Fri bredde i gangen er 800 mm ved sjakten. TEK17 § 11-14 krever minst 900 mm i rømningsvei.",
    category: "Brann",
    severity: "Kritisk",
    location: "Akse 3/B–C, rom 2.04",
    pin: { x: 51.7, y: 48.8 },
  },
  {
    id: "trapperom",
    title: "Dør til trapperom mangler brannklasse",
    description:
      "Døren i brannveggen mot trapperom er ikke merket. Den må være minst EI2 30-Sa (TEK17 § 11-8).",
    category: "Brann",
    severity: "Kritisk",
    location: "Akse 4/B–C, rom 2.07",
    pin: { x: 75, y: 46.7 },
  },
  {
    id: "soyle",
    title: "Søyle hindrer dør til kjøkken",
    description:
      "Søylen i akse B/3 står i slagretningen til døren. Døren kan ikke åpnes helt.",
    category: "Tverrfaglig kollisjon",
    severity: "Medium",
    location: "Akse B/3, rom 2.03",
    pin: { x: 58.3, y: 38.4 },
  },
  {
    id: "sluk",
    title: "Dusj mangler sluk",
    description:
      "Det er ikke tegnet inn sluk eller fall mot sluk i dusjsonen (TEK17 § 13-15).",
    category: "Rør og VVS",
    severity: "Medium",
    location: "Rom 2.05 Bad",
    pin: { x: 31, y: 72.7 },
  },
];

// Funn som bare dukker opp når notatene nevner dem.
const FROM_NOTES: { words: string[]; finding: PlanFinding }[] = [
  {
    words: ["ventilasjon", "kanal", "bjelke"],
    finding: {
      id: "ventilasjon",
      title: "Ventilasjonskanal kolliderer med bjelke",
      description:
        "Avtrekk Ø250 (UK +5,05) krysser HEB 240 (UK +5,10) i akse 3. Må avklares mellom RIV og RIB.",
      category: "Tverrfaglig kollisjon",
      severity: "Medium",
      location: "Akse 3/A–B",
      pin: { x: 55, y: 26.7 },
    },
  },
  {
    words: ["vindu", "soverom", "2.01"],
    finding: {
      id: "vindu",
      title: "Soveromsvindu for lite til rømning",
      description:
        "Vinduet i 2.01 har for liten åpning. Rømningsvindu må ha minst 0,5 × 0,6 m fri åpning.",
      category: "Brann",
      severity: "Medium",
      location: "Rom 2.01 Soverom",
      pin: { x: 25, y: 17.4 },
    },
  },
];

export function findPlanDeviations(notes: string): PlanFinding[] {
  const extra = FROM_NOTES.filter((f) => has(notes, f.words)).map(
    (f) => f.finding,
  );

  return [...extra, ...ALWAYS];
}
