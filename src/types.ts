// Turnips egne nivåer for alvorlighetsgrad.
export type Severity = "Kritisk" | "Medium" | "Lav" | "Info";

export type Status = "Mottatt" | "Under behandling" | "Lukket";

// Byggeplass = registrert på mobil ute i felt.
// Tegning = funnet på kontoret, før det skjer på byggeplassen.
export type Source = "Byggeplass" | "Tegning";

export type Comment = {
  author: string;
  text: string;
  time: string;
};

export type Deviation = {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: Severity;
  status: Status;
  source: Source;
  project: string;
  createdAt: string;
  image?: string;
  // Plassering på plantegningen, i prosent av bredde og høyde.
  pin?: { x: number; y: number };
  location?: string;
  comments: Comment[];
};

// Det AI-en foreslår. Brukeren kan alltid endre forslaget før det sendes inn.
export type Suggestion = Pick<
  Deviation,
  "title" | "description" | "category" | "severity"
>;

export type PlanFinding = Suggestion & {
  id: string;
  location: string;
  pin: { x: number; y: number };
};

export type Page = "home" | "site" | "plan" | "list";

// Et avvik før det er sendt inn. Nummer, status og kommentarer settes når det
// lagres.
export type NewDeviation = Omit<Deviation, "id" | "status" | "comments">;
