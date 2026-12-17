import { useState } from "react";
import { notice } from "../styles";
import Modal, { CloseButton } from "./Modal";

type Props = {
  recipient: string;
};

function WhoSees({ recipient }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="grid gap-1.5">
      <p className="text-base font-bold">Hvem ser meldingen din?</p>
      <p className={notice}>
        Sendes til {recipient} i prosjektet ditt. Når avviket deles med andre
        prosjekter, fjernes navnet ditt.{" "}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-semibold underline"
        >
          Les mer
        </button>
      </p>

      <Modal open={open} label="Hvem ser meldingen din?" onClose={close}>
        <div className="grid gap-3">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-bold">Hvem ser meldingen din?</h2>
            <CloseButton onClick={close} />
          </div>
          <p>
            <strong>I prosjektet ditt:</strong> {recipient} kan lese meldingen
            og se hvem som sendte den, slik at de kan følge opp.
          </p>
          <p>
            <strong>I andre prosjekter:</strong> Når avviket brukes til læring
            andre steder, fjernes navn og e-post. Bare det som skjedde, deles.
          </p>
        </div>
      </Modal>
    </div>
  );
}

export default WhoSees;
