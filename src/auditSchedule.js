// External audit schedule integration
// Source: EPAM "External Audits Schedule 2026" email (Jan 8, 2026)
// Note: Schedule is country-level. Location-specific dates are stored in profile.scheduledAudits[].

// ── Standard relevance for physical security dashboard ────────────────────────
// primary   : ISO 27001 — Annex A.7 physical controls = exactly what this dashboard measures
// secondary : ISO 9001, ISO 14001 — process/facility/environmental overlap
// info      : all others — IT/process focused, shown for awareness only
export const STANDARD_META = {
  'ISO 27001':           { relevance: 'primary',   color: 'var(--c-epam)',   label: 'Information Security'          },
  'ISO 9001':            { relevance: 'secondary',  color: 'var(--c-info)',   label: 'Quality Management'             },
  'ISO 14001':           { relevance: 'secondary',  color: 'var(--c-ok)',     label: 'Environmental Management'       },
  'ISO 13485':           { relevance: 'info',        color: 'var(--c-text3)', label: 'Medical Devices Quality'        },
  'ISO 42001':           { relevance: 'info',        color: 'var(--c-text3)', label: 'AI Management'                  },
  'ISO 20000-1':         { relevance: 'info',        color: 'var(--c-text3)', label: 'IT Service Management'          },
  'SOC 1/SOC 2':         { relevance: 'info',        color: 'var(--c-text3)', label: 'Service Organization Controls'  },
  'Cyber Essentials':    { relevance: 'info',        color: 'var(--c-text3)', label: 'Cybersecurity Baseline (UK)'    },
  'Cyber Essentials+':   { relevance: 'info',        color: 'var(--c-text3)', label: 'Cybersecurity Enhanced (UK)'    },
  'CREST':               { relevance: 'info',        color: 'var(--c-text3)', label: 'Cybersecurity Accreditation'    },
}

const M = (standard, month) => ({ standard, month })

// ── 2026 schedule (country → audit entries) ───────────────────────────────────
// Merged Q1-Q2 and Q3-Q4 tables from the email.
// Northern Ireland entries merged into United Kingdom (LOCATIONS uses 'United Kingdom').
export const AUDIT_SCHEDULE_2026 = {
  Argentina:        [ M('ISO 9001', 3) ],
  Armenia:          [ M('ISO 9001', 3) ],
  Belarus:          [ M('ISO 9001', 3), M('ISO 27001', 9) ],
  Belgium:          [ M('SOC 1/SOC 2', 10) ],
  Bulgaria:         [ M('ISO 27001', 2), M('SOC 1/SOC 2', 10) ],
  China:            [ M('ISO 9001', 3), M('ISO 27001', 3), M('SOC 1/SOC 2', 10) ],
  Croatia:          [ M('ISO 13485', 6) ],
  'Czech Republic': [ M('SOC 1/SOC 2', 10) ],
  Georgia:          [ M('ISO 9001', 2), M('ISO 27001', 2) ],
  Germany:          [ M('ISO 9001', 3), M('ISO 14001', 3) ],
  Hungary:          [ M('ISO 9001', 1), M('ISO 13485', 6), M('ISO 27001', 8), M('SOC 1/SOC 2', 9) ],
  India:            [ M('ISO 9001', 2), M('ISO 27001', 2), M('SOC 1/SOC 2', 10) ],
  Kazakhstan:       [ M('ISO 14001', 2), M('ISO 27001', 2), M('ISO 9001', 12) ],
  Latvia:           [ M('ISO 9001', 3), M('ISO 14001', 3), M('ISO 27001', 3) ],
  Lithuania:        [ M('ISO 9001', 3), M('ISO 14001', 3), M('ISO 27001', 3) ],
  Malaysia:         [ M('ISO 27001', 4), M('SOC 1/SOC 2', 10) ],
  Mexico:           [ M('ISO 9001', 3), M('ISO 27001', 4) ],
  Netherlands:      [ M('ISO 9001', 3), M('ISO 14001', 3) ],
  Poland:           [ M('ISO 42001', 2), M('ISO 9001', 2), M('ISO 14001', 2), M('ISO 27001', 4), M('ISO 13485', 5), M('SOC 1/SOC 2', 10) ],
  Serbia:           [ M('ISO 9001', 3), M('ISO 14001', 3) ],
  Singapore:        [ M('SOC 1/SOC 2', 10) ],
  Spain:            [ M('SOC 1/SOC 2', 10) ],
  Sweden:           [ M('ISO 9001', 3), M('ISO 14001', 3) ],
  Switzerland:      [ M('ISO 9001', 1), M('ISO 14001', 1), M('ISO 27001', 8) ],
  Ukraine:          [ M('ISO 9001', 2), M('ISO 14001', 2), M('ISO 27001', 2), M('SOC 1/SOC 2', 10) ],
  'United Kingdom': [
    M('ISO 27001', 1),           // Northern Ireland (merged)
    M('ISO 9001', 3), M('ISO 14001', 3),
    M('Cyber Essentials', 4),
    M('Cyber Essentials+', 8), M('ISO 20000-1', 9), M('CREST', 10),
  ],
  'United States':  [ M('ISO 9001', 3), M('ISO 14001', 3), M('ISO 27001', 5), M('ISO 13485', 5), M('SOC 1/SOC 2', 10), M('ISO 20000-1', 11) ],
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const MONTH_SHORT = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTH_FULL  = ['', 'January', 'February', 'March', 'April', 'May', 'June',
                     'July', 'August', 'September', 'October', 'November', 'December']

export function monthShort(m) { return MONTH_SHORT[m] || '' }
export function monthFull(m)  { return MONTH_FULL[m]  || '' }

// Days until the estimated midpoint of a given month/year (15th)
export function daysUntilMonth(month, year) {
  const today     = new Date()
  const midMonth  = new Date(year, month - 1, 15)
  return Math.floor((midMonth - today) / 86400000)
}

// Urgency class for a countdown (daysUntil can be negative = overdue)
export function auditUrgency(daysUntil) {
  if (daysUntil < 0)   return 'overdue'
  if (daysUntil <= 14) return 'critical'
  if (daysUntil <= 30) return 'soon'
  if (daysUntil <= 60) return 'approaching'
  return 'upcoming'
}

// Returns all audit entries for a country, enriched with meta + days-until
export function getAuditsForCountry(country, year = 2026) {
  const entries = AUDIT_SCHEDULE_2026[country] || []
  return entries
    .map(e => ({
      ...e,
      year,
      meta:      STANDARD_META[e.standard] || { relevance: 'info', color: 'var(--c-text3)', label: e.standard },
      daysUntil: daysUntilMonth(e.month, year),
    }))
    .sort((a, b) => a.month - b.month)
}

// Returns only audits that have physical security relevance (primary or secondary)
export function getPhysSecAudits(country, year = 2026) {
  return getAuditsForCountry(country, year)
    .filter(a => a.meta.relevance === 'primary' || a.meta.relevance === 'secondary')
}

// Returns the next upcoming relevant audit (primary relevance first), or null
export function getNextPrimaryAudit(country, year = 2026) {
  const upcoming = getAuditsForCountry(country, year)
    .filter(a => a.meta.relevance === 'primary' && a.daysUntil >= -30)
    .sort((a, b) => a.daysUntil - b.daysUntil)
  return upcoming[0] || null
}

// Build auto-generated alert objects for an upcoming audit
// Returns alert shaped like the existing alerts in data.js
export function buildAuditAlerts(country, locId, year = 2026) {
  const alerts = []
  const physAudits = getAuditsForCountry(country, year)
    .filter(a => a.meta.relevance === 'primary' && a.daysUntil >= 0 && a.daysUntil <= 30)

  for (const audit of physAudits) {
    const urgency = auditUrgency(audit.daysUntil)
    alerts.push({
      id:       `audit-${locId}-${audit.standard.replace(/\s/g, '')}-${audit.month}`,
      severity: urgency === 'critical' ? 'critical' : 'high',
      system:   'audit',
      message:  audit.daysUntil === 0
        ? `${audit.standard} external audit is TODAY — ensure physical security evidence is exported and ready`
        : `${audit.standard} external audit in ${audit.daysUntil} day(s) (${monthShort(audit.month)} ${year}) — prepare physical security evidence`,
      ts:       new Date().toISOString(),
      ack:      false,
    })
  }
  return alerts
}
