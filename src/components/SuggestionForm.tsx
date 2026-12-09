import { CATEGORIES, SEVERITIES } from "../data";
import type { AiSource } from "../ai";
import type { Suggestion } from "../types";
import { AiSourceBadge } from "./Badges";

type Props = {
  value: Suggestion;
  source: AiSource;
  onChange: (value: Suggestion) => void;
};

// Viser forslaget fra AI som vanlige felt, så brukeren kan rette det.
function SuggestionForm({ value, source, onChange }: Props) {
  return (
    <div className="grid gap-4 rounded-lg border-2 border-mauve/50 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-mauve-dark">
          ✦ Foreslått av AI – sjekk og endre om noe er feil
        </p>
        <AiSourceBadge source={source} />
      </div>

      <label className="grid gap-1 text-sm font-semibold">
        Tittel
        <input
          value={value.title}
          onChange={(e) => onChange({ ...value, title: e.target.value })}
          className="rounded-md border border-mist p-2 text-base font-normal"
        />
      </label>

      <label className="grid gap-1 text-sm font-semibold">
        Type avvik
        <select
          value={value.category}
          onChange={(e) => onChange({ ...value, category: e.target.value })}
          className="rounded-md border border-mist p-2 text-base font-normal"
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      <fieldset className="grid gap-1 text-sm font-semibold">
        Alvorlighetsgrad
        <div className="grid grid-cols-4 gap-2">
          {SEVERITIES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange({ ...value, severity: s })}
              className={`rounded-md py-2 font-semibold ring-1 ${
                value.severity === s
                  ? s === "Kritisk"
                    ? "bg-red-600 text-white ring-red-600"
                    : "bg-turnip text-white ring-turnip"
                  : "bg-white text-slate-700 ring-mist"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export default SuggestionForm;
