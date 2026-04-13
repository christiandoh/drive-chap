import { useReveal } from "../hooks/useReveal";

export default function About() {
  const revealRef = useReveal();

  return (
    <div ref={revealRef} className="section-about py-5">
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 reveal">
            <div
              className="about-photo-card w-100"
              role="img"
              aria-label="Témoignage : permis obtenu grâce à la formation DRIVECHAP"
            />
          </div>
          <div className="col-lg-6 reveal reveal-delay">
            <h1 className="fw-bold section-title mb-4 h2">Qui sommes-nous ?</h1>
            <h2 className="h6 text-success text-uppercase fw-semibold mb-2">Mission</h2>
            <p className="text-muted mb-4">
              Rendre la formation accessible à tous, avec des contenus à jour et un suivi clair, pour des conducteurs plus sûrs sur la
              route.
            </p>
            <h2 className="h6 text-success text-uppercase fw-semibold mb-2">Vision</h2>
            <p className="text-muted mb-0">
              Devenir la référence des auto-écoles en ligne en France, en alliant exigence pédagogique et expérience utilisateur
              irréprochable.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
