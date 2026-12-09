import type { AiSource } from "../ai";
import type { Severity, Status } from "../types";

const SEVERITY_COLORS: Record<Severity, string> = {
  Kritisk: "bg-red-100 text-red-800",
  Medium: "bg-amber-100 text-amber-800",
  Lav: "bg-sage-light text-turnip-dark ring-1 ring-sage",
  Info: "bg-slate-100 text-slate-700",
};

const STATUS_COLORS: Record<Status, string> = {
  Mottatt: "bg-blue-100 text-blue-800",
  "Under behandling": "bg-amber-100 text-amber-800",
  Lukket: "bg-slate-200 text-slate-700",
};

export function SeverityBadge({ value }: { value: Severity }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${SEVERITY_COLORS[value]}`}
    >
      {value}
    </span>
  );
}

export function StatusBadge({ value }: { value: Status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLORS[value]}`}
    >
      {value}
    </span>
  );
}

// Viser om svaret kom fra ekte OpenAI eller fra den simulerte reserven.
export function AiSourceBadge({ source }: { source: AiSource }) {
  return (
    <span
      title={
        source === "OpenAI"
          ? "Analysert av OpenAI via server.ts"
          : "Backenden svarte ikke, så demoen brukte simulert AI"
      }
      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        source === "OpenAI"
          ? "bg-turnip text-white"
          : "bg-slate-100 text-slate-700"
      }`}
    >
      {source === "OpenAI" ? "OpenAI" : "Simulert AI"}
    </span>
  );
}
