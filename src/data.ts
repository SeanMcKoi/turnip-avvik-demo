import type { Deviation, Severity } from "./types";

export const USER = "Kari Nordmann";

// I en ekte løsning hentes prosjektene brukeren er tildelt fra Turnip.
export const PROJECTS = [
  "2563-9481 Boligblokk Haugen, hus B",
  "2563-9502 Fjordparken Boligsameie",
  "2563-9530 Solsiden Kvartal 8",
];

// Avvikstypene fra konseptskissen i designsprinten.
export const CATEGORIES = [
  "HMS",
  "Sikkerhet – bygg",
  "Elektro",
  "Rør og VVS",
  "Brann",
  "Kontrakt",
  "Avfall",
  "Tverrfaglig kollisjon",
];

export const SEVERITIES: Severity[] = ["Kritisk", "Medium", "Lav", "Info"];

export const DEMO_PLAN = "/demo-plantegning.svg";
export const DEMO_PHOTO = "/demo-byggeplass.svg";

// Teksten som «snakkes inn» når man trykker på opptaksknappen i demoen.
export const DEMO_SPEECH_SITE =
  "Det mangler rekkverk på stillaset i tredje etasje på østsiden. " +
  "Det er fare for fall, så området bør sperres av til rekkverket er på plass.";

export const DEMO_SPEECH_PLAN =
  "Sjekk om ventilasjonskanalen over kjøkkenet kolliderer med bjelken. " +
  "Usikker på om vinduet i soverom 2.01 holder som rømningsvei.";

export function formatTime(date: Date) {
  return date.toLocaleString("nb-NO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Noen avvik fra før, så oversikten ikke er tom når demoen starter.
export const START_DEVIATIONS: Deviation[] = [
  {
    id: "AVV-2026-0141",
    title: "Kabelgrøft ikke sikret",
    description:
      "Åpen kabelgrøft langs adkomstveien mangler sperring og skilting.",
    category: "HMS",
    severity: "Medium",
    status: "Under behandling",
    source: "Byggeplass",
    project: PROJECTS[1],
    createdAt: "04.12.2026, 08:12",
    comments: [
      {
        author: "Ole Hansen (prosjektleder)",
        text: "Takk! Grunnentreprenør er varslet og setter opp gjerde i dag.",
        time: "04.12.2026, 09:40",
      },
    ],
  },
  {
    id: "AVV-2026-0137",
    title: "Feil dimensjon på avløpsrør",
    description:
      "Avløp fra bad i 1. etasje er lagt med 75 mm, tegning viser 110 mm.",
    category: "Rør og VVS",
    severity: "Lav",
    status: "Lukket",
    source: "Byggeplass",
    project: PROJECTS[0],
    createdAt: "01.12.2026, 13:55",
    comments: [],
  },
];
