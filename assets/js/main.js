/* ==========================================================================
   ABC School — Interactions
   Vanilla JS, no dependencies.
   ========================================================================== */

(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Demo notice bar ---------- */
  var demoBanner = $("#demoBanner");
  if (demoBanner) {
    var demoKey = "abc_demo_banner_dismissed";
    try {
      if (localStorage.getItem(demoKey) === "1" && demoBanner.parentNode) {
        demoBanner.parentNode.removeChild(demoBanner);
      }
    } catch (err) { /* storage may be unavailable — keep the notice visible */ }
    var demoDismiss = $("[data-demo-dismiss]", demoBanner);
    if (demoDismiss) {
      demoDismiss.addEventListener("click", function () {
        if (demoBanner.parentNode) demoBanner.parentNode.removeChild(demoBanner);
        try { localStorage.setItem(demoKey, "1"); } catch (err) { /* demo only */ }
      });
    }
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Sticky header + back to top ---------- */
  var header = $("#siteHeader");
  var backToTop = $(".back-to-top");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  $$(".main-nav a, .mobile-nav a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (href && href === current) a.classList.add("is-active");
  });

  /* ---------- Mobile navigation ---------- */
  var navToggle = $(".nav-toggle");
  function closeNav() {
    document.body.classList.remove("nav-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Notice ticker ---------- */
  var tickerItems = $$(".ticker-item");
  if (tickerItems.length) {
    var ti = 0;
    tickerItems[0].classList.add("is-live");
    if (tickerItems.length > 1 && !reduceMotion) {
      setInterval(function () {
        tickerItems[ti].classList.remove("is-live");
        ti = (ti + 1) % tickerItems.length;
        tickerItems[ti].classList.add("is-live");
      }, 4500);
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in-view");
            revealIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { revealIO.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in-view"); });
    }
  }

  /* ---------- Animated counters ---------- */
  var counters = $$("[data-count]");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var start = performance.now();
    function frame(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-IN") + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (counters.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var countIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            animateCount(en.target);
            countIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { countIO.observe(el); });
    } else {
      counters.forEach(function (el) {
        el.textContent = Number(el.getAttribute("data-count")).toLocaleString("en-IN") + (el.getAttribute("data-suffix") || "");
      });
    }
  }

  /* ---------- Testimonial slider ---------- */
  var slider = $("[data-slider]");
  if (slider) {
    var track = $(".testimonial-track", slider);
    var slides = $$(".testimonial", slider);
    var dotsWrap = $(".slider-dots", slider);
    var prevBtn = $(".slider-prev", slider);
    var nextBtn = $(".slider-next", slider);
    var idx = 0;
    var timer = null;
    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dot";
      b.setAttribute("aria-label", "Go to testimonial " + (i + 1));
      b.addEventListener("click", function () { go(i, true); });
      if (dotsWrap) dotsWrap.appendChild(b);
      return b;
    });
    function go(i, manual) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      dots.forEach(function (d, di) { d.classList.toggle("is-active", di === idx); });
      if (manual) restart();
    }
    function restart() {
      if (timer) clearInterval(timer);
      if (!reduceMotion) timer = setInterval(function () { go(idx + 1); }, 6500);
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { go(idx - 1, true); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(idx + 1, true); });
    slider.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
    slider.addEventListener("mouseleave", restart);
    go(0);
    restart();
  }

  /* ---------- Accordion ---------- */
  $$(".acc-item").forEach(function (item) {
    var btn = $(".acc-btn", item);
    var panel = $(".acc-panel", item);
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      var faq = item.closest(".faq");
      if (faq) {
        $$(".acc-item.is-open", faq).forEach(function (other) {
          if (other !== item) {
            other.classList.remove("is-open");
            var ob = $(".acc-btn", other);
            var op = $(".acc-panel", other);
            if (ob) ob.setAttribute("aria-expanded", "false");
            if (op) op.style.maxHeight = null;
          }
        });
      }
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
    });
  });

  /* ---------- Gallery filter + lightbox ---------- */
  var gallery = $("[data-gallery]");
  if (gallery) {
    var gItems = $$(".gallery-item", gallery);
    var filters = $$("[data-filter]");
    var lb = $("#lightbox");
    var lbImg = lb ? $(".lb-img", lb) : null;
    var lbCap = lb ? $(".lb-cap", lb) : null;
    var lbCount = lb ? $(".lb-count", lb) : null;
    var visible = gItems.slice();
    var cur = 0;

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filters.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var f = btn.getAttribute("data-filter");
        visible = [];
        gItems.forEach(function (item) {
          var show = f === "all" || item.getAttribute("data-category") === f;
          item.classList.toggle("is-hidden", !show);
          if (show) visible.push(item);
        });
      });
    });

    function renderLb() {
      if (!visible.length) return;
      var item = visible[cur];
      var img = $("img", item);
      if (!img || !lbImg) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lbCap) lbCap.textContent = img.alt;
      if (lbCount) lbCount.textContent = cur + 1 + " / " + visible.length;
    }
    function openLb(item) {
      if (!lb) return;
      cur = Math.max(visible.indexOf(item), 0);
      renderLb();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function closeLb() {
      if (!lb) return;
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    function moveLb(d) {
      if (!visible.length) return;
      cur = (cur + d + visible.length) % visible.length;
      renderLb();
    }

    gItems.forEach(function (item) {
      item.addEventListener("click", function () { openLb(item); });
    });
    if (lb) {
      $(".lb-close", lb).addEventListener("click", closeLb);
      $(".lb-prev", lb).addEventListener("click", function () { moveLb(-1); });
      $(".lb-next", lb).addEventListener("click", function () { moveLb(1); });
      lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLb();
        if (e.key === "ArrowLeft") moveLb(-1);
        if (e.key === "ArrowRight") moveLb(1);
      });
    }
  }

  /* ---------- Notice modal ---------- */
  var modal = $("#noticeModal");
  if (modal) {
    var modalTag = $(".modal-tag", modal);
    var modalTitle = $(".modal-title", modal);
    var modalDate = $(".modal-date", modal);
    var modalBody = $(".modal-body", modal);

    function openModal(btn) {
      if (modalTag) modalTag.textContent = btn.getAttribute("data-notice-tag") || "Notice";
      if (modalTitle) modalTitle.textContent = btn.getAttribute("data-notice-title") || "Notice";
      if (modalDate) modalDate.textContent = btn.getAttribute("data-notice-date") || "";
      if (modalBody) {
        modalBody.innerHTML = "";
        (btn.getAttribute("data-notice-body") || "").split("\n\n").forEach(function (par) {
          if (!par.trim()) return;
          var p = document.createElement("p");
          p.textContent = par.trim();
          modalBody.appendChild(p);
        });
      }
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function closeModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    $$("[data-notice]").forEach(function (btn) {
      btn.addEventListener("click", function () { openModal(btn); });
    });
    var modalClose = $(".modal-close", modal);
    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ---------- Forms ---------- */
  function validPhone(v) {
    var digits = v.replace(/[^\d]/g, "");
    if (digits.length === 12 && digits.indexOf("91") === 0) digits = digits.slice(2);
    return /^[6-9]\d{9}$/.test(digits);
  }
  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  $$("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;

      $$("[required]", form).forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.type === "checkbox" ? input.checked : input.value.trim() !== "";
        if (valid && input.type === "email") valid = validEmail(input.value.trim());
        if (valid && input.type === "tel") valid = validPhone(input.value.trim());
        if (field) field.classList.toggle("invalid", !valid);
        if (input.type === "checkbox") {
          var checkRow = input.closest(".check-row");
          if (checkRow) checkRow.classList.toggle("invalid", !valid);
        }
        if (!valid) ok = false;
      });

      if (!ok) {
        var firstBad = $(".field.invalid input, .field.invalid select, .field.invalid textarea, .check-row.invalid input", form);
        if (firstBad) firstBad.focus();
        return;
      }

      var btn = $("button[type=submit]", form);
      var original = btn ? btn.innerHTML : "";
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending…";
      }

      /* ------------------------------------------------------------------
         DEMO SUBMISSION
         The enquiry is saved to localStorage and the success panel is shown.
         To go live, replace the setTimeout block below with a fetch() to
         your endpoint (Formspree, EmailJS, Google Apps Script, or your API).
         Full instructions are in README.md.
         ------------------------------------------------------------------ */
      setTimeout(function () {
        var ref = null;
        if (form.getAttribute("data-ref-prefix")) {
          ref = form.getAttribute("data-ref-prefix") + "-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
        }
        var data = {};
        new FormData(form).forEach(function (value, key) { data[key] = value; });
        try {
          var key = "abc_demo_submissions";
          var prev = JSON.parse(localStorage.getItem(key) || "[]");
          prev.push({ ref: ref, form: form.getAttribute("data-form-name") || "Website enquiry", data: data, submittedAt: new Date().toISOString() });
          localStorage.setItem(key, JSON.stringify(prev));
        } catch (err) { /* storage may be unavailable — demo only */ }

        var wrapper = form.parentElement;
        var success = (wrapper && $(".form-success", wrapper)) || $(".form-success", form);
        if (success) {
          form.style.display = "none";
          var refEl = $(".ref-badge", success);
          if (refEl) {
            if (ref) {
              refEl.textContent = "Reference: " + ref;
              refEl.style.display = "inline-block";
            } else {
              refEl.style.display = "none";
            }
          }
          success.classList.add("is-visible");
          success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        } else {
          form.reset();
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = original;
          }
        }
      }, 700);
    });

    $$("input, select, textarea", form).forEach(function (input) {
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field) field.classList.remove("invalid");
        var checkRow = input.closest(".check-row");
        if (checkRow) checkRow.classList.remove("invalid");
      });
    });
  });

  /* ---------- Newsletter (demo) ---------- */
  $$(".newsletter-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("input", form);
      if (!input || !validEmail(input.value.trim())) {
        if (input) input.focus();
        return;
      }
      var btn = $("button", form);
      if (btn) {
        btn.textContent = "Subscribed ✓";
        btn.disabled = true;
      }
      input.value = "";
    });
  });

  /* ---------- Back to top ---------- */
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();
