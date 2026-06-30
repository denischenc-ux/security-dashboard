# Checklist Gaps Review

## 1. noChecklistRow — Updated

Controls that go beyond what the EPAM checklist explicitly requires.
These remain as informational gaps (the dashboard enforces more than the checklist asks for).

| Control | Description | Status |
|---------|-------------|--------|
| ~~1.5~~ | Loading/Receiving Bay | **REMOVED** — already covered by `loadingBay` toggle in Setup (profile field exists, maps to control 1.5 via `resolveApplicability`) |
| 6.2.3 | Fire/evacuation drills conducted per schedule | Keep — dashboard requires documented drills; checklist only requires clear routes + signs |
| 6.3 | Environmental/sustainability compliance checks | Keep |
| 7.3 | NDA / confidentiality clause in vendor contracts | Keep |
| 8.2.2 | AACS and CCTV admin access updated when staff change | Keep |
| 8.2.3 | Physical keys and access tokens returned during offboarding | Keep |
| 8.3.1 | BCP/DR plan covering physical security | Keep |
| 8.3.2 | BCP/DR testing performed and documented | Keep |

**Final noChecklistRow count: 8** (was 11; 1.5 removed, 4.1.2 and 5.6.3 kept)

> Note: 4.1.2 (facility risk assessment) and 5.6.3 (LSC informed quarterly) are also kept —
> they are EPAM policy requirements that the generic EPAM checklist doesn't capture as rows.

---

## 2. noDashboardCtrl — Resolved

### a. Security Guards (2.1.R02)

**Policy rule:** EPAM Physical Security Policy mandates security guards (or a person acting as guard)
for Class 1 offices with >500 employees. Class 2/3 — optional.

**Proposed Setup field:** Add `guardService` to PROFILE_DEFAULTS.

```js
guardService: 'none'  // 'none' | 'inhouse' | 'contracted'
```

**UI:** Add a toggle card in the "Systems" section of OfficeProfile, after `mechKeys`:

> **Security Guards / Guard Service**
> In-house guards / Contracted security / Not present

**Checklist logic:**
- Class 1 + employees > 500 → guard service is **Mandatory** (row 2.1.R02 = M)
- Class 1 + employees ≤ 500 → Optional (row 2.1.R02 = O)
- Class 2/3 → Not Applicable (row 2.1.R02 = N/A)

The checklist row 2.1.R02 then maps to `profile.guardService !== 'none'`.

**Action needed:** Add `employees` count field to profile OR derive from the class threshold.
Simplest: add a `staffCount` numeric field to Setup (used for guard threshold + future capacity reporting).

---

### b. Internal Audit (2.1.R22)

**Context:** The checklist row asks whether an internal audit has been conducted.
The answer depends on whether the office has a prior audit on record.

**Proposed Setup field:** Add `lastAuditDate` to PROFILE_DEFAULTS.

```js
lastAuditDate: ''  // ISO date string, empty = never audited
```

**UI:** Add a date picker in the "Governance" section of OfficeProfile:

> **Last Internal Physical Security Audit**
> Date: [date picker] — Report available: [Yes / No toggle]

Add `auditReportAvailable: false` boolean alongside it.

**Checklist logic:**
- `lastAuditDate` is set → 2.1.R22 = compliant; populate "last audit date" in DOCX export
- `lastAuditDate` is empty → 2.1.R22 = gap; pre-export action: "Confirm audit status or enter N/A"

---

### c. IDS — Intrusion Detection System (2.3.3.R01 / 2.3.3.R02)

**Context:** IDS is only required when installed. The checklist section 2.3.3 is conditional.

**Proposed Setup field:** Add `ids` to PROFILE_DEFAULTS (same pattern as `aacs`/`cctv`).

```js
ids: 'none'  // 'none' | 'epam' | 'landlord'
```

**UI:** Add a toggle card in OfficeProfile "Systems" section:

> **Intrusion Detection System (IDS)**
> EPAM-managed / Building/landlord / Not installed

**Checklist logic:**
- `ids === 'none'` → section 2.3.3 rows = N/A (skip in export)
- `ids !== 'none'` → rows 2.3.3.R01 / R02 become applicable; evidence required

**Note:** When `ids !== 'none'`, two new evidence tasks appear in My Tasks:
- IDS admin access list review (→ 2.3.3.R01)
- IDS alert notification procedure documented (→ 2.3.3.R02)

---

### d. Backup Media Verification (3.E14)

**Context:** The checklist evidence row 3.E14 asks for backup media label + storage check.
The Setup already has `backupTapes` as a protected area toggle (section 2.2.4).

**Resolution:** 3.E14 is NOT a gap — it is already covered:
- If `profile.protectedAreas` includes `'backupTapes'` → 2.2.4 section is active →
  3.E14 evidence (label + storage location photo) becomes a required evidence upload.

**Action in checklistMap.js:** Update `3.E14` to remove `inverseGap: true` and add:
```js
controls: ['4.1.1'],  // asset registry covers media labeling
profileCondition: "profile.protectedAreas.includes('backupTapes')",
note: 'Required when Backup Tape Storage area is enabled in Setup'
```

**Pre-export field:** "Backup tape storage location" — a text description field shown in
the 2.2.4 section of Setup (e.g., "Floor 3, Room 301, locked cabinet").

---

## 3. Pre-Export Summary / Action Listing

Before generating the DOCX, show the user a **"Export Readiness"** screen in the Reports tab.

### Layout

```
┌─ Export Readiness ──────────────────────────────────────────────────────┐
│  Location: Warsaw, Poland | Class 1 | Assessed: [date]                  │
│                                                                          │
│  ✅  17 checklist sections ready                                         │
│  ⚠️   3 sections have gaps                                               │
│  ❌   2 required fields missing                                           │
│                                                                          │
│  ── What needs to be filled before export ─────────────────────────────  │
│                                                                          │
│  REQUIRED (export blocked)                                               │
│  ❌  Assessor name and date not set  →  [Go to Setup]                    │
│  ❌  Overall assessment result not selected  →  [Reports → Assessment]   │
│                                                                          │
│  RECOMMENDED (export allowed, but checklist row will be blank)          │
│  ⚠️   Internal audit date not entered  →  [Setup → Governance]           │
│  ⚠️   Security guard service not configured  →  [Setup → Systems]        │
│  ⚠️   4 controls have no evidence uploaded  →  [Evidence tab]            │
│  ⚠️   2 non-compliant controls not resolved  →  [My Tasks]               │
│                                                                          │
│  INFORMATIONAL                                                           │
│  ℹ️   8 controls exceed checklist scope (correctly marked N/A in export) │
│  ℹ️   IDS section: Not installed → Section 2.3.3 skipped                 │
│                                                                          │
│  [ Export Draft DOCX ]   [ Export Final DOCX ]                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data model for readiness check

```js
function checkExportReadiness(profile, evidence, location, controls) {
  const blockers = []   // export blocked until resolved
  const warnings = []   // export allowed, row will be blank/TBD
  const info    = []    // informational only

  // Required fields
  if (!profile.assessorName)   blockers.push({ msg: 'Assessor name missing',    action: 'profile' })
  if (!profile.assessedAt)     blockers.push({ msg: 'Assessment date missing',  action: 'profile' })

  // Recommended
  if (!profile.lastAuditDate)  warnings.push({ msg: 'Internal audit date not entered', action: 'profile' })
  if (!profile.guardService || profile.guardService === 'none') {
    const needsGuard = location.class === 1  // + employee threshold when staffCount added
    if (needsGuard) warnings.push({ msg: 'Security guards: mandatory for Class 1 — configure in Setup', action: 'profile' })
  }

  // Evidence gaps
  const missingMandatory = controls.filter(c => isMandatory(c, location, profile) && !evidence[c.no])
  if (missingMandatory.length) warnings.push({ msg: `${missingMandatory.length} mandatory controls have no evidence`, action: 'evidence' })

  const noncompliant = Object.values(evidence).filter(e => e.status === 'noncompliant')
  if (noncompliant.length) warnings.push({ msg: `${noncompliant.length} controls marked non-compliant`, action: 'tasks' })

  return { blockers, warnings, info, canExport: blockers.length === 0 }
}
```

---

## Summary of Setup field additions needed

| Field | Key | Type | Where in Setup |
|-------|-----|------|----------------|
| Security guard service | `guardService` | `'none' \| 'inhouse' \| 'contracted'` | Systems section |
| Staff / employee count | `staffCount` | number | Office info section |
| Last internal audit date | `lastAuditDate` | ISO date string | Governance section |
| Audit report available | `auditReportAvailable` | boolean | Governance section |
| Assessor name | `assessorName` | string | Reports / Assessment |
| Assessment date | `assessedAt` | ISO date string | Reports / Assessment |
| IDS | `ids` | `'none' \| 'epam' \| 'landlord'` | Systems section |
| Backup tape location description | `backupTapeLocation` | string | Protected Areas → Backup Tape Storage |

---

*Confirm or adjust the above before implementation proceeds.*
