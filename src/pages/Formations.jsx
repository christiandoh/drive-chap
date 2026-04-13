import FormationCard from "../components/FormationCard";
import { formationsList } from "../data/formations";
import { useReveal } from "../hooks/useReveal";

export default function Formations() {
  const revealRef = useReveal();

  return (
    <div ref={revealRef} className="section-formations py-5">
      <div className="container py-lg-4">
        <div className="text-center mb-5 pt-4 reveal">
          <h1 className="fw-bold section-title">Nos formations</h1>
          <p className="text-muted mx-auto col-lg-6">
            Des modules structurés pour maîtriser le code de la route et préparer votre permis dans les meilleures conditions.
          </p>
        </div>
        <div className="row g-4">
          {formationsList.map((f) => (
            <div key={f.id} className="col-md-6 col-lg-4">
              <FormationCard title={f.title} description={f.description} image={f.image} alt={f.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
