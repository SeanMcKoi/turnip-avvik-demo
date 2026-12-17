import { useState, type FormEvent } from "react";
import { StatusDot } from "../components/Badges";
import PlanView from "../components/PlanView";
import Screen from "../components/Screen";
import { USER, formatTime, projectNumber } from "../data";
import { card, field, panel, primaryButton, select, title } from "../styles";
import type { Deviation, Severity, Status } from "../types";

type Props = {
  deviations: Deviation[];
  initialOpenId?: string;
  onUpdate: (deviation: Deviation) => void;
  onBack: () => void;
};

function MyDeviations({ deviations, initialOpenId, onUpdate, onBack }: Props) {
  const [openId, setOpenId] = useState(initialOpenId);
  const open = deviations.find((d) => d.id === openId);

  return (
    <Screen
      onBack={open ? () => setOpenId(undefined) : onBack}
      onHome={onBack}
      width="wide"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-start">
        <section className={`grid gap-5 ${open ? "max-lg:hidden" : ""}`}>
          <List
            deviations={deviations}
            openId={openId}
            onOpen={(id) =>
              setOpenId((current) => (current === id ? undefined : id))
            }
            onNew={onBack}
          />
        </section>

        <section
          className={`lg:sticky lg:top-4 ${open ? "" : "max-lg:hidden"}`}>
          {open ? (
            <Details
              deviation={open}
              onUpdate={onUpdate}
              onClose={() => setOpenId(undefined)}
            />
          ) : (
            <p className={`${panel} p-8 text-center`}>
              Velg en registrering for å se detaljer, status og spørsmål.
            </p>
          )}
        </section>
      </div>
    </Screen>
  );
}

function List({
  deviations,
  openId,
  onOpen,
  onNew,
}: {
  deviations: Deviation[];
  openId?: string;
  onOpen: (id: string) => void;
  onNew: () => void;
}) {
  const groups = [
    {
      title: "Aktive saker",
      items: deviations.filter((d) => d.status !== "Lukket"),
      empty: "Du har ingen aktive saker.",
    },
    {
      title: "Lukkede saker",
      items: deviations.filter((d) => d.status === "Lukket"),
      empty: "Du har ingen lukkede saker.",
    },
  ];

  return (
    <>
      <div className="text-center lg:text-left">
        <h1 className={title}>Mine registreringer</h1>
        <p className="mt-2 text-left">
          {deviations.length} registreringer totalt
        </p>
      </div>

      {groups.map((group) => (
        <section key={group.title} className="grid gap-3">
          <h2 className="text-xl font-bold">
            {group.title} ({group.items.length})
          </h2>

          {group.items.length === 0 ? (
            <p className={`${panel} p-4 text-sm`}>{group.empty}</p>
          ) : (
            <ul className="grid gap-4">
              {group.items.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => onOpen(d.id)}
                    aria-current={d.id === openId}
                    className={`${card} grid w-full gap-1 border-2 p-4 text-left transition hover:bg-panel ${
                      d.id === openId ? "border-primary" : "border-field"
                    }`}>
                    <span className="text-xl font-semibold">
                      {d.id} · Registrert →
                    </span>
                    <span>
                      {d.category} · Alvorlighetsgrad:{" "}
                      {d.severity.toUpperCase()}
                    </span>
                    <StatusDot value={d.status} />
                    <span className="mt-2 text-lg">{d.title}</span>
                    <span className="text-sm">
                      {d.createdAt.split(" · ")[0]} ·{" "}
                      {d.source === "Tegning" ? "Tegning" : "Avvik"} ·{" "}
                      {projectNumber(d.project)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <button onClick={onNew} className={`${primaryButton} mx-auto`}>
        Ny registrering
      </button>
    </>
  );
}

function Details({
  deviation: d,
  onUpdate,
  onClose,
}: {
  deviation: Deviation;
  onUpdate: (deviation: Deviation) => void;
  onClose: () => void;
}) {
  const [comment, setComment] = useState("");
  const [isEditing, setIsEditing] = useState(false);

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
    <div className={`${card} grid gap-5 p-5`}>
      <div className="flex items-center justify-between gap-3">
        <h1 className={`${title} text-center`}>{d.id}</h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="rounded-xl border border-field px-4 py-2 font-semibold hover:bg-panel">
            {isEditing ? "Avbryt redigering" : "Rediger avvik"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-semibold underline max-lg:hidden">
            Lukk
          </button>
        </div>
      </div>

      {isEditing ? (
        <EditForm
          deviation={d}
          onCancel={() => setIsEditing(false)}
          onSave={(updated) => {
            onUpdate(updated);
            setIsEditing(false);
          }}
        />
      ) : (
        <>
          <p>Status: {d.status}</p>

          <div className={`${panel} grid gap-1`}>
            <p className="text-lg font-bold">
              Prosjektnr. {projectNumber(d.project)}
            </p>
            <p>
              <strong>Tidspunkt for avviket:</strong> {d.createdAt}
            </p>
            {d.registeredAt && d.registeredAt !== d.createdAt && (
              <p>
                <strong>Registrert:</strong> {d.registeredAt}
              </p>
            )}
            <p>
              <strong>Alvorlighetsgrad:</strong> {d.severity.toUpperCase()}
            </p>
            <p>
              <strong>Mottatt av:</strong>{" "}
              {d.source === "Tegning" ? "Prosjektleder" : "HMS-ansvarlig"}
            </p>
            <StatusDot value={d.status} />
          </div>

          <div>
            <p className="text-sm">Avvikstype</p>
            <p className="text-2xl font-semibold">{d.category}</p>
            {d.location && (
              <p className="mt-1 text-sm font-semibold">{d.location}</p>
            )}
          </div>

          <div>
            <p className="text-sm">Tittel</p>
            <p className="text-xl font-semibold">{d.title}</p>
          </div>

          <div>
            <p className="text-sm">Beskrivelse</p>
            <p className="text-lg">{d.description}</p>
          </div>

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
              <figure className={`${panel} grid gap-2 text-center`}>
                <img
                  src={d.image}
                  alt={d.title}
                  className="max-h-72 w-full rounded-xl object-cover"
                />
                <figcaption className="text-sm">Vedlegg 1 av 1</figcaption>
              </figure>
            ))}
        </>
      )}

      <label className="grid gap-1.5 text-sm font-bold">
        Status (prosjektleder)
        <select
          value={d.status}
          onChange={(e) => onUpdate({ ...d, status: e.target.value as Status })}
          className={select}>
          <option>Mottatt</option>
          <option>Under behandling</option>
          <option>Lukket</option>
        </select>
      </label>

      <div className="grid gap-2">
        <p className="font-bold">Spørsmål og svar</p>

        {d.comments.length === 0 && (
          <p className="text-sm">Ingen kommentarer ennå.</p>
        )}

        {d.comments.map((c, i) => (
          <div key={i} className="rounded-xl bg-panel p-3 text-sm">
            <p className="font-semibold">
              {c.author} <span className="font-normal">· {c.time}</span>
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
            aria-label="Kommentar"
            className={`${field} h-12 flex-1`}
          />
          <button
            type="button"
            onClick={addComment}
            className="rounded-xl bg-primary px-4 font-semibold text-white hover:bg-primary-dark">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

function EditForm({
  deviation,
  onSave,
  onCancel,
}: {
  deviation: Deviation;
  onSave: (updated: Deviation) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(deviation.title);
  const [description, setDescription] = useState(deviation.description);
  const [category, setCategory] = useState(deviation.category);
  const [severity, setSeverity] = useState<Severity>(deviation.severity);
  const [location, setLocation] = useState(deviation.location ?? "");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    onSave({
      ...deviation,
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      severity,
      location: location.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className={`${panel} grid gap-4 p-4`}>
      <h2 className="text-xl font-bold">Rediger registrering</h2>

      <label className="grid gap-1.5 text-sm font-bold">
        Tittel
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={field}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-bold">
        Beskrivelse
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={field}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-bold">
        Avvikstype
        <input
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={field}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-bold">
        Alvorlighetsgrad
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value as Severity)}
          className={select}>
          <option value="Kritisk">Kritisk</option>
          <option value="Medium">Medium</option>
          <option value="Lav">Lav</option>
          <option value="Info">Info</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-bold">
        Plassering
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className={field}
          placeholder="Valgfri plassering"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        <button type="submit" className={primaryButton}>
          Lagre endringer
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-field px-4 py-2 font-semibold hover:bg-panel">
          Avbryt
        </button>
      </div>
    </form>
  );
}

export default MyDeviations;
