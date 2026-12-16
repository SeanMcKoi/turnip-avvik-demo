import { useEffect, useRef, useState } from "react";
import { field, fieldLabel } from "../styles";

type Props = {
  value: string;
  onChange: (text: string) => void;
  demoText: string;
  label: string;
  placeholder: string;
};

function SpeechInput({ value, onChange, demoText, label, placeholder }: Props) {
  const [recording, setRecording] = useState(false);
  const timer = useRef<number | undefined>(undefined);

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
    <div className="grid gap-4">
      {/* Egen boks for transkripsjonen */}
      <div className="grid gap-3 rounded-xl border-2 border-field bg-white p-4 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">Transkripsjon</h2>

          {recording && (
            <span className="flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
              <span className="size-2 animate-pulse rounded-full bg-red-700" />
              Opptak pågår
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600">
          Her vises teksten fra taleopptaket. Du kan lese gjennom og redigere
          teksten før du sender inn.
        </p>

        <label className={fieldLabel}>
          {label}
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            readOnly={recording}
            rows={5}
            placeholder={placeholder}
            className={`${field} w-full py-3 ${
              recording ? "border-red-700" : ""
            }`}
          />
        </label>
      </div>

      {/* Kontroller for taleopptak */}
      <div className="grid gap-3">
        <p className="text-base font-bold">Stemmeopptak</p>

        {recording ? (
          <button
            type="button"
            onClick={stop}
            className="grid size-[90px] place-items-center justify-self-center rounded-full bg-red-700 text-sm font-semibold text-white shadow-card">
            <span className="grid justify-items-center gap-1.5">
              <span className="size-3 animate-pulse rounded-full bg-white" />
              Stopp opptak
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={start}
            className="grid size-[90px] place-items-center justify-self-center rounded-full bg-primary-dark text-sm font-semibold text-white shadow-card hover:bg-primary">
            <span className="grid justify-items-center gap-1">
              <MicIcon />+ Ta opptak
            </span>
          </button>
        )}

        <p className="text-center text-sm">
          {recording
            ? "Lytter … teksten vises i transkripsjonsboksen over."
            : "Snakk eller skriv. Du kan kontrollere og rette teksten før innsending."}
        </p>
      </div>
    </div>
  );
}

function MicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2">
      <rect x="9" y="3" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

export default SpeechInput;
