import { notice } from "../styles";

type Props = {
  recipient: string;
};

function WhoSees({ recipient }: Props) {
  return (
    <div className="grid gap-1.5">
      <p className="text-base font-bold">Hvem ser meldingen din?</p>
      <p className={notice}>
        Sendes til {recipient} i prosjektet ditt. Når avviket deles med andre
        prosjekter, fjernes navnet ditt.
      </p>
    </div>
  );
}

export default WhoSees;
