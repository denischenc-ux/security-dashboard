import Icon from './Icon.jsx'
import { SeverityBadge, fmtRelative, fmtDateTime, systemIcon, systemLabel } from './utils.jsx'

/**
 * All mutable / filter state is owned by App.jsx and passed as props so that
 * App can persist it to localStorage automatically.
 */
export default function Alerts({
  alerts, setAlerts,
  severityFilter, setSeverityFilter,
  systemFilter,   setSystemFilter,
  showAcked,      setShowAcked,
  location,
}) {
  function ackAlert(id) {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, ack: true } : a))
  }
  function ackAll() {
    setAlerts((prev) => prev.map((a) => ({ ...a, ack: true })))
  }

  const severities = ['critical', 'high', 'medium', 'low', 'info']
  const systems = [...new Set(alerts.map((a) => a.system))]

  const visible = alerts
    .filter((a) => showAcked ? true : !a.ack)
    .filter((a) => severityFilter === 'all' || a.severity === severityFilter)
    .filter((a) => systemFilter === 'all'   || a.system   === systemFilter)
    .sort((a, b) => {
      const sev = { critical: 0, high: 1, medium: 2, low: 3, info: 4 }
      const diff = (sev[a.severity] ?? 9) - (sev[b.severity] ?? 9)
      if (diff !== 0) return diff
      return new Date(b.ts) - new Date(a.ts)
    })

  const counts = Object.fromEntries(
    severities.map((s) => [s, alerts.filter((a) => a.severity === s && !a.ack).length])
  )
  const openCount = alerts.filter((a) => !a.ack).length

  const sevIconMap   = { critical: 'x', high: 'warn', medium: 'warn', low: 'info', info: 'info' }
  const sevColorMap  = {
    critical: 'alert-card--critical',
    high:     'alert-card--high',
    medium:   'alert-card--medium',
    low:      'alert-card--low',
    info:     'alert-card--info',
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="bell" size={18} sw={2} />
          Alerts &amp; Notifications
          {openCount > 0 && <span className="header-badge">{openCount} open</span>}
        </h2>
        <div className="section-actions">
          <span className="section-meta">{location.label}</span>
          {openCount > 0 && (
            <button className="cta-btn cta-btn--neutral" onClick={ackAll}>
              <Icon name="check" size={13} sw={2.5} />Acknowledge All
            </button>
          )}
        </div>
      </div>

      {/* Severity summary */}
      <div className="sev-strip">
        {severities.map((s) => (
          <button
            key={s}
            className={`sev-tile sev-tile--${s}${severityFilter === s ? ' sev-tile--active' : ''}`}
            onClick={() => setSeverityFilter(severityFilter === s ? 'all' : s)}
          >
            <Icon name={sevIconMap[s]} size={15} sw={2.5} />
            <span className="sev-count">{counts[s]}</span>
            <span className="sev-label">{s.charAt(0).toUpperCase() + s.slice(1)}</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="filter-group">
          <Icon name="filter" size={13} sw={2} />
          <span>Severity:</span>
          <button className={`filter-btn${severityFilter === 'all' ? ' active' : ''}`} onClick={() => setSeverityFilter('all')}>All</button>
          {severities.map((s) => (
            <button key={s} className={`filter-btn${severityFilter === s ? ' active' : ''}`} onClick={() => setSeverityFilter(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="filter-group">
          <span>System:</span>
          <button className={`filter-btn${systemFilter === 'all' ? ' active' : ''}`} onClick={() => setSystemFilter('all')}>All</button>
          {systems.map((s) => (
            <button key={s} className={`filter-btn${systemFilter === s ? ' active' : ''}`} onClick={() => setSystemFilter(s)}>
              <Icon name={systemIcon(s)} size={12} sw={2} />{systemLabel(s)}
            </button>
          ))}
        </div>
        <label className="toggle-label">
          <input type="checkbox" checked={showAcked} onChange={(e) => setShowAcked(e.target.checked)} />
          Show acknowledged
        </label>
      </div>

      {/* Alert cards */}
      <div className="alert-cards">
        {visible.length === 0 && (
          <div className="empty-state">
            <Icon name="check" size={28} sw={1.5} />
            <p>No alerts match the current filter.</p>
          </div>
        )}
        {visible.map((a) => (
          <div key={a.id} className={`alert-card ${sevColorMap[a.severity] || ''} ${a.ack ? 'alert-card--acked' : ''}`}>
            <div className="alert-card-left">
              <span className="alert-sev-icon">
                <Icon name={sevIconMap[a.severity] || 'info'} size={18} sw={2.5} />
              </span>
            </div>
            <div className="alert-card-body">
              <div className="alert-card-header-row">
                <SeverityBadge severity={a.severity} />
                <span className="alert-sys-tag">
                  <Icon name={systemIcon(a.system)} size={11} sw={2} />
                  {systemLabel(a.system)}
                </span>
                <span className="alert-ts">{fmtRelative(a.ts)}</span>
                {a.ack && <span className="ack-tag">Acknowledged</span>}
              </div>
              <div className="alert-card-message">{a.message}</div>
              <div className="alert-card-time">{fmtDateTime(a.ts)}</div>
            </div>
            {!a.ack && (
              <div className="alert-card-actions">
                <button className="act-btn act-btn--ok" onClick={() => ackAlert(a.id)} title="Acknowledge">
                  <Icon name="check" size={14} sw={2.5} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
