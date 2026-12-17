import { useState } from "react";
import { card } from "../styles";

const WEEKDAYS = ["MAN", "TIR", "ONS", "TOR", "FRE", "LØR", "SØN"];

type Props = {
  value: Date;
  onChange: (day: Date) => void;
};

function sameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

function Calendar({ value, onChange }: Props) {
  const [month, setMonth] = useState(
    () => new Date(value.getFullYear(), value.getMonth(), 1),
  );
  const today = new Date();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leadingBlanks = (month.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const isCurrentMonth =
    year === today.getFullYear() && monthIndex === today.getMonth();

  const shiftMonth = (step: number) =>
    setMonth(new Date(year, monthIndex + step, 1));

  return (
    <div className={`${card} grid gap-2 p-4`}>
      <div className="flex items-center justify-between">
        <p className="font-semibold first-letter:uppercase" aria-live="polite">
          {month.toLocaleDateString("nb-NO", {
            month: "long",
            year: "numeric",
          })}
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            aria-label="Forrige måned"
            className="size-9 rounded-full text-xl hover:bg-panel"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            disabled={isCurrentMonth}
            aria-label="Neste måned"
            className="size-9 rounded-full text-xl hover:bg-panel disabled:opacity-30"
          >
            ›
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-xs font-semibold text-field">
        {WEEKDAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {Array.from({ length: leadingBlanks }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = new Date(year, monthIndex, i + 1);
          const selected = sameDay(day, value);
          // Et avvik kan ikke ha skjedd i fremtiden.
          const future = day > today && !sameDay(day, today);

          return (
            <button
              key={i}
              type="button"
              onClick={() => onChange(day)}
              disabled={future}
              aria-pressed={selected}
              aria-label={day.toLocaleDateString("nb-NO", {
                dateStyle: "full",
              })}
              className={`mx-auto size-10 rounded-full text-lg transition disabled:opacity-30 ${
                selected
                  ? "bg-primary font-semibold text-white"
                  : sameDay(day, today)
                    ? "font-bold text-primary hover:bg-panel"
                    : "hover:bg-panel"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;
