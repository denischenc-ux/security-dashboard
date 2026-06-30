import Icon from './Icon.jsx'
import { fmtRelative } from './utils.jsx'
import { CONTROLS, expiryInfo } from './data.js'
import { getNextPrimaryAudit, monthFull, auditUrgency } from './auditSchedule.js'

const DOMAIN_LABELS = {
  perimeter:      'Physical Perimeter',
  access:         'Access Control',
  cctv:           'CCTV / Video',
  assets:         'Asset Protection',
  infrastructure: 'Infrastructure',
  hse:            'Health & Safety',
  vendor:         'Vendor Management',
  governance:     'Governance',
}

const FREQ_DAYS = { daily: 1, weekly: 7, monthly: 30 }

export default function Overview({ data, location, onSectionChange, tours, evidence, role = 'both', portfolioSummary = null, profile = null }) {
  const { alerts, report } = data
  const t  = tours    || { frequency: 'weekly', records: [] }
  const ev = evidence || {}

  // ── Tour schedule status ──────────────────────────────────────────────────
  const tourRecords = [...(t.records || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
  const lastTour    = tourRecords[0] ?? null
  const freq        = t.frequency || 'weekly'
  const freqDays    = FREQ_DAYS[freq]
  const daysSince   = lastTour
    ? Math.floor((Date.now() - new Date(lastTour.conductedAt)) / 86400000)
    : null
  const tourOverdue = daysSince !== null && daysSince > freqDays
  const noTours     = tourRecords.length === 0

  // ── Alerts ────────────────────────────────────────────────────────────────
  const openAlerts     = alerts.filter(a => !a.ack).length
  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && !a.ack).length

  // ── Audit evidence progress ───────────────────────────────────────────────
  const evidencedCount = Object.keys(ev).length
  const totalControls  = CONTROLS.length
  const auditPct       = totalControls > 0 ? Math.round((evidencedCount / totalControls) * 100) : 0
  const expiredCount   = CONTROLS.filter(c => {
    const rec = ev[c.no]
    return rec?.checkedAt && expiryInfo(c.freq, rec.checkedAt).expired
  }).length

  // ── Office KPIs (member / both) ───────────────────────────────────────────
  const officeKpis = [
    {
      label: 'Open Alerts',
      icon:  'bell',
      value: openAlerts,
      sub:   criticalAlerts > 0 ? `${criticalAlerts} critical` : 'No critical issues',
      color: criticalAlerts > 0 ? 'kpi--danger' : openAlerts > 0 ? 'kpi--warn' : 'kpi--ok',
      section: 'alerts',
    },
    {
      label: noTours ? 'No Tours Yet' : tourOverdue ? 'Tour Overdue' : 'Tour On Track',
      icon:  'calendar',
      value: noTours ? '—' : `${daysSince}d`,
      sub:   noTours
        ? `Frequency: ${freq}`
        : tourOverdue
        ? `${freq} tour required`
        : `Last: ${new Date(lastTour.conductedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}`,
      color: noTours ? 'kpi--neutral' : tourOverdue ? 'kpi--danger' : 'kpi--ok',
      section: 'tours',
    },
    {
      label: 'Audit Progress',
      icon:  'filter',
      value: `${auditPct}%`,
      sub:   expiredCount > 0
        ? `${expiredCount} evidence record(s) expired`
        : `${evidencedCount}/${totalControls} controls evidenced`,
      color: expiredCount > 0 ? 'kpi--danger' : auditPct >= 80 ? 'kpi--ok' : auditPct >= 50 ? 'kpi--warn' : 'kpi--danger',
      section: 'controls',
    },
    {
      label: 'Compliance (30d)',
      icon:  'trending',
      value: `${report.compliance}%`,
      sub:   `${report.completed}/${report.totalChecks} checks passed`,
      color: report.compliance >= 95 ? 'kpi--ok' : report.compliance >= 85 ? 'kpi--warn' : 'kpi--danger',
      section: 'reports',
    },
  ]

  // ── Portfolio KPIs (manager) ──────────────────────────────────────────────
  const ps = portfolioSummary || { totalOffices: 0, withData: 0, atRisk: 0, tourIssues: 0, avgPct: 0 }
  const portfolioKpis = [
    {
      label: 'Total Offices',
      icon:  'map',
      value: ps.totalOffices,
      sub:   `${ps.withData} with recorded evidence`,
      color: 'kpi--neutral',
      section: 'portfolio',
    },
    {
      label: 'Avg Readiness',
      icon:  'trending',
      value: ps.withData > 0 ? `${ps.avgPct}%` : '—',
      sub:   ps.withData > 0 ? `Across ${ps.withData} active offices` : 'No evidence recorded yet',
      color: ps.withData === 0 ? 'kpi--neutral' : ps.avgPct >= 80 ? 'kpi--ok' : ps.avgPct >= 50 ? 'kpi--warn' : 'kpi--danger',
      section: 'portfolio',
    },
    {
      label: 'Tour Issues',
      icon:  'calendar',
      value: ps.tourIssues,
      sub:   ps.tourIssues > 0 ? 'Offices with overdue tours' : 'All offices on schedule',
      color: ps.tourIssues > 0 ? 'kpi--warn' : 'kpi--ok',
      section: 'portfolio',
    },
    {
      label: 'At Risk (<50%)',
      icon:  'warn',
      value: ps.atRisk,
      sub:   ps.atRisk > 0 ? 'Offices below 50% readiness' : 'No at-risk offices',
      color: ps.atRisk > 0 ? 'kpi--danger' : 'kpi--ok',
      section: 'portfolio',
    },
  ]

  // ── Shared widget data ────────────────────────────────────────────────────
  const recentAlerts = [...alerts].sort((a, b) => new Date(b.ts) - new Date(a.ts)).slice(0, 5)

  const domains = [...new Set(CONTROLS.map(c => c.domain))]
  const domainProgress = domains.map(d => {
    const dc        = CONTROLS.filter(c => c.domain === d)
    const evidenced = dc.filter(c => ev[c.no]).length
    return { domain: d, total: dc.length, evidenced }
  })

  const severityIcon  = { critical: 'x', high: 'warn', medium: 'warn', low: 'info', info: 'info' }
  const severityClass = { critical: 'alert-row--critical', high: 'alert-row--high', medium: 'alert-row--medium', low: 'alert-row--low', info: 'alert-row--info' }

  // ── Upcoming audit ────────────────────────────────────────────────────────
  const nextAudit = getNextPrimaryAudit(location.country)
  // Check if FM already added a location-specific date for the same standard
  const confirmedDates   = profile?.scheduledAudits || []
  const confirmedForNext = nextAudit
    ? confirmedDates.find(e => e.standard === nextAudit.standard && e.confirmedDate)
    : null

  const isManager = role === 'manager'
  const kpis      = isManager ? portfolioKpis : officeKpis

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="home" size={18} sw={2} />
          Dashboard Overview
        </h2>
        <div className="section-meta">
          {isManager ? `Manager View — ${location.label}` : `${location.label} — Real-time`}
        </div>
      </div>

      {/* Portfolio health header (manager only) */}
      {isManager && (
        <div className="ov-section-lead">
          <span>Portfolio Health</span>
          <button className="widget-link" onClick={() => onSectionChange('portfolio')}>
            View full portfolio →
          </button>
        </div>
      )}

      {/* Audit countdown banner */}
      {nextAudit && nextAudit.daysUntil >= 0 && nextAudit.daysUntil <= 90 && (
        <div className={'ov-audit-banner ov-audit-banner--' + auditUrgency(nextAudit.daysUntil)}>
          <Icon name="report" size={16} sw={2} />
          <div className="ov-audit-content">
            <strong>{nextAudit.standard}</strong> external audit — {nextAudit.daysUntil === 0 ? 'today' : nextAudit.daysUntil + ' day(s) away'}
            <span className="ov-audit-sub">
              {monthFull(nextAudit.month)} 2026 &middot; {location.country}
              {confirmedForNext ? (
                ' · Confirmed: ' +
                new Date(confirmedForNext.confirmedDate + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
              ) : ' · No confirmed office date set'}
            </span>
          </div>
          {!confirmedForNext && (
            <button className="ov-audit-action" onClick={() => onSectionChange('profile')}>
              Add date <Icon name="chevron" size={11} sw={2.5} />
            </button>
          )}
          {nextAudit.daysUntil <= 30 && (
            <button className="ov-audit-action" onClick={() => onSectionChange('evidence')}>
              Prepare evidence <Icon name="chevron" size={11} sw={2.5} />
            </button>
          )}
        </div>
      )}

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpis.map(kpi => (
          <button key={kpi.label} className={`kpi-card ${kpi.color}`} onClick={() => onSectionChange(kpi.section)}>
            <div className="kpi-icon"><Icon name={kpi.icon} size={20} sw={2} /></div>
            <div className="kpi-body">
              <div className="kpi-value">{kpi.value}</div>
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-sub">{kpi.sub}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Current office divider (manager only) */}
      {isManager && (
        <div className="ov-office-divider">
          <span>Current Office: {location.label}</span>
        </div>
      )}

      <div className="overview-grid">
        {/* Recent Alerts */}
        <div className="widget">
          <div className="widget-header">
            <Icon name="bell" size={15} sw={2} />
            <span>Recent Alerts</span>
            <button className="widget-link" onClick={() => onSectionChange('alerts')}>View all →</button>
          </div>
          <div className="alert-list">
            {recentAlerts.length === 0 && <p className="empty-msg">No active alerts.</p>}
            {recentAlerts.map(a => (
              <div key={a.id} className={`alert-row ${severityClass[a.severity] || ''}`}>
                <span className="alert-icon">
                  <Icon name={severityIcon[a.severity] || 'info'} size={13} sw={2.5} />
                </span>
                <div className="alert-body">
                  <div className="alert-msg">{a.message}</div>
                  <div className="alert-meta">{a.severity.toUpperCase()} &middot; {fmtRelative(a.ts)}</div>
                </div>
                {a.ack && <span className="ack-tag">ACK</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Audit Progress by Domain */}
        <div className="widget">
          <div className="widget-header">
            <Icon name="filter" size={15} sw={2} />
            <span>Audit Evidence by Domain</span>
            <button className="widget-link" onClick={() => onSectionChange('controls')}>Review →</button>
          </div>
          <div className="system-health-list">
            {domainProgress.map(({ domain, total, evidenced }) => {
              const pct      = total > 0 ? Math.round((evidenced / total) * 100) : 0
              const barClass = pct >= 80 ? 'bar--ok' : pct >= 40 ? 'bar--warn' : 'bar--danger'
              return (
                <div key={domain} className="sys-row">
                  <div className="sys-row-head">
                    <span className="sys-label">{DOMAIN_LABELS[domain] || domain}</span>
                    <span className="sys-pct">{pct}%</span>
                    <span className="sys-warn-badge" style={{ marginLeft: 'auto', opacity: 0.7 }}>
                      {evidenced}/{total}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className={`progress-fill ${barClass}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tour Activity */}
        <div className="widget">
          <div className="widget-header">
            <Icon name="calendar" size={15} sw={2} />
            <span>Tour Activity</span>
            <button className="widget-link" onClick={() => onSectionChange('tours')}>All tours →</button>
          </div>
          {tourRecords.length === 0 ? (
            <p className="empty-msg">No tours recorded for this office.</p>
          ) : (
            <div className="tc-mini-log">
              {tourRecords.slice(0, 4).map(rec => {
                const { ok = 0, fail = 0, total = 0 } = rec.summary || {}
                const hasIssues = fail > 0
                return (
                  <div key={rec.id} className="tc-mini-row">
                    <span className={`tc-mini-badge ${hasIssues ? 'tc-result--fail' : 'tc-result--ok'}`}>
                      <Icon name={hasIssues ? 'warn' : 'check'} size={11} sw={2.5} />
                      {hasIssues ? `${fail} issue${fail !== 1 ? 's' : ''}` : 'Passed'}
                    </span>
                    <span className="tc-mini-date">
                      {new Date(rec.conductedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                    </span>
                    <span className="tc-mini-by">{rec.conductedBy}</span>
                    <span className="tc-mini-count">{ok}/{total}</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
