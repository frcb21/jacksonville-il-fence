(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* Tracking phone number slots */
  var slots = document.querySelectorAll("[data-phone-slot]");
  slots.forEach(function (slot) {
    if (cfg.PHONE_TEL && cfg.PHONE_DISPLAY) {
      var a = document.createElement("a");
      a.href = "tel:" + cfg.PHONE_TEL;
      a.textContent = "Call " + cfg.PHONE_DISPLAY;
      var label = slot.querySelector("[data-phone-label]");
      if (label) { label.replaceWith(a); } else { slot.appendChild(a); }
      slot.classList.add("has-phone");
    }
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Estimate forms */
  function digits(v) { return (v || "").replace(/\D/g, ""); }
  function setInvalid(field, bad) {
    field.classList.toggle("invalid", bad);
    var input = field.querySelector("input,select,textarea");
    if (input) input.setAttribute("aria-invalid", bad ? "true" : "false");
  }
  function validate(form) {
    var ok = true, firstBad = null;
    form.querySelectorAll(".field").forEach(function (field) {
      var input = field.querySelector("input,select,textarea");
      if (!input) return;
      var v = (input.value || "").trim();
      var bad = false;
      if (input.required && !v) bad = true;
      if (!bad && input.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) bad = true;
      if (!bad && input.type === "tel" && v) {
        var d = digits(v);
        if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1);
        if (d.length !== 10) bad = true;
      }
      if (!bad && input.name === "zip" && v && !/^\d{5}$/.test(v)) bad = true;
      setInvalid(field, bad);
      if (bad) { ok = false; if (!firstBad) firstBad = input; }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }

  document.querySelectorAll("form[data-estimate-form]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var success = form.parentElement.querySelector(".form-success");
    var btn = form.querySelector("button[type=submit]");

    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field && field.classList.contains("invalid")) setInvalid(field, false);
    });

    function showStatus(kind, msg) {
      if (!status) return;
      status.className = "form-status show " + kind;
      status.textContent = msg;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) status.className = "form-status";
      if (!validate(form)) {
        showStatus("error", "Please check the highlighted fields and try again.");
        return;
      }
      var honey = form.querySelector("input[name=_gotcha]");
      if (honey && honey.value) return; /* spam bot */

      var endpoint = (cfg.FORM_ENDPOINT || "").trim();
      if (!endpoint) {
        showStatus("info", "Thanks! The online request form is not connected yet, so this request was not sent. Please check back soon.");
        return;
      }

      var data = new FormData(form);
      data.append("page_url", window.location.href);
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending..."; }

      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.style.display = "none";
          if (success) {
            success.classList.add("show");
            success.setAttribute("tabindex", "-1");
            success.focus();
          }
        })
        .catch(function () {
          showStatus("error", "Sorry, your request could not be sent right now. Please try again in a few minutes.");
        })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Request My Free Estimate"; }
        });
    });
  });
})();
