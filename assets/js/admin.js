/* ==========================================================================
   ABC School — Admin Panel (demo)
   Front-end only: everything is stored in this browser
   (sessionStorage for sign-in, localStorage for notices, events & enquiries).

   To go live, replace the storage helpers (readList / writeList / session)
   with calls to a real backend and move authentication to the server.
   See README.md → "Admin panel (demo)".
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Demo credentials (client-side demo only — NOT real security) ---------- */
  var DEMO_USER = "admin";
  var DEMO_PASS = "abc@2026";

  /* ---------- Storage keys ---------- */
  var KEYS = {
    session: "abc_admin_session",
    notices: "abc_admin_notices",
    events: "abc_admin_events",
    submissions: "abc_demo_submissions"
  };

  var VIEWS = ["dashboard", "notices", "events", "enquiries", "help"];
  var TITLES = {
    dashboard: "Dashboard",
    notices: "Notices",
    events: "Events",
    enquiries: "Enquiries",
    help: "Help & go-live"
  };

  /* Sample content that ships with the static template (read-only in the panel) */
  var SAMPLE_NOTICES = [
    { tag: "Admissions", title: "Admissions open for 2027–28: Nursery to Class XI", date: "2026-12-15" },
    { tag: "Examination", title: "Pre-board examination schedule: Classes X and XII", date: "2026-12-12" },
    { tag: "Events", title: "Annual Sports Day on 22 January 2027", date: "2026-12-09" },
    { tag: "Holiday", title: "Winter break: 24 December 2026 to 2 January 2027", date: "2026-12-05" },
    { tag: "Events", title: "Parent–Teacher Meeting for Classes VI to X on 9 January 2027", date: "2026-12-01" },
    { tag: "General", title: "Half-yearly results and report cards on the parent portal", date: "2026-11-28" },
    { tag: "Sports", title: "Inter-house athletics trials: call for participation", date: "2026-11-20" },
    { tag: "Events", title: "Auditions for Rangmanch 2027 — the annual production", date: "2026-11-15" },
    { tag: "General", title: "Revised school transport routes and timings", date: "2026-11-10" },
    { tag: "Examination", title: "Class XII pre-board practical examinations", date: "2026-11-03" }
  ];

  var SAMPLE_EVENTS = [
    { title: "Parent–Teacher Meeting", date: "2027-01-09", detail: "Classes VI–X · 9:00 AM – 12:30 PM" },
    { title: "Annual Sports Day", date: "2027-01-22", detail: "School grounds · 8:00 AM – 1:00 PM" },
    { title: "Republic Day", date: "2027-01-26", detail: "Flag hoisting & cultural programme · 8:00 AM" },
    { title: "Rangmanch 2027", date: "2027-02-12", detail: "Annual production · Auditorium · 4:00 PM" },
    { title: "New Session Begins", date: "2027-04-01", detail: "Academic session 2027–28" }
  ];

  var FIELD_LABELS = {
    "parent-name": "Parent / guardian name",
    "student-name": "Student’s name",
    "class": "Class seeking admission",
    "current-school": "Current school",
    "name": "Full name",
    "subject": "Subject",
    "phone": "Mobile number",
    "email": "Email address",
    "message": "Message",
    "consent": "Consent to be contacted"
  };
  var FIELD_ORDER = ["parent-name", "student-name", "class", "current-school", "name", "subject", "phone", "email", "message", "consent"];

  var ICONS = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>'
  };

  var MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  /* ---------- Helpers ---------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function icon(name, size) {
    var s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }

  function parseISO(iso) {
    if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    var p = iso.split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return isNaN(d.getTime()) ? null : d;
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function dayNum(iso) {
    var d = parseISO(iso);
    return d ? String(d.getDate()) : "–";
  }

  function monthShort(iso) {
    var d = parseISO(iso);
    return d ? MONTHS_SHORT[d.getMonth()] : "";
  }

  function fmtShort(iso) {
    var d = parseISO(iso);
    return d ? d.getDate() + " " + MONTHS_SHORT[d.getMonth()] + " " + d.getFullYear() : "—";
  }

  function fmtDateTimeParts(ts) {
    var d = new Date(ts);
    if (!d || isNaN(d.getTime())) return { date: "—", time: "" };
    var h = d.getHours();
    var m = d.getMinutes();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    return {
      date: d.getDate() + " " + MONTHS_SHORT[d.getMonth()] + " " + d.getFullYear(),
      time: pad2(h) + ":" + pad2(m) + " " + ap
    };
  }

  function fmtDateTime(ts) {
    var p = fmtDateTimeParts(ts);
    return p.time ? p.date + ", " + p.time : p.date;
  }

  function longToday() {
    var d = new Date();
    return DAYS_LONG[d.getDay()] + ", " + d.getDate() + " " + MONTHS_LONG[d.getMonth()] + " " + d.getFullYear();
  }

  function excerpt(text, max) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (clean.length <= max) return clean;
    return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
  }

  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : "")).toUpperCase();
  }

  /* ---------- Storage ---------- */

  function readList(key) {
    try {
      var raw = localStorage.getItem(key);
      var value = raw ? JSON.parse(raw) : [];
      return Array.isArray(value) ? value : [];
    } catch (err) {
      return [];
    }
  }

  function writeList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      return true;
    } catch (err) {
      return false;
    }
  }

  function readSession() {
    try {
      var s = JSON.parse(sessionStorage.getItem(KEYS.session) || "null");
      return s && s.user === DEMO_USER ? s : null;
    } catch (err) {
      return null;
    }
  }

  function writeSession() {
    try {
      sessionStorage.setItem(KEYS.session, JSON.stringify({ user: DEMO_USER, at: new Date().toISOString() }));
    } catch (err) { /* session only lasts for this tab */ }
  }

  function clearSession() {
    try { sessionStorage.removeItem(KEYS.session); } catch (err) { /* ignore */ }
  }

  /* ---------- State ---------- */

  var state = {
    view: "dashboard",
    enqFilter: "all",
    notices: [],
    events: [],
    submissions: []
  };

  function refreshData() {
    state.notices = readList(KEYS.notices).filter(function (n) {
      return n && typeof n === "object" && typeof n.id === "string" && typeof n.title === "string";
    });
    state.events = readList(KEYS.events).filter(function (ev) {
      return ev && typeof ev === "object" && typeof ev.id === "string" && typeof ev.title === "string";
    });
    state.submissions = readList(KEYS.submissions).filter(function (s) {
      return s && typeof s === "object" && s.data && typeof s.data === "object";
    });
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function sortedNotices() {
    return state.notices.slice().sort(function (a, b) {
      var da = String(a.date || "");
      var db = String(b.date || "");
      if (da !== db) return db.localeCompare(da);
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
  }

  function sortedEvents() {
    return state.events.slice().sort(function (a, b) {
      var da = String(a.date || "");
      var db = String(b.date || "");
      if (da !== db) return da.localeCompare(db);
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
  }

  function sortEnquiries() {
    return state.submissions.map(function (s, i) { return { s: s, i: i }; }).sort(function (a, b) {
      return String(b.s.submittedAt || "").localeCompare(String(a.s.submittedAt || ""));
    });
  }

  function enqType(s) {
    if (s.form) return String(s.form);
    var d = s.data || {};
    if (d["parent-name"] || d["student-name"] || d["class"]) return "Admission enquiry";
    if (d.subject) return "Contact message";
    return "Website enquiry";
  }

  function enqName(s) {
    var d = s.data || {};
    return String(d["parent-name"] || d.name || d["student-name"] || "Unnamed enquiry");
  }

  /* ---------- Toasts ---------- */

  var toastWrap = $("#admToasts");

  function toast(message, tone) {
    if (!toastWrap) return;
    var el = document.createElement("div");
    el.className = "adm-toast" + (tone === "error" ? " adm-toast--error" : "");
    el.setAttribute("role", "status");
    var ic = document.createElement("span");
    ic.className = "adm-toast-icon";
    ic.innerHTML = icon(tone === "error" ? "alert" : "check", 13);
    var tx = document.createElement("span");
    tx.textContent = message;
    el.appendChild(ic);
    el.appendChild(tx);
    toastWrap.appendChild(el);
    window.setTimeout(function () {
      el.classList.add("is-leaving");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    }, 3800);
  }

  /* ---------- Modals ---------- */

  function openModal(modal, focusSel, returnFocus) {
    if (!modal) return;
    modal._prevFocus = returnFocus || document.activeElement;
    modal.classList.add("is-open");
    document.body.classList.add("adm-no-scroll");
    var card = $(".modal-card", modal);
    var target = (focusSel && $(focusSel, modal)) || card;
    if (target) {
      if (target === card) card.setAttribute("tabindex", "-1");
      window.setTimeout(function () {
        try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
      }, 40);
    }
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (!$(".modal.is-open")) document.body.classList.remove("adm-no-scroll");
    var prev = modal._prevFocus;
    modal._prevFocus = null;
    if (prev && document.contains(prev) && typeof prev.focus === "function") {
      try { prev.focus({ preventScroll: true }); } catch (err) { prev.focus(); }
    } else if (prev && pageTitle) {
      /* The trigger was re-rendered while the dialog was open: return focus to the page heading */
      pageTitle.setAttribute("tabindex", "-1");
      try { pageTitle.focus({ preventScroll: true }); } catch (err2) { pageTitle.focus(); }
    }
  }

  $$(".modal").forEach(function (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("click", function (e) {
    var closer = e.target.closest ? e.target.closest("[data-close-modal]") : null;
    if (closer) {
      var modal = closer.closest(".modal");
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener("keydown", function (e) {
    var openModals = $$(".modal.is-open");
    if (!openModals.length) {
      if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) closeSidebar();
      return;
    }
    var top = openModals[openModals.length - 1];
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal(top);
      return;
    }
    if (e.key === "Tab") {
      var focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', top).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === top || document.activeElement === $(".modal-card", top))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Elements ---------- */

  var loginView = $("#loginView");
  var appShell = $("#appShell");
  var loginForm = $("#loginForm");
  var loginUser = $("#loginUser");
  var loginPass = $("#loginPass");
  var loginUserField = $("#loginUserField");
  var loginPassField = $("#loginPassField");
  var loginError = $("#loginError");
  var loginPassToggle = $("#loginPassToggle");
  var sidebar = $("#admSidebar");
  var overlay = $("#admOverlay");
  var menuBtn = $("#admMenuBtn");
  var sideClose = $("#admSideClose");
  var pageTitle = $("#admPageTitle");
  var content = $("#admContent");

  var noticeModal = $("#noticeModal");
  var noticeForm = $("#noticeForm");
  var eventModal = $("#eventModal");
  var eventForm = $("#eventForm");
  var enquiryModal = $("#enquiryModal");
  var confirmModal = $("#confirmModal");
  var confirmOkBtn = $("#confirmOk");
  var confirmCallback = null;
  var currentEnquiryIndex = -1;

  /* ---------- Sidebar (mobile drawer) ---------- */

  function openSidebar() {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-open");
    menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", function () {
    if (sidebar.classList.contains("is-open")) closeSidebar(); else openSidebar();
  });
  sideClose.addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);
  $$(".adm-nav-item, .adm-brand", sidebar).forEach(function (a) {
    a.addEventListener("click", closeSidebar);
  });

  /* ---------- Confirm dialog ---------- */

  function askConfirm(opts, onConfirm) {
    $("#confirmTitle").textContent = opts.title;
    $("#confirmText").textContent = opts.text;
    confirmOkBtn.textContent = opts.ok || "Delete";
    confirmOkBtn.className = "btn btn-sm " + (opts.danger === false ? "btn-dark" : "adm-btn-danger");
    confirmCallback = onConfirm;
    openModal(confirmModal, "#confirmCancel");
  }

  confirmOkBtn.addEventListener("click", function () {
    var cb = confirmCallback;
    confirmCallback = null;
    closeModal(confirmModal);
    if (cb) cb();
  });

  $("#confirmCancel").addEventListener("click", function () {
    confirmCallback = null;
    closeModal(confirmModal);
  });

  /* ---------- Auth ---------- */

  function showLoginError(message) {
    loginError.textContent = message;
    loginError.hidden = false;
  }

  function hideLoginError() {
    loginError.hidden = true;
    loginError.textContent = "";
  }

  function setPassVisible(visible) {
    loginPass.type = visible ? "text" : "password";
    loginPassToggle.innerHTML = icon(visible ? "eyeOff" : "eye", 18);
    loginPassToggle.setAttribute("aria-label", visible ? "Hide password" : "Show password");
    loginPassToggle.setAttribute("aria-pressed", visible ? "true" : "false");
  }

  function viewFromHash() {
    var h = (location.hash || "").replace(/^#\/?/, "").toLowerCase();
    return VIEWS.indexOf(h) >= 0 ? h : null;
  }

  function showLogin() {
    appShell.hidden = true;
    loginView.hidden = false;
    loginForm.reset();
    loginUserField.classList.remove("invalid");
    loginPassField.classList.remove("invalid");
    hideLoginError();
    setPassVisible(false);
    document.title = "Admin Sign In | ABC School";
  }

  function showApp() {
    loginView.hidden = true;
    appShell.hidden = false;
    refreshData();
    applyView(viewFromHash() || "dashboard");
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var user = loginUser.value.trim();
    var pass = loginPass.value;

    loginUserField.classList.toggle("invalid", !user);
    loginPassField.classList.toggle("invalid", !pass);

    if (!user || !pass) {
      showLoginError("Please enter your username and password.");
      (user ? loginPass : loginUser).focus();
      return;
    }

    if (user.toLowerCase() !== DEMO_USER || pass !== DEMO_PASS) {
      showLoginError("Incorrect username or password. Use the demo credentials shown below.");
      loginPassField.classList.add("invalid");
      loginPass.focus();
      loginPass.select();
      return;
    }

    writeSession();
    hideLoginError();
    var target = viewFromHash() || "dashboard";
    try { history.replaceState(null, "", location.pathname + location.search + "#" + target); } catch (err) { /* file:// quirk */ }
    showApp();
    toast("Signed in as School Admin.");
  });

  loginUser.addEventListener("input", function () {
    loginUserField.classList.remove("invalid");
    hideLoginError();
  });

  loginPass.addEventListener("input", function () {
    loginPassField.classList.remove("invalid");
    hideLoginError();
  });

  loginPassToggle.addEventListener("click", function () {
    setPassVisible(loginPass.type === "password");
    loginPass.focus();
  });

  $("#fillDemoBtn").addEventListener("click", function () {
    loginUser.value = DEMO_USER;
    loginPass.value = DEMO_PASS;
    loginUserField.classList.remove("invalid");
    loginPassField.classList.remove("invalid");
    hideLoginError();
    $("#loginSubmit").focus();
  });

  $("#admSignOut").addEventListener("click", function () {
    clearSession();
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) { location.hash = ""; }
    closeSidebar();
    showLogin();
    toast("Signed out.");
  });

  /* ---------- Routing ---------- */

  function navigate(view) {
    if (VIEWS.indexOf(view) < 0) view = "dashboard";
    if (viewFromHash() === view) {
      applyView(view);
    } else {
      location.hash = view;
    }
  }

  window.addEventListener("hashchange", function () {
    if (appShell.hidden) return;
    applyView(viewFromHash() || "dashboard");
  });

  function applyView(view) {
    if (VIEWS.indexOf(view) < 0) view = "dashboard";
    state.view = view;
    $$(".adm-view").forEach(function (sec) {
      sec.hidden = sec.getAttribute("data-view") !== view;
    });
    $$(".adm-nav-item[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === view;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    pageTitle.textContent = TITLES[view];
    document.title = TITLES[view] + " | ABC School Admin";
    closeSidebar();
    window.scrollTo(0, 0);
    refreshData();
    renderView(view);
    renderBadges();
  }

  function renderView(view) {
    if (view === "dashboard") renderDashboard();
    else if (view === "notices") renderNotices();
    else if (view === "events") renderEvents();
    else if (view === "enquiries") renderEnquiries();
    else if (view === "help") renderHelp();
  }

  function renderBadges() {
    var unread = state.submissions.filter(function (s) { return !s.read; }).length;
    setBadge($("#navEnqBadge"), unread);
    setBadge($("#navNoticesBadge"), state.notices.length);
    setBadge($("#navEventsBadge"), state.events.length);
  }

  function setBadge(el, count) {
    if (!el) return;
    el.textContent = String(count);
    el.hidden = !count;
  }

  /* ---------- Shared renderers ---------- */

  function emptyHTML(iconName, title, text, extraHTML, compact) {
    return '<div class="adm-empty' + (compact ? " adm-empty--compact" : "") + '">' +
      '<span class="adm-empty-icon" aria-hidden="true">' + icon(iconName, 22) + "</span>" +
      "<h3>" + esc(title) + "</h3>" +
      "<p>" + esc(text) + "</p>" +
      (extraHTML ? '<div class="adm-empty-actions">' + extraHTML + "</div>" : "") +
      "</div>";
  }

  function noticeRowHTML(n) {
    return '<div class="adm-row">' +
      '<div class="adm-row-date" aria-hidden="true"><strong>' + esc(dayNum(n.date)) + "</strong><span>" + esc(monthShort(n.date)) + "</span></div>" +
      '<div class="adm-row-main">' +
        '<p class="adm-row-title">' + esc(n.title) + "</p>" +
        '<p class="adm-row-excerpt">' + esc(excerpt(n.body, 150)) + "</p>" +
        '<div class="adm-row-meta">' +
          '<span class="adm-tag">' + esc(n.tag || "General") + "</span>" +
          (n.pinned ? '<span class="adm-pill adm-pill--live">On home page</span>' : "") +
          '<span class="adm-meta-text">Notice date: ' + esc(fmtShort(n.date)) + "</span>" +
        "</div>" +
      "</div>" +
      '<div class="adm-row-actions">' +
        '<button class="adm-btn-xs adm-btn-ghost" type="button" data-action="edit-notice" data-id="' + esc(n.id) + '">' + icon("pencil", 14) + "Edit</button>" +
        '<button class="adm-btn-xs adm-btn-ghost adm-btn-ghost--danger" type="button" data-action="delete-notice" data-id="' + esc(n.id) + '">' + icon("trash", 14) + "Delete</button>" +
      "</div>" +
    "</div>";
  }

  function eventRowHTML(ev) {
    return '<div class="adm-row">' +
      '<div class="adm-row-date adm-row-date--navy" aria-hidden="true"><strong>' + esc(dayNum(ev.date)) + "</strong><span>" + esc(monthShort(ev.date)) + "</span></div>" +
      '<div class="adm-row-main">' +
        '<p class="adm-row-title">' + esc(ev.title) + "</p>" +
        (ev.detail ? '<p class="adm-row-excerpt">' + esc(ev.detail) + "</p>" : "") +
        '<div class="adm-row-meta"><span class="adm-meta-text">Event date: ' + esc(fmtShort(ev.date)) + "</span></div>" +
      "</div>" +
      '<div class="adm-row-actions">' +
        '<button class="adm-btn-xs adm-btn-ghost" type="button" data-action="edit-event" data-id="' + esc(ev.id) + '">' + icon("pencil", 14) + "Edit</button>" +
        '<button class="adm-btn-xs adm-btn-ghost adm-btn-ghost--danger" type="button" data-action="delete-event" data-id="' + esc(ev.id) + '">' + icon("trash", 14) + "Delete</button>" +
      "</div>" +
    "</div>";
  }

  /* ---------- Dashboard ---------- */

  function renderDashboard() {
    var subs = state.submissions;
    var unread = subs.filter(function (s) { return !s.read; }).length;
    setText("#statNewEnq", unread);
    setText("#statTotalEnq", subs.length);
    setText("#statNotices", state.notices.length);
    setText("#statEvents", state.events.length);
    setText("#dashDate", longToday());

    var enqBox = $("#dashEnquiries");
    var recent = sortEnquiries().slice(0, 5);
    if (!recent.length) {
      enqBox.innerHTML = emptyHTML(
        "inbox",
        "No enquiries yet",
        "Enquiries sent through the website forms will appear here. Try the enquiry form on the Admissions page.",
        '<a class="btn btn-sm btn-outline" href="admissions.html#enquiry" target="_blank" rel="noopener">Open enquiry form ' + icon("ext", 14) + "</a>",
        true
      );
    } else {
      enqBox.innerHTML = '<ul class="adm-mini-list">' + recent.map(function (item) {
        var s = item.s;
        var name = enqName(s);
        return '<li><button class="adm-mini-item" type="button" data-action="view-enquiry" data-index="' + item.i + '">' +
          '<span class="adm-mini-avatar" aria-hidden="true">' + esc(initials(name)) + "</span>" +
          '<span class="adm-mini-main"><strong>' + esc(name) + "</strong><span>" + esc(enqType(s)) + " · " + esc(fmtDateTime(s.submittedAt)) + "</span></span>" +
          '<span class="adm-pill adm-pill--' + (s.read ? "read" : "new") + '">' + (s.read ? "Read" : "New") + "</span>" +
        "</button></li>";
      }).join("") + "</ul>";
    }

    var noticeBox = $("#dashNotices");
    var items = sortedNotices().slice(0, 3);
    if (!items.length) {
      noticeBox.innerHTML = emptyHTML(
        "megaphone",
        "No notices yet",
        "Publish your first notice and it will appear on the public Notices page right away.",
        '<button class="btn btn-sm btn-outline" type="button" data-action="add-notice">' + icon("plus", 14) + " Publish a notice</button>",
        true
      );
    } else {
      noticeBox.innerHTML = items.map(noticeRowHTML).join("");
    }
  }

  function setText(sel, value) {
    var el = $(sel);
    if (el) el.textContent = String(value);
  }

  /* ---------- Notices view ---------- */

  function renderNotices() {
    var list = sortedNotices();
    var count = $("#customNoticesCount");
    if (count) count.textContent = list.length + (list.length === 1 ? " notice" : " notices");
    var box = $("#customNotices");
    box.innerHTML = list.length
      ? list.map(noticeRowHTML).join("")
      : emptyHTML(
          "megaphone",
          "No notices published from this panel yet",
          "Publish a notice and it will appear at the top of the public Notices page immediately. Feature it on the home page to add it to the ticker and notice board too.",
          '<button class="btn btn-sm btn-primary" type="button" data-action="add-notice">' + icon("plus", 14) + " Publish your first notice</button>"
        );

    var sampleBox = $("#sampleNotices");
    if (sampleBox && !sampleBox.getAttribute("data-rendered")) {
      sampleBox.innerHTML = SAMPLE_NOTICES.map(function (n) {
        return '<div class="adm-row adm-row--sample">' +
          '<div class="adm-row-date" aria-hidden="true"><strong>' + esc(dayNum(n.date)) + "</strong><span>" + esc(monthShort(n.date)) + "</span></div>" +
          '<div class="adm-row-main"><p class="adm-row-title">' + esc(n.title) + '</p><div class="adm-row-meta"><span class="adm-tag">' + esc(n.tag) + '</span><span class="adm-meta-text">Notice date: ' + esc(fmtShort(n.date)) + "</span></div></div>" +
          '<div class="adm-row-actions"><span class="adm-pill adm-pill--sample">Sample</span></div>' +
        "</div>";
      }).join("");
      sampleBox.setAttribute("data-rendered", "1");
    }
  }

  /* ---------- Events view ---------- */

  function renderEvents() {
    var list = sortedEvents();
    var count = $("#customEventsCount");
    if (count) count.textContent = list.length + (list.length === 1 ? " event" : " events");
    var box = $("#customEvents");
    box.innerHTML = list.length
      ? list.map(eventRowHTML).join("")
      : emptyHTML(
          "calendar",
          "No events added from this panel yet",
          "Add an event and it will appear in Upcoming Events on the home page and the Notices page, with the nearest date first.",
          '<button class="btn btn-sm btn-primary" type="button" data-action="add-event">' + icon("plus", 14) + " Add your first event</button>"
        );

    var sampleBox = $("#sampleEvents");
    if (sampleBox && !sampleBox.getAttribute("data-rendered")) {
      sampleBox.innerHTML = SAMPLE_EVENTS.map(function (ev) {
        return '<div class="adm-row adm-row--sample">' +
          '<div class="adm-row-date adm-row-date--navy" aria-hidden="true"><strong>' + esc(dayNum(ev.date)) + "</strong><span>" + esc(monthShort(ev.date)) + "</span></div>" +
          '<div class="adm-row-main"><p class="adm-row-title">' + esc(ev.title) + "</p>" +
          '<div class="adm-row-meta"><span class="adm-meta-text">' + esc(ev.detail) + " · " + esc(fmtShort(ev.date)) + "</span></div></div>" +
          '<div class="adm-row-actions"><span class="adm-pill adm-pill--sample">Sample</span></div>' +
        "</div>";
      }).join("");
      sampleBox.setAttribute("data-rendered", "1");
    }
  }

  /* ---------- Enquiries view ---------- */

  function renderEnquiries() {
    var subs = state.submissions;
    var counts = { all: subs.length, new: 0, read: 0 };
    subs.forEach(function (s) { if (s.read) counts.read += 1; else counts.new += 1; });

    var tabs = $("#enqTabs");
    tabs.innerHTML = [["all", "All"], ["new", "New"], ["read", "Read"]].map(function (t) {
      var active = state.enqFilter === t[0];
      return '<button class="adm-tab' + (active ? " is-active" : "") + '" type="button" data-action="enq-filter" data-filter="' + t[0] + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        t[1] + " <span>" + counts[t[0]] + "</span></button>";
    }).join("");

    var filtered = sortEnquiries().filter(function (item) {
      if (state.enqFilter === "new") return !item.s.read;
      if (state.enqFilter === "read") return !!item.s.read;
      return true;
    });

    var exportBtn = $("#enqExportBtn");
    var clearBtn = $("#enqClearBtn");
    exportBtn.disabled = !subs.length;
    clearBtn.disabled = !subs.length;

    var tableWrap = $("#enqTableWrap");
    var empty = $("#enqEmpty");
    var body = $("#enqBody");

    if (!filtered.length) {
      tableWrap.hidden = true;
      empty.hidden = false;
      if (!subs.length) {
        empty.innerHTML = emptyHTML(
          "inbox",
          "No enquiries yet",
          "Submit the enquiry form on the Admissions page or the contact form, then come back here — the enquiry will appear in this inbox instantly.",
          '<a class="btn btn-sm btn-primary" href="admissions.html#enquiry" target="_blank" rel="noopener">Open admissions form ' + icon("ext", 14) + "</a>" +
          '<a class="btn btn-sm btn-outline" href="contact.html" target="_blank" rel="noopener">Open contact form ' + icon("ext", 14) + "</a>"
        );
      } else {
        empty.innerHTML = emptyHTML(
          "inbox",
          "No " + (state.enqFilter === "new" ? "new" : "read") + " enquiries",
          "Try another filter to see the rest of your inbox.",
          ""
        );
      }
      body.innerHTML = "";
      return;
    }

    tableWrap.hidden = false;
    empty.hidden = true;
    body.innerHTML = filtered.map(function (item) {
      var s = item.s;
      var d = s.data || {};
      var name = enqName(s);
      var subParts = [];
      if (s.ref) subParts.push(s.ref);
      if (d["class"]) subParts.push(d["class"]);
      if (d.subject) subParts.push(d.subject);
      var phone = d.phone ? String(d.phone) : "";
      var email = d.email ? String(d.email) : "";
      var parts = fmtDateTimeParts(s.submittedAt);
      return "<tr>" +
        '<td><span class="adm-cell-strong">' + esc(name) + '</span><span class="adm-cell-sub">' + esc(enqType(s)) + (subParts.length ? " · " + esc(subParts.join(" · ")) : "") + "</span></td>" +
        '<td><span class="adm-cell-strong adm-cell-strong--normal">' + esc(phone || "—") + "</span>" + (email ? '<span class="adm-cell-sub">' + esc(email) + "</span>" : "") + "</td>" +
        '<td><span class="adm-cell-strong adm-cell-strong--normal">' + esc(parts.date) + "</span>" + (parts.time ? '<span class="adm-cell-sub">' + esc(parts.time) + "</span>" : "") + "</td>" +
        '<td><span class="adm-pill adm-pill--' + (s.read ? "read" : "new") + '">' + (s.read ? "Read" : "New") + "</span></td>" +
        '<td class="adm-cell-action"><button class="adm-btn-xs adm-btn-ghost" type="button" data-action="view-enquiry" data-index="' + item.i + '">' + icon("eye", 14) + "View</button></td>" +
      "</tr>";
    }).join("");
  }

  function prettifyKey(key) {
    var text = String(key).replace(/[-_]+/g, " ").trim();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function buildDetailHTML(data) {
    var keys = Object.keys(data || {});
    var ordered = FIELD_ORDER.filter(function (k) { return keys.indexOf(k) >= 0; }).concat(keys.filter(function (k) {
      return FIELD_ORDER.indexOf(k) < 0;
    }));
    var html = "";
    ordered.forEach(function (k) {
      var raw = data[k];
      if (raw === undefined || raw === null || raw === "") return;
      var val = String(raw);
      var label = FIELD_LABELS[k] || prettifyKey(k);
      if (k === "consent") {
        val = (val === "on" || val === "true" || val === "Yes" || val === "yes") ? "Yes" : val;
      }
      var display;
      if (k === "phone" || k === "email") {
        var href = k === "phone" ? "tel:" + val.replace(/[^0-9+]/g, "") : "mailto:" + encodeURIComponent(val.trim());
        display = '<a href="' + esc(href) + '">' + esc(val) + "</a>";
      } else {
        display = esc(val);
      }
      html += '<div class="adm-detail' + (k === "message" ? " adm-detail--full" : "") + '"><dt>' + esc(label) + "</dt><dd>" + display + "</dd></div>";
    });
    return html || '<div class="adm-detail adm-detail--full"><dt>Details</dt><dd>No message details were saved for this enquiry.</dd></div>';
  }

  function renderEnquiryModal() {
    var s = state.submissions[currentEnquiryIndex];
    if (!s) return;
    var type = enqType(s);
    var status = $("#enqModalStatus");
    $("#enqModalType").textContent = type;
    status.textContent = s.read ? "Read" : "New";
    status.className = "adm-pill adm-pill--" + (s.read ? "read" : "new");
    $("#enqModalTitle").textContent = enqName(s);
    var metaParts = ["Received " + fmtDateTime(s.submittedAt)];
    if (s.ref) metaParts.push("Ref " + s.ref);
    $("#enqModalMeta").textContent = metaParts.join(" · ");
    $("#enqModalFields").innerHTML = buildDetailHTML(s.data);
    $("#enqToggleReadBtn").textContent = s.read ? "Mark as unread" : "Mark as read";
  }

  function openEnquiry(index, trigger) {
    var s = state.submissions[index];
    if (!s) {
      toast("That enquiry is no longer available.", "error");
      return;
    }
    currentEnquiryIndex = index;
    if (!s.read) {
      s.read = true;
      writeList(KEYS.submissions, state.submissions);
    }
    renderEnquiryModal();
    renderBadges();
    if (state.view === "dashboard") renderDashboard();
    else if (state.view === "enquiries") renderEnquiries();
    openModal(enquiryModal, null, trigger);
  }

  $("#enqToggleReadBtn").addEventListener("click", function () {
    var s = state.submissions[currentEnquiryIndex];
    if (!s) return;
    s.read = !s.read;
    writeList(KEYS.submissions, state.submissions);
    renderEnquiryModal();
    renderBadges();
    if (state.view === "dashboard") renderDashboard();
    else if (state.view === "enquiries") renderEnquiries();
    toast(s.read ? "Marked as read." : "Marked as unread.");
  });

  $("#enqDeleteBtn").addEventListener("click", function () {
    var s = state.submissions[currentEnquiryIndex];
    if (!s) return;
    var idx = currentEnquiryIndex;
    askConfirm({
      title: "Delete this enquiry?",
      text: "The enquiry from " + enqName(s) + " will be permanently removed from this browser.",
      ok: "Delete enquiry"
    }, function () {
      state.submissions.splice(idx, 1);
      writeList(KEYS.submissions, state.submissions);
      closeModal(enquiryModal);
      currentEnquiryIndex = -1;
      refreshData();
      renderBadges();
      if (state.view === "dashboard") renderDashboard();
      else if (state.view === "enquiries") renderEnquiries();
      var fallback = $("#enqExportBtn");
      if (state.view === "enquiries" && fallback && !fallback.disabled) fallback.focus();
      else if (pageTitle) { pageTitle.setAttribute("tabindex", "-1"); pageTitle.focus(); }
      toast("Enquiry deleted.");
    });
  });

  $("#enqExportBtn").addEventListener("click", function () {
    if (!state.submissions.length) {
      toast("No enquiries to export.", "error");
      return;
    }
    var cols = [
      ["Reference", function (s) { return s.ref || ""; }],
      ["Type", function (s) { return enqType(s); }],
      ["Status", function (s) { return s.read ? "Read" : "New"; }],
      ["Received", function (s) { return fmtDateTime(s.submittedAt); }],
      ["Name", function (s) { return enqName(s); }],
      ["Student name", function (s) { return (s.data || {})["student-name"] || ""; }],
      ["Class", function (s) { return (s.data || {})["class"] || ""; }],
      ["Phone", function (s) { return (s.data || {}).phone || ""; }],
      ["Email", function (s) { return (s.data || {}).email || ""; }],
      ["Subject", function (s) { return (s.data || {}).subject || ""; }],
      ["Current school", function (s) { return (s.data || {})["current-school"] || ""; }],
      ["Message", function (s) { return (s.data || {}).message || ""; }]
    ];
    function cell(v) {
      var s = String(v == null ? "" : v);
      /* Stop spreadsheet apps from treating user-typed values as formulas */
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var rows = [cols.map(function (c) { return cell(c[0]); }).join(",")];
    sortEnquiries().forEach(function (item) {
      rows.push(cols.map(function (c) { return cell(c[1](item.s)); }).join(","));
    });
    var csv = "\uFEFF" + rows.join("\r\n") + "\r\n";
    try {
      var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "abc-school-enquiries-" + todayISO() + ".csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast("Exported " + state.submissions.length + " enquiries as CSV.");
    } catch (err) {
      toast("Export is not available in this browser.", "error");
    }
  });

  $("#enqClearBtn").addEventListener("click", function () {
    if (!state.submissions.length) return;
    var total = state.submissions.length;
    askConfirm({
      title: "Clear all enquiries?",
      text: "All " + total + " enquiries stored in this browser will be permanently deleted.",
      ok: "Clear all"
    }, function () {
      try { localStorage.removeItem(KEYS.submissions); } catch (err) { /* ignore */ }
      state.submissions = [];
      renderBadges();
      if (state.view === "dashboard") renderDashboard();
      else if (state.view === "enquiries") renderEnquiries();
      toast("All enquiries cleared.");
    });
  });

  /* ---------- Help view ---------- */

  function renderHelp() {
    var box = $("#helpCounts");
    if (!box) return;
    box.innerHTML =
      '<div class="adm-kv-item"><dt>Notices</dt><dd>' + state.notices.length + "</dd></div>" +
      '<div class="adm-kv-item"><dt>Events</dt><dd>' + state.events.length + "</dd></div>" +
      '<div class="adm-kv-item"><dt>Enquiries</dt><dd>' + state.submissions.length + "</dd></div>";
  }

  $("#resetDemoBtn").addEventListener("click", function () {
    askConfirm({
      title: "Reset demo data?",
      text: "Notices, events and enquiries created during the demo will be removed from this browser. The sample content in the template files is not affected.",
      ok: "Reset demo data"
    }, function () {
      [KEYS.notices, KEYS.events, KEYS.submissions].forEach(function (k) {
        try { localStorage.removeItem(k); } catch (err) { /* ignore */ }
      });
      refreshData();
      applyView(state.view);
      toast("Demo data reset.");
    });
  });

  /* ---------- Notice form modal ---------- */

  function markField(input, valid) {
    var field = input.closest(".field");
    if (field) field.classList.toggle("invalid", !valid);
    return valid;
  }

  function openNoticeModal(id) {
    noticeForm.reset();
    $$(".field", noticeForm).forEach(function (f) { f.classList.remove("invalid"); });
    var n = id ? findById(state.notices, id) : null;
    $("#noticeId").value = n ? n.id : "";
    $("#noticeModalTag").textContent = n ? "Edit notice" : "New notice";
    $("#noticeModalTitle").textContent = n ? "Edit notice" : "Publish a notice";
    $("#noticeSubmit").textContent = n ? "Save changes" : "Publish notice";
    $("#noticeTitle").value = n ? n.title : "";
    $("#noticeTag").value = n && ["Admissions", "Examination", "Events", "Holiday", "General", "Sports"].indexOf(n.tag) >= 0 ? n.tag : "General";
    $("#noticeDate").value = n && parseISO(n.date) ? n.date : todayISO();
    $("#noticeBody").value = n ? String(n.body || "") : "";
    $("#noticePinned").checked = n ? !!n.pinned : false;
    openModal(noticeModal, "#noticeTitle");
  }

  noticeForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = $("#noticeId").value;
    var titleInput = $("#noticeTitle");
    var tagInput = $("#noticeTag");
    var dateInput = $("#noticeDate");
    var bodyInput = $("#noticeBody");
    var title = titleInput.value.trim();
    var tag = tagInput.value;
    var date = dateInput.value;
    var body = bodyInput.value.replace(/\r\n/g, "\n").trim();
    var pinned = $("#noticePinned").checked;

    var ok = true;
    ok = markField(titleInput, title.length >= 3) && ok;
    ok = markField(tagInput, !!tag) && ok;
    ok = markField(dateInput, !!parseISO(date)) && ok;
    ok = markField(bodyInput, body.length >= 10) && ok;
    if (!ok) {
      var bad = $(".field.invalid input, .field.invalid select, .field.invalid textarea", noticeForm);
      if (bad) bad.focus();
      return;
    }

    var saved;
    if (id) {
      var existing = findById(state.notices, id);
      if (!existing) {
        toast("That notice no longer exists.", "error");
        closeModal(noticeModal);
        return;
      }
      existing.title = title;
      existing.tag = tag;
      existing.date = date;
      existing.body = body;
      existing.pinned = pinned;
      existing.updatedAt = new Date().toISOString();
      saved = writeList(KEYS.notices, state.notices);
      if (saved) toast("Notice updated — changes are live on the website.");
    } else {
      state.notices.push({
        id: uid("n"),
        title: title,
        tag: tag,
        date: date,
        body: body,
        pinned: pinned,
        createdAt: new Date().toISOString()
      });
      saved = writeList(KEYS.notices, state.notices);
      if (saved) toast(pinned ? "Notice published — live on the Notices and home pages." : "Notice published — live on the Notices page.");
    }

    if (!saved) {
      toast("Could not save — browser storage is unavailable.", "error");
      refreshData();
      return;
    }
    closeModal(noticeModal);
    refreshData();
    renderBadges();
    renderView(state.view);
  });

  /* ---------- Event form modal ---------- */

  function openEventModal(id) {
    eventForm.reset();
    $$(".field", eventForm).forEach(function (f) { f.classList.remove("invalid"); });
    var ev = id ? findById(state.events, id) : null;
    $("#eventId").value = ev ? ev.id : "";
    $("#eventModalTag").textContent = ev ? "Edit event" : "New event";
    $("#eventModalTitle").textContent = ev ? "Edit event" : "Add an event";
    $("#eventSubmit").textContent = ev ? "Save changes" : "Publish event";
    $("#eventTitle").value = ev ? ev.title : "";
    $("#eventDate").value = ev && parseISO(ev.date) ? ev.date : todayISO();
    $("#eventDetail").value = ev ? String(ev.detail || "") : "";
    openModal(eventModal, "#eventTitle");
  }

  eventForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = $("#eventId").value;
    var titleInput = $("#eventTitle");
    var dateInput = $("#eventDate");
    var detailInput = $("#eventDetail");
    var title = titleInput.value.trim();
    var date = dateInput.value;
    var detail = detailInput.value.trim();

    var ok = true;
    ok = markField(titleInput, title.length >= 3) && ok;
    ok = markField(dateInput, !!parseISO(date)) && ok;
    if (!ok) {
      var bad = $(".field.invalid input", eventForm);
      if (bad) bad.focus();
      return;
    }

    var saved;
    if (id) {
      var existing = findById(state.events, id);
      if (!existing) {
        toast("That event no longer exists.", "error");
        closeModal(eventModal);
        return;
      }
      existing.title = title;
      existing.date = date;
      existing.detail = detail;
      existing.updatedAt = new Date().toISOString();
      saved = writeList(KEYS.events, state.events);
      if (saved) toast("Event updated — changes are live on the website.");
    } else {
      state.events.push({
        id: uid("e"),
        title: title,
        date: date,
        detail: detail,
        createdAt: new Date().toISOString()
      });
      saved = writeList(KEYS.events, state.events);
      if (saved) toast("Event published — live in Upcoming Events.");
    }

    if (!saved) {
      toast("Could not save — browser storage is unavailable.", "error");
      refreshData();
      return;
    }
    closeModal(eventModal);
    refreshData();
    renderBadges();
    renderView(state.view);
  });

  /* Clear validation state as the user types */
  [noticeForm, eventForm].forEach(function (form) {
    $$("input, select, textarea", form).forEach(function (input) {
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field) field.classList.remove("invalid");
      });
      input.addEventListener("change", function () {
        var field = input.closest(".field");
        if (field) field.classList.remove("invalid");
      });
    });
  });

  /* ---------- Delete handlers ---------- */

  function confirmDeleteNotice(id) {
    var n = findById(state.notices, id);
    if (!n) return;
    askConfirm({
      title: "Delete this notice?",
      text: "“" + n.title + "” will be removed from the website immediately. This cannot be undone.",
      ok: "Delete notice"
    }, function () {
      state.notices = state.notices.filter(function (x) { return x.id !== id; });
      if (writeList(KEYS.notices, state.notices)) toast("Notice deleted.");
      else toast("Could not save — browser storage is unavailable.", "error");
      refreshData();
      renderBadges();
      renderView(state.view);
    });
  }

  function confirmDeleteEvent(id) {
    var ev = findById(state.events, id);
    if (!ev) return;
    askConfirm({
      title: "Delete this event?",
      text: "“" + ev.title + "” will be removed from Upcoming Events on the website immediately.",
      ok: "Delete event"
    }, function () {
      state.events = state.events.filter(function (x) { return x.id !== id; });
      if (writeList(KEYS.events, state.events)) toast("Event deleted.");
      else toast("Could not save — browser storage is unavailable.", "error");
      refreshData();
      renderBadges();
      renderView(state.view);
    });
  }

  /* ---------- Delegated actions ---------- */

  content.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    if (action === "add-notice") openNoticeModal(null);
    else if (action === "edit-notice") openNoticeModal(btn.getAttribute("data-id"));
    else if (action === "delete-notice") confirmDeleteNotice(btn.getAttribute("data-id"));
    else if (action === "add-event") openEventModal(null);
    else if (action === "edit-event") openEventModal(btn.getAttribute("data-id"));
    else if (action === "delete-event") confirmDeleteEvent(btn.getAttribute("data-id"));
    else if (action === "view-enquiry") openEnquiry(parseInt(btn.getAttribute("data-index"), 10), btn);
    else if (action === "enq-filter") {
      state.enqFilter = btn.getAttribute("data-filter");
      renderEnquiries();
    } else if (action === "goto") {
      navigate(btn.getAttribute("data-view"));
    }
  });

  /* ---------- Stay in sync with other tabs / the public forms ---------- */

  window.addEventListener("storage", function (e) {
    if (appShell.hidden) return;
    if (e.key && [KEYS.notices, KEYS.events, KEYS.submissions].indexOf(e.key) < 0) return;
    refreshData();
    renderBadges();
    renderView(state.view);
  });

  window.addEventListener("focus", function () {
    if (appShell.hidden) return;
    refreshData();
    renderBadges();
    renderView(state.view);
  });

  /* ---------- Init ---------- */

  refreshData();
  if (readSession()) {
    var initialView = viewFromHash() || "dashboard";
    try { history.replaceState(null, "", location.pathname + location.search + "#" + initialView); } catch (err) { /* ignore */ }
    showApp();
  } else {
    showLogin();
  }
})();
