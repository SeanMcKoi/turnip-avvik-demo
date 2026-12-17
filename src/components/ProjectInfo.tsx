import { useState } from "react";
import { PROJECTS, formatTime, projectNumber } from "../data";
import {
  card,
  fieldLabel,
  notice,
  primaryButton,
  secondaryButton,
  select,
} from "../styles";
import Calendar from "./Calendar";
import Modal from "./Modal";

type Props = {
  project: string;
  time: Date;
  onChange: (project: string, time: Date) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

function clampNumber(text: string, max: number) {
  const n = Number.parseInt(text, 10);
  return Number.isNaN(n) ? 0 : Math.min(Math.max(n, 0), max);
}

const timeField =
  "w-20 rounded-md border-[1.5px] border-field bg-white py-2 text-center text-4xl text-ink";

function ProjectInfo({ project, time, onChange }: Props) {
  const [editing, setEditing] = useState(false);
  const [edited, setEdited] = useState(false);

  function save(newProject: string, newTime: Date) {
    onChange(newProject, newTime);
    setEdited(true);
    setEditing(false);
  }

  return (
    <div className={`${card} grid gap-1 bg-panel p-4`}>
      <p className="font-bold">Prosjektnr. {projectNumber(project)}</p>
      <p className="text-sm">{formatTime(time)}</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm">
          {edited ? "Endret av deg." : "Fylt ut automatisk fra brukeren din."}
        </p>
        <button
          type="button"
          onClick={() => setEditing(true)}
          aria-label="Endre prosjekt, dato og tid"
          className={`${secondaryButton} px-4 py-2 text-base`}
        >
          <PencilIcon />
          Endre
        </button>
      </div>

      <Modal
        open={editing}
        label="Endre ditt prosjekt"
        onClose={() => setEditing(false)}
      >
        <EditForm
          project={project}
          time={time}
          onSave={save}
          onCancel={() => setEditing(false)}
        />
      </Modal>
    </div>
  );
}

function EditForm({
  project,
  time,
  onSave,
  onCancel,
}: {
  project: string;
  time: Date;
  onSave: (project: string, time: Date) => void;
  onCancel: () => void;
}) {
  const [draftProject, setDraftProject] = useState(project);
  const [day, setDay] = useState(time);
  const [hours, setHours] = useState(pad(time.getHours()));
  const [minutes, setMinutes] = useState(pad(time.getMinutes()));

  const digitsOnly = (text: string) => text.replace(/\D/g, "").slice(0, 2);

  function submit() {
    const result = new Date(day);
    result.setHours(clampNumber(hours, 23), clampNumber(minutes, 59), 0, 0);
    onSave(draftProject, result);
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <h2 className="text-center text-xl font-bold text-heading">
        Endre ditt prosjekt
      </h2>

      <label className={fieldLabel}>
        Prosjekt
        <select
          value={draftProject}
          onChange={(e) => setDraftProject(e.target.value)}
          className={select}
        >
          {PROJECTS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>

      <fieldset className="grid gap-3">
        <legend className="mb-2 text-center font-bold">
          Endre dato og klokkeslett
        </legend>
        <Calendar value={day} onChange={setDay} />

        <div className={`${card} flex items-start justify-center gap-3 p-4`}>
          <label className="grid justify-items-center gap-1 text-sm">
            <input
              value={hours}
              onChange={(e) => setHours(digitsOnly(e.target.value))}
              onBlur={() => setHours(pad(clampNumber(hours, 23)))}
              inputMode="numeric"
              aria-label="Time"
              className={timeField}
            />
            Time
          </label>
          <span className="pt-2 text-4xl" aria-hidden>
            :
          </span>
          <label className="grid justify-items-center gap-1 text-sm">
            <input
              value={minutes}
              onChange={(e) => setMinutes(digitsOnly(e.target.value))}
              onBlur={() => setMinutes(pad(clampNumber(minutes, 59)))}
              inputMode="numeric"
              aria-label="Minutt"
              className={timeField}
            />
            Minutt
          </label>
        </div>
      </fieldset>

      <p className={notice}>
        Tidspunktet du registrerte avviket på, lagres også.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button type="submit" className={primaryButton}>
          Lagre
        </button>
        <button type="button" onClick={onCancel} className={secondaryButton}>
          Avbryt
        </button>
      </div>
    </form>
  );
}


function PencilIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4" />
    </svg>
  );
}

export default ProjectInfo;
