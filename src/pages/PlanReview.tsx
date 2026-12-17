import { useState } from "react";
import { AiSourceBadge, SeverityBadge } from "../components/Badges";
import Confirmation from "../components/Confirmation";
import FindingEditor from "../components/FindingEditor";
import PlanView from "../components/PlanView";
import ProjectInfo from "../components/ProjectInfo";
import Screen from "../components/Screen";
import SpeechInput from "../components/SpeechInput";
import WhoSees from "../components/WhoSees";
import { CATEGORIES, DEMO_PLAN, DEMO_SPEECH_PLAN, formatTime } from "../data";
import { findPlanDeviations, type AiSource } from "../ai";
import { card, primaryButton, secondaryButton, title } from "../styles";
import type { Deviation, NewDeviation, PlanFinding } from "../types";

type RemovedFinding = {
  finding: PlanFinding;
  index: number;
  wasSelected: boolean;
};

type Props = {
  project: string;
  onSubmit: (items: NewDeviation[]) => Deviation[];
  onOpen: (id: string) => void;
  onBack: () => void;
};

function PlanReview({
  project: initialProject,
  onSubmit,
  onOpen,
  onBack,
}: Props) {
  const [project, setProject] = useState(initialProject);
  const [time, setTime] = useState(() => new Date());
  const [plan, setPlan] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [findings, setFindings] = useState<PlanFinding[]>([]);
  const [aiSource, setAiSource] = useState<AiSource>("Simulert");
  const [selected, setSelected] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const [editingId, setEditingId] = useState<string>();
  const [editPin, setEditPin] = useState<{ x: number; y: number }>();
  const [editingIsNew, setEditingIsNew] = useState(false);
  const [sent, setSent] = useState<Deviation[] | null>(null);
  const [removed, setRemoved] = useState<RemovedFinding>();

  async function analyze() {
    if (!plan) return;

    setAnalyzing(true);
    stopEditing();
    const manual = findings.filter((f) => f.manual);
    setFindings(manual);

    const result = await findPlanDeviations(plan, notes);
    setFindings([...manual, ...result.findings]);
    setAiSource(result.source);
    setSelected((ids) => [
      ...ids.filter((id) => manual.some((f) => f.id === id)),
      ...result.findings.map((f) => f.id),
    ]);
    setAnalyzing(false);
  }

  function toggle(id: string) {
    setSelected((ids) =>
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id],
    );
  }

  function selectFinding(id: string) {
    setActiveId((current) => (current === id ? undefined : id));
  }

  function startEditing(finding: PlanFinding) {
    setEditingId(finding.id);
    setEditPin(finding.pin);
    setEditingIsNew(false);
    setActiveId(finding.id);
  }

  function addFindingAt(pin: { x: number; y: number }) {
    const finding: PlanFinding = {
      id: `egen-${Date.now()}`,
      title: "",
      description: "",
      category: CATEGORIES[0],
      severity: "Medium",
      location: "",
      pin,
      manual: true,
    };

    setFindings((all) => [...all, finding]);
    setSelected((ids) => [...ids, finding.id]);
    startEditing(finding);
    setEditingIsNew(true);
  }

  function stopEditing() {
    setEditingId(undefined);
    setEditPin(undefined);
    setEditingIsNew(false);
  }

  function cancelEditing() {
    // A new deviation that was never saved is removed again.
    if (editingIsNew) {
      setFindings((all) => all.filter((f) => f.id !== editingId));
      setSelected((ids) => ids.filter((id) => id !== editingId));
    }
    stopEditing();
  }

  function saveFinding(updated: PlanFinding) {
    setFindings((all) =>
      all.map((f) =>
        f.id === updated.id ? { ...updated, pin: editPin ?? updated.pin } : f,
      ),
    );
    stopEditing();
  }

  function removeFinding(id: string) {
    const index = findings.findIndex((f) => f.id === id);
    if (index === -1) return;

    setRemoved({
      finding: findings[index],
      index,
      wasSelected: selected.includes(id),
    });
    setFindings((all) => all.filter((f) => f.id !== id));
    setSelected((ids) => ids.filter((i) => i !== id));
    if (activeId === id) setActiveId(undefined);
  }

  function undoRemove() {
    if (!removed) return;

    const { finding, index, wasSelected } = removed;
    setFindings((all) => [
      ...all.slice(0, index),
      finding,
      ...all.slice(index),
    ]);
    if (wasSelected) setSelected((ids) => [...ids, finding.id]);
    setRemoved(undefined);
  }

  function submit() {
    if (!plan) return;

    const items = findings
      .filter((f) => selected.includes(f.id))
      .map((f) => ({
        title: f.title,
        description: f.description,
        category: f.category,
        severity: f.severity,
        location: f.location,
        pin: f.pin,
        image: plan,
        source: "Tegning" as const,
        project,
        createdAt: formatTime(time),
      }));

    setSent(onSubmit(items));
  }

  function reset() {
    setPlan(null);
    setNotes("");
    setFindings([]);
    stopEditing();
    setRemoved(undefined);
    setSent(null);
  }

  const aiCount = findings.filter((f) => !f.manual).length;
  const manualCount = findings.length - aiCount;
  const findingsSummary =
    aiCount === 0
      ? `Du har lagt til ${manualCount} avvik`
      : manualCount === 0
        ? `AI fant ${aiCount} mulige avvik`
        : `AI fant ${aiCount} mulige avvik, og du har lagt til ${manualCount}`;

  if (sent) {
    return (
      <Screen onBack={onBack} onHome={onBack} width="narrow">
        <Confirmation
          deviations={sent}
          onOpen={onOpen}
          onNew={reset}
          onHome={onBack}
        />
      </Screen>
    );
  }

  return (
    <Screen onBack={onBack} onHome={onBack} width="wide">
      <div className="grid gap-6">
        <div>
          <h1 className={title}>Prosjektering og administrasjon</h1>
          <p className="mt-1">
            Last opp en plantegning og egne notater. AI finner mulige avvik før
            de oppstår på byggeplassen.
          </p>
        </div>

        <WhoSees recipient="Prosjektleder" />

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_400px]">
          <div className="grid gap-6 max-lg:contents">
            <div className={`${card} p-4 max-lg:order-1`}>
              {plan ? (
                <div className="grid gap-3">
                  <PlanView
                    src={plan}
                    activeId={activeId}
                    onSelect={selectFinding}
                    onPlace={editingId ? setEditPin : addFindingAt}
                    pins={findings.map((f, i) => {
                      const pin =
                        f.id === editingId && editPin ? editPin : f.pin;
                      return {
                        id: f.id,
                        label: String(i + 1),
                        x: pin.x,
                        y: pin.y,
                        critical: f.severity === "Kritisk",
                      };
                    })}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm">
                      {editingId
                        ? "Trykk på tegningen for å flytte nålen."
                        : "Trykk på tegningen for å legge til et avvik der."}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="text-sm font-semibold underline">
                      Bytt tegning
                    </button>
                  </div>
                  {removed && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-panel px-4 py-3 text-sm">
                      <p>Du fjernet «{removed.finding.title}».</p>
                      <button
                        type="button"
                        onClick={undoRemove}
                        className="font-semibold underline">
                        Angre
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid place-items-center gap-3 rounded-lg border-2 border-dashed border-field px-6 py-20 text-center">
                  <p className="text-lg font-semibold">Last opp plantegning</p>
                  <p className="text-sm">
                    PNG eller JPG. I en ekte løsning også PDF og IFC.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <label className={`${primaryButton} cursor-pointer`}>
                      Velg fil
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setPlan(URL.createObjectURL(file));
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setPlan(DEMO_PLAN)}
                      className={secondaryButton}>
                      Bruk demo-tegning
                    </button>
                  </div>
                </div>
              )}
            </div>

            {findings.length > 0 && (
              <div className="grid gap-3 max-lg:order-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold">{findingsSummary}</p>
                    {aiCount > 0 && <AiSourceBadge source={aiSource} />}
                  </div>
                  <p className="text-sm">
                    Velg hvilke du vil sende inn. Trykk for å se dem på
                    tegningen, og på «Endre» for å rette dem opp. Avvik du
                    har lagt til selv, kan du fjerne.
                  </p>
                </div>

                <ul className="grid gap-2 lg:grid-cols-2">
                  {findings.map((f, i) => (
                    <li
                      key={f.id}
                      onClick={() => editingId !== f.id && selectFinding(f.id)}
                      className={`flex cursor-pointer gap-3 rounded-xl border-2 bg-white p-3 ${
                        f.id === activeId ? "border-primary" : "border-line"
                      }`}>
                      <input
                        type="checkbox"
                        checked={selected.includes(f.id)}
                        onChange={() => toggle(f.id)}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1 size-4 accent-primary"
                        aria-label={`Send inn ${f.title}`}
                      />
                      <span
                        className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${
                          f.severity === "Kritisk"
                            ? "bg-red-600"
                            : "bg-amber-700"
                        }`}>
                        {i + 1}
                      </span>
                      {f.id === editingId ? (
                        <FindingEditor
                          finding={f}
                          onSave={saveFinding}
                          onCancel={cancelEditing}
                        />
                      ) : (
                        <div className="grid flex-1 content-start gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold">{f.title}</p>
                            <SeverityBadge value={f.severity} />
                          </div>
                          <p className="text-xs font-semibold">
                            {f.location} · {f.category}
                          </p>
                          <p className="text-sm">{f.description}</p>
                          <div className="flex gap-4">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                startEditing(f);
                              }}
                              className="text-sm font-semibold underline">
                              Endre
                            </button>
                            {f.manual && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeFinding(f.id);
                                }}
                                className="text-sm font-semibold underline">
                                Fjern
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="grid gap-5 max-lg:contents lg:sticky lg:top-4">
            <div className="grid gap-5 max-lg:order-2">
              <ProjectInfo
                project={project}
                time={time}
                onChange={(p, t) => {
                  setProject(p);
                  setTime(t);
                }}
              />

              <SpeechInput
                value={notes}
                onChange={setNotes}
                demoText={DEMO_SPEECH_PLAN}
                label="Dine notater (valgfritt)"
                placeholder="Hva skal AI se ekstra etter? F.eks. «sjekk rømningsveier»"
              />

              <button
                type="button"
                onClick={analyze}
                disabled={!plan || analyzing}
                className={`${secondaryButton} w-full text-base`}>
                {analyzing
                  ? "AI sjekker tegningen mot TEK17 …"
                  : "✦ Finn avvik med AI"}
              </button>
            </div>

            {findings.length > 0 && (
              <div className="grid gap-5 max-lg:order-4">
                <button
                  type="button"
                  onClick={submit}
                  disabled={selected.length === 0 || Boolean(editingId)}
                  className={`${primaryButton} w-full`}>
                  Send inn {selected.length} avvik
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Screen>
  );
}

export default PlanReview;
