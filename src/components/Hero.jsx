import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <header className="hero-section d-flex align-items-center">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container position-relative z-1">
        <div className="row align-items-center min-vh-100 py-5">
          <div className="col-lg-7 col-xl-6 ms-lg-auto reveal hero-content">
            <p className="text-uppercase text-white-50 small fw-semibold mb-2 letter-space">
              Formation certifiante
            </p>
            <h1 className="display-4 fw-bold text-white mb-4">Apprenez à conduire en toute confiance</h1>
            <p className="lead text-white-75 mb-4">
              DRIVECHAP vous accompagne du code de la route jusqu&apos;à la pratique, avec des contenus clairs et des
              parcours adaptés à votre rythme.
            </p>
            <div className="d-flex flex-wrap gap-3 mb-4">
              <Link className="btn btn-drive btn-lg px-5" to="/register">
                Créer un compte
              </Link>
              <Link className="btn btn-outline-light btn-lg px-4" to="/formations">
                Voir les formations
              </Link>
            </div>
            <p className="hero-meta mb-0">
              <span className="fw-semibold text-white">98%</span> de satisfaction · accès cours{" "}
              <span className="fw-semibold text-white">24/7</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
