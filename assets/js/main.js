/* Meridian v1.0.0 — zero-dependency interactions
   Theme toggle · mobile nav · billing switch · scroll reveal */
(function () {
  "use strict";

  /* ---- Theme (persisted, falls back to system preference) ---- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("meridian-theme"); } catch (e) {}
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (stored === "dark" || (!stored && prefersDark)) {
    root.setAttribute("data-theme", "dark");
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") === "dark";
      if (dark) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", "dark");
      try { localStorage.setItem("meridian-theme", dark ? "light" : "dark"); } catch (e) {}
    });
  });

  /* ---- Mobile nav ---- */
  var nav = document.querySelector(".nav");
  var burger = document.querySelector(".nav-burger");
  if (nav && burger) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Billing toggle (monthly <-> annual) ----
     Add data-monthly="19" data-annual="15" to each .plan-price element. */
  var billingSwitch = document.querySelector("[data-billing-switch]");
  if (billingSwitch) {
    billingSwitch.addEventListener("click", function () {
      var annual = billingSwitch.getAttribute("aria-checked") !== "true";
      billingSwitch.setAttribute("aria-checked", annual ? "true" : "false");
      document.querySelectorAll(".plan-price[data-monthly]").forEach(function (el) {
        var price = annual ? el.getAttribute("data-annual") : el.getAttribute("data-monthly");
        el.firstChild.textContent = "$" + price;
      });
      document.querySelectorAll("[data-billing-period]").forEach(function (el) {
        el.textContent = annual ? "/mo, billed annually" : "/mo";
      });
    });
  }

  /* ---- Scroll reveal ---- */
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---- Current year in footer ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
