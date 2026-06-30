# EPAM Physical Security Dashboard — User Guide

> Version 1.4 · June 2026 · For the EPAM Facilities Administration Team

---

## Contents

1. [What this dashboard is](#1-what-this-dashboard-is)
2. [Quick start](#2-quick-start)
3. [Navigation overview](#3-navigation-overview)
4. [Tab-by-tab reference](#4-tab-by-tab-reference)
   - 4.1 Overview
   - 4.2 My Tasks ← *custom reminders new in v1.4*
   - 4.3 Tours
   - 4.4 Alerts
   - 4.5 Reports ← *DOCX / CSV / PDF export new in v1.4*
   - 4.6 Controls ← *file attachments, CSV import, AI deep-link new in v1.4*
   - 4.7 Portfolio ← *CSV export new in v1.4*
   - 4.8 Setup (Office Profile)
   - 4.9 Evidence Collection
5. [AI Evidence Collection — setup & usage](#5-ai-evidence-collection--setup--usage)
6. [Session save & restore](#6-session-save--restore)
7. [Architecture & data model](#7-architecture--data-model)
8. [Roadmap — next steps](#8-roadmap--next-steps)

---

## 1. What this dashboard is

This is a **browser-based physical security audit readiness tool** built for the entire EPAM Facilities Administration team — managers, location administrators, and regional coordinators. It addresses four core operational challenges:

| Challenge | How the dashboard helps |
|-----------|------------------------|
| Manual coordination through excessive meetings | Centralised task queue per office: members see what to do, managers see overall progress |
| No real-time tracking of readiness or risk | Live audit progress with per-domain evidence coverage and expiry detection |
| Tracking spread across emails, chats, and spreadsheets | Single source of truth for evidence status across all 141 offices |
| Facilities team unfamiliar with control requirements during audits | Plain-language task guidance and domain-specific evidence submission hints per control |

**Two usage modes:**

- **Location Admin Member** — sees their assigned office's task queue (My Tasks), conducts digital tours, and uploads evidence documents to satisfy controls
- **Regional / Global Manager** — monitors the Portfolio view across all offices, tracks readiness %, identifies which offices need attention, and reviews compliance trends

The dashboard tracks **85 security controls** across 8 domains, manages **141 global EPAM offices** with per-office system profiles, and produces evidence records suitable for internal and external audits.

The dashboard is 100% client-side (React + Vite SPA) with no backend database. An optional **local AI proxy server** (Express.js + Claude API) enables AI-assisted evidence classification.

---

## 2. Quick start

### Standard launch (dashboard only)

```bash
# 1. Navigate to the project folder
cd C:\Users\Denis_Chen\AITest\security-dashboard

# 2. Install dependencies (first time only)
npm install

# 3. Start the dashboard
npm run dev
# Open: http://localhost:5173
```

### Full launch (dashboard + AI proxy)

```bash
# 1. Copy the environment template and add your API key
cp .env.example .env
# Edit .env and set:  ANTHROPIC_API_KEY=sk-ant-api03-...

# 2. Start both servers in one terminal
npm run dev:full
# Vite dashboard → http://localhost:5173
# AI proxy       → http://localhost:3001
```

**Getting an Anthropic API key:** Sign in at [console.anthropic.com](https://console.anthropic.com), go to API Keys, and create a new key. The AI features use the `claude-sonnet-4-6` model (~$0.003 per 1 000 input tokens).

---

## 3. Navigation overview

The top navigation bar shows **only the tabs relevant to your role**. Select the office location with the **location picker** (top-right). Use the **Member / Both / Manager role toggle** to switch between views.

| Tab | Visible to | Purpose |
|-----|-----------|---------|
| **Overview** | Both, Manager | At-a-glance health: office KPIs (Both) or portfolio health KPIs (Manager) |
| **My Tasks** | Both, Member | Computed work queue — what's due, overdue, or expiring for this office |
| **Tours** | Both, Member | Digital office tour checklist — conduct walks and auto-populate evidence |
| **Alerts** | All roles | Real-time security alerts — acknowledge, filter by severity/system |
| **Reports** | Both, Manager | Compliance summary report for the selected office |
| **Controls** | All roles | 85-control audit checklist — view applicability, record evidence, see expiry |
| **Portfolio** | Both, Manager | Multi-office readiness table across all 141 EPAM locations |
| **Setup** | Both, Member | Office profile — configure systems/areas, live impact preview |
| **Evidence** | Both, Member | Upload evidence documents, auto-classify with AI |

### Role toggle

The **Member / Both / Manager** toggle (header right, next to the clock) filters which tabs are visible and how the Overview is displayed:

| Role | Visible tabs | Overview style |
|------|-------------|----------------|
| **Member** | My Tasks · Tours · Alerts · Controls · Setup · Evidence | Office-focused: alerts, tour status, audit progress, compliance |
| **Both** *(default)* | All 9 tabs | Office-focused: same as Member |
| **Manager** | Overview · Portfolio · Alerts · Reports · Controls | Portfolio health: total offices, avg readiness, tour issues, at-risk count — followed by current office widgets |

When you switch to a role whose tabs do not include the currently active tab, the dashboard automatically navigates to the first tab in the new role's set.

> In Phase 3 (backend), this toggle will map to real access-controlled roles with EPAM corporate identity. **Both** is the default until backend roles exist, so no team member is locked out of any tab.

### Office location picker

Click the location button (top-right corner). A two-level dropdown shows **51 countries** on the left and the cities for the selected country on the right. Each office shows its class badge (C1/C2/C3). Switching location reloads all data for that office.

### Office classes

| Class | Workplace threshold | Significance |
|-------|-------------------|--------------|
| **Class 1** | > 500 workplaces | All 85 controls may apply |
| **Class 2** | 100–500 workplaces | Subset of controls; some Class 1-only controls excluded |
| **Class 3** | < 100 workplaces | Further reduced control set |
| **Unclassified** | (no class assigned) | Class-based filtering unavailable |

---

## 4. Tab-by-tab reference

### 4.1 Overview

The dashboard home. Its content changes based on your role.

#### Member / Both view

Four office-focused summary cards:

- **Open Alerts** — unacknowledged alert count; critical count highlighted
- **Tour Status** — days since last tour, overdue indicator based on configured frequency
- **Audit Progress** — percentage of controls evidenced; turns red if any evidence records have expired
- **Compliance (30d)** — rolling 30-day check pass rate

#### Manager view

Four portfolio-level summary cards (clicking any card opens the Portfolio tab):

- **Total Offices** — 141 global offices; sub-text shows how many have recorded evidence
- **Avg Readiness** — average evidence coverage % across all offices with data
- **Tour Issues** — number of offices with an overdue tour
- **At Risk (<50%)** — number of offices with evidence coverage below 50%

A "View full portfolio →" link sits above the cards. Below the cards, a "**Current Office:**" divider separates the portfolio section from the current office's widgets.

#### Shared widgets (all roles)

Below the KPI cards:
- **Recent Alerts** — five latest alerts; click "View all →" to go to Alerts
- **Audit Evidence by Domain** — evidence coverage for each of the 8 domains; click "Review →" to go to Controls
- **Tour Activity** — recent tour log with pass/fail summary; click "All tours →" to go to Tours

---

### 4.2 My Tasks

The **computed work queue** for the current office. Automatically builds a prioritised list of what needs to be done — no manual task creation required.

#### Setup prerequisite banner

If the office has no saved profile, an **amber banner** appears at the top of My Tasks:

> ⚠ **[Office name]** has no office profile configured. Control applicability and tour checklist items may be inaccurate. **Configure Setup →**

Click **Configure Setup →** to jump to the Setup tab and fill in the office profile. Tasks will become more accurate once the profile is saved, because control applicability (Mandatory vs. N/A) depends on which systems and protected areas are configured.

#### How tasks are generated

Tasks are derived from four sources:
1. **Tour schedule** — if the office tour is overdue or has never been conducted
2. **Mandatory controls with no evidence** — every mandatory control without a record appears as a "To Do" task
3. **Evidence expiry** — records past their expiry date become "Overdue" tasks; records expiring within 30 days become "Due Soon" tasks
4. **Non-compliant evidence** — any control marked Non-compliant appears as "Overdue" with remediation guidance
5. **Custom reminders** — user-created tasks (see below)

#### Priority groups

| Priority | Colour | Condition |
|----------|--------|-----------|
| **Overdue** | Red | Evidence expired, non-compliant records, tour significantly overdue, custom task past due date |
| **Due Soon** | Amber | Evidence expiring within 30 days, tour due within one cycle, custom task due within 7 days |
| **To Do** | Grey | Mandatory controls with no evidence yet, custom tasks without a due date or due later |

#### Task cards

Each task card shows:
- **Task type badge** — Tour Required / No Evidence Yet / Evidence Expired / Expiring Soon / Non-compliant / Reminder
- **Control number** — click "Review" to jump directly to that control
- **Control description** — plain-language statement of what the control requires
- **Frequency** — how often this control needs to be re-evidenced (drives expiry)
- **Evidence guide** — what to submit (domain-level: e.g. "AACS admin list with manager sign-off, visitor log, or access review report" for Access Control controls)
- **Action button** — Start Tour / Upload / Review — navigates directly to the relevant tab

#### Custom reminders

Use the **+ Add Reminder** button (top-right of the section header) to create a personal task for the current office. A form appears with:

| Field | Required | Description |
|-------|----------|-------------|
| **Label** | Yes | Short description of the reminder |
| **Due date** | No | If set, drives priority (overdue / due-soon / pending) |
| **Notes** | No | Extra context or instructions |
| **Category** | No | General / Evidence / Tour / Setup — determines the action link |

Custom reminders appear in the same priority groups as auto-generated tasks. Each shows a **× dismiss** button to remove it when done. Reminders are saved per office and survive page reloads (included in the auto-save session).

#### Filter bar

Use the summary chips at the top to filter by: All / Overdue / Due Soon / To Do.

> **Tip:** Start each working session on My Tasks to see exactly what needs attention. When a new compliance cycle starts, expired evidence surfaces automatically without any manual triage. Use custom reminders for one-off follow-ups like "Chase contractor for fire inspection cert by 30 Jun".

---

### 4.3 Tours

The **digital office tour** feature. Conduct a structured walkthrough and automatically generate evidence records for every control you observe.

#### Setup prerequisite banner

If the office has no saved profile, an **amber banner** appears at the top of Tours. The checklist items are filtered by the office profile — without a profile, all items visible to your office class are shown, but items that depend on specific systems (CCTV, loading bay, etc.) may be over- or under-included. Click **Configure Setup →** in the banner to complete the profile first.

#### Tour schedule

At the top of the tab a schedule card shows:
- **Status badge** — "On track" (green), "Overdue" (red), or "No tours recorded yet" (grey)
- **Last tour** — date, time, and name of the person who conducted it
- **Frequency selector** — set the expected tour cadence: Daily / Weekly / Monthly

The overdue calculation is simple: if more days have passed since the last tour than the frequency allows, the badge turns red and the Overview KPI shows "Tour Overdue".

#### Starting a tour

Click **Start New Tour**. The checklist view opens showing:
- A progress bar: `0/N items` where N is the number of applicable items for this office
- A **Conducted by** field (enter your name)
- All applicable phases in order

#### Tour phases and items

The checklist follows the EPAM Office Tour Walkthrough structure — 7 phases, up to 39 items. Items are filtered dynamically based on the office's Setup profile:

| Phase | Covers | Profile condition |
|-------|--------|-------------------|
| 1 — Reception & Entrance | Visitor ID, escort, badge use | Always shown |
| 2 — Office Perimeter & Entry Points | Doors, barriers, CCTV signage | Loading bay items: `loadingBay=true`; CCTV signage: CCTV installed |
| 3 — General Office Floor | Clear desk, screens, shredders, cables, detectors, extinguishers, exits | CCTV camera checks: CCTV installed; voice alarm: Class 1 only |
| 4 — Protected Areas | Protected area access control, AACS server, CCTV NVR, temp/humidity | Only if protected areas configured in Setup |
| 5 — Key Storage | Key cabinet, key labelling | Only if mechanical keys enabled |
| 6 — Infrastructure & Utilities | UPS, generator, HVAC | Generator item: generator present; HVAC: Class 1 only |
| 7 — Security System Quick Checks | CCTV timestamps, login, retention | Only if CCTV is EPAM-managed |

Each checklist item shows:
- **Check name** — what to verify
- **Good looks like** — a concrete description of a passing observation

#### Recording results

For each item, click one of three buttons:
- **✓ OK** — observed, compliant
- **✗ Fail** — issue found (a notes textarea appears for you to describe the issue)
- **— N/A** — not applicable in this specific area

Items you mark OK turn light green; Fail items turn light red. The phase header shows `X/Y` progress and turns green with a checkmark once all items are done.

#### Completing the tour

Once all applicable items have a result, the **Complete Tour & Apply Evidence** button becomes active. Optionally add overall tour notes, then click the button.

What happens on completion:
1. A tour record is saved (date, time, conductor, all results and notes)
2. Evidence records are automatically created for every control referenced by the tour items:
   - If all checks for a control were OK → status set to **Compliant**
   - If all were Fail → **Non-compliant**
   - If mixed OK/Fail → **Partial**
   - N/A items are skipped
3. A success banner confirms how many controls were evidenced
4. The Controls tab immediately reflects the new records

#### Tour log

The log shows all past tours for this office (most recent first). Each entry shows date, conductor name, pass/fail count, and any overall notes.

> **Tip:** The tour is the most efficient way to build audit evidence for the 20+ controls that cover physical walkthroughs. A 30-minute tour can populate evidence for roughly a quarter of the mandatory control library in one pass.

---

### 4.4 Alerts

All security alerts for the selected office. Each alert shows severity (Critical / High / Medium / Low / Info), system, description, and age.

- **Acknowledge** — marks an alert as reviewed (it turns grey and moves to the bottom; use "Show acknowledged" to see it)
- **Filters** — Severity and System dropdowns narrow the list

---

### 4.5 Reports

A compliance summary and **export hub** for the selected office.

#### Readiness summary

Shows an Export Readiness score for the current office with items grouped by:
- **Blockers** (red) — critical gaps that must be resolved before an audit
- **Warnings** (amber) — items that need attention
- **OK** (green) — items in good shape

#### Export options

Three export buttons appear once the office has a saved profile:

| Button | Output | What it includes |
|--------|--------|-----------------|
| **Export as DOCX** | `.docx` file | Cover page · Applicable checklist sections with evidence status per row (colour-coded) · Appendix A: tour records · Appendix B: open alerts |
| **Export as CSV** | `.csv` file | All 85 controls flat: Control No, Domain, Name, Class Applicability, Status, Notes, File Reference, Last Checked, Expiry |
| **Print / PDF** | Browser print dialog | Clean print layout of the readiness summary — save as PDF from the browser |

> **DOCX tip:** Only checklist sections that apply to your office are included in the report — sections for protected areas or systems not configured in your Setup profile are automatically omitted. Fill in the Setup profile before exporting for the most accurate report.

---

### 4.6 Controls

The **audit readiness checklist** — the core of the audit preparation workflow.

#### Setup prerequisite banner

If the office has no saved profile, an **amber banner** appears at the top of Controls:

> ⚠ **[Office name]** has no office profile configured. Control applicability and tour checklist items may be inaccurate. **Configure Setup →**

The class banner below it also flags this in amber text: "Office profile not configured — system-specific controls may be inaccurate." Until the profile is saved, controls that depend on systems (AACS, CCTV, etc.) or protected areas will default to the class-only applicability rules.

#### Reading the control list

Controls are filtered by the office profile:
- **Mandatory (M)** — required for this office's class; shown in full
- **Optional (O)** — recommended; shown with lower weight
- **Not Applicable (N/A)** — excluded because a system or area is not present
- **Not Required (—)** — control class threshold not met (e.g. Class 1-only controls for a Class 3 office)

The **applicability reason** line (grey italic text under the control description) explains exactly why a control is N/A or excluded.

#### Evidence expiry chips

When evidence has been recorded, a coloured expiry chip appears next to the status badge:
- **Green** — "Valid Xd" — evidence is current and within cycle
- **Amber** — "Xd left" — evidence expires within 30 days
- **Red** — "Expired" — evidence cycle has passed; the record needs refreshing

Expiry is calculated from the control's frequency: A (annual, 365d) · H (semi-annual, 180d) · Q (quarterly, 90d) · M (monthly, 30d) · C (continuous, 30d). Triggered-only controls (T) do not expire.

#### Audit progress bar

At the top of the Controls tab, a segmented bar shows:
- **Green** — Compliant records
- **Amber** — Partial records
- **Red** — Non-compliant records
- **Grey** — N/A Confirmed records

Chips show the count for Reviewed, Pending, and the overall percentage reviewed.

#### Recording evidence manually

1. Click the **Review** button (chevron icon) on any control row
2. The inline evidence panel opens below the row
3. Select a status: **Compliant / Partial / Non-compliant / N/A Confirmed**
4. Type notes (what evidence exists, what gap was found, etc.)
5. Enter your name in "Checked by"
6. Optionally **attach a file** (see below)
7. Click **Save**

The control row updates immediately with a coloured status badge and expiry chip. Click the chevron again to edit or click **Clear** to remove the record.

#### Attaching a file to a control record

Inside any open evidence panel, click **Attach file** to pick a file from your computer:

- **Images ≤ 512 KB** (JPEG, PNG, etc.) — stored inline with the record; a thumbnail preview appears in the panel
- **Images > 512 KB** and **non-image files** (PDF, Word, Excel) — only the filename is stored (the file itself is not stored in the browser)

A **paperclip chip** showing the filename appears on the control row whenever an attachment is saved. The filename is also included in CSV and DOCX exports as the "File Reference" column.

To remove an attachment, open the panel and click the **×** button next to the filename.

#### Analyze with AI

At the bottom of every evidence panel, an **Analyze with AI →** button navigates directly to the Evidence Collection tab with the AI proxy, letting you upload a document for automatic classification of this and other controls. The panel closes and Evidence opens so you can start the AI workflow immediately.

#### Bulk import evidence from CSV

Use the **Import CSV** button in the filter bar to bulk-populate evidence from a spreadsheet.

**Expected CSV format:**

| Column | Required | Values |
|--------|----------|--------|
| `Control No` | Yes | e.g. `1.1`, `2.3.4` |
| `Status` | Yes | `compliant`, `noncompliant`, `partial`, `naconfirmed` |
| `Notes` | No | Free text |
| `File Reference` | No | Filename string |

After you select a CSV file:
1. A **preview** appears showing the first 5 valid rows with colour-coded status chips
2. The total number of rows ready to import is shown
3. Click **Apply Import** to save all rows at once; or **Dismiss** to cancel

> **Tip:** The CSV downloaded from the **Export as CSV** button in Reports is already in the correct format — you can edit it in Excel and re-import to update evidence in bulk.

#### Evidence from Tours

Controls evidenced via the Tours tab appear with `source: 'tour'`. They can be edited like any other record. The conductor's name appears in "Checked by".

#### Evidence from AI

Controls classified by the AI Evidence Collection feature appear with the source filename and a confidence badge. Review and adjust them in the evidence panel if needed.

#### Filtering controls

Use the filter bar above the list to show:
- All controls
- Mandatory only
- Optional only
- Reviewed (has an evidence record)
- Unreviewed (no evidence yet)

---

### 4.7 Portfolio

The **multi-office readiness overview** for managers. Displays all 141 EPAM offices in a sortable table so you can immediately identify which locations need attention.

#### Summary KPIs

Five headline numbers at the top:
- **Total Offices** — always 141
- **Avg Readiness** — average evidence coverage % across all offices
- **No Evidence Yet** — offices where zero mandatory controls have evidence
- **Expired Evidence** — offices with at least one expired evidence record
- **Tour Issues** — offices with an overdue or missing tour

#### Office table

Each row shows one office:

| Column | Description |
|--------|-------------|
| **Office** | City name; ⚠ icon if the office profile has not been configured |
| **Country** | Country name |
| **Class** | Class 1/2/3 badge; — if unclassified |
| **Readiness** | Evidence % with colour-coded mini bar (green ≥80%, amber ≥50%, red <50%) |
| **Mandatory** | `evidenced / mandatory` count for this class |
| **Expired** | Count of expired evidence records; ✓ if none |
| **Last Tour** | Date of most recent tour; ⚠ if overdue; "No tours" if none recorded |
| **Action** | "Open →" — switches the dashboard to that office for detailed work |

#### Sorting and filtering

- Click any column header to sort ascending; click again to sort descending
- Use the search box to filter by office name or country
- Default sort: Readiness % ascending (worst-performing offices first)

#### Export All Offices CSV

The **Export All Offices CSV** button (toolbar, right of the search box) downloads a flat CSV file covering every office. Columns:

`Office · Country · Class · Readiness % · Evidenced · Mandatory · Expired · Tour Status · Last Tour · Tour Frequency`

This is useful for reporting to leadership or loading into Excel/Power BI for further analysis. The export reflects all evidence data currently in your session.

> **Tip:** As a manager, start your weekly review on Portfolio. Sort by Readiness ascending to identify the most at-risk offices. Click "Open →" on any row to jump directly to that office's My Tasks or Controls tab. Export the portfolio CSV for a weekly status report.

---

### 4.8 Setup (Office Profile)

Configure the **systems and protected areas present at this office**. This profile drives which controls appear as Mandatory vs. N/A in the Controls tab, and which tour items appear in the Tours tab.

#### Security Systems

Four system cards with three states (EPAM-managed / Landlord-managed / Not installed):
- **Electronic Access Control (AACS)** — affects 13 controls (domain 2.1.x)
- **CCTV / Video Surveillance** — affects 14 controls (domain 3.x)
- **Mechanical Key System** — affects 6 controls (domain 2.2.x)
- **EPAM-owned Generator** — affects 1 control (5.1.3)

#### Protected Areas (Appendix B)

Select all protected area types present at this office. These map directly to Appendix B of the EPAM Physical & Infrastructural Security Policy:

| Group | Areas |
|-------|-------|
| **IT Areas** | Data Center, Server Room, Communication Room, Backup Tape Storage |
| **ODCs** | Physical ODC |
| **R&D** | R&D Laboratory |
| **Stocks & Archives** | Stock (>$100K assets), Paper Archive |
| **Other** | Freestanding Rack / Box, Generator Area |

#### Other Facilities

- **Loading / Receiving Bay** — affects control 1.5 and Phase 2 of the office tour

#### Live Impact Preview

Shows in real time how the current profile settings change the count of Mandatory / Optional / N/A / Not Required controls. Update the profile and watch the numbers change before saving.

#### Saving

Click **Save Profile** to apply the profile to the Controls tab and Tours tab. The "unsaved changes" notice appears whenever there are unapplied edits. Click **Discard Changes** to revert, or **Reset to Defaults** to clear all settings.

---

### 4.9 Evidence Collection

The AI-assisted evidence upload feature. Lets you upload a completed audit document and have Claude automatically classify which controls are evidenced.

**This feature requires the AI proxy server to be running.** See [Section 5](#5-ai-evidence-collection--setup--usage) for full setup.

#### Step 1 — Upload document

Drag and drop a file onto the upload zone, or click to browse. Supported formats:
- **.docx** — Microsoft Word (most EPAM templates)
- **.txt / .csv / .md** — Plain text

For PDF files: open the PDF, select all text (Ctrl+A), copy, and paste into the text box below the upload zone.

After upload, the file name and extracted character count are shown. Click **×** to remove the file and start over.

You can also **paste text directly** into the text area without uploading a file.

#### Step 2 — Select document type

Pick the type that best matches your document. This helps the AI focus its analysis:

| Type | Examples |
|------|---------|
| Office Tour Checklist | EPAM_Onsite_security_assessment_checklist.docx |
| Visitor Log Review | Monthly visitor register export |
| AACS Audit Report | Access control system review from IT/FM |
| Key Register Review | Key issue/return log |
| CCTV System Check | Camera health and coverage report |
| Fire Safety Inspection | Fire equipment inspection certificate |
| Maintenance Report | Service log from contractor |
| Security Assessment | Previous audit or gap analysis |
| Other Document | Any other relevant document |

#### Step 3 — Analyse with AI

Click **Analyse Document**. The document text is sent to the local proxy (port 3001), which calls the Claude API. Analysis takes 15–30 seconds for a typical document.

The AI analyses only the controls applicable to this office (based on class and profile). It skips controls not mentioned in the document.

#### Step 4 — Review suggestions

After analysis, each classified control appears as a **suggestion card** showing:
- Control number and description
- AI-proposed status (Compliant / Partial / Non-compliant / N/A Confirmed)
- Confidence level (High / Medium / Low)
- Notes explaining what in the document supports this classification
- Warning if a record already exists (applying will overwrite it)

All suggestions start **approved** (green border). Click **Reject** on any suggestion you disagree with. Use **Approve all** / **Reject all** for bulk actions.

#### Apply to Controls

Click **Apply N to Controls** to push all approved suggestions into the Controls tab as evidence records. Each record is tagged with:
- The source filename
- `checkedBy: "AI — filename.docx"`
- The confidence level

After applying, open the **Controls** tab to review the auto-populated records and make any manual adjustments.

---

## 5. AI Evidence Collection — setup & usage

### First-time setup

1. **Get an API key** from [console.anthropic.com](https://console.anthropic.com) (you need an Anthropic account with billing enabled)
2. In the project folder, copy the template:
   ```
   cp .env.example .env
   ```
3. Open `.env` and replace the placeholder:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-YOUR-KEY-HERE
   ```
4. Never commit `.env` — it is already in `.gitignore`

### Starting the proxy server

Option A — two separate terminals:
```bash
# Terminal 1
npm run dev        # starts Vite on port 5173

# Terminal 2
npm run server     # starts proxy on port 3001
```

Option B — single terminal:
```bash
npm run dev:full   # starts both together with colour-coded output
```

### Proxy status indicator

The Evidence tab shows a status banner at the top:

| Banner colour | Meaning |
|---------------|---------|
| **Green** — "AI proxy connected" | Ready to analyse |
| **Amber** — "AI proxy not running" | Start the proxy server |
| **Amber** — "API key not configured" | Add the key to `.env` and restart the proxy |

### Cost estimate

Each analysis call sends the document text plus the control list to Claude. For a typical EPAM security checklist (~10 pages):
- Input tokens: ~5 000–8 000
- Output tokens: ~2 000–4 000
- Approximate cost: **$0.02–0.04 USD per analysis**

The token count is shown in the Analysis Summary box after each run.

### Tips for best results

- **Use the correct document type selector** — telling the AI it's an "Office Tour Checklist" rather than "Other Document" significantly improves accuracy
- **Complete the Setup profile first** — the AI only receives controls that are applicable to the selected office
- **For long documents**, the text is capped at 28 000 characters. If your document is larger, paste only the most relevant sections
- **Always review AI suggestions** before applying — the confidence badge (High / Medium / Low) indicates how certain the AI is
- **Low-confidence suggestions** deserve extra scrutiny; treat them as hints, not conclusions
- After applying, open the Controls tab and **spot-check a few records** to verify the classification is accurate

---

## 6. Session save & restore

All your work is automatically saved to browser `sessionStorage` every 0.8 seconds after any change. This includes:

- Current location and active tab
- Alert acknowledgement states
- Office profiles (all locations)
- Control evidence records (all locations), including file attachments
- Tour records and frequency settings (all locations)
- Custom reminder tasks (all locations)

When you reopen the dashboard, a **session restore banner** appears offering to resume from the last save or start fresh.

**Limitations:**
- Session data is stored in the browser — clearing browser data or using a different browser will not show the session
- There is no multi-user sharing — each browser maintains its own session
- localStorage capacity is typically 5–10 MB; very large evidence notes or many tour records across many offices could eventually hit this limit

---

## 7. Architecture & data model

### Technology stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, vanilla CSS (no CSS framework) |
| State | React `useState` / `useCallback` / `useMemo` (no external state library) |
| Persistence | Browser `localStorage` via `sessionService.js` |
| AI proxy | Node.js 18+, Express 4, `@anthropic-ai/sdk` |
| AI model | `claude-sonnet-4-6` (tool use / structured output) |
| DOCX parsing | mammoth.js (browser-compatible) |

### Key source files

| File | Purpose |
|------|---------|
| `src/data.js` | All data: 85 controls, 8 domains, 141 offices, `TOUR_PHASES`, `DOMAIN_EVIDENCE_GUIDE`, `evidenceExpiry()`, `expiryInfo()`, `resolveApplicability()` |
| `src/App.jsx` | Root state: location, profiles, evidence, tours, role; session save/restore; section routing |
| `src/Header.jsx` | Navigation bar, role toggle (Member/Both/Manager), tab filtering per role, location picker |
| `src/SetupBanner.jsx` | Amber prerequisite banner shown in My Tasks, Tours, and Controls when no profile is saved |
| `src/MyTasks.jsx` | Computed work queue: tour overdue, expired/expiring evidence, missing mandatory evidence |
| `src/Portfolio.jsx` | Multi-office readiness table across all 141 EPAM locations |
| `src/Tours.jsx` | Office tour tab: schedule status, frequency selector, 7-phase checklist, auto-evidence generation |
| `src/Controls.jsx` | Audit checklist with progress bar, inline evidence panels, expiry chips |
| `src/Overview.jsx` | Dashboard home: KPI cards, recent alerts, domain progress, tour activity |
| `src/OfficeProfile.jsx` | Setup tab — system cards, protected area multi-select, live impact |
| `src/EvidenceCollection.jsx` | AI evidence upload, extraction, classify, review workflow |
| `src/sessionService.js` | localStorage read/write with schema versioning |
| `server/index.js` | Express proxy — `/api/health` and `/api/classify` endpoints |

### Evidence expiry model

Evidence expiry is computed on-the-fly from the control's `freq` field and the record's `checkedAt` timestamp — no stored expiry date is required.

```
evidenceExpiry(freq, checkedAt) → ISO expiry date | null
```

The function extracts the **shortest formal review period** from the freq string:
- `A` (annual) → 365 days
- `H` (semi-annual) → 180 days
- `Q` (quarterly) → 90 days
- `M` (monthly) → 30 days
- `C` alone (continuous monitoring) → 30 days re-check
- `T` alone (triggered by event) → null (no periodic expiry)
- Combinations: `Q + W` → 90d (weekly is operational, quarterly is the formal evidence cycle)

`expiryInfo(freq, checkedAt)` returns `{ expired, daysLeft, label, css }` for UI display.

### Control applicability model

Control applicability is resolved by `resolveApplicability(control, classNum, profile)`:

1. **Class threshold** — if the control's class field for this class is `'—'`, return `'—'` (not required for this class)
2. **System/facility condition** — if the control is `'M*'` (mandatory conditional), check whether the required system/area is present in the profile
3. Return `{ appl, reason }` — `appl` is one of `'M'`, `'O'`, `'N/A'`, `'—'`

The same profile conditions govern which phases and items appear in the Tours tab checklist.

### Evidence data model

```
{ [locId]: { [controlNo]: EvidenceRecord } }
```

An `EvidenceRecord` contains:
```javascript
{
  status:      'compliant' | 'partial' | 'noncompliant' | 'naconfirmed',
  notes:       string,
  checkedBy:   string,
  checkedAt:   ISO string,
  source?:     'ai' | 'tour',
  sourceFile?: string,
  confidence?: 'high' | 'medium' | 'low',
}
```

### Tours data model

```
{ [locId]: { frequency: 'daily'|'weekly'|'monthly', records: TourRecord[] } }
```

A `TourRecord` contains:
```javascript
{
  id:           string,
  conductedBy:  string,
  conductedAt:  ISO string,
  phaseResults: { [phaseId]: { [rowKey]: { result: 'ok'|'fail'|'na', notes?: string } } },
  notes:        string,
  summary:      { ok, fail, na, total },
}
```

---

## 8. Roadmap — next steps

The dashboard is built in phases. Below is the full planned roadmap with estimated effort.

### Phase 1 (complete) — Core dashboard

- ✅ Real control library (85 controls, 8 domains)
- ✅ 141 offices across 51 countries with two-level picker
- ✅ Class-aware control display (Class 1/2/3)
- ✅ Office Profile with system/facility awareness
- ✅ Evidence & Check workflow (inline evidence panels, audit progress bar)
- ✅ Protected area multi-select (10 types per Appendix B)
- ✅ AI Evidence Collection tab (local proxy + Claude classification)
- ✅ Session save/restore (localStorage)
- ✅ Office Tours tab (7-phase checklist, auto-evidence generation, tour log)

---

### Phase 1b — "Can do now" (complete)

**Goal:** Make the dashboard immediately useful for the full Facilities Admin team — both location members and managers — without requiring any backend changes.

| Feature | Description | Status |
|---------|-------------|--------|
| **Evidence expiry tracking** | `evidenceExpiry()` helper derives expiry date from control `freq` field; expiry chips (green/amber/red) appear on every evidenced control row | ✅ Done |
| **My Tasks tab** | Computed work queue: tour overdue, expired/expiring evidence, missing mandatory evidence — grouped by Overdue / Due Soon / To Do with plain-language guidance per control | ✅ Done |
| **Domain-level evidence guidance** | `DOMAIN_EVIDENCE_GUIDE` provides "what to submit" hints per domain (e.g. "AACS admin list with manager sign-off" for Access Control); shown in My Tasks cards | ✅ Done |
| **Portfolio view** | Multi-office readiness table across all 141 locations — sortable by readiness %, expired evidence, tour status; "Open →" navigates directly to any office | ✅ Done |
| **Role selector** | Member / Both / Manager three-button toggle in the header; each role shows only its relevant tabs (Member: 6 operational tabs; Manager: 5 oversight tabs; Both: all 9). Manager Overview shows portfolio health KPIs; Member/Both Overview shows office-focused KPIs. Switching role auto-navigates if the active tab is not in the new role's set. | ✅ Done |
| **Setup prerequisite banner** | Amber banner with "Configure Setup →" action shown at the top of My Tasks, Tours, and Controls when the office has no saved profile — prevents users from acting on inaccurate control applicability | ✅ Done |

---

### Phase 2 — Export & reporting (complete)

**Goal:** Produce audit-ready outputs directly from the dashboard.

| Feature | Status | Description |
|---------|--------|-------------|
| **DOCX export** | ✅ Done | Full assessment report: cover page, applicable checklist sections with evidence colour-coding, tour records, open alerts |
| **CSV export (single office)** | ✅ Done | All 85 controls with status, notes, file reference, and expiry — downloadable from Reports |
| **CSV export (portfolio)** | ✅ Done | All offices with readiness %, tour status, and evidence counts — downloadable from Portfolio |
| **Print / PDF** | ✅ Done | `@media print` CSS with a dedicated flat print view in Reports; save as PDF from browser |
| **Evidence file attachments** | ✅ Done | File picker in every Controls evidence panel; images stored as data URLs; filename included in exports |
| **Bulk CSV import** | ✅ Done | "Import CSV" in Controls toolbar — preview + bulk-apply; compatible with the exported CSV format |
| **Custom reminders** | ✅ Done | User-created tasks with due dates, notes, and categories in My Tasks; session-persisted |
| **Tour report export** | Not started | Export a tour log as PDF or Word for physical sign-off |
| **My Tasks export** | Not started | Export the current task queue as a checklist for offline handover |

---

### Phase 3 — Backend & team collaboration (estimated: 4–6 weeks)

**Goal:** Replace browser localStorage with a shared backend, enabling the full Facilities Admin team to collaborate on audit readiness — members submit evidence, managers assign tasks and approve submissions, and the organisation has a single live view of compliance across all offices.

**User model:**

| Role | Scope | Capabilities |
|------|-------|-------------|
| **Location Admin Member** | 1–3 assigned offices | Upload evidence, conduct tours, view their task queue, submit evidence for manager review |
| **Regional Manager** | 10–30 offices by region | Assign tasks to members, review/approve submitted evidence, see regional portfolio |
| **Global Manager / PSEC** | All 141 offices | Full portfolio visibility, approve regional exceptions, configure control thresholds |

**Feature list:**

| Feature | Description |
|---------|-------------|
| **REST API + database** | Express API with PostgreSQL (or Supabase) replacing `sessionService.js`; real-time sync between all users on the same office |
| **Task assignment** | Managers assign specific controls or My Tasks items to named team members; assignees see tasks labelled with the assigning manager's name |
| **Evidence submission workflow** | Members submit evidence records with "Pending review" status; managers review, comment, and approve or reject; rejected records return to the member with feedback |
| **Approval audit trail** | Every evidence record shows its full history: submitted by, reviewed by, approved/rejected at, comments — satisfying external audit requirements |
| **Real-time team activity** | Activity feed showing who uploaded what evidence, who conducted a tour, which controls changed status — visible to all team members of the office |
| **Cross-office manager view** | Portfolio tab becomes live (not session-local): managers see real-time readiness % across their region, not just their own browser's data |
| **Notification system** | In-app and email/Teams notifications: new task assigned, evidence submitted for review, evidence approved/rejected, tour overdue, evidence expiring in 7 days |
| **Evidence templates** | Standardised submission templates per control domain (e.g. "AACS review checklist" for Access Control controls); ensures consistent evidence quality across offices |
| **Data backup** | Scheduled export of all evidence records to SharePoint or S3 for DR purposes |

**Architecture note:** The React frontend stays the same; only the persistence layer changes from `sessionService.js` to API calls. The role toggle in the header maps directly to backend roles.

---

### Phase 4 — Azure AD SSO & EPAM identity (estimated: 2–3 weeks)

**Goal:** Integrate EPAM corporate identity so every team member signs in with their EPAM account, roles and office access are auto-configured, and the "Conducted by / Checked by" fields are populated automatically — eliminating manual name entry and the risk of incorrect attribution.

| Feature | Description |
|---------|-------------|
| **Azure AD OAuth (MSAL.js)** | Sign in with EPAM corporate account (`@epam.com`); no separate credentials to manage |
| **Role auto-assignment** | EPAM AD group membership determines role: members of the `Facilities-Admin-<location>` group become Location Admin Members for that office; members of `PSEC-Regional-<region>` become Regional Managers |
| **Office-scoped access** | Each user automatically sees the offices they are assigned to in their AD group; no manual access provisioning required |
| **Auto-populated identity fields** | "Conducted by" (Tours), "Checked by" (Controls), and "Submitted by" (Evidence) are all pre-filled from the logged-in EPAM user — read-only, cannot be altered |
| **Manager approval via Teams** | When a member submits evidence for review, the assigned manager receives a Microsoft Teams adaptive card with approve/reject buttons directly in Teams — no need to open the dashboard |
| **EPAM employee directory integration** | When assigning tasks (Phase 3), managers can search the EPAM directory to find colleagues by name or location and assign directly |
| **Session security** | Tokens stored in `sessionStorage` (not localStorage); auto-refresh; logout on browser close |

**Suggested library:** `@azure/msal-browser` (Microsoft Authentication Library for SPA).

---

### Phase 5 — Advanced AI features (estimated: 2–3 weeks)

**Goal:** Deeper AI integration beyond single-document classification.

| Feature | Description |
|---------|-------------|
| **Multi-document analysis** | Upload several documents at once and merge classifications across all of them |
| **Image/photo support** | Upload photos from a physical walkthrough; Claude Vision identifies compliance issues |
| **Gap analysis assistant** | Chat interface: ask "What controls are still missing evidence for this office?" |
| **Suggested evidence sources** | For each unreviewed control, AI suggests which document type would best satisfy it |
| **Auto-generated findings report** | Claude drafts a narrative findings report based on evidence records |
| **Streaming UI** | Show Claude's thinking in real time as evidence is classified (SSE streaming) |

---

### Phase 6 — Integrations (estimated: ongoing)

| Integration | Description |
|-------------|-------------|
| **SharePoint** | Read checklist templates from SharePoint; write evidence records back |
| **ServiceNow** | Create remediation tickets from Non-compliant controls |
| **Power BI** | Export evidence summary data for executive compliance dashboards |
| **Email / Teams notifications** | Alert assigned managers when evidence records are overdue or tour is overdue |

---

## Frequently asked questions

**Q: Who is this dashboard for?**  
A: The entire Facilities Administration team — location admin members who conduct tours and upload evidence for their office(s), and regional or global managers who track readiness across the portfolio. Use the **Member / Both / Manager** toggle in the header to filter tabs and orient the Overview for your role. The default is **Both**, so all 9 tabs are visible until you choose a focused view.

**Q: Can I use this dashboard for multiple offices at the same time?**  
A: Yes — the location picker lets you switch between all 141 offices. Each office has its own independent profile, evidence records, and tour history. All are saved in the same session. The Portfolio tab gives managers a single-screen summary of all offices.

**Q: How does evidence expiry work?**  
A: When you save an evidence record, the system automatically calculates when it expires based on the control's review frequency (e.g. Quarterly controls expire in 90 days). Expiry chips appear next to every evidence record — green (current), amber (expiring soon), red (expired). Expired records reappear in My Tasks as "Overdue" tasks.

**Q: Is my evidence data sent anywhere?**  
A: No. All evidence data stays in your browser's localStorage. When you use the Evidence Collection AI feature, the document text (not the evidence records) is sent to the local proxy server and then to the Anthropic API. The proxy runs on your local machine only.

**Q: The AI classified a control incorrectly. What should I do?**  
A: Click **Reject** on that suggestion before applying. After applying approved suggestions, you can also edit any control record directly in the Controls tab — click the chevron and change the status or notes.

**Q: What happens if I close the browser?**  
A: Your work is auto-saved every 0.8 seconds. When you reopen the dashboard, you'll see a "Unsaved session found" banner. Click **Resume session** to restore everything exactly where you left it.

**Q: Can I reset an office profile back to defaults?**  
A: Yes — go to the Setup tab and click **Reset to Defaults** at the bottom. Then click **Save Profile** to confirm.

**Q: Why are some controls greyed out with "Not required for Class X"?**  
A: Some controls in the EPAM policy only apply to larger offices. For example, a Class 3 office (< 100 workplaces) is not required to comply with controls that the policy marks as Class 1-only.

**Q: Why do some tour phases or checklist items not appear?**  
A: Tour items are filtered by your office's Setup profile. For example, Phase 4 (Protected Areas) only appears if you have configured at least one protected area in Setup. Configure the office profile accurately to get the right checklist for your office.

**Q: Can I edit a tour result after completing a tour?**  
A: Tour records are stored but not editable once submitted. If you made an error, you can manually correct the corresponding control record directly in the Controls tab (click the chevron on the affected control).

**Q: The My Tasks tab shows many "No evidence yet" tasks. Where do I start?**  
A: Start with the Tours tab — a single 30-minute office tour automatically populates evidence for 20+ controls. Then use the Evidence tab to upload any existing documents (AACS reviews, fire inspection certificates, etc.) and let the AI classify them. My Tasks will shrink significantly after these two steps.

**Q: Why does an amber banner appear at the top of My Tasks / Tours / Controls?**  
A: The banner means the office profile in the Setup tab has never been saved. Without a saved profile, control applicability is based on office class only — system-specific rules (AACS, CCTV, protected areas, etc.) are not applied, so some Mandatory controls may be shown as N/A or vice versa. Click **Configure Setup →** in the banner to fill in the profile and save it. The banner disappears once the profile is saved.

**Q: My role is Member but I need to see the Portfolio or Overview tab. What do I do?**  
A: Switch the role toggle to **Both**. The Both role shows all 9 tabs and uses the office-focused Overview. Switch back to Member when you want the focused operational view.

**Q: Can I attach documents or photos to a control record?**  
A: Yes. Open the evidence panel for any control (click the chevron), then click **Attach file**. Images under 512 KB are stored inline with a thumbnail preview. Larger files and non-image formats (PDF, Word, Excel) are stored by filename only — the file itself is not uploaded. The filename appears in CSV and DOCX exports as the "File Reference" column.

**Q: How do I bulk-update many controls at once?**  
A: Use **Import CSV** in the Controls filter bar. Export the current evidence as a CSV from Reports, edit the Status/Notes columns in Excel, then re-import using the Import CSV button. A preview shows the first 5 rows before you confirm. The CSV format is: `Control No, Status, Notes, File Reference` (Status values: compliant, noncompliant, partial, naconfirmed).

**Q: How do I export data for a management report?**  
A: Three options depending on what you need:
- **Single office:** Reports tab → "Export as DOCX" for a formatted assessment report, or "Export as CSV" for a flat spreadsheet
- **All offices:** Portfolio tab → "Export All Offices CSV" for a portfolio-level summary
- **Print to PDF:** Reports tab → "Print / PDF" → Save as PDF in the browser print dialog

**Q: Can I add a reminder for a task that isn't auto-generated?**  
A: Yes. In My Tasks, click **+ Add Reminder** at the top right. Enter a label, optional due date, optional notes, and a category (General / Evidence / Tour / Setup). The reminder appears in the same priority queue as auto-generated tasks and is saved with your session.

---
