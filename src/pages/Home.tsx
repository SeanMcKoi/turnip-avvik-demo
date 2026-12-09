import { USER } from "../data";
import type { Deviation, Page } from "../types";

type Props = {
  deviations: Deviation[];
  onNavigate: (page: Page) => void;
};

// Etter innlogging velger brukeren hvor de jobber fra.
function Home({ deviations, onNavigate }: Props) {
  const active = deviations.filter((d) => d.status !== "Lukket").length;

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <div>
        <h1 className="text-2xl font-bold">Hei, {USER.split(" ")[0]}!</h1>
        <p className="mt-1 text-slate-600">Hvor registrerer du fra i dag?</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button
          onClick={() => onNavigate("site")}
          className="grid gap-2 rounded-xl bg-turnip p-6 text-left text-white shadow-sm hover:bg-turnip-dark"
        >
          <span className="text-4xl">📷</span>
          <span className="text-xl font-bold">Avvik på byggeplassen</span>
          <span className="text-white/85">
            Ta bilde og snakk inn hva du ser. AI fyller ut avviket for deg.
          </span>
        </button>

        <button
          onClick={() => onNavigate("plan")}
          className="grid gap-2 rounded-xl bg-white p-6 text-left shadow-sm ring-2 ring-turnip hover:bg-sage-light"
        >
          <span className="text-4xl text-turnip">⌗</span>
          <span className="text-xl font-bold text-turnip">Sjekk tegninger</span>
          <span className="text-slate-600">
            Last opp plantegning og notater. AI finner avvik før de oppstår.
          </span>
        </button>
      </div>

      <button
        onClick={() => onNavigate("list")}
        className="flex items-center justify-between rounded-xl bg-white p-5 text-left shadow-sm"
      >
        <span>
          <span className="block font-semibold">Mine avvik</span>
          <span className="text-sm text-slate-600">
            {active === 1 ? "1 aktiv sak" : `${active} aktive saker`} · følg
            status og svar på spørsmål
          </span>
        </span>
        <span className="text-2xl text-turnip">→</span>
      </button>
    </div>
  );
}

export default Home;
