// Portfolio scripts: theme toggle, mobile nav, footer year, typewriter, scroll reveal.

(function () {
  "use strict";

  /* ----- Theme: system preference first, manual toggle persisted ----- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggle.textContent = theme === "dark" ? "☀️" : "🌙";
    toggle.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " mode");
  }

  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(stored === "light" || stored === "dark" ? stored : prefersDark ? "dark" : "light");

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });

  /* ----- Mobile nav ----- */
  var navToggle = document.getElementById("nav-toggle");
  var navLinks  = document.getElementById("nav-links");

  navToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ----- Footer year ----- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ----- Typewriter on hero lead paragraph ----- */
  var tw = document.getElementById("typewriter");
  // The lead text split around the bold portion
  var before = "Engineering student focused on ";
  var bold   = "[embedded systems / power / robotics]";
  var after  = ". I like taking problems from a sketch on paper to a tested, working prototype — and explaining what I learned along the way.";
  var CHAR_DELAY = 22; // ms per character — faster feels better for a paragraph

  var phase = 0; // 0 = before, 1 = bold, 2 = after
  var i = 0;
  var strongEl = null;

  function type() {
    if (phase === 0) {
      if (i < before.length) {
        tw.insertBefore(document.createTextNode(before.charAt(i)), tw.lastChild || null);
        i++;
        setTimeout(type, CHAR_DELAY);
      } else {
        // Create the <strong> node and move into phase 1
        strongEl = document.createElement("strong");
        tw.appendChild(strongEl);
        phase = 1;
        i = 0;
        setTimeout(type, CHAR_DELAY);
      }
    } else if (phase === 1) {
      if (i < bold.length) {
        strongEl.textContent += bold.charAt(i);
        i++;
        setTimeout(type, CHAR_DELAY);
      } else {
        phase = 2;
        i = 0;
        setTimeout(type, CHAR_DELAY);
      }
    } else {
      if (i < after.length) {
        tw.appendChild(document.createTextNode(after.charAt(i)));
        i++;
        setTimeout(type, CHAR_DELAY);
      } else {
        setTimeout(function () { tw.classList.add("done"); }, 800);
      }
    }
  }

  setTimeout(type, 500);

  /* ----- Scroll reveal ----- */
  // Respect prefers-reduced-motion: skip animation, just show everything
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  if (!("IntersectionObserver" in window)) {
    // Older browsers: show everything immediately
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    { threshold: 0.08 } // trigger when 8% of the section is visible
  );

  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    observer.observe(el);
  });

})();
