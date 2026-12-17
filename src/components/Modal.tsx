import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  label: string;
  onClose: () => void;
  children: ReactNode;
};

function Modal({ open, label, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto w-[min(100%-2rem,26rem)] rounded-2xl border-2 border-primary bg-paper p-5 text-ink shadow-card backdrop:bg-black/50"
    >
      {open && children}
    </dialog>
  );
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Lukk"
      className="grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] border-ink text-lg leading-none hover:bg-panel"
    >
      ×
    </button>
  );
}

export default Modal;
