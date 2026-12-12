document.documentElement.classList.add("js-enabled");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const navigationLinks = navigation.querySelectorAll("a");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.querySelector(".sr-only").textContent = isOpen ? "Close navigation" : "Open navigation";
  navigation.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const currentYear = document.querySelector("#current-year");
currentYear.textContent = String(new Date().getFullYear());

/* ---------- CTAs: Explore Demo & Contact Us ---------- */
const DEMO_URL = "../rewear_prototype/index.html";
const CONTACT_EMAIL = "rewear.wmsu@gmail.com";
const contactSection = document.querySelector("#contact");
const contactForm = document.querySelector("#contact-form");

document.querySelectorAll("[data-demo-link]").forEach((link) => {
  link.setAttribute("href", DEMO_URL);
  link.addEventListener("click", (event) => {
    // Open the demo in a new tab so visitors keep their place on the landing page.
    event.preventDefault();
    const demoWindow = window.open(DEMO_URL, "_blank");
    if (demoWindow) {
      demoWindow.opener = null;
    } else {
      window.location.href = DEMO_URL;
    }
  });
});

document.querySelectorAll("[data-contact-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!contactSection) return;
    event.preventDefault();
    contactSection.scrollIntoView({ behavior: prefersReducedMotionCta() ? "auto" : "smooth" });
    history.replaceState(null, "", "#contact");
    const firstField = contactForm && contactForm.querySelector("input");
    if (firstField) setTimeout(() => firstField.focus({ preventScroll: true }), 500);
  });
});

function prefersReducedMotionCta() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------- Contact: copy email ---------- */
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      window.prompt("Copy our email address:", text);
    }
    setTimeout(() => { button.textContent = original; }, 1800);
  });
});

/* ---------- Contact: inquiry form (opens a pre-filled email) ---------- */
if (contactForm) {
  const status = contactForm.querySelector(".form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    contactForm.querySelectorAll("[required]").forEach((field) => {
      const valid = field.checkValidity() && field.value.trim() !== "";
      field.setAttribute("aria-invalid", String(!valid));
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      status.textContent = "Please add your name, a valid email, and a short message.";
      firstInvalid.focus();
      return;
    }

    const data = new FormData(contactForm);
    const name = data.get("name").trim();
    const subject = `ReWear inquiry: ${data.get("topic")} (${name})`;
    const body = [
      `Name: ${name}`,
      `Email: ${data.get("email").trim()}`,
      `Inquiry: ${data.get("topic")}`,
      "",
      data.get("message").trim(),
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Opening your email app… If nothing opens, email us at ${CONTACT_EMAIL}.`;
  });

  contactForm.addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true" && event.target.checkValidity()) {
      event.target.setAttribute("aria-invalid", "false");
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
