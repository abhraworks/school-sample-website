/* ==========================================================================
   ABC School — Admin content bridge (demo)
   Reads notices & events published from the admin panel (saved in this
   browser's localStorage) and adds them to the public pages:
     • notices.html — top of the Notice Board, "Updated" chip, Upcoming Events
     • index.html   — home page ticker, notice board and Upcoming Events
   Loaded BEFORE main.js so the notice modal, ticker and reveal scripts pick
   the added items up automatically.

   To go live, replace readList() with a fetch() from your backend or CMS.
   ========================================================================== */

(function () {
  "use strict";

  var NOTICES_KEY = "abc_admin_notices";
  var EVENTS_KEY = "abc_admin_events";
  var MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var noticeHook = document.querySelector("[data-notice-list], [data-home-notices], [data-ticker]");
  var eventHook = document.querySelector("[data-event-list], [data-home-events]");
  if (!noticeHook && !eventHook) return;

  function readList(key) {
    try {
      var raw = localStorage.getItem(key);
      var value = raw ? JSON.parse(raw) : [];
      return Array.isArray(value) ? value : [];
    } catch (err) {
      return [];
    }
  }

  function parseISO(iso) {
    if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    var p = iso.split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return isNaN(d.getTime()) ? null : d;
  }

  /* Parse the human-readable dates used in static notices ("15 December 2026") */
  function parseLongDate(text) {
    if (!text) return null;
    var parts = String(text).trim().split(/\s+/);
    if (parts.length !== 3) return null;
    var day = parseInt(parts[0], 10);
    var month = MONTHS_LONG.indexOf(parts[1]);
    var year = parseInt(parts[2], 10);
    if (isNaN(day) || month < 0 || isNaN(year)) return null;
    var d = new Date(year, month, day);
    return isNaN(d.getTime()) ? null : d;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  var notices = readList(NOTICES_KEY).filter(function (n) {
    return n && typeof n === "object" && n.title && parseISO(n.date);
  }).sort(function (a, b) {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
  });

  var events = readList(EVENTS_KEY).filter(function (ev) {
    return ev && typeof ev === "object" && ev.title && parseISO(ev.date);
  }).sort(function (a, b) {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
  });

  /* ---------- Notices page: top of the Notice Board ---------- */
  var noticeList = document.querySelector("[data-notice-list]");
  if (noticeList && notices.length) {
    var listFrag = document.createDocumentFragment();
    notices.forEach(function (n) {
      var d = parseISO(n.date);
      var li = el("li", "notice-item");

      var date = el("div", "notice-date");
      date.appendChild(el("strong", null, String(d.getDate())));
      date.appendChild(el("span", null, MONTHS_SHORT[d.getMonth()]));

      var body = el("div", "notice-body");
      body.appendChild(el("span", "notice-tag", n.tag || "Notice"));

      var btn = el("button", "notice-title", n.title);
      btn.type = "button";
      btn.setAttribute("data-notice", "");
      btn.setAttribute("data-notice-tag", n.tag || "Notice");
      btn.setAttribute("data-notice-title", n.title);
      btn.setAttribute("data-notice-date", d.getDate() + " " + MONTHS_LONG[d.getMonth()] + " " + d.getFullYear());
      btn.setAttribute("data-notice-body", String(n.body || ""));
      body.appendChild(btn);

      li.appendChild(date);
      li.appendChild(body);
      listFrag.appendChild(li);
    });
    noticeList.insertBefore(listFrag, noticeList.firstChild);
  }

  /* ---------- Notices page: "Updated" chip ---------- */
  var chip = document.querySelector("[data-notices-updated]");
  if (chip) {
    var latest = null;
    notices.forEach(function (n) {
      var d = parseISO(n.date);
      if (d && (!latest || d > latest)) latest = d;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-notice-list] [data-notice]"), function (b) {
      var d = parseLongDate(b.getAttribute("data-notice-date"));
      if (d && (!latest || d > latest)) latest = d;
    });
    if (latest) {
      chip.textContent = "Updated " + latest.getDate() + " " + MONTHS_SHORT[latest.getMonth()] + " " + latest.getFullYear();
    }
  }

  /* ---------- Home page: ticker + notice board (featured notices only) ---------- */
  var pinned = notices.filter(function (n) { return !!n.pinned; });

  var tickerView = document.querySelector("[data-ticker]");
  if (tickerView && pinned.length) {
    var tickerFrag = document.createDocumentFragment();
    pinned.forEach(function (n) {
      var item = el("div", "ticker-item");
      var span = el("span");
      span.appendChild(el("strong", null, (n.tag || "Notice") + ":"));
      span.appendChild(document.createTextNode(" " + n.title));
      item.appendChild(span);
      tickerFrag.appendChild(item);
    });
    tickerView.insertBefore(tickerFrag, tickerView.firstChild);
  }

  var homeList = document.querySelector("[data-home-notices]");
  if (homeList && pinned.length) {
    var homeFrag = document.createDocumentFragment();
    pinned.slice(0, 4).forEach(function (n) {
      var d = parseISO(n.date);
      var li = el("li", "notice-item");

      var date = el("div", "notice-date");
      date.appendChild(el("strong", null, String(d.getDate())));
      date.appendChild(el("span", null, MONTHS_SHORT[d.getMonth()]));

      var body = el("div", "notice-body");
      body.appendChild(el("span", "notice-tag", n.tag || "Notice"));
      var a = el("a", "notice-title", n.title);
      a.href = "notices.html";
      body.appendChild(a);

      li.appendChild(date);
      li.appendChild(body);
      homeFrag.appendChild(li);
    });
    homeList.insertBefore(homeFrag, homeList.firstChild);
  }

  /* ---------- Upcoming Events (home page + notices page) ---------- */
  function buildEventItem(ev) {
    var d = parseISO(ev.date);
    var li = el("li", "event-item");
    li.setAttribute("data-event-date", ev.date);

    var date = el("div", "event-date");
    date.appendChild(el("strong", null, String(d.getDate())));
    date.appendChild(el("span", null, MONTHS_SHORT[d.getMonth()]));

    var info = el("div", "event-info");
    info.appendChild(el("strong", null, ev.title));
    if (ev.detail) info.appendChild(el("span", null, ev.detail));

    li.appendChild(date);
    li.appendChild(info);
    return li;
  }

  function addEvents(list) {
    if (!list || !events.length) return;
    var existing = Array.prototype.slice.call(list.querySelectorAll(".event-item"));
    var canMerge = existing.every(function (li) {
      return !!parseISO(li.getAttribute("data-event-date"));
    });

    if (!canMerge) {
      // Static items without dates: simply show the new events first
      var frag = document.createDocumentFragment();
      events.forEach(function (ev) { frag.appendChild(buildEventItem(ev)); });
      list.insertBefore(frag, list.firstChild);
      return;
    }

    // Merge custom events with the static list and keep everything sorted by date (nearest first)
    var entries = [];
    existing.forEach(function (li, i) {
      entries.push({ date: li.getAttribute("data-event-date"), seq: i, node: li });
    });
    events.forEach(function (ev, i) {
      entries.push({ date: ev.date, seq: 100000 + i, node: buildEventItem(ev) });
    });
    entries.sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return a.seq - b.seq;
    });

    var merged = document.createDocumentFragment();
    entries.forEach(function (entry) { merged.appendChild(entry.node); });
    while (list.firstChild) list.removeChild(list.firstChild);
    list.appendChild(merged);
  }

  addEvents(document.querySelector("[data-event-list]"));
  addEvents(document.querySelector("[data-home-events]"));
})();
