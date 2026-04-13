import { useState } from "react";
import { Link } from "react-router-dom";
import { isValidEmail } from "../utils/validation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errEmail = !isValidEmail(email);
  const errPassword = password.length < 6;

  function onSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTouched({ email: true, password: true });
    if (errEmail || errPassword) return;
    // Démo sans backend
    alert("Connexion simulée — branchez une API pour authentifier les utilisateurs.");
  }

  const showEmail = touched.email || submitted;
  const showPass = touched.password || submitted;

  return (
    <div className="auth-page py-5">
      <div className="container py-lg-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-5">
            <div className="card border-0 shadow-sm auth-card">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <span className="brand-icon d-inline-flex mb-3">DC</span>
                  <h1 className="h3 fw-bold section-title">Connexion</h1>
                  <p className="text-muted small mb-0">Accédez à votre espace DRIVECHAP</p>
                </div>
                <form noValidate onSubmit={onSubmit}>
                  <div className="mb-3">
                    <label htmlFor="loginEmail" className="form-label fw-medium">
                      Email
                    </label>
                    <input
                      id="loginEmail"
                      type="email"
                      className={`form-control form-control-lg ${showEmail && errEmail ? "is-invalid" : ""}`}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      autoComplete="email"
                      placeholder="vous@exemple.com"
                    />
                    <div className="invalid-feedback">Email invalide.</div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="loginPassword" className="form-label fw-medium">
                      Mot de passe
                    </label>
                    <input
                      id="loginPassword"
                      type="password"
                      className={`form-control form-control-lg ${showPass && errPassword ? "is-invalid" : ""}`}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                      autoComplete="current-password"
                      placeholder="••••••••"
                    />
                    <div className="invalid-feedback">Au moins 6 caractères.</div>
                  </div>
                  <button type="submit" className="btn btn-drive btn-lg w-100 mb-3">
                    Se connecter
                  </button>
                </form>
                <p className="text-center text-muted small mb-0">
                  Pas encore de compte ?{" "}
                  <Link to="/register" className="text-success fw-semibold text-decoration-none">
                    Créer un compte
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
