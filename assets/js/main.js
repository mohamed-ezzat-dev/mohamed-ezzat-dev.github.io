/* Mohamed Ezzat — portfolio interactions. No dependencies. */
(function () {
  "use strict";

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ---------- Year ---------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Cairo clock ---------- */
  var clock = document.querySelector("[data-clock]");
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Header state ---------- */
  var header = document.querySelector("[data-header]");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector("[data-menu]");
  var list = document.getElementById("nav-list");
  var closeMenu = function () {
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", "false");
    list.classList.remove("is-open");
  };
  if (toggle && list) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      list.classList.toggle("is-open", !open);
    });
    list.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { closeMenu(); toggle.focus(); }
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);
  }

  /* ---------- Project filters ---------- */
  var grid = document.querySelector("[data-projects]");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var status = document.querySelector("[data-filter-status]");
  var applyFilter = function (value) {
    if (!grid) return;
    var shown = 0;
    grid.querySelectorAll("[data-platform]").forEach(function (item) {
      var match = value === "all" || item.getAttribute("data-platform") === value;
      item.hidden = !match;
      if (match) {
        shown++;
        if (item.classList.contains("reveal")) item.classList.add("is-in");
      }
    });
    var index = grid.querySelector("[data-index]");
    if (index) {
      index.hidden = !index.querySelector("[data-platform]:not([hidden])");
      if (!index.hidden) index.classList.add("is-in");
    }
    grid.classList.toggle("is-filtered", value !== "all");
    chips.forEach(function (c) {
      var on = c.getAttribute("data-filter") === value;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    if (status) status.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s") + ".";
  };
  /* Scroll to the first project shown for the chosen platform */
  var scrollToProjects = function () {
    if (!grid) return;
    var first = grid.querySelector(".project:not([hidden])") || grid;
    first.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      applyFilter(chip.getAttribute("data-filter"));
      scrollToProjects();
    });
  });

  /* Platform table → jump to filtered work */
  document.querySelectorAll("[data-jump]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-jump"));
      scrollToProjects();
    });
  });

  /* ---------- Reveal on scroll ---------- */
  if (!reduceMotion && hasIO) {
    doc.classList.add("motion");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero parallax (subtle, desktop, motion allowed) ---------- */
  var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  if (!reduceMotion && layers.length && window.matchMedia("(min-width: 901px)").matches) {
    var ticking = false;
    var paint = function () {
      var y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        layers.forEach(function (el) {
          el.style.transform = "translate3d(0," + (y * parseFloat(el.getAttribute("data-parallax"))).toFixed(1) + "px,0)";
        });
      }
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    }, { passive: true });
  }

  /* ---------- Active nav link + floating WhatsApp ---------- */
  if (hasIO) {
    var links = {};
    document.querySelectorAll(".nav-list a[href^='#']").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var sectionIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var a = links[entry.target.id];
        if (!a) return;
        if (entry.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { sectionIO.observe(s); });

    var wa = document.querySelector("[data-wa-float]");
    var hero = document.getElementById("top");
    var contact = document.getElementById("contact");
    if (wa && hero && contact) {
      var pastHero = false, atContact = false;
      var sync = function () { wa.classList.toggle("is-visible", pastHero && !atContact); };
      new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting; sync(); }).observe(hero);
      new IntersectionObserver(function (e) { atContact = e[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(contact);
    }
  }
})();
