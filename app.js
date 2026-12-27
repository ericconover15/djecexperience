const header = document.querySelector(".site-header");
const nav = document.querySelector("#site-nav");
const toggle = document.querySelector(".nav-toggle");
const yearEl = document.querySelector("#year");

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

const galleryButtons = [...document.querySelectorAll("[data-gallery]")];
const lightbox = document.querySelector("#lightbox");
if (lightbox) {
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
}
