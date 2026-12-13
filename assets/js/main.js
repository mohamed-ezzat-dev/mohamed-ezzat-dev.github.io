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

  /* ---------- Platform jump (chips + platform table) ---------- */
  /* All projects stay visible; each button scrolls to its platform's first project. */
  var grid = document.querySelector("[data-projects]");
  document.querySelectorAll("[data-jump]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!grid) return;
      var target = grid.querySelector('.project[data-platform="' + btn.getAttribute("data-jump") + '"]');
      if (!target) return;
      /* Ignore the reveal animation's temporary offset so the card lands just below the header. */
      var shift = new DOMMatrixReadOnly(getComputedStyle(target).transform).m42 || 0;
      var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      var y = target.getBoundingClientRect().top + window.pageYOffset - shift - pad;
      window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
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
