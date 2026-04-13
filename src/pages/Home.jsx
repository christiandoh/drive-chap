import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import { useReveal } from "../hooks/useReveal";

export default function Home() {
  const revealRef = useReveal();

  return (
    <div ref={revealRef}>
      <Hero />
      <section className="py-5 section-formations border-top border-light">
        <div className="container py-3">
          <div className="row g-4 align-items-center">
            <div className="col-md-4 text-center reveal">
              <div className="p-4 rounded-4 bg-white shadow-sm h-100">
                <span className="display-6 text-success d-block mb-2">✓</span>
                <h2 className="h5 fw-semibold section-title">Pédagogie claire</h2>
                <p className="text-muted small mb-0">Cours structurés et quiz pour progresser pas à pas.</p>
              </div>
            </div>
            <div className="col-md-4 text-center reveal">
              <div className="p-4 rounded-4 bg-white shadow-sm h-100">
                <span className="display-6 text-success d-block mb-2">⏱</span>
                <h2 className="h5 fw-semibold section-title">À votre rythme</h2>
                <p className="text-muted small mb-0">Accès 24h/24 depuis votre espace personnel.</p>
              </div>
            </div>
            <div className="col-md-4 text-center reveal">
              <div className="p-4 rounded-4 bg-white shadow-sm h-100">
                <span className="display-6 text-success d-block mb-2">★</span>
                <h2 className="h5 fw-semibold section-title">Prêt pour l&apos;examen</h2>
                <p className="text-muted small mb-0">Examens blancs et corrections détaillées.</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-5 reveal">
            <Link to="/register" className="btn btn-drive btn-lg px-5">
              S&apos;inscrire gratuitement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
