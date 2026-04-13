import { Link } from "react-router-dom";
import { whatsappChatUrl, WHATSAPP_DISPLAY } from "../config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer py-5 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-3">
              <span className="brand-icon me-2">DC</span>
              <span className="fw-bold text-white">DRIVECHAP</span>
            </div>
            <p className="text-white-50 small mb-2">Formation au code de la route et à la conduite, pensée pour vous.</p>
            <p className="text-white-50 small mb-0">
              WhatsApp :{" "}
              <a className="footer-link text-white text-decoration-underline" href={whatsappChatUrl} target="_blank" rel="noopener noreferrer">
                {WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>
          <div className="col-md-4">
            <h3 className="h6 text-white fw-semibold mb-3">Liens utiles</h3>
            <ul className="list-unstyled mb-0">
              <li>
                <Link to="/" className="footer-link">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/formations" className="footer-link">
                  Formations
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/login" className="footer-link">
                  Connexion
                </Link>
              </li>
              <li>
                <Link to="/register" className="footer-link">
                  Inscription
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h3 className="h6 text-white fw-semibold mb-3">Suivez-nous</h3>
            <div className="d-flex gap-3 social-links flex-wrap align-items-center">
              <a href="#" className="social-icon" aria-label="Facebook">
                f
              </a>
              <a href="#" className="social-icon" aria-label="X (Twitter)">
                𝕏
              </a>
              <a href="#" className="social-icon" aria-label="LinkedIn">
                in
              </a>
              <a href={whatsappChatUrl} className="social-icon social-wa" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                W
              </a>
            </div>
          </div>
        </div>
        <hr className="border-secondary my-4 opacity-25" />
        <p className="text-center text-white-50 small mb-0">&copy; {year} DRIVECHAP. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
