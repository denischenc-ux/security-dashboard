import { useState, useMemo } from 'react'
import Icon from './Icon.jsx'
import { SYSTEMS, CONTROLS, resolveApplicability, expiryInfo } from './data.js'
import { getNextPrimaryAudit, monthShort } from './auditSchedule.js'
import { exportDocx } from './exportDocx.js'
import { exportCsv  } from './exportCsv.js'

// ── Readiness builder ─────────────────────────────────────────────────────────
const FREQ_DAYS = { daily: 1, weekly: 7, monthly: 30 }

const mk = (status, id, category, label, detail, action = null, actionLabel = null) =>
  ({ status, id, category, label, detail, action, actionLabel })

const CATEGORY_LABEL = {
  profile:    'Profile',
  governance: 'Governance',
  evidence:   'Evidence',
  tours:      'Tours',
  alerts:     'Alerts',
  audit:      'Audit',
}

function buildReadiness(location, profile, evidence, tours, alerts) {
  const items    = []
  const classNum = location.class
  const ev       = evidence || {}
  const prof     = profile  || null
  const hasSaved = !!prof?.savedAt

  // ── Office profile ─────────────────────────────────────────────────────────
  items.push(hasSaved
    ? mk('ok',      'profile-saved', 'profile',
        'Office profile configured',
        'System scope, protected areas, and class applicability are set')
    : mk('blocker', 'profile-saved', 'profile',
        'Office profile not saved',
        'Checklist applicability and system scope cannot be determined — the exported report will be class-only',
        'profile', 'Go to Setup')
  )

  items.push(classNum
    ? mk('ok',      'class-set', 'profile',
        'Office class assigned — Class ' + classNum,
        'Mandatory control thresholds are correctly applied')
    : mk('blocker', 'class-set', 'profile',
        'Office class not assigned',
        'Cannot determine mandatory controls without a class — contact your FM lead',
        'profile', 'Go to Setup')
  )

  // ── Governance fields ──────────────────────────────────────────────────────
  const hasAssessor = !!(prof?.assessorName?.trim())
  items.push(hasAssessor
    ? mk('ok',   'assessor', 'governance',
        'Assessor: ' + prof.assessorName,
        'Report header will be correctly attributed')
    : mk('warn', 'assessor', 'governance',
        'Assessor name not set',
        'Who conducted this assessment? Needed for the report cover and signature line',
        'profile', 'Add in Setup')
  )

  const hasAssessDate = !!(prof?.assessedAt)
  items.push(hasAssessDate
    ? mk('ok',   'assess-date', 'governance',
        'Assessment date: ' + new Date(prof.assessedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        'Report will be correctly dated')
    : mk('warn', 'assess-date', 'governance',
        'Assessment date not set',
        'When was this assessment conducted? Required for the report header',
        'profile', 'Add in Setup')
  )

  const hasLastAudit = !!(prof?.lastAuditDate)
  items.push(hasLastAudit
    ? mk('ok',   'last-audit', 'governance',
        'Previous internal audit on record — ' + new Date(prof.lastAuditDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        'Historical context included in the report')
    : mk('warn', 'last-audit', 'governance',
        'Previous internal audit date not set',
        'Useful for the report context section — leave blank only if no prior audit exists',
        'profile', 'Add in Setup')
  )

  // Backup tape location (conditional on protected area)
  if ((prof?.protectedAreas || []).includes('backupTapes') && !prof?.backupTapeLocation?.trim()) {
    items.push(mk('warn', 'backup-loc', 'governance',
      'Backup tape storage location not specified',
      'Required for checklist row 2.2.4 and evidence 3.E14 — add the physical location',
      'profile', 'Add in Setup'))
  }

  // ── Evidence ───────────────────────────────────────────────────────────────
  const mandatory     = CONTROLS.filter(c => {
    const { appl } = resolveApplicability(c, classNum, prof)
    return appl === 'M' || appl === 'M*'
  })
  const mandatoryCount = mandatory.length
  const evidenced      = mandatory.filter(c => ev[c.no]?.status).length
  const pct            = mandatoryCount > 0 ? Math.round(evidenced / mandatoryCount * 100) : 0

  if (pct >= 80) {
    items.push(mk('ok',      'ev-pct', 'evidence',
      'Evidence coverage ' + pct + '% (' + evidenced + '/' + mandatoryCount + ' mandatory controls)',
      'Good coverage — report will be well-supported'))
  } else if (pct >= 50) {
    items.push(mk('warn',    'ev-pct', 'evidence',
      'Evidence coverage ' + pct + '% (' + evidenced + '/' + mandatoryCount + ' mandatory controls)',
      'Some mandatory controls are unevidenced — the report will have notable gaps',
      'evidence', 'Upload Evidence'))
  } else {
    items.push(mk('blocker', 'ev-pct', 'evidence',
      'Evidence coverage very low — ' + pct + '% (' + evidenced + '/' + mandatoryCount + ')',
      'Less than 50% of mandatory controls evidenced — the exported report would be largely empty',
      'evidence', 'Upload Evidence'))
  }

  const nonCompliant = CONTROLS.filter(c => ev[c.no]?.status === 'noncompliant')
  if (nonCompliant.length > 0) {
    items.push(mk('blocker', 'noncompliant', 'evidence',
      nonCompliant.length + ' unresolved non-compliant control' + (nonCompliant.length !== 1 ? 's' : ''),
      'Non-compliant: ' + nonCompliant.slice(0, 5).map(c => c.no).join(', ') + (nonCompliant.length > 5 ? '…' : '') +
        ' — resolve or formally document these before export',
      'controls', 'View Controls'))
  } else {
    items.push(mk('ok', 'noncompliant', 'evidence',
      'No unresolved non-compliant controls',
      'All evidenced controls are in a compliant state'))
  }

  const expired = CONTROLS.filter(c => {
    const rec = ev[c.no]
    return rec?.checkedAt && expiryInfo(c.freq, rec.checkedAt).expired
  })
  if (expired.length > 0) {
    items.push(mk('warn', 'expired', 'evidence',
      expired.length + ' expired evidence record' + (expired.length !== 1 ? 's' : ''),
      expired.slice(0, 3).map(c => c.no).join(', ') + (expired.length > 3 ? '…' : '') +
        ' — renew before export to maintain report validity',
      'evidence', 'Renew Evidence'))
  } else {
    items.push(mk('ok', 'expired', 'evidence',
      'No expired evidence',
      'All evidence records are within their validity period'))
  }

  const expiringSoon = CONTROLS.filter(c => {
    const rec = ev[c.no]
    if (!rec?.checkedAt) return false
    const info = expiryInfo(c.freq, rec.checkedAt)
    return !info.expired && info.css === 'soon'
  })
  if (expiringSoon.length > 0) {
    items.push(mk('warn', 'expiring-soon', 'evidence',
      expiringSoon.length + ' evidence record' + (expiringSoon.length !== 1 ? 's' : '') + ' expiring within 30 days',
      expiringSoon.slice(0, 3).map(c => c.no).join(', ') + (expiringSoon.length > 3 ? '…' : '') +
        ' — renew now to avoid gaps in the report\'s validity window',
      'evidence', 'View Evidence'))
  }

  // ── Tours ──────────────────────────────────────────────────────────────────
  const tourRecords = [...(tours?.records || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
  const lastTour    = tourRecords[0] ?? null

  if (!lastTour) {
    items.push(mk('blocker', 'no-tours', 'tours',
      'No office tours recorded',
      'At least one completed tour is required — the walkthrough inspection section of the report will be empty',
      'tours', 'Start Tour'))
  } else {
    const freqDays  = FREQ_DAYS[tours?.frequency || 'weekly']
    const daysSince = Math.floor((Date.now() - new Date(lastTour.conductedAt)) / 86400000)
    if (daysSince > freqDays) {
      items.push(mk('warn', 'tour-overdue', 'tours',
        'Most recent tour overdue (' + daysSince + ' day(s) since last tour)',
        'Schedule requires a ' + (tours?.frequency || 'weekly') + ' inspection — overdue tours will be flagged in the report',
        'tours', 'Conduct Tour'))
    } else {
      items.push(mk('ok', 'tour-ok', 'tours',
        tourRecords.length + ' tour' + (tourRecords.length !== 1 ? 's' : '') + ' on record — last: ' + daysSince + 'd ago',
        'Physical walkthrough section of the report is covered'))
    }
  }

  // ── Alerts ─────────────────────────────────────────────────────────────────
  const critAlerts = alerts.filter(a => a.severity === 'critical' && !a.ack && a.system !== 'audit')
  if (critAlerts.length > 0) {
    items.push(mk('blocker', 'crit-alerts', 'alerts',
      critAlerts.length + ' unacknowledged critical alert' + (critAlerts.length !== 1 ? 's' : ''),
      'Must be acknowledged (and actioned) before the report reflects current compliance state',
      'alerts', 'View Alerts'))
  } else {
    items.push(mk('ok', 'crit-alerts', 'alerts',
      'No unacknowledged critical alerts',
      'Physical security posture is not in a critical state'))
  }

  const highAlerts = alerts.filter(a => a.severity === 'high' && !a.ack && a.system !== 'audit')
  if (highAlerts.length > 0) {
    items.push(mk('warn', 'high-alerts', 'alerts',
      highAlerts.length + ' unacknowledged high-severity alert' + (highAlerts.length !== 1 ? 's' : ''),
      'Review and acknowledge before exporting so the report reflects the current status',
      'alerts', 'View Alerts'))
  }

  // ── External audit ─────────────────────────────────────────────────────────
  const nextAudit = getNextPrimaryAudit(location.country)
  if (nextAudit && nextAudit.daysUntil >= 0 && nextAudit.daysUntil <= 90) {
    const confirmed = (prof?.scheduledAudits || []).find(e => e.standard === nextAudit.standard && e.confirmedDate)
    if (!confirmed) {
      items.push(mk('warn', 'audit-date', 'audit',
        'No confirmed office date for upcoming ' + nextAudit.standard + ' audit (' + monthShort(nextAudit.month) + ' 2026)',
        'Add the confirmed office audit date in Setup to enable preparation tracking',
        'profile', 'Add in Setup'))
    } else {
      items.push(mk('ok', 'audit-date', 'audit',
        nextAudit.standard + ' audit confirmed: ' + new Date(confirmed.confirmedDate + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        'Office-specific audit date confirmed and tracked in preparation tasks'))
    }
  }

  const blockers = items.filter(i => i.status === 'blocker').length
  const warnings = items.filter(i => i.status === 'warn').length
  const oks      = items.filter(i => i.status === 'ok').length
  const score    = Math.max(0, Math.min(100, 100 - (blockers * 20) - (warnings * 5)))

  return { items, blockers, warnings, oks, score }
}

// ── Readiness group ───────────────────────────────────────────────────────────
function ReadinessGroup({ status, items, onAction }) {
  const [open, setOpen] = useState(status !== 'ok')
  if (!items.length) return null

  const cfg = {
    blocker: { icon: 'x',     label: 'Blockers — resolve before export', cls: 'rep-rg--blocker' },
    warn:    { icon: 'warn',  label: 'Warnings — recommended',           cls: 'rep-rg--warn'    },
    ok:      { icon: 'check', label: 'Ready',                            cls: 'rep-rg--ok'      },
  }[status]

  return (
    <div className={'rep-rg ' + cfg.cls}>
      <button className="rep-rg-hdr" onClick={() => setOpen(o => !o)}>
        <Icon name={cfg.icon} size={13} sw={2.5} />
        <span className="rep-rg-label">{cfg.label}</span>
        <span className="rep-rg-count">{items.length}</span>
        <Icon name={open ? 'chevDown' : 'chevron'} size={11} sw={2.5} style={{ marginLeft: 'auto', opacity: .5 }} />
      </button>
      {open && (
        <div className="rep-rg-items">
          {items.map(item => (
            <div key={item.id} className="rep-rg-item">
              <span className="rep-rg-cat">{CATEGORY_LABEL[item.category] || item.category}</span>
              <div className="rep-rg-body">
                <div className="rep-rg-item-label">{item.label}</div>
                {item.detail && <div className="rep-rg-item-detail">{item.detail}</div>}
              </div>
              {item.action && (
                <button className="rep-rg-action-btn" onClick={() => onAction(item.action)}>
                  {item.actionLabel}
                  <Icon name="chevron" size={10} sw={2.5} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Reports({
  report, checks, location,
  profile = null, evidence = {}, tours = null, alerts = [],
  onSectionChange = () => {},
}) {
  const [view,      setView]      = useState('readiness')
  const [exporting, setExporting] = useState(false)
  const { bySystem } = report

  async function handleExportDocx() {
    setExporting(true)
    try {
      await exportDocx({ location, profile, evidence, tours, alerts })
    } finally {
      setExporting(false)
    }
  }

  function handleExportCsv() {
    exportCsv({ location, profile, evidence })
  }

  function handlePrint() {
    window.print()
  }

  const readiness = useMemo(
    () => buildReadiness(location, profile, evidence, tours, alerts),
    [location, profile, evidence, tours, alerts],
  )

  const { items, blockers, warnings, oks, score } = readiness

  const complianceColor = (pct) => pct >= 95 ? '#22c55e' : pct >= 85 ? '#f59e0b' : '#ef4444'

  const scoreColor = score >= 80 ? 'var(--c-ok)' : score >= 60 ? '#f59e0b' : 'var(--c-danger)'
  const C          = 226.19
  const dash       = (score / 100 * C).toFixed(2)

  const readyTitle = score === 100 ? 'Fully Ready'
                   : score >= 80   ? 'Ready to Export'
                   : score >= 60   ? 'Nearly Ready'
                   :                 'Action Required'

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title"><Icon name="report" size={18} sw={2} />Reports &amp; Analytics</h2>
        <div className="section-meta">{location.label} &mdash; {report.period}</div>
      </div>

      {/* View toggle */}
      <div className="rep-view-toggle">
        <button
          className={'rep-view-btn' + (view === 'readiness' ? ' rep-view-btn--active' : '')}
          onClick={() => setView('readiness')}
        >
          <Icon name="check" size={13} sw={2.5} />
          Export Readiness
          {blockers > 0 && <span className="rep-toggle-badge rep-toggle-badge--blocker">{blockers}</span>}
          {blockers === 0 && warnings > 0 && <span className="rep-toggle-badge rep-toggle-badge--warn">{warnings}</span>}
        </button>
        <button
          className={'rep-view-btn' + (view === 'analytics' ? ' rep-view-btn--active' : '')}
          onClick={() => setView('analytics')}
        >
          <Icon name="trending" size={13} sw={2.5} />
          Analytics
        </button>
      </div>

      {/* ── READINESS VIEW ─────────────────────────────────────────────────── */}
      {view === 'readiness' && (
        <div className="rep-readiness">

          {/* Score header */}
          <div className="rep-ready-header">
            <div className="rep-score-ring">
              <svg viewBox="0 0 88 88" width="88" height="88">
                <circle cx="44" cy="44" r="36" fill="none" stroke="var(--c-border2)" strokeWidth="8" />
                <circle
                  cx="44" cy="44" r="36" fill="none"
                  stroke={scoreColor} strokeWidth="8"
                  strokeDasharray={dash + ' ' + C.toFixed(2)}
                  transform="rotate(-90 44 44)"
                  strokeLinecap="round"
                />
                <text x="44" y="49" textAnchor="middle" fontSize="18" fontWeight="700" fill={scoreColor}>
                  {score}%
                </text>
              </svg>
            </div>
            <div className="rep-ready-info">
              <div className="rep-ready-title" style={{ color: scoreColor }}>{readyTitle}</div>
              <div className="rep-ready-chips">
                {blockers > 0 && (
                  <span className="rep-chip rep-chip--blocker">
                    <Icon name="x" size={10} sw={3} />
                    {blockers} blocker{blockers !== 1 ? 's' : ''}
                  </span>
                )}
                {warnings > 0 && (
                  <span className="rep-chip rep-chip--warn">
                    <Icon name="warn" size={10} sw={3} />
                    {warnings} warning{warnings !== 1 ? 's' : ''}
                  </span>
                )}
                <span className="rep-chip rep-chip--ok">
                  <Icon name="check" size={10} sw={3} />
                  {oks} ready
                </span>
              </div>
              <div className="rep-ready-desc">
                {blockers > 0
                  ? 'Resolve ' + blockers + ' blocker' + (blockers !== 1 ? 's' : '') + ' before exporting — the report would be incomplete or misleading.'
                  : warnings > 0
                  ? 'Export is possible, but addressing ' + warnings + ' warning' + (warnings !== 1 ? 's' : '') + ' will improve report quality.'
                  : 'All checks passed — the report is ready to export.'}
              </div>
            </div>
          </div>

          {/* Readiness groups */}
          <ReadinessGroup status="blocker" items={items.filter(i => i.status === 'blocker')} onAction={onSectionChange} />
          <ReadinessGroup status="warn"    items={items.filter(i => i.status === 'warn')}    onAction={onSectionChange} />
          <ReadinessGroup status="ok"      items={items.filter(i => i.status === 'ok')}      onAction={onSectionChange} />

          {/* Hidden print view — always in DOM, shown only by @media print */}
          <div className="rep-print-view">
            <div className="rpv-header">
              <div className="rpv-title">EPAM Physical &amp; Infrastructural Security Assessment — Export Readiness</div>
              <div className="rpv-meta">
                <span>{location.label}</span>
                {profile?.assessorName && <span>Assessor: {profile.assessorName}</span>}
                {profile?.assessedAt && (
                  <span>{'Assessed: ' + new Date(profile.assessedAt + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                )}
                <span>{'Generated: ' + new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="rpv-score">
                Readiness score: <strong style={{ color: score >= 80 ? '#15803d' : score >= 60 ? '#b45309' : '#b91c1c' }}>{score}%</strong>
                {' — '}{readyTitle}
                {' · '}{blockers > 0 && blockers + ' blocker' + (blockers !== 1 ? 's' : '') + ' · '}
                {warnings > 0 && warnings + ' warning' + (warnings !== 1 ? 's' : '') + ' · '}
                {oks} ready
              </div>
            </div>
            {[
              { label: 'Blockers — must resolve before export', status: 'blocker', items: items.filter(i => i.status === 'blocker') },
              { label: 'Warnings — recommended to address',     status: 'warn',    items: items.filter(i => i.status === 'warn')    },
              { label: 'Ready',                                 status: 'ok',      items: items.filter(i => i.status === 'ok')      },
            ].map(grp => grp.items.length === 0 ? null : (
              <div key={grp.status} className={'rpv-group rpv-group--' + grp.status}>
                <div className="rpv-group-label">{grp.label} ({grp.items.length})</div>
                {grp.items.map(item => (
                  <div key={item.id} className="rpv-item">
                    <span className="rpv-cat">{CATEGORY_LABEL[item.category] || item.category}</span>
                    <span className="rpv-text">{item.label}</span>
                    {item.detail && <span className="rpv-detail">{item.detail}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Export actions */}
          <div className="rep-export-section">
            {blockers > 0 && (
              <div className="rep-export-block-note">
                <Icon name="x" size={13} sw={2.5} />
                {blockers} blocker{blockers !== 1 ? 's' : ''} must be resolved before export
              </div>
            )}
            <div className="rep-export-btns">
              <button
                className="btn btn--primary"
                disabled={blockers > 0 || exporting}
                onClick={handleExportDocx}
                title={blockers > 0 ? 'Resolve all blockers before exporting' : 'Export as DOCX checklist'}
              >
                <Icon name="report" size={14} sw={2} />
                {exporting ? 'Generating…' : 'Export as DOCX'}
              </button>
              <button
                className="btn btn--ghost"
                disabled={blockers > 0}
                onClick={handleExportCsv}
                title={blockers > 0 ? 'Resolve all blockers first' : 'Export control data as CSV'}
              >
                Export as CSV
              </button>
              <button
                className="btn btn--ghost"
                disabled={blockers > 0}
                onClick={handlePrint}
                title={blockers > 0 ? 'Resolve all blockers first' : 'Print / Save as PDF'}
              >
                Print / PDF
              </button>
            </div>
            <div className="rep-export-disclaimer">
              Export generates the EPAM Physical &amp; Infrastructural Security Assessment checklist report pre-filled with this office&apos;s profile, evidence references, and tour records.
            </div>
          </div>
        </div>
      )}

      {/* ── ANALYTICS VIEW ─────────────────────────────────────────────────── */}
      {view === 'analytics' && (
        <>
          {/* Top-level KPIs */}
          <div className="report-kpis">
            {[
              { label: 'Total Checks',    val: report.totalChecks,      icon: 'calendar', cls: '' },
              { label: 'Completed',       val: report.completed,         icon: 'check',    cls: 'stat--ok'     },
              { label: 'Failed',          val: report.failed,            icon: 'x',        cls: 'stat--danger' },
              { label: 'Overdue',         val: report.overdue,           icon: 'warn',     cls: 'stat--danger' },
              { label: 'Compliance Rate', val: `${report.compliance}%`,  icon: 'trending', cls: report.compliance >= 90 ? 'stat--ok' : 'stat--danger' },
            ].map(k => (
              <div key={k.label} className={'report-kpi ' + k.cls}>
                <Icon name={k.icon} size={20} sw={2} />
                <div className="report-kpi-val">{k.val}</div>
                <div className="report-kpi-lbl">{k.label}</div>
              </div>
            ))}
          </div>

          {/* Compliance gauge */}
          <div className="compliance-gauge-wrap">
            <div className="compliance-gauge">
              <svg viewBox="0 0 200 110" width="220" height="120">
                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#e5e7eb" strokeWidth="16" strokeLinecap="round" />
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke={complianceColor(report.compliance)}
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={`${(report.compliance / 100) * 251} 251`}
                />
                <text x="100" y="98"  textAnchor="middle" fontSize="28" fontWeight="700" fill={complianceColor(report.compliance)}>{report.compliance}%</text>
                <text x="100" y="112" textAnchor="middle" fontSize="11" fill="#6b7280">Compliance</text>
              </svg>
            </div>
            <div className="compliance-legend">
              <div className="cl-legend-item"><span className="cl-dot" style={{ background: '#22c55e' }} />≥ 95% — Excellent</div>
              <div className="cl-legend-item"><span className="cl-dot" style={{ background: '#f59e0b' }} />85-94% — Acceptable</div>
              <div className="cl-legend-item"><span className="cl-dot" style={{ background: '#ef4444' }} />&lt; 85% — Needs Attention</div>
              <div className="cl-legend-note">Target: ≥ 95%</div>
            </div>
          </div>

          {/* Per-system breakdown */}
          <div className="section-sub-header">
            <Icon name="shield" size={16} sw={2} />
            <h3>Compliance by System</h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Total Checks</th>
                <th>Completed</th>
                <th>Failed</th>
                <th>Overdue</th>
                <th>Compliance</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              {bySystem.map(s => {
                const pct = s.total > 0 ? Math.round((s.completed / s.total) * 100) : 0
                const sys = SYSTEMS.find(x => x.id === s.system)
                return (
                  <tr key={s.system} className={pct < 85 ? 'row--highlight' : ''}>
                    <td>
                      {sys && <><span className="sys-icon-sm"><Icon name={sys.icon} size={13} sw={2} /></span>{s.label}</>}
                    </td>
                    <td>{s.total}</td>
                    <td><span className="stat-cell stat--ok">{s.completed}</span></td>
                    <td><span className={'stat-cell ' + (s.failed > 0 ? 'stat--danger' : '')}>{s.failed}</span></td>
                    <td><span className={'stat-cell ' + (s.overdue > 0 ? 'stat--danger' : '')}>{s.overdue}</span></td>
                    <td><span style={{ color: complianceColor(pct), fontWeight: 700 }}>{pct}%</span></td>
                    <td style={{ width: 140 }}>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: complianceColor(pct) }} />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {/* Overdue & failed checks */}
          <div className="section-sub-header">
            <Icon name="warn" size={16} sw={2} />
            <h3>Overdue &amp; Failed Checks</h3>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>System</th><th>Check</th><th>Frequency</th><th>Assignee</th><th>Status</th></tr>
            </thead>
            <tbody>
              {checks.filter(c => c.status === 'overdue' || c.status === 'failed').map(c => {
                const sys = SYSTEMS.find(s => s.id === c.system)
                return (
                  <tr key={c.id} className="row--highlight">
                    <td>{sys && <><span className="sys-icon-sm"><Icon name={sys.icon} size={13} sw={2} /></span>{sys.label}</>}</td>
                    <td>{c.label}</td>
                    <td><span className="freq-tag">{c.frequency}</span></td>
                    <td>{c.assignee}</td>
                    <td>
                      <span className={'badge ' + (c.status === 'overdue' ? 'badge--fault' : 'badge--offline')}>
                        {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <div className="report-export-note">
            <Icon name="info" size={14} sw={2} />
            <span>Switch to the <strong>Export Readiness</strong> tab to check report completeness and download the EPAM assessment checklist.</span>
          </div>
        </>
      )}
    </div>
  )
}
