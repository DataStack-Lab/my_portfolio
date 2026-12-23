
/* =========================================
   1. THEME TOGGLE
========================================= */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", savedTheme);
} else {
  document.documentElement.setAttribute("data-theme", "light");
}

function updateThemeIcon() {
  const currentTheme =
    document.documentElement.getAttribute("data-theme");

  themeIcon.textContent =
    currentTheme === "dark" ? "☀" : "☾";

  themeToggle.setAttribute(
    "aria-label",
    currentTheme === "dark"
      ? "Switch to light theme"
      : "Switch to dark theme"
  );
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

  const currentTheme =
    document.documentElement.getAttribute("data-theme");

  const newTheme =
    currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute(
    "data-theme",
    newTheme
  );

  localStorage.setItem("portfolio-theme", newTheme);

  updateThemeIcon();

});


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

});


// Close the mobile menu when a navigation link is clicked.

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

  });

});


// Close the mobile menu when the user presses Escape.

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

  }

});


/* =========================================
   3. AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* =========================================
   4. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (reducedMotion) {

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

} else if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observerInstance.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  // Fallback for browsers without IntersectionObserver.

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

}
