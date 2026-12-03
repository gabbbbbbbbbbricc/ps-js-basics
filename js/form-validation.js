// Week 5 pattern: dynamic form validation with a submit gate.
// Rules live in one place; each field has a small pure validator.

const RULES = {
  username: /^[A-Za-z0-9_]{3,15}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  passwordMin: 8,
  ageMin: 16,
  ageMax: 100,
};

// Pure validators: value(s) in → error text out ("" = valid)
const validators = {
  name: (v) => (v.trim().length >= 2 ? "" : "Enter at least 2 characters."),
  username: (v) =>
    RULES.username.test(v) ? "" : "3–15 characters: letters, digits or _.",
  email: (v) => (RULES.email.test(v.trim()) ? "" : "Enter a valid email, e.g. name@mail.com."),
  password: (v) => {
    if (v.length < RULES.passwordMin) return `At least ${RULES.passwordMin} characters.`;
    if (!/\d/.test(v)) return "Add at least one digit.";
    if (!/[A-Za-z]/.test(v)) return "Add at least one letter.";
    return "";
  },
  confirm: (v, form) => (v !== "" && v === form.password.value ? "" : "Passwords do not match."),
  age: (v) => {
    if (v.trim() === "") return "Age is required.";
    const n = Number(v);
    if (!Number.isInteger(n)) return "Age must be a whole number.";
    if (n < RULES.ageMin || n > RULES.ageMax) return `Age must be ${RULES.ageMin}–${RULES.ageMax}.`;
    return "";
  },
  tos: (_v, form) => (form.tos.checked ? "" : "You must accept the terms."),
};

// UI helpers (DRY): one place that changes field state
function setFieldState(input, message) {
  const errorEl = document.getElementById(`${input.id}-error`);
  const invalid = message !== "";
  input.setAttribute("aria-invalid", String(invalid));
  input.classList.toggle("is-invalid", invalid);
  input.classList.toggle("is-valid", !invalid);
  errorEl.textContent = message;
}

export function initFormValidation() {
  const form = document.getElementById("signup");
  const submitBtn = form.querySelector("button[type=submit]");
  const preview = document.getElementById("json-preview");
  const status = document.getElementById("form-status");
  const touched = new Set();

  const validateField = (name) => {
    const input = form.elements[name];
    const message = validators[name](input.value, form.elements);
    if (touched.has(name)) setFieldState(input, message);
    return message === "";
  };

  const validateAll = ({ showAll = false } = {}) => {
    if (showAll) Object.keys(validators).forEach((n) => touched.add(n));
    const results = Object.keys(validators).map(validateField);
    const allValid = results.every(Boolean);
    submitBtn.disabled = !allValid;
    return allValid;
  };

  form.addEventListener("input", (event) => {
    const { name } = event.target;
    if (!validators[name]) return;
    touched.add(name);
    validateAll(); // confirm depends on password, so re-check everything
  });

  form.addEventListener("change", (event) => {
    touched.add(event.target.name);
    validateAll();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateAll({ showAll: true })) {
      form.querySelector("[aria-invalid=true]")?.focus();
      status.textContent = "Please fix the highlighted fields.";
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    delete data.password;
    delete data.confirm;
    data.age = Number(data.age);
    data.tos = true;
    preview.textContent = JSON.stringify(data, null, 2);
    status.textContent = "Form is valid — data shown below (passwords are not displayed).";
  });

  form.addEventListener("reset", () => {
    touched.clear();
    form.querySelectorAll("input").forEach((i) => {
      i.classList.remove("is-valid", "is-invalid");
      i.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
    preview.textContent = "";
    status.textContent = "";
    submitBtn.disabled = true;
  });

  validateAll();
}
