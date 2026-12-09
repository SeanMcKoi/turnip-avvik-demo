import { useState } from "react";
import { PROJECTS } from "../data";

type Props = {
  project: string;
  time: string;
  onChange: (project: string, time: string) => void;
};

// Prosjekt, dato og tid fylles ut automatisk. Brukertesten viste at folk vil
// kunne endre dem, og at det må være tydelig at de kan endres.
function ProjectInfo({ project, time, onChange }: Props) {
  const [editing, setEditing] = useState(false);
  const [edited, setEdited] = useState(false);

  if (editing) {
    return (
      <div className="grid gap-3 rounded-lg border-2 border-turnip bg-white p-4">
        <label className="grid gap-1 text-sm font-semibold">
          Prosjekt
          <select
            value={project}
            onChange={(e) => onChange(e.target.value, time)}
            className="rounded-md border border-mist p-2 font-normal"
          >
            {PROJECTS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-semibold">
          Dato og tid
          <input
            value={time}
            onChange={(e) => onChange(project, e.target.value)}
            className="rounded-md border border-mist p-2 font-normal"
          />
        </label>

        <button
          type="button"
          onClick={() => {
            setEditing(false);
            setEdited(true);
          }}
          className="rounded-md bg-turnip py-2 font-semibold text-white"
        >
          Lagre
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-white p-4 ring-1 ring-mist">
      <div>
        <p className="font-semibold">{project}</p>
        <p className="text-sm text-slate-600">
          {time}
          {edited ? " · endret av deg" : " · fylt ut automatisk"}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setEditing(true)}
        className="rounded-md px-3 py-1.5 text-sm font-semibold text-turnip ring-1 ring-turnip hover:bg-sage-light"
      >
        Endre
      </button>
    </div>
  );
}

export default ProjectInfo;
