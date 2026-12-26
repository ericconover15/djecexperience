const header = document.querySelector(".site-header");
const nav = document.querySelector("#site-nav");
const toggle = document.querySelector(".nav-toggle");
const form = document.querySelector("#inquiry-form");
const statusEl = document.querySelector("#form-status");
const confirmPanel = document.querySelector("#confirm-panel");
const confirmName = document.querySelector("#confirm-name");
const resetButton = document.querySelector("#reset-form");
const mailtoAgain = document.querySelector("#mailto-again");
const yearEl = document.querySelector("#year");
const QUOTE_EMAIL = "djecexperience@gmail.com";

yearEl.textContent = String(new Date().getFullYear());

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("nav-open", open);
}

toggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

function goHome(event) {
  event.preventDefault();
  setMenu(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", "#hero");
}

document.querySelectorAll('a[href="#hero"]').forEach((link) => {
  link.addEventListener("click", goHome);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
});

function clearErrors() {
  form.querySelectorAll(".field-error").forEach((el) => {
    el.textContent = "";
  });
  form.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });
  statusEl.textContent = "";
}

function showFieldErrors(fields) {
  Object.entries(fields || {}).forEach(([name, message]) => {
    const input = form.elements[name];
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (input) input.classList.add("is-invalid");
    if (error) error.textContent = message;
  });
}

function clientValidate(data) {
  const fields = {};
  if (!data.name || data.name.trim().length < 2) fields.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "")) fields.email = "Please enter a valid email.";
  if ((data.phone || "").replace(/\D/g, "").length < 10) {
    fields.phone = "Please enter a phone number with at least 10 digits.";
  }
  if (!data.eventType) fields.eventType = "Please choose an event type.";
  if (!data.venueCity || data.venueCity.trim().length < 2) {
    fields.venueCity = "Please enter the venue or city.";
  }
  if (data.eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) {
    fields.eventDate = "Please choose a valid event date.";
  }
  if (data.estimatedGuests && !/^\d{1,5}$/.test(String(data.estimatedGuests))) {
    fields.estimatedGuests = "Please enter a guest count as a number.";
  }
  return fields;
}

function quoteMailto(data) {
  const lines = [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Event date: ${data.eventDate || "Not specified"}`,
    `Event type: ${data.eventType}`,
    `Venue / city: ${data.venueCity.trim()}`,
    `Estimated guests: ${data.estimatedGuests || "Not specified"}`,
    "",
    "Notes:",
    (data.notes || "").trim() || "None",
  ];
  const subject = `Quote request: ${data.eventType} — ${data.name.trim()}`;
  return `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function openMailApp(url) {
  const link = document.createElement("a");
  link.href = url;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

form.addEventListener("input", (event) => {
  const field = event.target;
  if (!(field instanceof HTMLElement) || !field.name) return;
  field.classList.remove("is-invalid");
  const error = form.querySelector(`[data-error-for="${field.name}"]`);
  if (error) error.textContent = "";
  if (statusEl.textContent === "Please check the highlighted fields.") {
    statusEl.textContent = "";
  }
});

form.addEventListener("change", (event) => {
  const field = event.target;
  if (!(field instanceof HTMLElement) || !field.name) return;
  field.classList.remove("is-invalid");
  const error = form.querySelector(`[data-error-for="${field.name}"]`);
  if (error) error.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const payload = Object.fromEntries(new FormData(form).entries());
  if ((payload.company || "").trim()) {
    return;
  }

  const fields = clientValidate(payload);
  if (Object.keys(fields).length) {
    showFieldErrors(fields);
    statusEl.textContent = "Please check the highlighted fields.";
    return;
  }

  const mailto = quoteMailto(payload);
  mailtoAgain.href = mailto;
  openMailApp(mailto);

  form.hidden = true;
  confirmPanel.hidden = false;
  const firstName = payload.name.trim().split(/\s+/)[0];
  confirmName.textContent = firstName ? `${firstName}, ` : "";
  confirmPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

resetButton.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  confirmPanel.hidden = true;
  clearErrors();
});

const galleryButtons = [...document.querySelectorAll("[data-gallery]")];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
let galleryIndex = 0;
let lastGalleryTrigger = null;

function showGalleryImage(index) {
  galleryIndex = (index + galleryButtons.length) % galleryButtons.length;
  const image = galleryButtons[galleryIndex].querySelector("img");
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = image.alt;
}

function openLightbox(index, trigger) {
  lastGalleryTrigger = trigger;
  showGalleryImage(index);
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  lightboxImage.removeAttribute("src");
  if (lastGalleryTrigger) lastGalleryTrigger.focus();
}

galleryButtons.forEach((button, index) => {
  button.addEventListener("click", () => openLightbox(index, button));
});

lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

document.querySelector(".lightbox-prev").addEventListener("click", () => {
  showGalleryImage(galleryIndex - 1);
});

document.querySelector(".lightbox-next").addEventListener("click", () => {
  showGalleryImage(galleryIndex + 1);
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showGalleryImage(galleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(galleryIndex + 1);
  if (event.key === "Tab") {
    const focusable = [...lightbox.querySelectorAll("button")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
