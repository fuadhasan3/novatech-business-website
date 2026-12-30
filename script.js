// NovaTech website interactions: mobile menu, smooth section navigation,
// contact form validation, and automatic footer year.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

if (contactForm && feedback) {
  const fields = [...contactForm.querySelectorAll("input, textarea")];

  function validateField(field) {
    const valid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!valid));
    return valid;
  }

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) validateField(field);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
      feedback.textContent = "Please check the fields and enter valid information.";
      feedback.className = "form-feedback error";
      const firstInvalid = fields.find((field) => !field.checkValidity());
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    feedback.textContent = "Thanks! The form validation worked. This demo does not send messages to a server.";
    feedback.className = "form-feedback success";
    contactForm.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
  });
}
