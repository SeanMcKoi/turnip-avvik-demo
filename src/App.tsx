import { useState } from "react";
import { START_DEVIATIONS } from "./data";
import Home from "./pages/Home";
import MyDeviations from "./pages/MyDeviations";
import PlanReview from "./pages/PlanReview";
import SiteReport from "./pages/SiteReport";
import type { Deviation, NewDeviation, Page } from "./types";

const NAV: { page: Page; label: string; icon: string }[] = [
  { page: "home", label: "Hjem", icon: "⌂" },
  { page: "site", label: "Byggeplass", icon: "📷" },
  { page: "plan", label: "Tegninger", icon: "⌗" },
  { page: "list", label: "Mine avvik", icon: "☰" },
];

function App() {
  const [page, setPage] = useState<Page>("home");
  // Alt ligger i minnet. En ekte løsning lagrer i Turnips database.
  const [deviations, setDeviations] = useState<Deviation[]>(START_DEVIATIONS);
  const [nextNumber, setNextNumber] = useState(142);

  function addDeviations(items: NewDeviation[]) {
    const created: Deviation[] = items.map((item, i) => ({
      ...item,
      id: `AVV-2026-${String(nextNumber + i).padStart(4, "0")}`,
      status: "Mottatt",
      comments: [],
    }));

    setDeviations([...created, ...deviations]);
    setNextNumber(nextNumber + items.length);
    return created;
  }

  function updateDeviation(updated: Deviation) {
    setDeviations(deviations.map((d) => (d.id === updated.id ? updated : d)));
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-10 border-b border-mist bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <button
            onClick={() => setPage("home")}
            className="flex items-center gap-2"
          >
            <Logo />
            <span className="rounded bg-sage-light px-2 py-0.5 text-xs font-semibold text-turnip">
              Avvik · demo
            </span>
          </button>

          <nav className="hidden gap-1 md:flex">
            {NAV.map((item) => (
              <button
                key={item.page}
                onClick={() => setPage(item.page)}
                className={`rounded-md px-4 py-2 font-semibold ${
                  page === item.page
                    ? "bg-sage-light text-turnip"
                    : "text-slate-600 hover:text-turnip"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {page === "home" && (
          <Home deviations={deviations} onNavigate={setPage} />
        )}
        {page === "site" && (
          <SiteReport
            onSubmit={addDeviations}
            onShowList={() => setPage("list")}
          />
        )}
        {page === "plan" && (
          <PlanReview
            onSubmit={addDeviations}
            onShowList={() => setPage("list")}
          />
        )}
        {page === "list" && (
          <MyDeviations deviations={deviations} onUpdate={updateDeviation} />
        )}
      </main>

      {/* Fanelinje nederst på mobil */}
      <nav className="fixed inset-x-0 bottom-0 grid grid-cols-4 border-t border-mist bg-white md:hidden">
        {NAV.map((item) => (
          <button
            key={item.page}
            onClick={() => setPage(item.page)}
            className={`grid gap-0.5 py-2 text-xs font-semibold ${
              page === item.page ? "text-turnip" : "text-slate-500"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

// Forenklet versjon av Turnip-logoen.
function Logo() {
  return (
    <span className="flex items-center gap-1.5">
      <span className="flex h-6 items-end gap-0.5">
        <span className="h-4 w-1.5 rounded-sm bg-turnip" />
        <span className="h-6 w-1.5 rounded-sm bg-sage" />
        <span className="h-5 w-1.5 rounded-sm bg-mauve" />
      </span>
      <span className="text-2xl font-bold tracking-tight text-turnip">
        turnip
      </span>
    </span>
  );
}

export default App;
