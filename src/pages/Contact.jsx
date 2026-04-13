import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { isValidEmail, isValidFrenchPhone } from "../utils/validation";

const initial = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const revealRef = useReveal();
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  const errors = {
    name: values.name.trim().length < 2,
    email: !isValidEmail(values.email),
    phone: !isValidFrenchPhone(values.phone),
    message: values.message.trim().length < 10,
  };

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleBlur(field) {
    setTouched((t) => ({ ...t, [field]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (errors.name || errors.email || errors.phone || errors.message) {
      setSuccess(false);
      return;
    }
    setSuccess(true);
    setValues(initial);
    setSubmitted(false);
    setTouched({});
  }

  const showErr = (field) => (touched[field] || submitted) && errors[field];

  return (
    <div ref={revealRef} className="section-contact py-5">
      <div className="container py-lg-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="text-center mb-5 pt-4 reveal">
              <h1 className="fw-bold section-title">Contactez-nous</h1>
              <p className="text-muted">Une question sur nos formations ? Écrivez-nous, nous vous répondons rapidement.</p>
            </div>
            <form className="card border-0 shadow-sm p-4 p-md-5 form-contact-card reveal" noValidate onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="contactName" className="form-label fw-medium">
                  Nom
                </label>
                <input
                  type="text"
                  className={`form-control form-control-lg ${showErr("name") ? "is-invalid" : ""}`}
                  id="contactName"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={() => handleBlur("name")}
                  placeholder="Votre nom"
                  autoComplete="name"
                />
                <div className="invalid-feedback">Veuillez saisir un nom d&apos;au moins 2 caractères.</div>
              </div>
              <div className="row g-3 mb-1">
                <div className="col-md-6">
                  <label htmlFor="contactEmail" className="form-label fw-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    className={`form-control form-control-lg ${showErr("email") ? "is-invalid" : ""}`}
                    id="contactEmail"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur("email")}
                    placeholder="vous@exemple.com"
                    autoComplete="email"
                  />
                  <div className="invalid-feedback">Veuillez saisir une adresse email valide.</div>
                </div>
                <div className="col-md-6">
                  <label htmlFor="contactPhone" className="form-label fw-medium">
                    Téléphone
                  </label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text border-end-0 bg-transparent" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="text-success opacity-75" viewBox="0 0 16 16">
                        <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                      </svg>
                    </span>
                    <input
                      type="tel"
                      className={`form-control border-start-0 ps-0 ${showErr("phone") ? "is-invalid" : ""}`}
                      id="contactPhone"
                      name="phone"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur("phone")}
                      placeholder="06 12 34 56 78"
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </div>
                  <div className={`invalid-feedback ${showErr("phone") ? "d-block" : ""}`}>
                    Numéro français à 10 chiffres (ex. 06 12 34 56 78 ou +33 6 12 34 56 78).
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="contactMessage" className="form-label fw-medium">
                  Message
                </label>
                <textarea
                  className={`form-control ${showErr("message") ? "is-invalid" : ""}`}
                  id="contactMessage"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={() => handleBlur("message")}
                  placeholder="Votre message..."
                />
                <div className="invalid-feedback">Le message doit contenir au moins 10 caractères.</div>
              </div>
              {success && (
                <div className="alert alert-success mb-3" role="alert">
                  Merci ! Votre message a bien été pris en compte (démonstration).
                </div>
              )}
              {submitted && (errors.name || errors.email || errors.phone || errors.message) && (
                <div className="alert alert-danger mb-3" role="alert">
                  Veuillez corriger les champs en erreur.
                </div>
              )}
              <button type="submit" className="btn btn-drive btn-lg px-5">
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
