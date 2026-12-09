import { useEffect, useRef, useState } from "react";

type Props = {
  value: string;
  onChange: (text: string) => void;
  // Teksten som «snakkes inn» i demoen.
  demoText: string;
  label: string;
  placeholder: string;
};

// SIMULERT TALEOPPTAK
// Knappen later som den tar opp og skriver demoteksten ord for ord, slik
// live-transkribering ville sett ut. Brukertesten viste at folk ikke skjønte
// at opptaket blir til tekst, så teksten vises i en tydelig boks mens man
// snakker. Ekte løsning er beskrevet i README.md.
function SpeechInput({ value, onChange, demoText, label, placeholder }: Props) {
  const [recording, setRecording] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // Stopp opptaket hvis brukeren går til en annen side.
  useEffect(() => () => clearInterval(timer.current), []);

  function start() {
    const words = demoText.split(" ");
    const before = value ? value + " " : "";
    let count = 0;

    setRecording(true);

    timer.current = setInterval(() => {
      count++;
      onChange(before + words.slice(0, count).join(" "));

      if (count === words.length) stop();
    }, 170);
  }

  function stop() {
    clearInterval(timer.current);
    setRecording(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="speech" className="font-semibold">
          {label}
        </label>

        {recording ? (
          <button
            type="button"
            onClick={stop}
            className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 font-semibold text-white"
          >
            <span className="size-2.5 animate-pulse rounded-full bg-white" />
            Stopp opptak
          </button>
        ) : (
          <button
            type="button"
            onClick={start}
            className="flex items-center gap-2 rounded-full bg-turnip px-4 py-2 font-semibold text-white hover:bg-turnip-dark"
          >
            <MicIcon />
            Snakk inn
          </button>
        )}
      </div>

      <p className="mt-1 text-sm text-slate-600">
        {recording
          ? "Lytter … teksten dukker opp under mens du snakker."
          : "Snakk eller skriv. Opptaket blir gjort om til tekst som du kan rette."}
      </p>

      <textarea
        id="speech"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={recording}
        rows={4}
        placeholder={placeholder}
        className={`mt-3 w-full rounded-lg border-2 bg-white p-3 outline-none focus:border-turnip ${
          recording ? "border-red-400" : "border-mist"
        }`}
      />
    </div>
  );
}

function MicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="9" y="3" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

export default SpeechInput;
