import { useState } from "react";
import Confirmation from "../components/Confirmation";
import ProjectInfo from "../components/ProjectInfo";
import SpeechInput from "../components/SpeechInput";
import SuggestionForm from "../components/SuggestionForm";
import WhoSees from "../components/WhoSees";
import { DEMO_PHOTO, DEMO_SPEECH_SITE, PROJECTS, formatTime } from "../data";
import { suggestFromReport, type AiSource } from "../ai";
import type { Deviation, NewDeviation, Suggestion } from "../types";

type Props = {
  onSubmit: (items: NewDeviation[]) => Deviation[];
  onShowList: () => void;
};

// Mobilflyten for anleggsarbeidere: snakk inn, ta bilde, la AI fylle ut.
function SiteReport({ onSubmit, onShowList }: Props) {
  const [project, setProject] = useState(PROJECTS[0]);
  const [time, setTime] = useState(formatTime(new Date()));
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [aiSource, setAiSource] = useState<AiSource>("Simulert");
  const [sent, setSent] = useState<Deviation[] | null>(null);

  async function fillWithAi() {
    setAnalyzing(true);
    setSuggestion(null);
    const result = await suggestFromReport(text, photo);
    setSuggestion(result.suggestion);
    setAiSource(result.source);
    setAnalyzing(false);
  }

  function submit() {
    if (!suggestion) return;

    const created = onSubmit([
      {
        ...suggestion,
        description: text.trim() || suggestion.description,
        source: "Byggeplass",
        project,
        createdAt: time,
        image: photo ?? undefined,
      },
    ]);
    setSent(created);
  }

  function reset() {
    setTime(formatTime(new Date()));
    setText("");
    setPhoto(null);
    setSuggestion(null);
    setSent(null);
  }

  if (sent) {
    return (
      <Confirmation deviations={sent} onNew={reset} onShowList={onShowList} />
    );
  }

  return (
    <div className="mx-auto grid max-w-md gap-6">
      <div>
        <h1 className="text-2xl font-bold">Avvik på byggeplassen</h1>
        <p className="mt-1 text-slate-600">
          Snakk inn hva du ser og ta et bilde. AI fyller ut resten.
        </p>
      </div>

      <ProjectInfo
        project={project}
        time={time}
        onChange={(p, t) => {
          setProject(p);
          setTime(t);
        }}
      />

      <SpeechInput
        value={text}
        onChange={setText}
        demoText={DEMO_SPEECH_SITE}
        label="Hva har skjedd?"
        placeholder="F.eks. «Det mangler rekkverk på stillaset …»"
      />

      <div>
        <p className="font-semibold">Bilde (valgfritt)</p>

        {photo ? (
          <div className="mt-2 grid gap-2">
            <img src={photo} alt="Bilde av avviket" className="rounded-lg" />
            <button
              type="button"
              onClick={() => setPhoto(null)}
              className="justify-self-start text-sm font-semibold text-turnip underline"
            >
              Fjern bilde
            </button>
          </div>
        ) : (
          <div className="mt-2 grid grid-cols-2 gap-2">
            {/* På mobil åpner dette kameraet direkte. */}
            <label className="cursor-pointer rounded-lg bg-white py-3 text-center font-semibold text-turnip ring-1 ring-turnip">
              📷 Ta bilde
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPhoto(URL.createObjectURL(file));
                }}
              />
            </label>
            <button
              type="button"
              onClick={() => setPhoto(DEMO_PHOTO)}
              className="rounded-lg bg-white py-3 font-semibold text-slate-700 ring-1 ring-mist"
            >
              Bruk demo-bilde
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={fillWithAi}
        disabled={analyzing || (!text.trim() && !photo)}
        className="rounded-lg bg-mauve-dark py-3 font-semibold text-white disabled:opacity-40"
      >
        {analyzing ? "AI leser beskrivelsen og bildet …" : "✦ Fyll ut med AI"}
      </button>

      {suggestion && (
        <>
          <SuggestionForm
            value={suggestion}
            source={aiSource}
            onChange={setSuggestion}
          />
          <WhoSees />
          <button
            type="button"
            onClick={submit}
            className="rounded-lg bg-turnip py-4 text-lg font-semibold text-white hover:bg-turnip-dark"
          >
            Send inn avvik
          </button>
        </>
      )}
    </div>
  );
}

export default SiteReport;
