import { useState } from "react";
import { CATEGORIES, SEVERITIES } from "../data";
import { field, fieldLabel, primaryButton, select } from "../styles";
import type { PlanFinding, Severity } from "../types";

type Props = {
  finding: PlanFinding;
  onSave: (finding: PlanFinding) => void;
  onCancel: () => void;
};

function FindingEditor({ finding, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(finding);
  const canSave = Boolean(
    draft.title.trim() && draft.description.trim() && draft.location.trim(),
  );

  function update(changes: Partial<PlanFinding>) {
    setDraft((d) => ({ ...d, ...changes }));
  }

  function save() {
    if (!canSave) return;

    onSave({
      ...draft,
      title: draft.title.trim(),
      description: draft.description.trim(),
      location: draft.location.trim(),
    });
  }

  return (
    <div className="grid w-full gap-3">
      <label className={fieldLabel}>
        Tittel
        <input
          value={draft.title}
          onChange={(e) => update({ title: e.target.value })}
          className={`${field} h-12`}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className={fieldLabel}>
          Avvikstype
          <select
            value={draft.category}
            onChange={(e) => update({ category: e.target.value })}
            className={select}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className={fieldLabel}>
          Alvorlighetsgrad
          <select
            value={draft.severity}
            onChange={(e) => update({ severity: e.target.value as Severity })}
            className={select}>
            {SEVERITIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <label className={fieldLabel}>
        Plassering
        <input
          value={draft.location}
          onChange={(e) => update({ location: e.target.value })}
          className={`${field} h-12`}
        />
      </label>

      <label className={fieldLabel}>
        Beskrivelse
        <textarea
          value={draft.description}
          onChange={(e) => update({ description: e.target.value })}
          rows={3}
          className={`${field} py-2`}
        />
      </label>

      <p className="text-sm">Trykk på tegningen for å flytte nålen.</p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={save}
          disabled={!canSave}
          className={`${primaryButton} py-2 text-base`}>
          Lagre
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 text-sm font-semibold underline">
          Avbryt
        </button>
      </div>
    </div>
  );
}

export default FindingEditor;
