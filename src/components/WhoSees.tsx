// Brukertesten viste at folk vil vite hvem som ser det de sender inn.
function WhoSees() {
  return (
    <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
      <strong>Hvem ser avviket?</strong> Prosjektleder og kvalitetsansvarlig i
      prosjektet. Når avviket brukes som erfaring i andre prosjekter, fjernes
      navn og prosjekt.
    </p>
  );
}

export default WhoSees;
