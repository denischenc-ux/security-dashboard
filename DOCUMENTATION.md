# EPAM Physical Security Dashboard — Project Documentation

> Generated: May 2026 · Updated: June 2026  
> Stack: React 19 + Vite 8 (SPA, currently demo/mock data — backend integration planned)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Directory Structure](#2-directory-structure)
3. [Configuration Files](#3-configuration-files)
4. [Data Layer — `src/data.js`](#4-data-layer--srcdatajs)
5. [Shared Utilities — `src/utils.jsx`](#5-shared-utilities--srcutilsjsx)
6. [Icon System — `src/Icon.jsx`](#6-icon-system--srciconjsx)
7. [Application Shell — `src/main.jsx` & `src/App.jsx`](#7-application-shell--srcmainjsx--srcappjsx)
8. [Feature Components](#8-feature-components)
9. [Styling System — `src/index.css`](#9-styling-system--srcindexcss)
10. [Build Scripts](#10-build-scripts)
11. [Sensitive Data Audit](#11-sensitive-data-audit)
12. [Known Gaps & Future Work](#12-known-gaps--future-work)
13. [Backend Integration Roadmap](#13-backend-integration-roadmap)

---

## 1. Project Overview

A single-page React application serving as an **EPAM Physical Security & Facilities Management Dashboard**. The current version is a **functional demo** — all data is generated in-browser from mock functions. It is designed with a real backend integration in mind (see [Section 13](#13-backend-integration-roadmap)).

It covers **141 real EPAM office locations** across 51+ countries and provides:

| Section | What it covers |
|---------|---------------|
| **Overview** | KPI cards, recent alerts, upcoming checks, tour status, portfolio summary |
| **My Tasks** | Auto-generated + custom reminder task list per office (tour/evidence/audit/expiry tasks) |
| **Controls** | 85-control audit framework; per-control evidence panel with file attachment, AI deep-link, bulk CSV import |
| **Evidence** | AI-assisted document upload and structured evidence extraction |
| **Tours** | Office tour recording with 7-phase walkthrough checklist and evidence auto-apply |
| **Portfolio** | Multi-location readiness table (all 141 offices), sortable/searchable, CSV export |
| **Alerts** | Severity-graded notifications with per-alert acknowledgement and filter bar |
| **Reports** | Readiness view; export as DOCX assessment report, CSV evidence sheet, or print/PDF |
| **Office Profile** | Per-office configuration: class, systems installed, protected areas, staff count |

All dynamic data (device status, checks, alerts, visitors) is **generated in-browser from mock functions** in the current demo version. Evidence, profiles, tours, and custom reminders are user-entered and persisted in `sessionStorage`.

---

## 2. Directory Structure

```
security-dashboard/
├── public/
│   ├── favicon.svg              # App favicon (SVG)
│   └── icons.svg                # (Reserved; not currently imported)
├── src/
│   ├── main.jsx                 # React entry point
│   ├── App.jsx                  # Root component — routing & global state
│   ├── data.js                  # All mock data, constants, and builder functions
│   ├── checklistMap.js          # CHECKLIST_SECTIONS (18 sections), CHECKLIST_GAPS, lookup helpers
│   ├── auditSchedule.js         # External audit schedule data and helpers
│   ├── sessionService.js        # Browser-storage session save/load/clear
│   ├── exportDocx.js            # DOCX generation (cover page + checklist + appendices)
│   ├── exportCsv.js             # Single-office evidence CSV export
│   ├── utils.jsx                # Shared badge components + date formatters
│   ├── Icon.jsx                 # Inline SVG icon library (35 icons)
│   ├── Header.jsx               # Sticky top nav + location picker + role toggle
│   ├── SessionBanner.jsx        # Session restore/discard banner
│   ├── SetupBanner.jsx          # Prerequisite banner (no profile configured)
│   ├── Overview.jsx             # Dashboard landing section
│   ├── Controls.jsx             # Audit framework controls — review, file attach, CSV import
│   ├── OfficeProfile.jsx        # Office profile configuration (Setup)
│   ├── EvidenceCollection.jsx   # AI-assisted document upload and evidence extraction
│   ├── Tours.jsx                # Office tour tracking
│   ├── MyTasks.jsx              # Auto-generated + custom reminder task list
│   ├── Portfolio.jsx            # Multi-location portfolio overview + CSV export
│   ├── Alerts.jsx               # Alerts & notifications section
│   ├── Reports.jsx              # Reports, readiness view, and export (DOCX/CSV/PDF)
│   ├── index.css                # Primary stylesheet (design tokens + all component styles)
│   └── App.css                  # Boilerplate from Vite template (mostly unused)
├── index.html                   # HTML shell (SPA mount point)
├── vite.config.js               # Vite build configuration
├── eslint.config.js             # ESLint flat config
├── package.json                 # Project metadata + dependencies
└── .gitignore                   # Standard Vite/Node ignore rules
```

---

## 3. Configuration Files

### `package.json`

| Field | Value | Purpose |
|-------|-------|---------|
| `name` | `security-dashboard` | Project identifier |
| `version` | `0.0.0` | Pre-release placeholder |
| `private` | `true` | Prevents accidental npm publish |
| `type` | `module` | Enables ES module syntax in Node context |

**Runtime dependencies:**

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.2.6 | UI library |
| `react-dom` | ^19.2.6 | DOM renderer |
| `docx` | ^8.x | Browser-compatible DOCX generation for assessment reports |
| `mammoth` | ^1.x | DOCX → HTML/text extraction for AI evidence upload |

**Dev dependencies:**

| Package | Purpose |
|---------|---------|
| `vite` ^8.0.12 | Dev server and bundler |
| `@vitejs/plugin-react` ^6.0.1 | React fast-refresh + JSX transform via Oxc |
| `eslint` ^10.3.0 | Linting |
| `@eslint/js` | ESLint core JS rules |
| `eslint-plugin-react-hooks` | Enforces Rules of Hooks |
| `eslint-plugin-react-refresh` | Warns on non-component default exports (HMR safety) |
| `globals` | Browser globals list for ESLint |
| `@types/react`, `@types/react-dom` | TypeScript type hints (editor support only) |

> **Vite 8 / Oxc parser note:** Template literals inside JSX attribute values cause parse errors with the Oxc-based plugin. Always use string concatenation (`'foo' + bar`) rather than template literals (`` `foo${bar}` ``) in JSX attributes.

---

### `vite.config.js`

```js
plugins: [react()]
```

Minimal configuration — only the React plugin is added. No custom port, proxy, aliases, or build output path overrides. All Vite defaults apply (dev server on `localhost:5173`, build output to `dist/`).

---

### `eslint.config.js`

Uses the **flat config** format (ESLint v9+).

| Setting | Value |
|---------|-------|
| Ignored paths | `dist/` |
| Target files | `**/*.{js,jsx}` |
| Extended rule sets | `js.configs.recommended`, `reactHooks.configs.flat.recommended`, `reactRefresh.configs.vite` |
| Language | Browser globals, JSX enabled |

No TypeScript rules are configured. The README suggests migrating to TypeScript for production use.

---

### `index.html`

Standard Vite SPA shell. Key points:
- `lang="en"` — English locale
- Favicon from `/favicon.svg`
- `viewport` meta tag present (responsive-ready)
- Mount target: `<div id="root">`
- Script entry: `/src/main.jsx` (`type="module"`)
- Page title: `security-dashboard` (would need updating for production branding)

---

### `.gitignore`

Covers: log files (`*.log`, `npm-debug.log*`, etc.), `node_modules/`, `dist/`, `dist-ssr/`, `*.local` env files, and common editor directories (`.vscode/`, `.idea`, `.DS_Store`, `*.suo`, `*.njsproj`, `*.sln`, `*.sw?`).

> **Note:** `.vscode/extensions.json` is explicitly *not* ignored, allowing extension recommendations to be shared via version control.

---

## 4. Data Layer — `src/data.js`

This file is the single source of truth for all data shapes, constants, and mock generation. No external API calls are made anywhere in the project.

### Exported Constants

#### `LOCATIONS` — Array of 141 office sites

Each entry follows this shape:

```js
{
  id:        string,   // kebab-slug: 'india-pune', 'ukraine-kyiv-1', 'spain-malaga-2'
  country:   string,   // e.g. 'Poland', 'United Kingdom', 'United States'
  city:      string,   // e.g. 'Warsaw', 'London'
  cityLabel: string,   // Disambiguated city label for multi-office cities, e.g. 'Kyiv (30 Fizkultury Street)'
  label:     string,   // Full display label, e.g. 'Warsaw, Poland'
  address:   string,   // Physical street address
  tz:        string,   // IANA timezone, e.g. 'Europe/Warsaw', 'Asia/Singapore'
  class:     1|2|3|null  // Office class: 1=Large (>500 workplaces), 2=Medium, 3=Small, null=Not Rated
}
```

Offices span **51+ countries** including Poland (6 cities), Ukraine (multiple cities), United Kingdom, United States, Germany, India, Spain, and many more. For cities with multiple offices the `id` is disambiguated with a `-2`, `-3` suffix (e.g. `ukraine-kyiv-1`, `ukraine-kyiv-2`, `ukraine-kyiv-3`). The `cityLabel` and `label` fields include the street address in parentheses for those entries.

#### `STATUS` — Device status constants

| Constant | Value |
|----------|-------|
| `OK` | `'operational'` |
| `WARN` | `'warning'` |
| `FAULT` | `'fault'` |
| `OFFLINE` | `'offline'` |
| `UNKNOWN` | `'unknown'` |

#### `CHECK_STATUS` — Maintenance check status constants

| Constant | Value |
|----------|-------|
| `DONE` | `'completed'` |
| `PENDING` | `'pending'` |
| `OVERDUE` | `'overdue'` |
| `FAILED` | `'failed'` |
| `UPCOMING` | `'upcoming'` |

#### `SYSTEMS` — 8 control domain categories

Maps the 8 domains used in the Control Library (Revised_Control_Library.xlsx). Each entry:

| id | Label | Icon key | Schedule | Responsible Team |
|----|-------|----------|----------|-----------------|
| `perimeter` | Physical Perimeter | `shield` | Q (office tours) + T (after construction) | Facilities Management |
| `access` | Access Control | `card` | C (ongoing) + M (key seals) + A (admin review) | Facilities Management |
| `cctv` | Video Surveillance (CCTV) | `camera` | Q (tours) + H (retention check) + A (admin review) | Facilities & IT Security |
| `assets` | Asset Protection | `lock` | Q (clear desk tours) + A (inventory reconciliation) | Facilities Management |
| `infrastructure` | Infrastructure & Technical | `power` | Q (visual checks) + A (maintenance plan + UPS test) | IT Infrastructure / Facilities |
| `hse` | Health, Safety & Environment | `fire` | Q (Class 1) / H (Class 2) / A (Class 3) + A (certifications) | Fire Safety Officer / Facilities |
| `vendor` | Vendor Management | `users` | A (annual review) + T (new vendor onboarding) | Facilities Management |
| `governance` | Security Operations & Governance | `report` | T (onboarding/offboarding events) + A (BCP review) | Local Security Coordinator |

Schedule notation: C=Continuous, M=Monthly, Q=Quarterly, H=Semi-annual, A=Annual, T=Triggered (per event).

#### `CHECKLISTS` — Per-domain inspection checklist templates

Nested object keyed by **domain ID** (perimeter/access/cctv/assets/infrastructure/hse/vendor/governance) → frequency period → array of actionable task strings. Frequency periods used: `officeTour`, `monthly`, `semiAnnual`, `annual`, `triggered`. Each item references the source control number in parentheses. Used by the Tours section and the DOCX export to display checklist guidance.

#### `TOUR_PHASES` — Office tour walkthrough

Array of 7 tour phases (39 checklist items) sourced from `Revised_Office_Tour_Checklist_Walkthrough.xlsx`. Each phase has `id`, `label`, `instruction`, and `items[]`. Each item references a `controlRef`, `domain`, `check` description, and `goodLooksLike` guidance string. Consumed by the `Tours` section and `exportDocx.js`.

#### `CLASS_INFO` — Office class metadata

```js
{ 1: { label: 'Class 1', shortLabel: 'C1', desc: 'Large office (>500 workplaces)' },
  2: { label: 'Class 2', shortLabel: 'C2', desc: 'Medium office' },
  3: { label: 'Class 3', shortLabel: 'C3', desc: 'Small office' } }
```

#### `APPL_META` — Applicability display metadata

Maps applicability values (`'M'`, `'M*'`, `'O'`, `'N/A'`, `'—'`) to `{ label, color, bg }` for CSS styling. Used by Controls and Portfolio.

#### `EVIDENCE_STATUS` — Evidence status metadata

```js
{ compliant, partial, noncompliant, naconfirmed }
```
Each entry: `{ label, color, bg }` using CSS tokens. Used by Controls, Portfolio, and Reports.

#### `PROTECTED_AREA_TYPES` — 10 protected area types

Array of area type objects used by `OfficeProfile`: `{ key, label, group, desc }`. Groups: IT Areas (dataCentre, serverRoom, commRoom, backupTapes), ODCs (physODC), R&D (rdLab), Stocks & Archives (valuableStock, archive), Other (freestdRack, dieselGen).

#### `PROFILE_DEFAULTS` — Default office profile object

Exported constant with all profile fields at their zero/empty default values. Fields include `aacs`, `cctv`, `ids`, `mechKeys`, `generator`, `guardService`, `staffCount`, `protectedAreas`, `loadingBay`, `scheduledAudits`, `lastAuditDate`, `auditReportAvailable`, `assessorName`, `assessedAt`, `notes`, `savedAt`.

#### `ROLE_TABS` — Role-based tab visibility

```js
{
  member:  ['tasks', 'tours', 'alerts', 'controls', 'profile', 'evidence'],
  manager: ['overview', 'portfolio', 'alerts', 'reports', 'controls'],
  both:    ['overview', 'tasks', 'tours', 'alerts', 'reports', 'controls', 'portfolio', 'profile', 'evidence'],
}
```

#### `DOMAIN_EVIDENCE_GUIDE` — Per-domain guidance for evidence collection

Object keyed by domain ID. Each entry: `{ icon, action, submit }` — human-readable guidance strings shown in the Evidence Collection section.

---

### Exported Helper Functions

#### `getApplicability(control, classNum)`

Returns the raw applicability string (`'M'`, `'M*'`, `'O'`, `'N/A'`, `'—'`, or `null`) for a control at a given class number. Class-only check, no profile conditions.

#### `resolveApplicability(control, classNum, profile)`

Two-step applicability resolver: (1) checks the class threshold, then (2) applies profile conditions (system presence, facility features). Returns `{ appl, reason }` — `reason` is a human-readable string when a profile condition (not class) drives the result to `N/A`.

Profile-driven overrides include: AACS controls → `N/A` if no AACS installed; mechanical key controls → `N/A` if `mechKeys` is false; CCTV controls → `N/A` if no CCTV; conditional controls (1.2, 1.3, 1.5, 2.3.5, 5.1.x, 5.3, 5.4) → `N/A` if the required facility feature is absent.

#### `evidenceExpiry(freq, checkedAt)`

Returns an ISO expiry date based on the shortest formal review period in the control's `freq` string. Period tokens: M=30 days, Q=90 days, H=180 days, A=365 days. C alone → 30 days. T alone → `null` (triggered, no expiry).

#### `expiryInfo(freq, checkedAt)`

Returns `{ expired, daysLeft, label, css }` for UI display. `css` values: `'expired'`, `'soon'` (≤30 days), `'ok'`, or `null`.

---

### Exported Builder Functions

All builder functions accept a `locId` string and return deterministic mock data for that location.

#### `makeDevices(locId)` *(internal)*

Generates **20 device records** across 5 control domains (perimeter, access, cctv, infrastructure, hse). Uses a simple pseudo-random seed (`locId.charCodeAt(0)`) to vary which devices show `FAULT`, `WARN`, or `OFFLINE` status per location, making each location feel distinct.

Breakdown: 5 perimeter sensors/doors, 3 access card readers, 6 CCTV cameras + NVR, 3 infrastructure (UPS × 2, HVAC), 3 HSE (fire panel, emergency lighting × 2).

Device record shape:
```js
{
  id:       string,    // e.g. "poland-warsaw-cam-01"
  system:   string,    // domain id (perimeter / access / cctv / infrastructure / hse)
  label:    string,    // human-readable name
  status:   STATUS.*,
  lastSeen: ISO8601 string
}
```

#### `makeChecks(locId)` — exported

Generates **32 scheduled check records** across all 8 control domains. Uses `add()` helper internally with a `dueOffset` (days from today) to simulate realistic schedules including overdue and failed items.

Breakdown by domain: perimeter (3), access (6), cctv (5), assets (4), infrastructure (5), hse (5), vendor (2), governance (2).

Check record shape:
```js
{
  id:          string,
  system:      string,    // domain id
  label:       string,
  frequency:   string,    // e.g. 'Quarterly', 'Monthly', 'Annual', 'Triggered'
  dueDate:     ISO8601,
  assignee:    string,
  status:      CHECK_STATUS.*,
  controlRef:  string,    // e.g. '1.1', '2.1.7', '6.1.1 / 6.1.2' — links to CONTROLS
  completedAt: ISO8601 | null,
  notes:       string
}
```

#### `makeAlerts(locId)` — exported

Returns 8 hard-coded alert records (same content per location, different ID prefix). Severity levels: `critical`, `high`, `medium`, `low`, `info`. One alert (`alt-07`) is pre-acknowledged (`ack: true`).

Alert record shape:
```js
{
  id:         string,    // e.g. "poland-warsaw-alt-01"
  severity:   'critical' | 'high' | 'medium' | 'low' | 'info',
  system:     string,    // domain id
  controlRef: string,    // e.g. '3.13', '6.1.1' — links to CONTROLS
  message:    string,
  ts:         ISO8601,
  ack:        boolean
}
```

#### `makeVisitors(locId)` — exported

Returns 6 sample visitor records: 2 currently on-site, 2 departed, 2 expected tomorrow.

Visitor record shape:
```js
{
  id:         string,
  name:       string,
  company:    string,
  host:       string,        // EPAM employee name
  purpose:    string,
  checkedIn:  ISO8601 | null,
  checkedOut: ISO8601 | null,
  badge:      string | null,  // e.g. "V-2340"
  expected:   ISO8601 | undefined
}
```

#### `makeReport(locId)` — exported

Returns a static 30-day compliance summary object:
```js
{
  period:      'Last 30 days',
  totalChecks: 86,
  completed:   73,
  failed:       5,
  overdue:      8,
  compliance:  85,   // percent
  bySystem:    Array<{ system, label, total, completed, failed, overdue }>
}
```
Per-domain numbers are computed from simple arithmetic formulas rather than real aggregations. `bySystem` maps over all 8 `SYSTEMS` domain entries.

#### `buildLocationData(locId)` — exported

Assembles and returns the full data object for a location:
```js
{ devices, checks, alerts, visitors, report }
```
This is the single function called by `App.jsx` whenever the selected location changes.

---

### Internal Time Helpers

| Function | Description |
|----------|-------------|
| `minsAgo(n)` | Returns ISO string for `n` minutes in the past |
| `daysAgo(n)` | Returns ISO string for `n` days in the past |
| `tomorrow(h, m)` | Returns ISO string for tomorrow at hour `h`, minute `m` |

---

## 5. Shared Utilities — `src/utils.jsx`

Re-usable React components and formatting functions consumed by multiple section components.

### Badge Components

| Component | Props | Maps |
|-----------|-------|------|
| `StatusBadge` | `{ status }` | `STATUS.*` → CSS class + label |
| `CheckBadge` | `{ status }` | `CHECK_STATUS.*` → CSS class + label |
| `SeverityBadge` | `{ severity }` | `'critical'/'high'/'medium'/'low'/'info'` → CSS class + label |

All render a `<span className="badge badge--*">` element.

### Date/Time Formatters

| Function | Input | Output example |
|----------|-------|---------------|
| `fmtRelative(iso)` | ISO string | `"just now"`, `"5m ago"`, `"3h ago"`, `"2d ago"` |
| `fmtDateTime(iso)` | ISO string | `"13 May 2026, 14:30"` (en-GB locale) |
| `fmtDate(iso)` | ISO string | `"13 May 2026"` (en-GB locale) |
| `fmtDueDate(iso)` | ISO string | `"Today"`, `"Tomorrow"`, `"in 3d"`, `"5d overdue"` |

All return `'—'` for null/undefined input.

### System Lookup Helpers

| Function | Returns |
|----------|---------|
| `systemIcon(sysId)` | Icon name string for the given system ID (falls back to `'shield'`) |
| `systemLabel(sysId)` | Human-readable label for the given system ID (falls back to `sysId`) |

---

## 6. Icon System — `src/Icon.jsx`

A lightweight inline SVG icon component backed by a hardcoded `PATHS` dictionary. No external icon library dependency.

### Props

| Prop | Default | Description |
|------|---------|-------------|
| `name` | — | Key in `PATHS`; falls back to `'info'` icon if not found |
| `size` | `16` | Width and height in px |
| `sw` | `1.75` | `strokeWidth` |
| `className` | `''` | Additional CSS classes |

All icons are rendered with `fill="none"`, `stroke="currentColor"`, `aria-hidden="true"` (decorative).

### Available Icons (35 total)

`camera`, `card`, `bell`, `exit`, `fire`, `lock`, `users`, `power`, `check`, `x`, `warn`, `info`, `clock`, `calendar`, `chevron`, `chevDown`, `map`, `shield`, `report`, `refresh`, `filter`, `eye`, `circle`, `plus`, `minus`, `person`, `badge`, `home`, `trending`, `star`, `logout`, `paperclip`, `upload`, `download`

| Icon | Usage |
|------|-------|
| `paperclip` | File attachment chip on control rows; "Attach file" button in evidence panels |
| `upload` | "Import CSV" button in Controls toolbar |
| `download` | "Export All Offices CSV" button in Portfolio toolbar |

> `PATHS` is also exported as a named export for any external reference needs.

---

## 7. Application Shell — `src/main.jsx` & `src/App.jsx`

### `main.jsx`

Standard Vite + React entry point. Mounts `<App />` inside `React.StrictMode` into `#root`. Imports global styles via `index.css`.

### `App.jsx` — Root Component

**State:**

| State variable | Type | Purpose |
|---------------|------|---------|
| `locId` | `string` | Currently selected location ID |
| `section` | `string` | Currently visible section key |
| `baseData` | `object` | Mock device/check/alert/report data for current location |
| `profiles` | `{ [locId]: profile }` | Office profile per location (class, protected areas, systems) |
| `controlEvidence` | `{ [locId]: { [controlNo]: rec } }` | Audit evidence records keyed by location then control number |
| `role` | `'member' \| 'both' \| 'manager'` | Active role view — controls which nav tabs are shown |
| `tours` | `{ [locId]: { frequency, records[] } }` | Office tour records and frequency per location |
| `customTasks` | `{ [locId]: customTask[] }` | User-created reminder tasks per location |
| `alerts` | `alert[]` | Active alert list (base + audit alerts, acknowledgeable) |
| `alertSeverityFilter` | `string` | Alert severity filter state |
| `alertSystemFilter` | `string` | Alert system filter state |
| `alertShowAcked` | `boolean` | Whether to show acknowledged alerts |

**Session persistence:** All mutable state above is auto-saved to `sessionStorage` via `sessionService.js` with an 800 ms debounce. On reload, a `SessionBanner` prompts the user to restore or discard. Custom tasks, control evidence, profiles, tours, and alert state are all included.

**Key functions:**

| Function | Description |
|----------|-------------|
| `saveEvidence(locId, no, rec)` | Saves/clears a single evidence record |
| `applyEvidence(locId, applications)` | Bulk-applies `[[controlNo, rec], ...]` — used by Tours and CSV import |
| `addCustomTask(locId, task)` | Appends a custom reminder to the location's task list |
| `dismissCustomTask(locId, tid)` | Removes a custom reminder by ID |
| `saveTourRecord(locId, record)` | Prepends a new tour record |
| `setTourFrequency(locId, freq)` | Updates tour frequency |
| `saveProfile(locId, p)` | Saves office profile |

**Component tree:**
```
App
├── SessionBanner    (savedAt, locLabel, section, onRestore, onDiscard)
├── Header           (locId, onLocChange, section, onSectionChange, alerts, role, onRoleChange)
└── <main>
    └── [sectionMap[section]]
        ├── Overview          (data, location, onSectionChange, tours, evidence, role, ...)
        ├── MyTasks           (location, profile, evidence, tours, role,
        │                      customTasks, onAddCustomTask, onDismissCustomTask)
        ├── Tours             (location, profile, tours, onSaveRecord, onSetFrequency, onApplyEvidence)
        ├── Portfolio         (profiles, controlEvidence, toursData, onLocChange, role)
        ├── Alerts            (alerts, setAlerts, filters, location)
        ├── Reports           (report, checks, location, profile, evidence, tours, alerts)
        ├── Controls          (location, profile, evidence, onSaveEvidence,
        │                      onApplyEvidence, onSectionChange)
        ├── OfficeProfile     (location, profile, onSave)
        └── EvidenceCollection(location, profile, evidence, onApplyEvidence)
```

---

## 8. Feature Components

### `Header.jsx`

**Props:** `locId`, `onLocChange`, `section`, `onSectionChange`, `alerts`, `role`, `onRoleChange`

**Features:**
- Brand logo (shield icon + "EPAM Security Dashboard" title)
- Navigation bar with section buttons filtered by active `role`; active section highlighted in EPAM orange
- Role toggle (Member / Both / Manager) — switches visible nav tabs via `ROLE_TABS` from `data.js`
- Alerts badge on the "Alerts" nav button showing count of unacknowledged critical alerts
- Live clock (en-GB locale, updates on render)
- Location picker dropdown — lists all **141 `LOCATIONS`**; currently selected shown in EPAM orange; searchable

**Local state:** `locOpen` (boolean) — controls dropdown visibility

---

### `Overview.jsx`

**Props:** `data`, `location`, `onSectionChange`, `tours`, `evidence`, `role`, `portfolioSummary`, `profile`

**Features:**
- **KPI cards** (clickable, navigate to relevant section):
  - Security Devices (total / operational count)
  - Open Alerts (with critical count)
  - Checks Due Today (with overdue warning)
  - Visitors On-site
  - Compliance (30d) %
  - Portfolio KPIs visible when `role` includes manager: Total Offices, Avg Readiness %, At Risk, Tour Issues
- **System Health widget** — progress bar per domain category showing % operational
- **Recent Alerts widget** — last 5 alerts sorted by timestamp
- **Upcoming & Pending Checks widget** — next 5 checks sorted by due date (mini-table)
- **Visitor Snapshot widget** — on-site count, departed count, expected count + avatar list

KPI card border colour: green (all OK) → amber (warnings) → red (faults/overdue).

---

### `Systems.jsx` *(Legacy — not active)*

> **Note:** This component is no longer imported in `App.jsx` and is not part of the current navigation. It remains in the repository as a reference implementation for the real-time device monitoring view.

**Props:** `devices`, `location`

**Features:**
- Status summary strip (total / operational / warning / fault / offline counts)
- Filter bar: domain category filter + sort (by system / status / label)
- Device card grid — each card shows label, ID, status badge, domain tag, last-seen time, coloured status dot
- Per-domain detail tables showing all devices with team and schedule metadata

---

### `Maintenance.jsx` *(Legacy — not active)*

> **Note:** This component is no longer imported in `App.jsx` and is not part of the current navigation. The scheduled-checks data it displayed (`makeChecks`) is still generated but consumed internally by the `Reports` and `Overview` sections.

**Props:** `checks` (as initial state), `location`

**Features:**
- Completion rate progress bar + stats
- Filter/sort bar + sortable check table
- Per-row Mark Complete / Mark Failed actions
- Expandable `ChecklistDetail` sub-component with interactive per-domain checklists
- Checklist Template cards from `CHECKLISTS`

---

### `Alerts.jsx`

**Props:** `alerts`, `setAlerts`, `severityFilter`, `setSeverityFilter`, `systemFilter`, `setSystemFilter`, `showAcked`, `setAlertShowAcked`, `location`

> All filter state is lifted to `App.jsx` and persisted in `sessionStorage` — the component is stateless with respect to filter values.

**Features:**
- Severity summary strip (counts per severity level; clickable to filter)
- Filter bar: severity filter + domain filter + "Show acknowledged" toggle
- Alert cards sorted by severity then timestamp; acknowledged cards dimmed (`opacity: 0.5`)
- Per-alert **Acknowledge** button
- **Acknowledge All** CTA button (visible when open alerts > 0)

Severity levels and colours:

| Severity | Colour |
|----------|--------|
| Critical | Red (`--c-danger`) |
| High | Amber (`--c-warn`) |
| Medium | Purple (`--c-pending`) |
| Low | Blue (`--c-info`) |
| Info | Green (`--c-ok`) |

**Local state:** `alerts` (mutable copy), `severityFilter`, `systemFilter`, `showAcked`

---

### `Visitors.jsx` *(Legacy — not active)*

> **Note:** This component is no longer imported in `App.jsx` and is not part of the current navigation. Visitor management data (`makeVisitors`) is still generated and exposed through `buildLocationData` for potential future use.

**Props:** `visitors` (as initial state), `location`

**Features:**
- Stats strip, pre-register form, filter tabs, visitor table with check-in/check-out actions
- Badge numbers assigned on check-in: `V-${2341 + random}`

---

### `Controls.jsx`

**Props:** `location`, `profile`, `evidence`, `onSaveEvidence`, `onApplyEvidence`, `onSectionChange`

**Features:**
- Applicability resolution for all 85 controls (class + office profile)
- Domain accordion grouped by security system
- Inline evidence panel (expandable per control):
  - Status picker (Compliant / Non-Compliant / Partial / N/A Confirmed)
  - Notes textarea
  - **File attachment** — picks any file; images ≤ 512 KB are stored as data URLs for inline preview; larger files and non-images store filename only. Attachment chip shown on control row.
  - **"Analyze with AI →"** button — closes panel and navigates to `EvidenceCollection`
  - Save / Close / Clear check actions
- Summary/filter bar with counts (Mandatory / Optional / N/A / Reviewed / Pending)
- **Import CSV** button — accepts a `.csv` file; parses `Control No` and `Status` columns (also `Notes`, `File Reference`); shows a preview of up to 5 rows; "Apply Import" bulk-saves via `onApplyEvidence`. Compatible with the CSV exported by `exportCsv.js`.
- Audit progress bar showing compliant / partial / non-compliant / N/A breakdown
- Expiry chips on controls with time-based evidence records

**Evidence record shape** (persisted via `onSaveEvidence`):
```js
{
  status:    'compliant' | 'noncompliant' | 'partial' | 'naconfirmed',
  notes:     string,
  checkedBy: string,
  checkedAt: ISO8601,
  fileRef:   string,   // original filename
  fileMime:  string,   // MIME type
  fileData:  string,   // data URL for images ≤ 512 KB, else empty
  source:    string,   // 'manual' | 'csv-import' | 'ai-upload'
}
```

---

### `MyTasks.jsx`

**Props:** `location`, `profile`, `evidence`, `tours`, `onSectionChange`, `role`, `customTasks`, `onAddCustomTask`, `onDismissCustomTask`

**Features:**
- Auto-generated tasks from `buildTasks()`:
  - Tour required / overdue
  - Mandatory controls with no evidence
  - Non-compliant controls
  - Expired / expiring evidence
  - Upcoming external audit prep (confirmed office dates + country-level schedule)
- **Custom reminder tasks** — user-created, per-location, persisted in session:
  - `+ Add Reminder` button in header opens an inline form
  - Fields: label (required), due date (optional), notes (optional), category (General / Evidence / Tour / Setup)
  - Priority auto-computed: overdue if past due date, due-soon if ≤ 7 days, pending otherwise
  - Dismiss (×) button on each custom task row
  - Category determines the action link destination (tours → Tours, evidence → Evidence, etc.)
- Filter bar: All / Overdue / Due Soon / To Do
- Tasks grouped by priority with colour-coded group headers

**Custom task shape:**
```js
{
  id:        string,   // 'cust-' + Date.now().toString(36)
  label:     string,
  notes:     string,
  dueDate:   string,   // YYYY-MM-DD or ''
  category:  'general' | 'evidence' | 'tour' | 'profile',
  createdAt: ISO8601,
}
```

---

### `Portfolio.jsx`

**Props:** `profiles`, `controlEvidence`, `toursData`, `onLocChange`, `role`

**Features:**
- Summary KPIs: Total Offices, Avg Readiness %, No Evidence Yet, Expired Evidence, Tour Issues
- Searchable + sortable table of all locations (Office, Country, Class, Readiness %, Mandatory evidenced/total, Expired, Last Tour, Next Audit)
- **Export All Offices CSV** button — downloads a flat CSV of all office rows with columns: Office, Country, Class, Readiness %, Evidenced, Mandatory, Expired, Tour Status, Last Tour, Tour Frequency

---

### `Reports.jsx`

**Props:** `report`, `checks`, `location`, `profile`, `evidence`, `tours`, `alerts`, `onSectionChange`

**Features:**
- Export Readiness view — 4-blocker / warning / OK categories scored against evidence and profile state
- **Export as DOCX** — generates a full assessment report via `exportDocx.js`:
  - Cover page with office metadata
  - Applicable checklist sections (filtered by profile's protected areas and systems)
  - Appendix A: tour records table
  - Appendix B: open alerts table
- **Export as CSV** — flat evidence export for all 85 controls via `exportCsv.js`
- **Print / PDF** — `window.print()` with a dedicated `rep-print-view` div (always rendered, visible only under `@media print`) that avoids React state collapse issues

This component is **stateless** (pure display, export triggered imperatively).

---

## 8b. Supporting Modules

### `src/checklistMap.js`

Defines the 18 ISO 27001 / EPAM physical security checklist sections used by both the DOCX export and the audit-readiness view in Reports.

| Export | Description |
|--------|-------------|
| `CHECKLIST_SECTIONS` | Ordered array of `{ id, title, rows[] }`. Each row has `id`, `requirement`, and `controls[]` (control number strings). |
| `CHECKLIST_GAPS` | Array of gap objects flagged during the framework review. |
| Lookup helpers | `getSectionById(id)`, `getRowsByControl(no)` |

Sections are grouped as: 2.1 (Physical Perimeter), 2.2.x (Protected Areas, 9 subsections), 2.3.x (Access Control systems, 4 subsections), 2.4 (Visitor Management), 3 (CCTV).

---

### `src/auditSchedule.js`

Country-level ISO 27001 and local regulatory audit schedule data used by My Tasks (audit-prep tasks) and Portfolio (Next Audit column).

| Export | Description |
|--------|-------------|
| `getAuditsForCountry(country)` | Returns scheduled audits for a country with `daysUntil` computed at call time |
| `getNextPrimaryAudit(country)` | Returns the nearest primary (ISO 27001) audit for a country |
| `buildAuditAlerts(country, locId)` | Generates alert records for imminent audits (injected into the alerts list in App.jsx) |
| `monthShort(m)` | Formats a month number as a short string (e.g. `7 → 'Jul'`) |
| `auditUrgency(daysUntil)` | Returns a CSS modifier string: `'danger'`, `'warn'`, or `'ok'` |

---

### `src/sessionService.js`

Thin wrapper around `sessionStorage` for auto-save and restore.

| Export | Description |
|--------|-------------|
| `saveSession(state)` | Serialises and saves state to `sessionStorage` |
| `loadSession()` | Returns the parsed state object, or `null` if absent/corrupt |
| `clearSession()` | Removes the saved session |

Saved keys include: `locId`, `section`, `role`, `profiles`, `controlEvidence`, `tours`, `customTasks`, `alerts` (filter state + acked IDs), `savedAt`.

---

### `src/exportDocx.js`

Browser-side DOCX generation using the `docx` npm package.

**Key export:** `exportDocx({ location, profile, evidence, tours, alerts })`

- Generates a cover page (office metadata table)
- Filters checklist sections applicable to the office (13 conditional sections based on `protectedAreas` and system fields)
- Builds a 5-column status table per section (Row ID, Requirement, Controls, Status, Notes/Evidence)
- Status cells are colour-coded: Compliant=green, Non-Compliant=red, Partial=yellow, Not Evidenced=grey, N/A=white
- Appends tour records (Appendix A) and open alerts (Appendix B)
- Triggers browser download via Blob URL

---

### `src/exportCsv.js`

Single-office evidence CSV export.

**Key export:** `exportCsv({ location, profile, evidence })`

Columns: `Control No`, `Domain`, `Name`, `Class Applicability`, `Status`, `Notes`, `File Reference`, `Last Checked`, `Expiry`. RFC 4180-compliant quoting. Output filename: `EPAM_PhysSec_{Office}_{YYYY-MM-DD}.csv`.

The exported format is also accepted by the **Import CSV** feature in `Controls.jsx` — the `Control No` and `Status` columns are required; `Notes` and `File Reference` are optional.

---

## 9. Styling System — `src/index.css`

All application styles live in `index.css`. `App.css` contains only leftover Vite boilerplate styles (`.hero`, `#next-steps`, etc.) and is **effectively unused** by the dashboard itself.

### Design Tokens (CSS Custom Properties)

**Colours — Dark theme palette:**

| Token | Value | Usage |
|-------|-------|-------|
| `--c-bg` | `#0f1117` | App background |
| `--c-surface` | `#1a1d27` | Card / widget background |
| `--c-surface2` | `#222536` | Elevated surface (table headers, filter bars) |
| `--c-surface3` | `#2a2e3f` | Progress track background |
| `--c-border` | `#2e3348` | Default border |
| `--c-border2` | `#383d55` | Hover border |
| `--c-text` | `#cbd5e1` | Primary text |
| `--c-text2` | `#8892aa` | Secondary text |
| `--c-text3` | `#555f78` | Muted / label text |
| `--c-heading` | `#f0f4ff` | Heading text |
| `--c-epam` | `#ff6d00` | EPAM brand orange |
| `--c-epam-dim` | `rgba(255,109,0,0.15)` | Brand orange tint |

**Status colours:**

| Token | Value | Meaning |
|-------|-------|---------|
| `--c-ok` | `#22c55e` | Operational / success |
| `--c-warn` | `#f59e0b` | Warning / attention |
| `--c-danger` | `#ef4444` | Fault / critical / overdue |
| `--c-offline` | `#6b7280` | Offline / grey |
| `--c-info` | `#38bdf8` | Info / upcoming |
| `--c-pending` | `#a78bfa` | Pending / medium severity |

**Typography:**

| Token | Value |
|-------|-------|
| `--sans` | `'Inter', system-ui, 'Segoe UI', Roboto, sans-serif` |
| `--mono` | `ui-monospace, 'Fira Code', Consolas, monospace` |
| Base font size | `14px` |

**Spacing / Shape:**

| Token | Value |
|-------|-------|
| `--radius` | `8px` |
| `--radius-lg` | `12px` |
| `--radius-sm` | `4px` |
| `--shadow` | `0 4px 20px rgba(0,0,0,0.45)` |
| `--shadow-sm` | `0 2px 8px rgba(0,0,0,0.3)` |

### Key CSS Component Classes

| Class | Description |
|-------|-------------|
| `.app-shell` | Full-height flex column layout |
| `.app-header` | Sticky top bar, `z-index: 100`, `height: 60px` |
| `.app-main` | Content area, `max-width: 1600px`, centered |
| `.kpi-grid` | Auto-fit grid, min column `200px` |
| `.overview-grid` | 2-column grid (collapses to 1 at `1100px`) |
| `.device-grid` | Auto-fill grid, min column `220px` |
| `.checklist-grid` | Auto-fill grid, min column `300px` |
| `.data-table` | Full-width collapsed table |
| `.badge--*` | Status/severity pill badges |
| `.device-dot--*` | Glowing status indicator dots |
| `.filter-btn.active` | EPAM orange active state |
| `.cta-btn--primary` | EPAM orange filled button |
| `.row--highlight` | Red-tinted row (fault/overdue) |
| `.row--highlight-soft` | Green-tinted row (on-site visitor) |

### Responsive Breakpoints

| Breakpoint | Changes |
|------------|---------|
| `≤ 1100px` | `.overview-grid` → single column |
| `≤ 768px` | Header wraps, nav moves to full-width row 3; KPI and device grids → 2 columns; reduced table padding |
| `≤ 480px` | KPI and device grids → single column |

---

## 10. Build Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `vite` | Start dev server with HMR (default: `http://localhost:5173`) |
| `build` | `vite build` | Production build → `dist/` |
| `preview` | `vite preview` | Serve the `dist/` build locally |
| `lint` | `eslint .` | Run ESLint on all JS/JSX files |

---

## 11. Sensitive Data Audit

**No real secrets or credentials were found in this codebase.**

All data is mock:
- Names, companies, and visitor records are fictional examples
- Location IDs and labels are real city names but contain no sensitive coordinates or access credentials
- No API keys, tokens, passwords, or connection strings are present anywhere

> If this project is extended to connect to a real backend, ensure API keys and connection strings are stored in `.env.local` files (which are already covered by `.gitignore` via the `*.local` pattern).

---

## 12. Known Gaps & Future Work

| Area | Status | Note |
|------|--------|------|
| **Data persistence** | Demo | All evidence, profiles, tours, and reminders are session-only. Auto-saved to `sessionStorage` via `sessionService.js` and restored on page reload. Full persistence requires a backend — see Section 13. |
| **Export (DOCX)** | ✓ Implemented | Full assessment report with cover page, applicable checklist sections, tour records, and open alerts. |
| **Export (CSV — single office)** | ✓ Implemented | Flat 85-control evidence CSV from `Reports` section. |
| **Export (CSV — portfolio)** | ✓ Implemented | Multi-location portfolio CSV from `Portfolio` section. |
| **Print / PDF** | ✓ Implemented | `window.print()` with dedicated print view in `Reports`. |
| **Evidence file attachments** | ✓ Implemented | File picker in Controls inline panel; images ≤ 512 KB stored as data URLs. |
| **Controls → AI deep-link** | ✓ Implemented | "Analyze with AI →" button in evidence panel navigates to EvidenceCollection. |
| **Bulk evidence CSV import** | ✓ Implemented | "Import CSV" in Controls toolbar — previews rows, bulk-applies via `onApplyEvidence`. |
| **Custom reminders** | ✓ Implemented | "+ Add Reminder" form in My Tasks; due-date-based priority; per-location; session-persisted. |
| **Authentication** | Not started | No login or RBAC. Required before production deployment. |
| **Real-time updates** | Not started | No WebSocket or polling. Data is static after initial render. |
| **TypeScript** | Not started | Project uses JSX only. Migration to TypeScript recommended before backend integration. |
| **ITSM integration** | Not started | No ServiceNow / Jira SM integration for evidence or check tracking. |
| **File attachment backend storage** | Not started | Attachment data URLs are session-only. A real backend would store blobs and return URLs. |
| **Timezone display** | Minor gap | Header clock uses browser timezone, not the selected office's `tz` field. |
| **`App.css`** | Cleanup | Contains unused Vite template boilerplate — safe to delete. |
| **`public/icons.svg`** | Cleanup | File exists but is not imported anywhere. |
| **React Compiler** | Deliberate | Not enabled (build performance trade-off noted in README). |
| **Accessibility** | Partial | Icons are `aria-hidden`; navigation has `aria-label`. Full keyboard nav and ARIA for dynamic content (dropdowns, expanded rows) could be improved. |

---

## 13. Backend Integration Roadmap

This section documents how each part of the demo data layer maps to real backend concerns, and what changes will be needed in the frontend when a backend is connected.

---

### Data layer migration strategy

The current `src/data.js` file contains both **data shapes** (which are production-ready) and **mock generation logic** (which will be replaced). The recommended approach is:

1. Keep all reference constants (`LOCATIONS`, `STATUS`, `CHECK_STATUS`, `SYSTEMS`, `CONTROLS`, `CHECKLISTS`, `TOUR_PHASES`, `PROFILE_DEFAULTS`, `ROLE_TABS`, `DOMAIN_EVIDENCE_GUIDE`, `CLASS_INFO`, `APPL_META`, `EVIDENCE_STATUS`, `PROTECTED_AREA_TYPES`) in `data.js` — they are configuration, not mock data.
2. Keep all applicability helper functions (`getApplicability`, `resolveApplicability`, `evidenceExpiry`, `expiryInfo`) in `data.js` — they are pure computation with no API dependency.
3. Replace the builder functions (`makeDevices`, `makeChecks`, `makeAlerts`, `makeVisitors`, `makeReport`) with API fetch calls.
4. Introduce a dedicated `src/api/` or `src/services/` directory for API client functions.

---

### Suggested API endpoints

Each mock builder function maps directly to one logical REST endpoint:

| Mock function | Suggested endpoint | Method | Notes |
|--------------|-------------------|--------|-------|
| `makeDevices(locId)` *(internal)* | `/api/locations/:locId/devices` | GET | Returns live device status |
| `makeChecks(locId)` | `/api/locations/:locId/checks` | GET | Returns scheduled maintenance checks |
| `makeAlerts(locId)` | `/api/locations/:locId/alerts` | GET | Returns active alerts |
| `makeVisitors(locId)` | `/api/locations/:locId/visitors` | GET | Returns visitor log for today |
| `makeReport(locId)` | `/api/locations/:locId/report` | GET | Returns 30-day compliance summary |

**Write operations** (currently local state mutations) will also need endpoints:

| Action | Suggested endpoint | Method |
|--------|--------------------|--------|
| Acknowledge alert | `/api/alerts/:alertId/ack` | PATCH |
| Mark check complete | `/api/checks/:checkId/complete` | PATCH |
| Mark check failed | `/api/checks/:checkId/fail` | PATCH |
| Check in visitor | `/api/visitors/:visitorId/checkin` | PATCH |
| Check out visitor | `/api/visitors/:visitorId/checkout` | PATCH |
| Pre-register visitor | `/api/locations/:locId/visitors` | POST |

---

### Frontend changes required

#### 1. Replace `buildLocationData()` in `App.jsx`

Currently:
```js
const [data, setData] = useState(() => buildLocationData(locId))

useEffect(() => {
  setData(buildLocationData(locId))
}, [locId])
```

After backend integration, this becomes an async fetch with loading and error states:
```js
const [data, setData]       = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError]     = useState(null)

useEffect(() => {
  setLoading(true)
  fetchLocationData(locId)        // calls all 5 endpoints in parallel
    .then(setData)
    .catch(setError)
    .finally(() => setLoading(false))
}, [locId])
```

A loading skeleton and error boundary should be added to `App.jsx` to handle these states gracefully.

#### 2. Add an `src/api/` layer

Recommended structure:
```
src/api/
├── client.js        # Base fetch wrapper (base URL, auth headers, error handling)
├── devices.js       # getDevices(locId)
├── checks.js        # getChecks(locId), patchComplete(id), patchFailed(id)
├── alerts.js        # getAlerts(locId), ackAlert(id), ackAllAlerts(locId)
├── visitors.js      # getVisitors(locId), checkIn(id), checkOut(id), addVisitor(locId, data)
└── reports.js       # getReport(locId)
```

The `client.js` base wrapper should handle:
- Base URL from `import.meta.env.VITE_API_URL` (set in `.env.local`)
- Auth token injection (Bearer token from session/auth provider)
- Consistent error parsing and throwing

#### 3. Vite proxy (development)

To avoid CORS issues during development, add a proxy to `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',   // your backend dev URL
        changeOrigin: true,
      },
    },
  },
})
```

#### 4. Environment variables

Create a `.env.local` file (already gitignored):
```
VITE_API_URL=http://localhost:8080
```

For production, set `VITE_API_URL` in your deployment environment (CI/CD pipeline or hosting platform config). Never commit real values to the repository.

#### 5. Mutation handlers

Components that mutate local state today (`Alerts.jsx`, `Maintenance.jsx`, `Visitors.jsx`) will need to call API endpoints on user actions and either:
- **Optimistically update** local state immediately, then reconcile with the server response, or
- **Re-fetch** the relevant data after a successful mutation (simpler, slightly slower UX).

---

### Real-time updates

Once connected to a live backend, device statuses and alerts will change without user interaction. Options in order of complexity:

| Approach | Complexity | Best for |
|----------|------------|---------|
| **Polling** (`setInterval` re-fetch every 30–60s) | Low | Checks, visitor log, reports |
| **Server-Sent Events (SSE)** | Medium | Alerts and device status (one-way push) |
| **WebSocket** | High | Full bidirectional real-time (e.g. live device heartbeat feed) |

A reasonable first step is polling for all data (every 30s) and upgrading the alerts endpoint to SSE when the backend supports it.

---

### Authentication

Before production, an authentication layer is required. Recommended approach:

- Use an existing EPAM identity provider (SSO/OAuth2/OIDC) rather than building custom auth.
- Store the access token in memory (not `localStorage`) to reduce XSS risk.
- Inject the token as a `Bearer` header in the `client.js` base wrapper.
- Add a route guard in `App.jsx` that redirects unauthenticated users to the login page.
- Consider role-based access: e.g. read-only vs. security guard (can check in/out visitors) vs. admin (can manage checks).

---

### TypeScript migration (recommended before backend integration)

The project currently uses plain JSX. Before adding API calls and async state, migrating to TypeScript is strongly recommended:

1. Rename `*.jsx` → `*.tsx`, `*.js` → `*.ts`
2. Add type definitions for all data shapes (device, check, alert, visitor, report) — these are already well-defined by the mock data structures in `data.js`
3. Switch ESLint config to use `typescript-eslint`
4. Type the API client functions with proper request/response interfaces

This will catch type errors at the API boundary before they reach the UI.
