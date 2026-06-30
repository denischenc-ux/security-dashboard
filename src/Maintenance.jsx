import { useState } from 'react'
import Icon from './Icon.jsx'
import { CheckBadge, fmtDate, fmtDueDate, fmtDateTime, systemIcon, systemLabel } from './utils.jsx'
import { CHECK_STATUS, SYSTEMS, CHECKLISTS } from './data.js'

/**
 * checks / setChecks and filter state are owned by App.jsx so they are
 * automatically persisted to localStorage.
 * expandedCheck / expandedSystem / noteInput are intentionally NOT persisted
 * (they are transient UI state — no need to survive a page reload).
 */
export default function Maintenance({
  checks, setChecks,
  activeSystem, setActiveSystem,
  activeStatus, setActiveStatus,
  location,
}) {
  const [expandedCheck,  setExpandedCheck]  = useState(null)
  const [expandedSystem, setExpandedSystem] = useState(null)
  const [noteInput,      setNoteInput]      = useState('')

  const visible = checks
    .filter((c) => activeSystem === 'all' || c.system === activeSystem)
    .filter((c) => activeStatus === 'all' || c.status === activeStatus)
    .sort((a, b) => {
      const order = { overdue: 0, failed: 1, pending: 2, upcoming: 3, completed: 4 }
      return (order[a.status] ?? 9) - (order[b.status] ?? 9)
    })

  function markComplete(id) {
    setChecks((prev) => prev.map((c) =>
      c.id === id
        ? { ...c, status: CHECK_STATUS.DONE, completedAt: new Date().toISOString(), notes: noteInput || c.notes }
        : c
    ))
    setExpandedCheck(null)
    setNoteInput('')
  }

  function markFailed(id) {
    setChecks((prev) => prev.map((c) =>
      c.id === id
        ? { ...c, status: CHECK_STATUS.FAILED, completedAt: new Date().toISOString(), notes: noteInput || c.notes }
        : c
    ))
    setExpandedCheck(null)
    setNoteInput('')
  }

  // Summary stats
  const summary = {
    total:    checks.length,
    done:     checks.filter((c) => c.status === CHECK_STATUS.DONE).length,
    pending:  checks.filter((c) => c.status === CHECK_STATUS.PENDING).length,
    overdue:  checks.filter((c) => c.status === CHECK_STATUS.OVERDUE).length,
    failed:   checks.filter((c) => c.status === CHECK_STATUS.FAILED).length,
    upcoming: checks.filter((c) => c.status === CHECK_STATUS.UPCOMING).length,
  }

  const pct = summary.total > 0 ? Math.round((summary.done / summary.total) * 100) : 0

  const statusFilters = [
    { key: 'all',                       label: `All (${checks.length})` },
    { key: CHECK_STATUS.OVERDUE,  label: `Overdue (${summary.overdue})`  },
    { key: CHECK_STATUS.FAILED,   label: `Failed (${summary.failed})`    },
    { key: CHECK_STATUS.PENDING,  label: `Pending (${summary.pending})`  },
    { key: CHECK_STATUS.UPCOMING, label: `Upcoming (${summary.upcoming})` },
    { key: CHECK_STATUS.DONE,     label: `Done (${summary.done})`         },
  ]

  const dueDateClass = (iso, status) => {
    if (status === CHECK_STATUS.OVERDUE || status === CHECK_STATUS.FAILED) return 'overdue-date'
    const d = new Date(iso)
    d.setHours(0,0,0,0)
    const now = new Date()
    now.setHours(0,0,0,0)
    if (d <= now) return 'due-today'
    return ''
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title"><Icon name="calendar" size={18} sw={2} />Maintenance &amp; Inspection Schedule</h2>
        <div className="section-meta">{location.label}</div>
      </div>

      {/* Completion summary */}
      <div className="maint-summary">
        <div className="maint-progress-wrap">
          <div className="maint-progress-label">
            <span>Completion Rate</span>
            <strong>{pct}%</strong>
          </div>
          <div className="progress-track progress-track--lg">
            <div className="progress-fill bar--ok" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="maint-stats">
          {[
            { label: 'Total',    val: summary.total,    cls: '' },
            { label: 'Done',     val: summary.done,     cls: 'stat--ok' },
            { label: 'Pending',  val: summary.pending,  cls: 'stat--warn' },
            { label: 'Overdue',  val: summary.overdue,  cls: 'stat--danger' },
            { label: 'Failed',   val: summary.failed,   cls: 'stat--danger' },
            { label: 'Upcoming', val: summary.upcoming, cls: '' },
          ].map((s) => (
            <div key={s.label} className={`maint-stat ${s.cls}`}>
              <div className="maint-stat-val">{s.val}</div>
              <div className="maint-stat-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar filter-bar--wrap">
        <div className="filter-group">
          <Icon name="filter" size={13} sw={2} />
          <span>System:</span>
          <button className={`filter-btn${activeSystem === 'all' ? ' active' : ''}`} onClick={() => setActiveSystem('all')}>All</button>
          {SYSTEMS.map((s) => (
            <button key={s.id} className={`filter-btn${activeSystem === s.id ? ' active' : ''}`} onClick={() => setActiveSystem(s.id)}>
              <Icon name={s.icon} size={12} sw={2} />{s.label}
            </button>
          ))}
        </div>
        <div className="filter-group">
          <span>Status:</span>
          {statusFilters.map((f) => (
            <button key={f.key} className={`filter-btn${activeStatus === f.key ? ' active' : ''}`} onClick={() => setActiveStatus(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Check table */}
      <div className="check-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>System</th>
              <th>Check</th>
              <th>Frequency</th>
              <th>Due Date</th>
              <th>Assignee</th>
              <th>Status</th>
              <th>Completed</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((c) => (
              <>
                <tr
                  key={c.id}
                  className={
                    c.status === CHECK_STATUS.OVERDUE || c.status === CHECK_STATUS.FAILED
                      ? 'row--highlight'
                      : ''
                  }
                >
                  <td>
                    <span className="sys-icon-sm"><Icon name={systemIcon(c.system)} size={13} sw={2} /></span>
                    {systemLabel(c.system)}
                  </td>
                  <td>{c.label}</td>
                  <td><span className="freq-tag">{c.frequency}</span></td>
                  <td className={dueDateClass(c.dueDate, c.status)}>
                    {fmtDate(c.dueDate)}
                    <span className="due-relative"> ({fmtDueDate(c.dueDate)})</span>
                  </td>
                  <td>{c.assignee}</td>
                  <td><CheckBadge status={c.status} /></td>
                  <td>{c.completedAt ? fmtDateTime(c.completedAt) : '—'}</td>
                  <td>
                    <div className="row-actions">
                      {(c.status === CHECK_STATUS.PENDING || c.status === CHECK_STATUS.OVERDUE) && (
                        <>
                          <button className="act-btn act-btn--ok" onClick={() => markComplete(c.id)} title="Mark complete">
                            <Icon name="check" size={13} sw={2.5} />
                          </button>
                          <button className="act-btn act-btn--danger" onClick={() => markFailed(c.id)} title="Mark failed">
                            <Icon name="x" size={13} sw={2.5} />
                          </button>
                        </>
                      )}
                      <button
                        className="act-btn"
                        onClick={() => setExpandedCheck(expandedCheck === c.id ? null : c.id)}
                        title="View checklist"
                      >
                        <Icon name="eye" size={13} sw={2} />
                      </button>
                    </div>
                  </td>
                </tr>
                {expandedCheck === c.id && (
                  <tr key={`${c.id}-detail`} className="detail-row">
                    <td colSpan={8}>
                      <ChecklistDetail check={c} onComplete={markComplete} onFail={markFailed} noteInput={noteInput} onNoteChange={setNoteInput} />
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <div className="empty-state">No checks match the current filter.</div>}
      </div>

      {/* Checklist templates per system */}
      <div className="section-sub-header">
        <Icon name="report" size={16} sw={2} />
        <h3>Inspection Checklist Templates</h3>
      </div>
      <div className="checklist-grid">
        {SYSTEMS.map((s) => {
          const cl = CHECKLISTS[s.id]
          if (!cl) return null
          const isOpen = expandedSystem === s.id
          return (
            <div key={s.id} className="checklist-card">
              <button className="checklist-card-header" onClick={() => setExpandedSystem(isOpen ? null : s.id)}>
                <span className="cl-icon"><Icon name={s.icon} size={16} sw={2} /></span>
                <span className="cl-title">{s.label}</span>
                <span className="cl-team">{s.team}</span>
                <Icon name={isOpen ? 'chevDown' : 'chevron'} size={13} sw={2.5} className="cl-chev" />
              </button>
              {isOpen && (
                <div className="checklist-card-body">
                  {Object.entries(cl).map(([period, items]) => (
                    <div key={period} className="cl-period">
                      <div className="cl-period-label">
                        <Icon name="calendar" size={11} sw={2} />
                        {period.charAt(0).toUpperCase() + period.slice(1)}
                      </div>
                      <ul className="cl-items">
                        {items.map((item, i) => (
                          <li key={i} className="cl-item">
                            <Icon name="check" size={11} sw={2.5} className="cl-check-icon" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ChecklistDetail({ check, onComplete, onFail, noteInput, onNoteChange }) {
  const cl = CHECKLISTS[check.system]
  const allItems = cl ? Object.values(cl).flat() : []
  const [ticked, setTicked] = useState({})

  function toggle(i) {
    setTicked((prev) => ({ ...prev, [i]: !prev[i] }))
  }

  const tickedCount = Object.values(ticked).filter(Boolean).length

  return (
    <div className="check-detail">
      <div className="check-detail-title">
        <Icon name={systemIcon(check.system)} size={15} sw={2} />
        Checklist: <strong>{check.label}</strong>
        <span className="check-detail-freq">{check.frequency}</span>
        <span>Assignee: {check.assignee}</span>
      </div>
      {allItems.length > 0 ? (
        <div className="check-detail-items">
          {allItems.map((item, i) => (
            <label key={i} className="cl-check-row">
              <input type="checkbox" checked={!!ticked[i]} onChange={() => toggle(i)} />
              <span className={ticked[i] ? 'cl-item-done' : ''}>{item}</span>
            </label>
          ))}
          <div className="cl-progress">
            {tickedCount}/{allItems.length} items verified
            <div className="progress-track">
              <div className="progress-fill bar--ok" style={{ width: `${Math.round((tickedCount / allItems.length) * 100)}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <p className="empty-msg">No checklist items configured for this system.</p>
      )}
      <div className="check-detail-notes">
        <label>Notes / Remarks:</label>
        <textarea
          className="notes-input"
          value={noteInput}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder="Add any observations or issues found…"
          rows={2}
        />
      </div>
      {(check.status === CHECK_STATUS.PENDING || check.status === CHECK_STATUS.OVERDUE) && (
        <div className="check-detail-actions">
          <button className="cta-btn cta-btn--ok" onClick={() => onComplete(check.id)}>
            <Icon name="check" size={14} sw={2.5} />Mark as Completed
          </button>
          <button className="cta-btn cta-btn--danger" onClick={() => onFail(check.id)}>
            <Icon name="x" size={14} sw={2.5} />Mark as Failed
          </button>
        </div>
      )}
    </div>
  )
}
