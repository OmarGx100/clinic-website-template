# Clinic Website Template — POC Design Spec

**Date:** 2026-04-14
**Status:** Approved
**Goal:** A visually polished, UI-only POC to showcase a multi-tenant clinic website platform to potential clinic clients. No backend — all data is static/dummy. Future phases will layer in React + FastAPI + PostgreSQL.

---

## 1. Objectives & Success Criteria

- Impress potential clinic clients with a professional, feature-rich demo
- Show that the platform can be rebranded for any clinic by changing a single config file
- Cover all core features: appointment scheduling, patient portal, staff directory, and a full admin panel
- Zero build tools — open `index.html` in a browser and it works

---

## 2. Tech Stack (POC)

| Layer | Choice | Reason |
|---|---|---|
| Markup | Vanilla HTML5 | No framework overhead, easy to hand off |
| Styling | Vanilla CSS (CSS variables) | Already established in existing template |
| Behaviour | Vanilla JS (ES6 modules) | No npm, no build step |
| Charts | Chart.js (CDN) | Simple, zero-config charts for admin analytics |
| Fonts | Google Fonts (CDN) | Already used in current template |
| Data persistence | localStorage | Lets admin changes reflect on patient pages during a demo |

---

## 3. File Structure

```
clinic-website-template/
├── index.html              # Marketing homepage
├── booking.html            # Appointment scheduling wizard
├── portal.html             # Patient portal (login / register / dashboard)
├── doctors.html            # Staff directory + doctor profile modals
├── admin.html              # Admin panel (full suite)
│
├── assets/
│   ├── css/
│   │   ├── theme.css         # CSS variables — clinic identity lives here
│   │   ├── base.css          # Reset, typography, layout utilities
│   │   └── components.css    # Buttons, cards, forms, modals, tables
│   ├── js/
│   │   ├── clinic-config.js  # Single source of truth: all clinic data & brand tokens
│   │   ├── router.js         # Intercepts <a> clicks, fade-transitions, history.pushState
│   │   ├── theme-engine.js   # Applies clinic-config + localStorage overrides to :root
│   │   └── components.js     # Shared UI: nav, footer, alert bar, modal system
│   └── images/               # Placeholder logo, hero, doctor photos
│
└── docs/
    └── superpowers/specs/
        └── 2026-04-14-clinic-template-design.md
```

---

## 4. Shared Layer

### 4.1 `clinic-config.js`
Single JS object (exported as `window.CLINIC_CONFIG`) containing:
- Clinic name, tagline, contact info, address, opening hours
- Brand tokens: primary color, accent color, background color, font pairing
- Terminology map: `{ patients: "Patients", doctors: "Doctors" }` — overridable per clinic
- Services array: `{ id, name, category, duration, priceRange, description }`
- Doctors array: `{ id, name, specialty, qualifications, bio, photo, workingDays, services[] }`
- FAQ array: `{ question, answer }`
- Testimonials array
- Insurance logos array
- Stats: years established, patients served, doctors count, satisfaction rate

### 4.2 `theme-engine.js`
Runs on every page load:
1. Reads `window.CLINIC_CONFIG` for default brand tokens
2. Merges any overrides from `localStorage` (written by the admin panel)
3. Writes all values as CSS custom properties to `:root`

This means the admin panel's live theme changes are immediately visible on any patient-facing page during a demo.

### 4.3 `router.js`
- Attaches a `click` listener to all `<a>` tags with local hrefs
- On click: adds `page-exit` CSS class (fade out, 200ms), then navigates
- On load: adds `page-enter` CSS class (fade in, 200ms)
- Updates `document.title` and `history.pushState` for correct URL display
- Marks the active nav link with an `active` class

### 4.4 `components.js`
Renders shared components into placeholder `<div>` elements on every page:
- **Nav** — logo (from config), links, "Book Appointment" CTA button
- **Footer** — clinic contact info, links, social icons
- **Emergency Alert Bar** — dismissible banner at top of every page; reads message and visibility from `localStorage`; hidden by default
- **Modal system** — a single `<div id="modal-overlay">` that any page can populate and open/close

---

## 5. Patient-Facing Pages

### 5.1 `index.html` — Homepage
Extends the existing template. Additions:
- Emergency Alert Bar slot at the very top (rendered by `components.js`)
- All dynamic content (services grid, doctors strip, testimonials, FAQ list, stats) driven from `clinic-config.js` instead of hardcoded HTML
- Existing CSS variable theming preserved and extended to `theme.css`

### 5.2 `booking.html` — Appointment Scheduling

4-step wizard with a step indicator at the top:

**Step 1 — Select Service**
- Filterable cards by category (pill filters: All, General, Cardiology, Pediatrics, etc.)
- Each card: service name, category badge, duration, price range, short description
- Selecting a card highlights it and enables the "Next" button

**Step 2 — Select Doctor**
- Shows only doctors who offer the selected service
- Each card: photo, name, specialty, next available slot
- Selecting a doctor highlights it and enables "Next"

**Step 3 — Select Date & Time**
- Monthly calendar grid; days with availability are clickable
- Unavailable days are greyed out (dummy logic: weekends + a few random days)
- Clicking a day reveals a time slot grid (dummy slots: 9am–5pm in service-duration increments)
- Service duration label shown: "This appointment is 45 minutes"

**Step 4 — Confirm**
- Form fields: first name, last name, email, phone, optional notes
- Summary card on the right: selected service, doctor, date/time
- "Confirm Booking" button → success modal with appointment reference number
- "Back" button on all steps

### 5.3 `portal.html` — Patient Portal

Three JS-toggled views (no page reload):

**Login view**
- Email + password fields
- "Forgot password?" link (shows inline message — no real flow)
- "New patient? Create account" → switches to Registration view
- "Sign In" button → switches to Dashboard view (no real auth)

**Registration view — 3-step intake form**
- Step 1 — Personal info: name, DOB, gender, phone, email, password
- Step 2 — Medical history: allergies, current medications, chronic conditions, emergency contact
- Step 3 — Insurance details: provider, policy number, group number
- Completion → success screen → "Go to my portal" → Dashboard view

**Dashboard view**
Sidebar navigation:
- **Upcoming Appointments** — list of dummy upcoming visits; each row has "Reschedule" (opens date-picker modal) and "Cancel" (shows confirm modal) actions
- **Visit History** — table of past visits: date, doctor, service, notes icon
- **Documents & Lab Results** — dummy file list (PDF icons) with "Download" buttons (no-op, shows toast: "Download starting…")
- **Profile Settings** — pre-filled form with personal and insurance info; "Save Changes" shows success toast

### 5.4 `doctors.html` — Staff Directory

- Specialty filter pills at top (All + one per specialty in config)
- Responsive grid of doctor cards: photo, name, specialty, qualifications badges, languages spoken
- Clicking a card opens the modal system with:
  - Full bio
  - Qualifications list
  - Available days strip (Mon–Fri pills, greyed if unavailable)
  - "Book Appointment" button → navigates to `booking.html?doctor={id}` (Step 2 pre-selected)

---

## 6. Admin Panel (`admin.html`)

Sidebar layout: fixed left nav (icon + label), main content area. No login — lands directly on Dashboard.

### 6.1 Dashboard
- KPI cards: Total Patients, Appointments This Week, Monthly Revenue (placeholder), Satisfaction Score
- Appointments by month — bar chart (Chart.js, static data)
- Recent appointments — small table with status badges

### 6.2 Theme Editor
- Live preview: changes apply to a right-side iframe showing `index.html`
- Controls:
  - Color pickers: Primary, Accent, Background, Text
  - Font pairing dropdown (3–4 Google Font combinations)
  - Logo upload (FileReader API — preview only, stored as base64 in localStorage)
  - Radius preset: Rounded / Sharp / Pill
  - Terminology overrides: two text inputs ("Patients"/"Clients", "Doctors"/"Specialists")
- "Apply & Preview" → writes all values to `localStorage`, reloads iframe
- "Reset to Default" → clears localStorage overrides

### 6.3 Services Manager
- Table: Name, Category, Duration, Price Range, Actions (Edit / Delete)
- "Add Service" button → modal form with all fields
- Edit → same modal pre-filled
- Delete → confirm modal
- All changes are in-memory (lost on page refresh — expected for POC)

### 6.4 Doctors Manager
- Same table + modal pattern as Services Manager
- Form fields: name, specialty, qualifications (tag input), bio, photo URL, working days (checkbox row), services offered (multi-select)

### 6.5 Appointments Calendar
- Weekly grid view (Mon–Sun columns, 8am–6pm rows)
- Dummy appointments rendered as colored blocks (color = doctor)
- Clicking a block opens detail modal: patient name, service, doctor, time, status badge
- "Previous week" / "Next week" navigation (dummy — same data shown)

### 6.6 Patient Records
- Searchable table: Name, DOB, Last Visit, Doctor, Status (Active/Inactive)
- Row click → patient detail modal: personal info, visit history list, documents list
- "Add Patient" button → inline form modal (in-memory only)

### 6.7 FAQ Manager
- List of Q&A pairs with Edit / Delete per row
- "Add FAQ" button → modal with question + answer textarea
- Drag-and-drop reorder using HTML5 Drag API
- Order and content saved to `localStorage` so `index.html` FAQ section reflects changes

### 6.8 Clinic Settings
- Clinic name, tagline, address, phone, email
- Opening hours: grid of days with open/closed toggle + time range pickers
- Emergency Alert Bar: toggle switch + message textarea; saving writes to `localStorage` so alert bar appears on all pages immediately

### 6.9 Analytics
- All charts use Chart.js with static dummy data
- Appointments per month (bar chart, 12 months)
- Services breakdown (doughnut chart, by category)
- New vs returning patients (line chart, 6 months)
- Peak booking hours (horizontal bar chart)

---

## 7. Cross-Cutting Concerns

### Responsiveness
All pages are fully responsive. Breakpoints: mobile (< 640px), tablet (640–1024px), desktop (> 1024px). Admin panel collapses sidebar to icon-only on tablet and a drawer on mobile.

### Accessibility
- Semantic HTML throughout (`<nav>`, `<main>`, `<section>`, `<article>`)
- All interactive elements keyboard-navigable
- `aria-label` on icon buttons
- Sufficient color contrast (inherit from existing template's palette)

### Dummy Data Strategy
All dummy data lives in `clinic-config.js`. It is realistic enough to impress (real doctor names, real medical specialties, plausible appointment times) but clearly marked as demo data in comments.

### Page Transitions
CSS classes `page-exit` (opacity 0, translateY(-8px), 200ms) and `page-enter` (opacity 1, translateY(0), 200ms) applied by `router.js` on every navigation.

---

## 8. Out of Scope (POC)

- Real authentication
- Real file uploads or downloads
- Email / SMS notifications
- Backend API calls
- Telemedicine / virtual consultations
- Real calendar availability logic
- Data persistence beyond localStorage
