import type { MouseEvent } from "react";

type Pin = {
  id: string;
  label: string;
  x: number;
  y: number;
  critical: boolean;
};

type Props = {
  src: string;
  pins: Pin[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onPlace?: (point: { x: number; y: number }) => void;
};

function PlanView({ src, pins, activeId, onSelect, onPlace }: Props) {
  function place(e: MouseEvent<HTMLImageElement>) {
    if (!onPlace) return;

    const box = e.currentTarget.getBoundingClientRect();
    onPlace({
      x: Math.round(((e.clientX - box.left) / box.width) * 100),
      y: Math.round(((e.clientY - box.top) / box.height) * 100),
    });
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-white">
      <img
        src={src}
        alt="Plantegning"
        onClick={place}
        className={`block w-full ${onPlace ? "cursor-crosshair" : ""}`}
      />

      {pins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          onClick={() => onSelect?.(pin.id)}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          className={`absolute grid size-7 -translate-1/2 place-items-center rounded-full border-2 border-white text-sm font-bold text-white shadow-md transition ${
            pin.critical ? "bg-red-600" : "bg-amber-700"
          } ${pin.id === activeId ? "scale-125 ring-4 ring-primary/40" : ""}`}
        >
          {pin.label}
        </button>
      ))}
    </div>
  );
}

export default PlanView;
