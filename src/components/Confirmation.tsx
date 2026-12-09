import type { Deviation } from "../types";
import { SeverityBadge } from "./Badges";

type Props = {
  deviations: Deviation[];
  onNew: () => void;
  onShowList: () => void;
};

// Tydelig bekreftelse etter innsending. Testbrukerne savnet dette i første
// versjon av prototypen.
function Confirmation({ deviations, onNew, onShowList }: Props) {
  return (
    <div className="mx-auto grid max-w-md gap-5 rounded-xl bg-white p-6 text-center shadow-sm">
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-turnip text-3xl text-white">
        ✓
      </div>

      <div>
        <h1 className="text-2xl font-bold">Takk for registreringen!</h1>
        <p className="mt-1 text-slate-600">
          {deviations.length === 1
            ? "Avviket er sendt inn og blir fulgt opp."
            : `${deviations.length} avvik er sendt inn og blir fulgt opp.`}
        </p>
      </div>

      <ul className="grid gap-2 text-left">
        {deviations.map((d) => (
          <li key={d.id} className="rounded-lg bg-sage-light p-3">
            <p className="text-xs font-semibold tracking-wide text-turnip">
              {d.id}
            </p>
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold">{d.title}</p>
              <SeverityBadge value={d.severity} />
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-2">
        <button
          onClick={onNew}
          className="rounded-lg bg-turnip py-3 font-semibold text-white hover:bg-turnip-dark"
        >
          Registrer nytt avvik
        </button>
        <button
          onClick={onShowList}
          className="rounded-lg py-3 font-semibold text-turnip ring-1 ring-turnip"
        >
          Se mine avvik
        </button>
      </div>
    </div>
  );
}

export default Confirmation;
