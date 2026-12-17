// Portfolio scripts: theme toggle, mobile nav, footer year.
// No dependencies; safe to remove if you handle these yourself.

(function () {
  "use strict";

  /* ----- Theme: system preference first, manual toggle persisted ----- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    toggle.textContent = theme === "dark" ? "☀️" : "🌙";
    toggle.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " mode");
  }

  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  apply(stored === "light" || stored === "dark" ? stored : prefersDark ? "dark" : "light");

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });

  /* ----- Mobile nav ----- */
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");

  navToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ----- Footer year ----- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
