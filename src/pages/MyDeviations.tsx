import { useState } from "react";
import { SeverityBadge, StatusBadge } from "../components/Badges";
import PlanView from "../components/PlanView";
import { USER, formatTime } from "../data";
import type { Deviation, Status } from "../types";

type Props = {
  deviations: Deviation[];
  onUpdate: (deviation: Deviation) => void;
};

// Oppfølging av innsendte avvik: status og en tråd for spørsmål.
// Både testbrukerne og Turnip ønsket dette.
function MyDeviations({ deviations, onUpdate }: Props) {
  const [tab, setTab] = useState<"active" | "closed">("active");
  const [openId, setOpenId] = useState<string>();

  const shown = deviations.filter((d) =>
    tab === "active" ? d.status !== "Lukket" : d.status === "Lukket",
  );

  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <h1 className="text-2xl font-bold">Mine avvik</h1>

      <div className="grid grid-cols-2 rounded-lg bg-white p-1 ring-1 ring-mist">
        {(["active", "closed"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-md py-2 font-semibold ${
              tab === t ? "bg-turnip text-white" : "text-slate-600"
            }`}
          >
            {t === "active" ? "Aktive" : "Lukkede"} (
            {
              deviations.filter(
                (d) => (t === "active") === (d.status !== "Lukket"),
              ).length
            }
            )
          </button>
        ))}
      </div>

      {shown.length === 0 && (
        <p className="rounded-lg bg-white p-6 text-center text-slate-600">
          Ingen avvik her.
        </p>
      )}

      <ul className="grid gap-3">
        {shown.map((d) => (
          <li key={d.id} className="rounded-xl bg-white shadow-sm">
            <button
              onClick={() => setOpenId(openId === d.id ? undefined : d.id)}
              className="grid w-full gap-1 p-4 text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-turnip">
                  {d.id} ·{" "}
                  {d.source === "Tegning" ? "⌗ Tegning" : "📷 Byggeplass"}
                </span>
                <StatusBadge value={d.status} />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{d.title}</p>
                <SeverityBadge value={d.severity} />
              </div>
              <p className="text-sm text-slate-600">
                {d.project} · {d.createdAt}
              </p>
            </button>

            {openId === d.id && <Details deviation={d} onUpdate={onUpdate} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Details({
  deviation: d,
  onUpdate,
}: {
  deviation: Deviation;
  onUpdate: (deviation: Deviation) => void;
}) {
  const [comment, setComment] = useState("");

  function addComment() {
    if (!comment.trim()) return;

    onUpdate({
      ...d,
      comments: [
        ...d.comments,
        { author: USER, text: comment.trim(), time: formatTime(new Date()) },
      ],
    });
    setComment("");
  }

  return (
    <div className="grid gap-4 border-t border-mist p-4">
      <p>{d.description}</p>

      {d.location && (
        <p className="text-sm font-semibold text-turnip">
          {d.location} · {d.category}
        </p>
      )}

      {d.image &&
        (d.pin ? (
          <PlanView
            src={d.image}
            pins={[
              {
                id: d.id,
                label: "!",
                ...d.pin,
                critical: d.severity === "Kritisk",
              },
            ]}
          />
        ) : (
          <img
            src={d.image}
            alt={d.title}
            className="max-h-72 rounded-lg object-cover"
          />
        ))}

      {/* I demoen kan alle endre status. I ekte løsning gjør prosjektleder det. */}
      <label className="flex items-center gap-2 text-sm font-semibold">
        Status
        <select
          value={d.status}
          onChange={(e) => onUpdate({ ...d, status: e.target.value as Status })}
          className="rounded-md border border-mist p-1.5 font-normal"
        >
          <option>Mottatt</option>
          <option>Under behandling</option>
          <option>Lukket</option>
        </select>
        <span className="font-normal text-slate-500">(prosjektleder)</span>
      </label>

      <div className="grid gap-2">
        <p className="font-semibold">Spørsmål og svar</p>
        {d.comments.length === 0 && (
          <p className="text-sm text-slate-500">Ingen kommentarer ennå.</p>
        )}
        {d.comments.map((c, i) => (
          <div key={i} className="rounded-lg bg-sage-light p-3 text-sm">
            <p className="font-semibold">
              {c.author}{" "}
              <span className="font-normal text-slate-500">· {c.time}</span>
            </p>
            <p>{c.text}</p>
          </div>
        ))}

        <div className="flex gap-2">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addComment()}
            placeholder="Skriv en kommentar …"
            className="flex-1 rounded-md border border-mist p-2"
          />
          <button
            onClick={addComment}
            className="rounded-md bg-turnip px-4 font-semibold text-white"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default MyDeviations;
