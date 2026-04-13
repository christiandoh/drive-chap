import { useState } from "react";
import { Link } from "react-router-dom";
import { isValidEmail, isValidFrenchPhone } from "../utils/validation";

export default function Register() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    name: values.name.trim().length < 2,
    email: !isValidEmail(values.email),
    phone: !isValidFrenchPhone(values.phone),
    password: values.password.length < 8,
    confirm: values.password !== values.confirm || values.confirm.length === 0,
  };

  function handleChange(e) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTouched({ name: true, email: true, phone: true, password: true, confirm: true });
    if (Object.values(errors).some(Boolean)) return;
    alert("Inscription simulée — connectez un backend pour enregistrer les comptes.");
  }

  const show = (k) => (touched[k] || submitted) && errors[k];

  return (
    <div className="auth-page py-5">
      <div className="container py-lg-5">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-6">
            <div className="card border-0 shadow-sm auth-card">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <span className="brand-icon d-inline-flex mb-3">DC</span>
                  <h1 className="h3 fw-bold section-title">Créer un compte</h1>
                  <p className="text-muted small mb-0">Rejoignez DRIVECHAP et commencez votre formation</p>
                </div>
                <form noValidate onSubmit={onSubmit}>
                  <div className="mb-3">
                    <label htmlFor="regName" className="form-label fw-medium">
                      Nom complet
                    </label>
                    <input
                      id="regName"
                      name="name"
                      type="text"
                      className={`form-control form-control-lg ${show("name") ? "is-invalid" : ""}`}
                      value={values.name}
                      onChange={handleChange}
                      onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                      autoComplete="name"
                      placeholder="Jean Dupont"
                    />
                    <div className="invalid-feedback">Au moins 2 caractères.</div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="regEmail" className="form-label fw-medium">
                      Email
                    </label>
                    <input
                      id="regEmail"
                      name="email"
                      type="email"
                      className={`form-control form-control-lg ${show("email") ? "is-invalid" : ""}`}
                      value={values.email}
                      onChange={handleChange}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      autoComplete="email"
                      placeholder="vous@exemple.com"
                    />
                    <div className="invalid-feedback">Email invalide.</div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="regPhone" className="form-label fw-medium">
                      Téléphone
                    </label>
                    <input
                      id="regPhone"
                      name="phone"
                      type="tel"
                      className={`form-control form-control-lg ${show("phone") ? "is-invalid" : ""}`}
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="06 12 34 56 78"
                    />
                    <div className="invalid-feedback">Numéro français valide requis.</div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="regPassword" className="form-label fw-medium">
                      Mot de passe
                    </label>
                    <input
                      id="regPassword"
                      name="password"
                      type="password"
                      className={`form-control form-control-lg ${show("password") ? "is-invalid" : ""}`}
                      value={values.password}
                      onChange={handleChange}
                      onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                      autoComplete="new-password"
                      placeholder="Au moins 8 caractères"
                    />
                    <div className="invalid-feedback">Minimum 8 caractères.</div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="regConfirm" className="form-label fw-medium">
                      Confirmer le mot de passe
                    </label>
                    <input
                      id="regConfirm"
                      name="confirm"
                      type="password"
                      className={`form-control form-control-lg ${show("confirm") ? "is-invalid" : ""}`}
                      value={values.confirm}
                      onChange={handleChange}
                      onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
                      autoComplete="new-password"
                      placeholder="Répétez le mot de passe"
                    />
                    <div className="invalid-feedback">Les mots de passe ne correspondent pas.</div>
                  </div>
                  <button type="submit" className="btn btn-drive btn-lg w-100 mb-3">
                    S&apos;inscrire
                  </button>
                </form>
                <p className="text-center text-muted small mb-0">
                  Déjà inscrit ?{" "}
                  <Link to="/login" className="text-success fw-semibold text-decoration-none">
                    Se connecter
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
