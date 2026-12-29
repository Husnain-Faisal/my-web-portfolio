// ===== Mobile hamburger menu =====
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

function setMenu(isOpen) {
  navMenu.classList.toggle("open", isOpen);
  hamburger.textContent = isOpen ? "✕" : "☰";
  hamburger.setAttribute("aria-expanded", isOpen);
  hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

hamburger.addEventListener("click", function () {
  setMenu(!navMenu.classList.contains("open"));
});

// ===== Smooth scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    setMenu(false);
    const target = document.querySelector(link.getAttribute("href"));
    if (target.tagName === "DETAILS") {
      target.open = true; // show a case study when its link is clicked
    }
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// ===== Scroll reveal =====
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".section-title, .card, .badges-large").forEach(function (element) {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// ===== Active navigation link and back-to-top button =====
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("back-to-top");

function onScroll() {
  // The current section is the last one whose top has passed under the navbar
  let currentLink = navLinks[0];

  navLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= 150) {
      currentLink = link;
    }
  });

  // The last section may be too short to reach the top of the screen
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
    currentLink = navLinks[navLinks.length - 1];
  }

  navLinks.forEach(function (link) {
    link.classList.toggle("active", link === currentLink);
  });

  backToTop.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", onScroll);
onScroll();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Contact form validation =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const fieldIds = ["name", "email", "subject", "message"];

function validateField(id) {
  const input = document.getElementById(id);
  const value = input.value.trim();
  let error = "";

  if (value === "") {
    error = "Please enter your " + id + ".";
  } else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = "Please enter a valid email address.";
  }

  document.getElementById(id + "-error").textContent = error;
  input.classList.toggle("invalid", error !== "");
  return error === "";
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;
  fieldIds.forEach(function (id) {
    if (!validateField(id)) {
      isValid = false;
    }
  });

  // The form validates input only; it does not send a message.
  formStatus.textContent = isValid
    ? "Your details look good, but this form is not connected yet, so nothing was sent. Please use the email address instead."
    : "";
});

// Clear the old message and re-check a field while the user corrects it
fieldIds.forEach(function (id) {
  const input = document.getElementById(id);
  input.addEventListener("input", function () {
    formStatus.textContent = "";
    if (input.classList.contains("invalid")) {
      validateField(id);
    }
  });
});

// ===== Project filters =====
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noResults = document.getElementById("no-results");

function filterProjects(filter) {
  let visibleCount = 0;

  projectCards.forEach(function (card) {
    const tags = card.dataset.tags.split(" ");
    const show = filter === "all" || tags.includes(filter);
    card.hidden = !show;
    if (show) {
      visibleCount++;
    }
  });

  filterButtons.forEach(function (button) {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });

  noResults.hidden = visibleCount > 0;
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterProjects(button.dataset.filter);
  });
});

document.getElementById("reset-filter").addEventListener("click", function () {
  filterProjects("all");
});

// ===== Broken images: show the alt text instead of a broken icon =====
document.querySelectorAll("img").forEach(function (img) {
  img.addEventListener("error", function () {
    const fallback = document.createElement("div");
    fallback.className = "img-fallback";
    fallback.textContent = img.alt;
    img.replaceWith(fallback);
  });
});
