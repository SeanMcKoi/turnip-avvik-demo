import { notice } from "../styles";

function WhoSees() {
  return (
    <div className="grid gap-1.5">
      <p className="text-base font-bold">Hvem ser meldingen din?</p>
      <p className={notice}>
        Sendes til HMS-ansvarlig i prosjektet ditt. Når avviket deles med andre
        prosjekter, fjernes navnet ditt.
      </p>
    </div>
  );
}

export default WhoSees;
