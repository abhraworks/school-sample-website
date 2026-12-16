# ABC School — School Website Template (Demo)

A complete, premium-looking multi-page website template for **any Indian school** — CBSE, ICSE/CISCE or State Board, in any city or town. Built as a **static site** (HTML + CSS + vanilla JavaScript, zero dependencies, no build step) and designed as a client-ready demonstration piece: open it in a browser and every page, animation, form and modal works straight away. A built-in **demo admin panel** (`admin.html`) lets the school publish notices and events and read website enquiries — all in the browser, no server required (see [Admin panel (demo)](#admin-panel-demo)).

> **Generic sample, not a real school:** "ABC School" is a fictional placeholder brand. Anything shown in square brackets — `[Board]`, `[Your City]`, `[Principal's Name]`, `[Year]` and so on — is a field for you to fill in. Names, numbers, fees, dates, results and affiliations are illustrative sample data (see [Demo data disclaimer](#demo-data-disclaimer)). A slim, dismissible "Sample website" notice sits above the header on every page (see [Removing the demo notice](#7-remove-the-demo-notice-banner--demo-notes-before-going-live)). Photos are free-licence stand-ins from Wikimedia Commons (see `IMAGE-CREDITS.md`).

---

## Quick start

**Just show it:** double-click `index.html`. Everything works offline except Google Fonts and the embedded Google Map (the site falls back to system fonts gracefully without internet).

**Try the admin panel:** open `admin.html` (or click **Admin** in the footer of any page) and sign in with username `admin` and password `abc@2026`. It is a front-end demo that stores its data in this browser only — read [Admin panel (demo)](#admin-panel-demo) before showing it to a client.

**Serve it locally (recommended for testing forms / storage):**

```powershell
# from the abc-school folder
npx serve .
# or, if you have Python:
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port shown).

**Deploy it (free, no server needed):**

| Host | How |
| --- | --- |
| **Netlify Drop** | Go to app.netlify.com/drop and drag the whole `abc-school` folder in. Live in seconds. |
| **Vercel** | `vercel` CLI or import the folder as a static project (no framework preset). |
| **GitHub Pages** | Push the folder to a repo and enable Pages on the `main` branch root. |
| **Any cPanel / shared hosting** | Upload the contents of the folder to `public_html` via FTP or File Manager. |

No database, no PHP, no build tools required. For a real school, add a custom domain (e.g. `www.yourschool.in`) and free SSL from the host.

---

## What's inside

| Page | File | Highlights |
| --- | --- | --- |
| **Home** | `index.html` | Full-bleed hero with animated facts, live notice ticker, welcome collage, four "why us" pillars, animated stats band, stage cards, facility cards, testimonial slider, notices + events, CTA band |
| **About** | `about.html` | Story, vision & mission, five values, Principal's message (with illustrated portrait card), school at a glance table, Chairman's quote, affiliations |
| **Academics** | `academics.html` | Teaching approach, five stage-wise sections (Pre-Primary to Senior Secondary) with subjects and streams, board results 2026, academic calendar, 22 clubs, student support |
| **Admissions** | `admissions.html` | Five-step process, eligibility/age table, documents checklist, indicative fee table, important dates, **working enquiry form with reference number**, 8-question FAQ accordion |
| **Facilities** | `facilities.html` | Campus in numbers, four feature sections (Smart Classrooms, Labs, Library, Sports), six facility cards, care & safety tiles, CTA band |
| **Gallery** | `gallery.html` | 17 photos, category filter buttons, **lightbox** with prev/next, captions, counter, keyboard support (Esc / arrow keys) |
| **Notices** | `notices.html` | 10 notices that **open in a modal** when clicked, circulars table, upcoming events sidebar, key dates table |
| **Contact** | `contact.html` | Contact cards, **working contact form**, embedded Google Map (placeholder), getting-here info, department contacts table, support & safety tiles |
| **Disclosures** | `disclosures.html` | Mandatory public disclosure layout (board-neutral, modelled on the CBSE/ICSE public disclosure pattern): general information, documents, academic information, staff & infrastructure, fee structure, committees & grievance process, privacy note |
| **Admin (demo)** | `admin.html` | Demo sign-in, dashboard with live counts, notices & events manager (publishes to the public pages), enquiries inbox with read/unread and CSV export, help & go-live notes, reset demo data |

Extras in the folder:

- `assets/css/style.css` — the complete design system (one file, CSS custom properties at the top)
- `assets/css/admin.css` — admin-panel-only styles (reuses the same design tokens and components)
- `assets/js/main.js` — all public-site interactions (one file, commented)
- `assets/js/admin.js` — admin panel logic: demo sign-in, hash routing, notice/event CRUD, enquiries inbox, CSV export
- `assets/js/content.js` — small bridge loaded on public pages that displays notices & events published from the admin panel
- `assets/img/` — 17 optimised photos + an original illustrated portrait card (`principal.svg`)
- `robots.txt`, `sitemap.xml` — ready for search engines once you set the real domain (`admin.html` is deliberately excluded from both)
- `IMAGE-CREDITS.md` — author, licence and source for every photograph, plus image replacement sizes
- `README.md` — this file

---

## Feature highlights (what to show the client)

**Looks premium**
- Ink Navy / Antique Gold / warm cream palette with Playfair Display + Inter typography
- Custom SVG crest, consistent icons, layered hero with glass-like facts bar
- Scroll-reveal animations, animated counters, hover states, polished cards and tables
- Every page has a distinct hero image, breadcrumb and consistent header/footer

**Works like a real school site**
- **Admission enquiry form** — validates name, student's name, 10-digit Indian mobile, email, class and consent; shows a success panel with a generated reference number like `ABC-2026-4821`. Demo submissions are saved in the browser (`localStorage`, key `abc_demo_submissions`) so the flow can be shown without a backend.
- **Contact form** — same validation and success experience.
- **Notice modal** — every notice title and "View circular" button opens a readable pop-up with tag, title, date and full text.
- **Gallery lightbox + filters** — filter by Campus / Academics / Sports & Wellness / Arts & Culture; open any photo for a larger view with next/previous and keyboard controls.
- **FAQ accordion, testimonial slider, notice ticker, mobile slide-down menu, sticky header, WhatsApp float, back-to-top button** — all built with vanilla JS, no libraries.
- **Footer newsletter form** (demo) and current year updated automatically.

**Admin panel (demo)**
- **Sign in** at `admin.html` with username `admin` / password `abc@2026` (shown on the login card with a "Fill demo login" button; session kept in `sessionStorage`, sign out from the sidebar).
- **Dashboard** — greeting, today's date, live counts for new/total enquiries and published notices/events, recent enquiries, your notices and quick actions.
- **Notices** — publish, edit and delete notices (title, category, date, full text with paragraphs, optional "Feature on the home page"). Custom notices appear at the top of the public Notices page immediately and open in the same notice modal; tick the home-page option to also add one to the home page ticker and notice board. The ten template notices are shown alongside as read-only *Sample* rows.
- **Events** — add, edit and delete upcoming events; they merge into the home page and Notices page event lists in date order (nearest first). Five sample events are shown read-only for reference.
- **Enquiries inbox** — submissions from the demo Admissions and Contact forms land here with type, reference number, contact details and received time. Filter by All / New / Read; opening an enquiry marks it read (toggle read/unread, delete); **Export CSV** downloads `abc-school-enquiries-YYYY-MM-DD.csv` (UTF-8 with BOM, properly quoted, formula-injection guarded); **Clear all** empties the inbox.
- **Help & go-live** — plain-English notes on what is demo-only, storage keys, how to connect a real backend, and a **Reset demo data** button that clears admin notices, events and enquiries.
- Honest demo cues: a "Demo admin panel" bar above the panel, a "Demo mode" chip in the top bar, `noindex, nofollow` meta, `Disallow: /admin.html` in `robots.txt`, and no admin link in the sitemap.

**Built for demos — and easy to switch live**
- A slim, dismissible **"Sample website" notice bar** on every page (remembered in `localStorage` under `abc_demo_banner_dismissed`) keeps the demo honest without spoiling the design.
- Demo forms clearly state that submissions stay in this browser and are not transmitted.
- Sample-data notes sit next to figures that vary by school (fees, results, dates, staff, contact details).

**Trust & compliance**
- A dedicated **Mandatory Public Disclosures** page in the pattern Indian schools are expected to publish (general information, affiliation documents, academic details, staff & infrastructure, fees, committees, grievance redressal, privacy note), written board-neutrally so it suits CBSE, ICSE or State Board schools.
- Demonstrable accessibility basics: skip link, semantic landmarks, labelled form fields with inline error messages, visible focus outlines, alt text on every image, `prefers-reduced-motion` respected, ARIA attributes on menus/dialogs.
- SEO basics on every page: unique title and meta description, canonical URL, Open Graph + Twitter tags, descriptive headings, SVG favicon, `robots.txt` and `sitemap.xml`.

---

## Project structure

```
abc-school/
├── index.html
├── about.html
├── academics.html
├── admissions.html
├── facilities.html
├── gallery.html
├── notices.html
├── contact.html
├── disclosures.html
├── admin.html             # demo admin panel (noindex, linked from footer "Admin")
├── robots.txt             # search-engine crawl rules (disallows /admin.html)
├── sitemap.xml            # all 9 public pages, for Google Search Console
├── README.md
├── IMAGE-CREDITS.md
└── assets/
    ├── css/
    │   ├── style.css      # design system + responsive styles
    │   └── admin.css      # admin-panel-only styles
    ├── js/
    │   ├── main.js        # all public-site interactions
    │   ├── content.js     # shows admin-published notices & events on public pages
    │   └── admin.js       # demo admin panel logic
    └── img/               # 17 .jpg photos + principal.svg
```

Shared header, mobile nav, demo notice bar, footer and floating buttons are copied into each public HTML file (static site — no includes). If you edit one, edit them all, or do a search-and-replace across the 9 public `*.html` files. `admin.html` is a separate single-page app with its own minimal shell and demo bar.

---

## Making it yours

### 1. Brand colours and fonts

Open `assets/css/style.css` and edit the variables at the top:

```css
:root {
  --ink: #0e2439;        /* primary navy */
  --gold: #c19a3f;       /* accent gold */
  --gold-deep: #7d5e1c;  /* darker gold for text on cream (WCAG AA contrast) */
  --cream: #fbf7ef;      /* page background */
  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Inter", system-ui, sans-serif;
}
```

Changing these five values re-themes the entire site. To use different Google Fonts, update the `<link href="https://fonts.googleapis.com/css2?...">` tag in each page's `<head>` as well.

### 2. Fill in the placeholders

Everything school-specific is written as a placeholder or as clearly fictional sample data, so you can adapt the template to any school in under an hour.

**A. Bracketed placeholders** — search for `[` in `*.html` (VS Code: `Ctrl+Shift+F`, regex `\[[^\]]+\]`) and in `assets/img/principal.svg` (the `[Principal's Name]` caption), then replace:

| Placeholder | Replace with | Example |
| --- | --- | --- |
| `[Board]` | School's board / affiliation | `CBSE`, `ICSE (CISCE)`, `Maharashtra State Board` |
| `[Affiliation No.]` | Board affiliation / recognition number | `2730123` (CBSE) or the State Board recognition number |
| `[School Code]` | Board school code (if the board uses one) | `12345` — delete the label on other boards if not applicable |
| `[Affiliation Status]` | e.g. `Provisional`, `Permanent`, `Recognised` | `Provisional` |
| `[Date]` | Validity dates of certificates / affiliation | `31 March 2028` |
| `[Year]` | Year the school was founded | `1998` |
| `[Trust Name]` | Trust / society / management name | `Sunrise Education Society` |
| `[Registration No.]` | Trust / society registration number | `S/4127/1998` |
| `[Issuing Authority]` | Authority that issued NOC / RTE recognition | `Directorate of Education, [State]` |
| `[Principal's Name]` | Principal's full name | `Dr. Anjali Menon` |
| `[Qualifications]` | Principal's qualifications | `M.A., M.Ed., Ph.D. (Education)` |
| `[Chairman's Name]` | Chairman / Trustee's name | `Mr. S. Krishnan` |
| `[Your City]` | City or town | `Jaipur` |
| `[State]` | State | `Rajasthan` |
| `[PIN]` | PIN code | `302001` |
| `[Locality]` | Area / neighbourhood | `Vaishali Nagar` |
| `[Nearest Metro Station]` | Metro / rail station near the school (contact page) | `Mansarovar` — or reword for towns without a metro |
| `[Locality / Bus Stop]` | Nearest bus stop / landmark (contact page) | `Vaishali Circle` |

`Plot 12, School Road` is also a placeholder street line — replace it with the real street address (it appears as one-line and `<br>` versions across the pages).

**B. Sample identity & contact details** — do a project-wide find-and-replace (VS Code: `Ctrl+Shift+H`, restrict to `*.html`, then repeat for `robots.txt` and `sitemap.xml`):

| Find | Replace with |
| --- | --- |
| `ABC School` | Real school name |
| `ABC` (in logo `<text>ABC</text>`, the favicon, `principal.svg`, form `data-ref-prefix`, demo reference `ABC-2026-0000`) | Real initials or short name |
| `Affiliated to [Board]` | e.g. `Affiliated to CBSE` (or `ICSE`, `State Board`) once `[Board]` itself is filled in |
| `+91 00000 00000` (also `+91 00000 00001`, `+91 00000 00002`) | Real phone numbers — front office, admissions, transport |
| `910000000000` (inside `wa.me` and `tel:` links; also `910000000001`, `910000000002`) | Numbers in country-code format, no `+` or spaces |
| `info@abcschool.example`, `admissions@…`, `accounts@…`, `transport@…`, `wellbeing@…`, `grievance@…`, `icc@…`, `childsafety@…`, `smc@…`, `pta@…`, `helpdesk@…`, `sports@…` | Real email addresses on the school's domain |
| `www.abcschool.example` | Real website — also update the canonical / `og:url` / `og:image` / `twitter:image` links in every `<head>`, plus `robots.txt` and `sitemap.xml` |
| `abc_demo_submissions`, `abc_demo_banner_dismissed`, `abc_admin_notices`, `abc_admin_events`, `abc_admin_session` | Optional: your own storage key names in `assets/js/main.js`, `admin.js`, `content.js` and `disclosures.html` |

**C. Admin panel (demo)** — `admin.html` and `assets/js/admin.js` also carry the demo brand (`ABC School`), the demo credentials `admin` / `abc@2026` and the sample notices & events listed in the panel. Replace the brand with the rest of the site; do **not** treat the demo login as real security — see [Admin panel (demo)](#admin-panel-demo).

**Principal photo:** `about.html` currently shows `assets/img/principal.svg` (an illustrated portrait card with the initials "ABC" and the caption `[Principal's Name]`). When the school provides a real photograph, save it as `assets/img/principal.jpg` (portrait crop, about 3:3.6, e.g. 600×720 px), change the `src` in `about.html`, and update the `alt` text.

### 3. Tune the content to the school's board

The template is written board-neutrally so the same demo fits CBSE, CISCE (ICSE / ISC) and State Board schools. After setting `[Board]`, review the few places where board wording matters:

- **Academics (`academics.html`)**
  - Senior Secondary streams are currently Science (with the `Informatics Practices` chip), Commerce and Humanities — keep, rename or remove streams to match what the school actually offers.
  - Subject chips use neutral labels (`Second Language`, `Third Language`). Swap in the real languages, e.g. `Hindi / Sanskrit`, `Hindi / Regional Language`, `French`, or the State board's language pattern.
  - Stage names (`Pre-Primary`, `Primary`, `Middle School`, `Secondary`, `Senior Secondary`) and `Classes X and XII` work for most boards; adjust if the school uses different labels (e.g. `Std X` / `Std XII`).
  - The results section is titled "Board Results 2026" with sample figures — replace with real board results or remove the section for a new school.
- **Admissions (`admissions.html`)**
  - Eligibility table, documents checklist and FAQ mention "board registration details", "Class X marksheet" and "board results" — fine for most boards; add board-specific documents if needed (e.g. CISCE transfer certificate, State Board migration certificate).
  - Class range is Nursery to Class XII, Class XI streams Science / Commerce / Humanities, and admission opens for 2027–28 — edit per school.
- **About (`about.html`)**
  - "At a glance" table: Board, Affiliation No. / School Code, streams, houses (`Prithvi · Jal · Agni · Vayu` — or the school's own house names), transport, medium of instruction.
  - Affiliations strip: `[Board] Affiliation`, "British Council ISA" (International School Award), "ISO 21001:2018" and `[Trust Name]`. Keep only the recognitions the school actually holds.
- **Disclosures (`disclosures.html`)**
  - Section A rows 1–19 and Section B documents follow the standard public-disclosure pattern. School Code / Board Affiliation Certificate are phrased board-neutrally; on boards that do not use a school code, replace those rows with the board's recognition certificate wording.
  - Section C curriculum, subjects and assessment, Section E fee structure, Section D staff & infrastructure, Section F committees (SMC, PTA, Grievance, ICC POSH, Child Protection & POCSO, Anti-Bullying, Transport Safety) and Section G privacy note — all sample content to be verified with the school.
- **Home (`index.html`)**
  - JSON-LD block in `<head>` (school name, description, phone, email, address) — update alongside the visible details so Google sees the real data.
  - Hero kicker `Affiliated to [Board] · Est. [Year] · [Your City]`, hero facts and stats (`15:1` student–teacher ratio, 1,800+ students, 120+ faculty, 4.5-acre campus) — all sample figures.

### 4. Replace the photos

Keep the same filenames and overwrite the files in `assets/img/` (see the size guide at the bottom of `IMAGE-CREDITS.md`). Once real school photos are in, update or remove `IMAGE-CREDITS.md`. The demo photos must not be presented as the real school's campus.

### 5. Notices (modal system)

Notices on `notices.html` (and the circulars table) are `<button>` elements carrying four data attributes. To add one, copy a block and edit:

```html
<li class="notice-item">
  <div class="notice-date"><strong>20</strong><span>Jan</span></div>
  <div class="notice-body">
    <span class="notice-tag">Events</span>
    <button class="notice-title" type="button"
      data-notice
      data-notice-tag="Events"
      data-notice-title="Title shown in the pop-up"
      data-notice-date="20 January 2027"
      data-notice-body="First paragraph.&#10;&#10;Second paragraph.">Short title shown on the page</button>
  </div>
</li>
```

`&#10;&#10;` is how you separate paragraphs inside the attribute. The home page's notice list links to `notices.html`; update those four titles there too when you want them current.

### 6. Gallery, WhatsApp and the map

- **Gallery:** each photo is a button inside `<div class="gallery-grid" data-gallery>`:

  ```html
  <button class="gallery-item" type="button" data-category="sports">
    <img src="assets/img/your-photo.jpg" alt="Description used as the lightbox caption" loading="lazy">
    <span class="gallery-cap">Short caption on hover</span>
  </button>
  ```

  `data-category` must match one of the filter buttons' `data-filter` values (`campus`, `academics`, `sports`, `culture`). Add `.wide` or `.tall` to a button to make it span two columns or two rows.

- **WhatsApp:** all floating and inline WhatsApp links use `https://wa.me/910000000000?text=...` (with `910000000001` / `910000000002` on the contact page). Replace the number part in each link (and update the pre-filled message if you like).
- **Map:** in `contact.html`, the map iframe currently shows a generic map of India as a placeholder. Replace the `<iframe src="https://www.google.com/maps?q=India&output=embed">` with the embed URL from Google Maps → Share → Embed a map for the real address, and update the `title` attribute and the "Get directions" link.

### 7. Remove the demo notice banner & demo notes before going live

When the site is ready for a real school, remove the demo cues:

1. **Banner HTML** — in every one of the 9 HTML files, delete the block between `<!-- ===== Demo notice ===== -->` and the closing `</div>` of `<div class="demo-banner" id="demoBanner">…</div>` (7 lines, just above `<div class="topbar">`).
2. **Banner JavaScript** — in `assets/js/main.js`, delete the block under `/* ---------- Demo notice bar ---------- */` (it removes the banner and remembers the choice under `abc_demo_banner_dismissed`).
3. **Banner CSS (optional)** — in `assets/css/style.css`, delete the `/* ---------- Demo notice bar ---------- */` section.
4. **Form notes** — in `admissions.html` and `contact.html`, replace the *"Demo form: submissions are saved only in this browser…"* paragraph with a real response-time / privacy line (e.g. *"We respond within 24 working hours. Your details are never shared with third parties."*).
5. **Disclosures** — on `disclosures.html`, delete the "Demonstration content notice" card at the bottom and rewrite the "Note about this demonstration website" block under Section G into the school's real privacy policy.
6. **Sample-data notes** — remove the "illustrative sample data / demonstration website" notes once the figures beside them are replaced with verified school data (academics results, admissions fees & dates, notices key dates, disclosures staff & fees, contact department details).
7. **Metadata** — update `<title>` / meta descriptions / Open Graph / Twitter tags and the JSON-LD block on `index.html` if you want to drop the sample wording; the pages currently read naturally for a real school once the placeholders are replaced.
8. **Admin demo cues** — in `admin.html`, delete the `<div class="adm-demobar">…</div>` block (the "Demo admin panel" bar) and the "Demo mode" chip in the top bar; in `assets/js/admin.js`, replace the demo credentials with real server-side authentication and swap the browser-storage helpers for your backend (see [Admin panel (demo)](#admin-panel-demo)). Keep the `noindex, nofollow` meta tag and the `Disallow: /admin.html` rule in `robots.txt`.

**Also remove these when connecting the forms to a real inbox (see next section):** the demo-mode `setTimeout` block in `main.js` and the demo labels that mention `abc_demo_submissions` in `disclosures.html`.

---

## Admin panel (demo)

**Open it:** `admin.html` in the site root, or click **Admin** in the footer of any public page. The panel is deliberately kept out of search engines: `admin.html` carries `<meta name="robots" content="noindex, nofollow">`, `robots.txt` contains `Disallow: /admin.html`, and the URL is not listed in `sitemap.xml`.

**Demo login:** username `admin`, password `abc@2026`. Both are shown on the sign-in card and the **Fill demo login** button fills them for you. Signing in writes a small session object to `sessionStorage` (`abc_admin_session`), so closing the tab signs you out; the sidebar also has a sign-out button.

### What you can do

| Section | What it does |
| --- | --- |
| **Dashboard** (`#dashboard`) | Live counts for new enquiries, total enquiries, published notices and upcoming events; recent enquiries; your notices; quick actions. |
| **Notices** (`#notices`) | Publish, edit and delete notices: title, category (Admissions, Examination, Events, Holiday, General, Sports), notice date, full text (blank line between paragraphs) and "Feature on the home page (ticker and notice board)". Custom notices appear at the **top of the Notices page** immediately, sorted by notice date (newest first), and open in the site's notice modal. Only notices with the home-page option ticked are also added to the home page ticker and notice board. The 10 template notices are listed below as read-only *Sample* rows. |
| **Events** (`#events`) | Add, edit and delete events (name, date, optional time/venue). Events are merged with the static Upcoming Events lists on `index.html` and `notices.html` and sorted by date, nearest first. The 5 template events are listed read-only as *Sample* rows. |
| **Enquiries** (`#enquiries`) | Every submission from the demo Admissions and Contact forms, newest first, with type, reference number, contact details and received time. Tabs filter All / New / Read; opening an enquiry marks it read; the detail dialog can mark read/unread or delete it. **Export CSV** downloads `abc-school-enquiries-YYYY-MM-DD.csv` (UTF-8 with BOM, quoted fields; values starting with `=`, `+`, `-` or `@` get a leading apostrophe so spreadsheets cannot run them as formulas); **Clear all** empties the inbox after a confirmation. The inbox refreshes when the tab regains focus, so submitting a form in another tab and coming back is enough. |
| **Help & go-live** (`#help`) | Summary of what is demo-only, the storage keys, go-live options and **Reset demo data** (clears notices, events and enquiries created in this browser; the template HTML files are untouched). |

### How the panel connects to the public pages

- `assets/js/content.js` is loaded **before** `main.js` on every public page. It reads `abc_admin_notices` and `abc_admin_events` from `localStorage` and adds the items to these hooks when present:
  - home page — `data-ticker` (notice ticker), `data-home-notices` (notice board), `data-home-events` (Upcoming Events)
  - Notices page — `data-notice-list` (notice board), `data-notices-updated` (the "Updated …" chip, recalculated from the newest notice date), `data-event-list` (Upcoming Events)
- Because it runs before `main.js`, the existing ticker, notice modal and scroll-reveal scripts pick the added items up automatically.
- Static event items carry `data-event-date="YYYY-MM-DD"` so custom events can be merged in date order. Notices need `pinned: true` to appear on the home page.
- Custom content is inserted with DOM APIs (`textContent` / `setAttribute`), so angle brackets, quotes or `<script>` text typed into the admin panel are displayed as plain text and never executed.
- Both public forms now store a `form` label (`Admission enquiry` / `Contact message` — the `data-form-name` attribute on the `<form>`) and the Contact form stores a `MSG-YYYY-NNNN` reference internally (not shown on the public page) so every inbox row has a reference.

### Demo storage keys

| Key | Storage | Shape |
| --- | --- | --- |
| `abc_admin_session` | `sessionStorage` | `{ user: "admin", at: "<ISO timestamp>" }` — cleared on sign-out or when the tab closes |
| `abc_admin_notices` | `localStorage` | `[{ id, tag, title, date: "YYYY-MM-DD", body, pinned, createdAt, updatedAt? }]` |
| `abc_admin_events` | `localStorage` | `[{ id, title, date: "YYYY-MM-DD", detail, createdAt, updatedAt? }]` |
| `abc_demo_submissions` | `localStorage` | `[{ ref, form, data: { …form fields }, submittedAt, read? }]` — shared with the public demo forms |

### Demo limitations (be honest with the client)

- **This is a front-end demo, not real security.** The demo username and password sit in plain text in `assets/js/admin.js`; anyone can read them or open `admin.html` directly. Never use this login on a live school website.
- **Data stays in one browser.** Notices, events and enquiries are saved in the browser where they were created. They are not sent to a server, are not shared between devices or browsers, and disappear if site data is cleared. A visitor on another device sees only the static sample content.
- **Enquiries only come from demo form submissions** made in the same browser. The public forms stay demo-mode until connected to a real inbox (next section).
- **Deliberately out of scope:** multiple staff roles, scheduled publishing, image uploads and an audit log — the panel is scoped to demonstrate the content workflow convincingly.

### Going live — connecting a real backend

The storage layer is isolated so it can be swapped. Replace `readList` / `writeList` in `assets/js/admin.js` and `readList` in `assets/js/content.js` with API calls, and move authentication to a server:

| Option | Good for | Notes |
| --- | --- | --- |
| **Headless CMS** (Decap CMS, Sanity, Contentful, Strapi) | Schools that want a polished editor with minimal custom code | `content.js` fetches published content from the CMS API; editors sign in to the CMS. Decap CMS can commit to Git on Netlify / GitHub Pages. |
| **Google Sheets + Apps Script API** | Lowest cost, data stays in the school's Google account | Publish a small `doGet` / `doPost` web app for notices, events and enquiries, protected by a shared secret or Google sign-in. Pairs well with the Apps Script form option below. |
| **Firebase or Supabase** | Proper database and accounts with little backend code | Use their Authentication (email/password or Google) and database security rules; replace the admin CRUD helpers with SDK calls. |
| **Small PHP / Node / Laravel admin + MySQL** | Schools or agencies with existing hosting and a developer | Classic server-rendered admin or REST API with server-side sessions and roles. |

**Security checklist for launch:** server-side authentication with hashed passwords (ideally MFA) · HTTPS only · server-side validation, spam protection and rate limiting on public forms · role-based access (admin / office staff) · automated backups of enquiries and content · keep `admin.html` out of search engines (`noindex` and `Disallow: /admin.html` are already in place) and remove the demo bar and demo credentials before handover.

---

## Connecting the forms to a real inbox

Right now both forms are **demo-mode**: `assets/js/main.js` validates the fields, waits 700 ms, saves the submission in `localStorage` and reveals the success panel. To go live, open `assets/js/main.js`, find the comment block **`DEMO SUBMISSION`** (inside the `form[data-demo-form]` submit handler) and replace the `setTimeout(...)` block with a `fetch()` call to your form service. Pick one:

### Option A — Formspree (easiest, free tier)

1. Create a form at [formspree.io](https://formspree.io) and copy the endpoint (e.g. `https://formspree.io/f/abcdwxyz`).
2. In `main.js`, replace the `setTimeout(function () { ... }, 700);` block with:

```js
fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { Accept: "application/json" },
  body: new FormData(form)
}).then(function (res) {
  if (!res.ok) throw new Error("Request failed");
  showSuccess(form);
}).catch(function () {
  if (btn) { btn.disabled = false; btn.innerHTML = original; }
  alert("Sorry, something went wrong. Please call us instead.");
});
```

3. Move the code that shows the success panel into a function `showSuccess(form)` (it is the part that builds the `ref`, hides the form, sets `.ref-badge` and adds `is-visible` to `.form-success`).

### Option B — Google Apps Script + Google Sheet (free, data stays with the school)

1. Create a Google Sheet with headers matching the field `name` attributes: `parent-name, student-name, phone, email, class, current-school, message, consent` (contact form: `name, phone, email, subject, message, consent`).
2. Extensions → Apps Script → paste:

```js
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = e.parameter;
  sheet.appendRow([new Date(), data["parent-name"] || data["name"], data["student-name"] || "", data["phone"], data["email"], data["class"] || data["subject"], data["current-school"] || "", data["message"] || ""]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

3. Deploy → New deployment → Web app → Execute as *Me* → Who has access: *Anyone* → copy the `/exec` URL.
4. In `main.js`, `fetch(WEB_APP_URL, { method: "POST", body: new URLSearchParams(new FormData(form)) })` and on success run the success-panel code (`URLSearchParams` avoids CORS preflight issues with Apps Script).

### Option C — EmailJS (no backend, sends email from the browser)

Include `https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js` before `main.js`, call `emailjs.init("PUBLIC_KEY")`, then `emailjs.sendForm("SERVICE_ID", "TEMPLATE_ID", form)` inside the submit handler and show the success panel on resolve.

**Also when going live:**
- Remove the demo notes in `admissions.html` and `contact.html`, the demo notice banner (see step 7 above) and the "sample contact details" note on `contact.html`.
- Update the privacy note on `disclosures.html#privacy` to match how the school actually stores and uses enquiries.
- Delete the "Demonstration content notice" card at the bottom of `disclosures.html`.
- Add a real spam guard (honeypot field or reCAPTCHA) if you use a public endpoint.

---

## Demo data disclaimer

"ABC School" is a **fictional placeholder school created for this demonstration**. Every school-specific detail is illustrative and must be replaced with verified information before any real use. In particular:

- **Identity & contact:** school name, `[Board]`, `[Affiliation No.]`, `[School Code]`, `[Year]`, `[Trust Name]`, `[Registration No.]`, `[Issuing Authority]`, `[Date]`, Principal `[Principal's Name]` / `[Qualifications]`, Chairman `[Chairman's Name]`, address, phones `+91 00000 00000`–`00002`, `@abcschool.example` emails, `www.abcschool.example`, map and directions text.
- **Fees & admissions:** registration fee (₹1,000), tuition and transport fees (e.g. ₹18,000 per year), fee heads and payment schedule, admission dates for 2026–27 / 2027–28, age criteria and documents checklist, `₹` amounts in `disclosures.html`.
- **Academics & results:** Board Results 2026 (pass percentages, averages, toppers, subject averages), streams and subject chips, academic calendar and exam dates, 22 clubs list, "15:1" student–teacher ratio.
- **Campus & people:** 1,800+ students, 120+ faculty, 4.5-acre campus, 48 classrooms, 6 labs, 20,000+ books, 12 GPS-tracked buses, houses (Prithvi · Jal · Agni · Vayu), stage coordinators' names, testimonial names and quotes, "Batch of 2009", annual production "Rangmanch".
- **Notices & events:** all 10 notices, circulars, dates, routes and timings, key dates table, "Updated" dates, and the sample notices/events listed in the admin panel.
- **Admin panel (demo):** demo credentials `admin` / `abc@2026`, the sign-in experience, and every notice, event or enquiry stored in browser storage are for demonstration only. The browser-only login is **not** real security and must be replaced with a server-side login before launch.
- **Disclosures:** affiliation status and validity dates, certificates list, staff & infrastructure figures, committee names, emails and phone numbers, grievance timelines, sample contact details. (Helpline numbers 112 and 1098 are real national helplines and can stay.)
- **Recognitions:** "British Council ISA — International School Award" and "ISO 21001:2018" tiles are sample affiliations — keep only what the school actually holds.

Photographs are real photos of *other* schools and events, used under free licences — see `IMAGE-CREDITS.md` for authors, licences and sources. The Principal portrait (`principal.svg`) is an original generic illustration, not a photo of a real person. Replace both before publishing for a real client.

---

## Why this is a ₹50k+ deliverable — pitch checklist

Use this as a walkthrough script when you present to the school. The generic placeholders are a feature: every prospect instantly sees their own city, board and school name in the design — offer to fill them in live on the call.

**First impression (open `index.html`)**
- [ ] Hero headline, campus photo, gold accents and the facts bar (15:1 ratio, 1,800+ students…) — looks like a professionally designed school brand, not a template.
- [ ] Slim "Sample website" notice bar can be dismissed and stays dismissed while you browse — shows the site can be demoed cleanly and switched live by removing one block.
- [ ] Notice ticker rotates automatically; `Apply Now` is always one click away in the header.
- [ ] Scroll down: welcome collage, pillars, animated counters, stage cards, facility cards, testimonial slider, notices, CTA band.

**Show the "working" features**
- [ ] `admissions.html#enquiry` — submit with empty fields to show inline validation, then fill correctly and show the success panel with reference number `ABC-2026-XXXX`.
- [ ] `gallery.html` — filter by category, open a photo, move with arrow keys, close with Esc.
- [ ] `notices.html` — click a notice title or "View circular" to open the pop-up.
- [ ] `contact.html` — send a message through the form; show the map area and department contacts table.

**Show the admin panel (the closer)**
- [ ] Click **Admin** in the footer (or open `admin.html`) and sign in with `admin` / `abc@2026`; say clearly that it is a demo login and the data lives in this browser only.
- [ ] Publish a notice with **Feature on the home page** ticked, then open `notices.html` and `index.html` *in the same browser*: the notice is on top of the notice board, opens in the modal, shows in the home ticker and notice board, and the "Updated" chip moves to the new date.
- [ ] Add an event and point out that it is merged into Upcoming Events in date order.
- [ ] Open **Enquiries** — the admission enquiry submitted earlier is waiting. Open it (it becomes read), toggle read/unread, show **Export CSV**, and mention the empty-state links to the public forms.
- [ ] Open the enquiry/contact form in a new tab, submit it, then return to the inbox tab — it refreshes automatically.
- [ ] Finish on **Help & go-live** and click **Reset demo data** so the next prospect sees a clean panel. Explain that a live version needs a secure backend/CMS login, which you can quote separately.

**Show the trust & compliance pages**
- [ ] `disclosures.html` — the Mandatory Public Disclosure page (general info, documents, staff & infrastructure, fees, committees, grievance steps, privacy note). Most local school sites skip this; it makes the school look serious.
- [ ] `academics.html` — stage-wise curriculum, streams, results and calendar.
- [ ] `about.html` — Principal's message and school history.
- [ ] `robots.txt` + `sitemap.xml` — ready for Search Console once the real domain is set.

**Show it works for any board and any city**
- [ ] Every school-specific field is a clear placeholder (`[Board]`, `[Your City]`, `[Principal's Name]`), so the same template fits a CBSE school in Delhi, an ICSE school in Bengaluru, a State Board school in Jaipur, or a tier-2/3 town school.
- [ ] Swap the placeholder table live on a call (name, board, city, phone) to show the site becoming *their* school in minutes.
- [ ] Shrink the browser window or open on a phone — mobile menu, single-column layouts, readable tables (swipe sideways).

**Explain what's under the hood**
- [ ] Pure HTML/CSS/JS — loads fast, works on any hosting, no monthly CMS licence.
- [ ] SEO titles/descriptions, Open Graph tags, favicon, semantic headings, JSON-LD school schema.
- [ ] Accessible: keyboard-navigable lightbox/modal, labels and error messages, alt text, reduced-motion support.
- [ ] Handover includes this README, `IMAGE-CREDITS.md`, and clear instructions to connect the forms to the school's email/Google Sheet.

**Scope anchors for pricing conversations**
- This package = 9 designed pages + demo admin panel (notices, events, enquiries inbox) + working enquiry/contact flow + gallery + notices + disclosures + mobile + SEO + deployment.
- Custom domain, email inboxes, real photo shoot, board-specific content fill (CBSE/ICSE/State), Hindi or regional-language content translation, online fee payment, parent login portal, or ongoing content updates can be quoted separately (see below).

---

## Suggested next steps / add-ons to upsell

- **Content & branding:** fill the placeholders for the client's board, city and name; real photos; real logo/crest.
- **Domain, hosting & email:** e.g. `www.yourschool.in`, Google Workspace / Zoho Mail for `info@` and `admissions@`.
- **Form backend:** Google Apps Script + Sheet or Formspree (see above), with auto-reply email to parents.
- **Live admin backend & secure login:** take the demo panel in `admin.html` live with Firebase/Supabase, a headless CMS or a small API + database, with server-side authentication, staff roles, and email/WhatsApp alerts for new enquiries.
- **Payments:** fee payment link or gateway (Razorpay / PayU) for admissions registration fees.
- **Parent portal / ERP integration:** link to the school's existing ERP login from the header.
- **Growth:** Google Business Profile, Search Console, WhatsApp Business API, Hindi or regional-language version, blog/news section.
- **Care plan:** monthly updates (notices, gallery, results) and backups.

---

## Technical notes

- **No dependencies:** hand-written HTML5, CSS3 and ES5-compatible JavaScript (works in all current browsers). Only external requests are Google Fonts and the Google Maps iframe (the admin panel loads Google Fonts too).
- **JavaScript hooks** (if you edit markup): forms need `data-demo-form` and a sibling `.form-success`; optional `data-ref-prefix="ABC"` adds a reference number and `.ref-badge` displays it; `data-form-name="Admission enquiry"` labels the submission in the admin inbox. Gallery needs `#lightbox` with `.lb-img`, `.lb-cap`, `.lb-count`, `.lb-close`, `.lb-prev`, `.lb-next`; notices need `#noticeModal` with `.modal-tag`, `.modal-title`, `.modal-date`, `.modal-body`, `.modal-close`; the demo notice bar needs `#demoBanner` and `[data-demo-dismiss]`. For admin-published content: `data-ticker`, `data-home-notices`, `data-home-events` on the home page, `data-notice-list`, `data-notices-updated`, `data-event-list` on `notices.html`, and `data-event-date="YYYY-MM-DD"` on static `.event-item` elements (used to merge events in date order).
- **Browser storage keys:** `abc_demo_submissions` (demo form submissions, shared by the admin inbox), `abc_demo_banner_dismissed` (demo notice bar dismissed), `abc_admin_notices` and `abc_admin_events` (content published from the admin panel), and `abc_admin_session` in `sessionStorage` (demo admin sign-in). The footer newsletter is a demo-only success message and stores nothing.
- **Images:** all photos are compressed JPEGs sized for the web; hero image loads with `fetchpriority="high"`, everything below the fold uses `loading="lazy"`.
- **Design tokens:** all colours, radii, shadows and fonts live in `:root` in `assets/css/style.css`.
- **Browser support:** Chrome, Edge, Firefox, Safari (current and one version back), Android and iOS browsers.

---

*Built as a demonstration template. Replace the placeholder content and demo photos before publishing for a real school.*
