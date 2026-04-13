/**
 * DRIVECHAP — script principal
 * Navigation fluide, validation formulaire, animations au scroll
 */

(function () {
  "use strict";

  const nav = document.getElementById("mainNav");
  const contactForm = document.getElementById("contactForm");
  const yearEl = document.getElementById("year");

  // Année du copyright
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // --- Navbar : ombre au scroll ---
  function updateNavShadow() {
    if (!nav) return;
    if (window.scrollY > 24) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateNavShadow, { passive: true });
  updateNavShadow();

  // --- Fermer le menu mobile après clic sur un lien d'ancre ---
  const navCollapse = document.getElementById("navbarNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link[href^='#']");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navCollapse && window.innerWidth < 992) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // --- Validation email simple ---
  function isValidEmail(value) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value).trim());
  }

  /** Téléphone FR : 10 chiffres commençant par 0, ou +33 puis 9 chiffres */
  function isValidFrenchPhone(value) {
    var digits = String(value).replace(/\D/g, "");
    if (digits.length === 11 && digits.indexOf("33") === 0) {
      digits = "0" + digits.slice(2);
    }
    return digits.length === 10 && /^0[1-9]\d{8}$/.test(digits);
  }

  // --- Validation du formulaire de contact ---
  if (contactForm) {
    var nameInput = document.getElementById("contactName");
    var emailInput = document.getElementById("contactEmail");
    var phoneInput = document.getElementById("contactPhone");
    var messageInput = document.getElementById("contactMessage");
    var formAlert = document.getElementById("formAlert");

    function setFieldValidity(field, valid, feedbackId) {
      var fb = document.getElementById(feedbackId);
      if (valid) {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
      } else {
        field.classList.remove("is-valid");
        field.classList.add("is-invalid");
      }
      if (fb) {
        fb.style.display = valid ? "none" : "block";
      }
    }

    function validateName() {
      var v = nameInput.value.trim();
      var ok = v.length >= 2;
      setFieldValidity(nameInput, ok, "nameFeedback");
      return ok;
    }

    function validateEmail() {
      var v = emailInput.value.trim();
      var ok = isValidEmail(v);
      setFieldValidity(emailInput, ok, "emailFeedback");
      return ok;
    }

    function validatePhone() {
      var v = phoneInput.value.trim();
      var ok = isValidFrenchPhone(v);
      setFieldValidity(phoneInput, ok, "phoneFeedback");
      return ok;
    }

    function validateMessage() {
      var v = messageInput.value.trim();
      var ok = v.length >= 10;
      setFieldValidity(messageInput, ok, "messageFeedback");
      return ok;
    }

    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    phoneInput.addEventListener("blur", validatePhone);
    messageInput.addEventListener("blur", validateMessage);

    nameInput.addEventListener("input", function () {
      if (nameInput.classList.contains("is-invalid")) validateName();
    });
    emailInput.addEventListener("input", function () {
      if (emailInput.classList.contains("is-invalid")) validateEmail();
    });
    phoneInput.addEventListener("input", function () {
      if (phoneInput.classList.contains("is-invalid")) validatePhone();
    });
    messageInput.addEventListener("input", function () {
      if (messageInput.classList.contains("is-invalid")) validateMessage();
    });

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var okName = validateName();
      var okEmail = validateEmail();
      var okPhone = validatePhone();
      var okMsg = validateMessage();

      if (!okName || !okEmail || !okPhone || !okMsg) {
        if (formAlert) {
          formAlert.className = "alert alert-danger mb-3";
          formAlert.textContent = "Veuillez corriger les champs en erreur.";
          formAlert.classList.remove("d-none");
        }
        return;
      }

      // Simulation d'envoi réussi (pas de backend dans ce projet statique)
      if (formAlert) {
        formAlert.className = "alert alert-success mb-3";
        formAlert.textContent = "Merci ! Votre message a bien été pris en compte (démonstration).";
        formAlert.classList.remove("d-none");
      }

      contactForm.reset();
      [nameInput, emailInput, phoneInput, messageInput].forEach(function (el) {
        el.classList.remove("is-valid", "is-invalid");
      });
    });
  }

  // --- Animations au scroll (Intersection Observer) ---
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
