import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'
import { CONTROLS, resolveApplicability, DOMAIN_EVIDENCE_GUIDE, expiryInfo } from './data.js'
import SetupBanner from './SetupBanner.jsx'
import { getAuditsForCountry, monthShort } from './auditSchedule.js'

const FREQ_DAYS = { daily: 1, weekly: 7, monthly: 30 }

const PRIORITY_META = {
  overdue:  { label: 'Overdue',  css: 'mt-group--overdue',  dot: 'mt-dot--overdue'  },
  'due-soon': { label: 'Due Soon', css: 'mt-group--soon',    dot: 'mt-dot--soon'    },
  pending:  { label: 'To Do',    css: 'mt-group--pending',  dot: 'mt-dot--pending'  },
}

const TYPE_ICON = {
  tour:         'calendar',
  missing:      'plus',
  noncompliant: 'x',
  expired:      'clock',
  expiring:     'warn',
  'audit-prep': 'report',
  reminder:     'bell',
}

const TYPE_LABEL = {
  tour:         'Tour required',
  missing:      'No evidence yet',
  noncompliant: 'Non-compliant',
  expired:      'Evidence expired',
  expiring:     'Expiring soon',
  'audit-prep': 'Audit preparation',
  reminder:     'Reminder',
}

const REMINDER_CATEGORIES = [
  { value: 'general',   label: 'General'   },
  { value: 'evidence',  label: 'Evidence'  },
  { value: 'tour',      label: 'Tour'      },
  { value: 'profile',   label: 'Setup'     },
]

function buildTasks(location, profile, evidence, tours, customTasks) {
  const tasks    = []
  const classNum = location.class

  // ── Tour task ────────────────────────────────────────────────────────────
  const tourRecords = [...(tours.records || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
  const lastTour    = tourRecords[0] ?? null
  const freqDays    = FREQ_DAYS[tours.frequency || 'weekly']
  const daysSince   = lastTour ? Math.floor((Date.now() - new Date(lastTour.conductedAt)) / 86400000) : null

  if (!lastTour) {
    tasks.push({
      id: 'tour-first', type: 'tour', priority: 'pending',
      label: 'First office tour not yet conducted',
      sub:   `Frequency set to ${tours.frequency || 'weekly'} — conduct your first tour to begin tracking`,
      action: 'tours', domain: null, controlNo: null,
    })
  } else if (daysSince > freqDays) {
    const overBy = daysSince - freqDays
    tasks.push({
      id: 'tour-overdue', type: 'tour',
      priority: overBy >= freqDays ? 'overdue' : 'due-soon',
      label: `${tours.frequency || 'Weekly'} office tour overdue`,
      sub:   `Last tour ${daysSince} day(s) ago — ${tours.frequency || 'weekly'} schedule requires it every ${freqDays}d`,
      action: 'tours', domain: null, controlNo: null,
    })
  } else if (daysSince >= freqDays - 1) {
    tasks.push({
      id: 'tour-due', type: 'tour', priority: 'due-soon',
      label: `Office tour due soon`,
      sub:   `Last tour ${daysSince} day(s) ago — ${tours.frequency || 'weekly'} tour required`,
      action: 'tours', domain: null, controlNo: null,
    })
  }

  // ── Evidence tasks ────────────────────────────────────────────────────────
  for (const ctrl of CONTROLS) {
    const { appl } = resolveApplicability(ctrl, classNum, profile || null)
    if (appl === '—') continue
    const isMandatory = appl === 'M' || appl === 'M*'
    const rec = evidence[ctrl.no]

    if (!rec) {
      if (isMandatory) {
        tasks.push({
          id:         `ev-missing-${ctrl.no}`,
          type:       'missing',
          priority:   'pending',
          label:      ctrl.desc,
          sub:        null,
          controlNo:  ctrl.no,
          domain:     ctrl.domain,
          freq:       ctrl.freq,
          action:     'controls',
        })
      }
      continue
    }

    if (rec.status === 'noncompliant') {
      tasks.push({
        id:        `ev-fail-${ctrl.no}`,
        type:      'noncompliant',
        priority:  'overdue',
        label:     ctrl.desc,
        sub:       rec.notes ? `Issue: ${rec.notes}` : 'Review and resolve non-compliance, then re-submit evidence',
        controlNo: ctrl.no,
        domain:    ctrl.domain,
        freq:      ctrl.freq,
        action:    'evidence',
      })
      continue
    }

    const exp = expiryInfo(ctrl.freq, rec.checkedAt)
    if (exp.expired) {
      tasks.push({
        id:        `ev-expired-${ctrl.no}`,
        type:      'expired',
        priority:  'overdue',
        label:     ctrl.desc,
        sub:       `Evidence expired — was valid until ${new Date(new Date(rec.checkedAt).getTime() - exp.daysLeft * -86400000).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}`,
        controlNo: ctrl.no,
        domain:    ctrl.domain,
        freq:      ctrl.freq,
        exp,
        action:    isMandatory ? 'evidence' : 'controls',
      })
    } else if (exp.css === 'soon') {
      tasks.push({
        id:        `ev-soon-${ctrl.no}`,
        type:      'expiring',
        priority:  'due-soon',
        label:     ctrl.desc,
        sub:       `Evidence expires in ${exp.daysLeft} day(s) — refresh before it expires`,
        controlNo: ctrl.no,
        domain:    ctrl.domain,
        freq:      ctrl.freq,
        exp,
        action:    'evidence',
      })
    }
  }

  // ── Audit-prep tasks ─────────────────────────────────────────────────────
  if (profile) {
    // Location-specific confirmed dates
    const confirmed = profile.scheduledAudits || []
    for (const entry of confirmed) {
      if (!entry.confirmedDate) continue
      const days     = Math.floor((new Date(entry.confirmedDate + 'T00:00:00') - Date.now()) / 86400000)
      if (days < 0 || days > 90) continue
      const priority = days <= 14 ? 'overdue' : days <= 30 ? 'due-soon' : 'pending'
      tasks.push({
        id:        'audit-prep-' + entry.id,
        type:      'audit-prep',
        priority,
        label:     'Prepare evidence for ' + entry.standard + ' external audit',
        sub:       'Confirmed date: ' +
          new Date(entry.confirmedDate + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
          ' — ' + days + ' day(s) away',
        action:    'evidence',
        domain:    null,
        controlNo: null,
      })
    }
    // Country-level reminders for primary (ISO 27001) audits without a confirmed office date
    const confirmedStds = new Set(confirmed.map(e => e.standard))
    const upcoming      = getAuditsForCountry(location.country)
      .filter(a => a.meta.relevance === 'primary' && a.daysUntil >= 0 && a.daysUntil <= 90)
    for (const audit of upcoming) {
      if (confirmedStds.has(audit.standard)) continue
      const priority = audit.daysUntil <= 14 ? 'overdue' : audit.daysUntil <= 30 ? 'due-soon' : 'pending'
      tasks.push({
        id:        'audit-country-' + audit.standard.replace(/\s/g, '') + '-' + audit.month,
        type:      'audit-prep',
        priority,
        label:     audit.standard + ' external audit approaching — add confirmed office date',
        sub:       'Country schedule: ' + monthShort(audit.month) + ' 2026 (' + audit.daysUntil + 'd away). Confirm your office date in Setup.',
        action:    'profile',
        domain:    null,
        controlNo: null,
      })
    }
  }

  // ── Custom reminders ─────────────────────────────────────────────────────
  for (const ct of (customTasks || [])) {
    const daysUntil = ct.dueDate
      ? Math.floor((new Date(ct.dueDate + 'T00:00:00') - Date.now()) / 86400000)
      : Infinity
    const priority = daysUntil < 0 ? 'overdue' : daysUntil <= 7 ? 'due-soon' : 'pending'
    const subParts = []
    if (ct.dueDate) {
      subParts.push('Due: ' + new Date(ct.dueDate + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }))
    }
    if (ct.notes) subParts.push(ct.notes)
    tasks.push({
      id:        ct.id,
      type:      'reminder',
      priority,
      label:     ct.label,
      sub:       subParts.join(' — ') || null,
      action:    ct.category === 'tour' ? 'tours' : ct.category === 'evidence' ? 'evidence' : ct.category === 'profile' ? 'profile' : 'tasks',
      domain:    null,
      controlNo: null,
      custom:    true,
    })
  }

  return tasks
}

export default function MyTasks({ location, profile, evidence = {}, tours, onSectionChange, role, customTasks, onAddCustomTask, onDismissCustomTask }) {
  const [filter,    setFilter]    = useState('all')
  const [showAdd,   setShowAdd]   = useState(false)
  const [formLabel, setFormLabel] = useState('')
  const [formDate,  setFormDate]  = useState('')
  const [formNotes, setFormNotes] = useState('')
  const [formCat,   setFormCat]   = useState('general')

  const tasks = useMemo(
    () => buildTasks(location, profile, evidence, tours || { frequency: 'weekly', records: [] }, customTasks || []),
    [location, profile, evidence, tours, customTasks],
  )

  function handleAddReminder(e) {
    e.preventDefault()
    if (!formLabel.trim()) return
    onAddCustomTask({
      id:        'cust-' + Date.now().toString(36),
      label:     formLabel.trim(),
      notes:     formNotes.trim(),
      dueDate:   formDate,
      category:  formCat,
      createdAt: new Date().toISOString(),
    })
    setFormLabel('')
    setFormDate('')
    setFormNotes('')
    setFormCat('general')
    setShowAdd(false)
  }

  const overdue  = tasks.filter(t => t.priority === 'overdue')
  const dueSoon  = tasks.filter(t => t.priority === 'due-soon')
  const pending  = tasks.filter(t => t.priority === 'pending')

  const filtered = filter === 'all'     ? tasks
                 : filter === 'overdue' ? overdue
                 : filter === 'soon'    ? dueSoon
                 :                        pending

  const groups = [
    { key: 'overdue',   items: filtered.filter(t => t.priority === 'overdue')   },
    { key: 'due-soon',  items: filtered.filter(t => t.priority === 'due-soon')  },
    { key: 'pending',   items: filtered.filter(t => t.priority === 'pending')   },
  ].filter(g => g.items.length > 0)

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="check" size={18} sw={2} />
          My Tasks — {location.label}
        </h2>
        <div className="section-header-actions">
          <div className="section-meta">
            {role === 'manager' ? 'Manager View' : 'Member View'} &mdash; {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </div>
          {onAddCustomTask && (
            <button
              className={'mt-add-btn' + (showAdd ? ' mt-add-btn--active' : '')}
              onClick={() => setShowAdd(v => !v)}
            >
              <Icon name={showAdd ? 'x' : 'plus'} size={13} sw={2.5} />
              {showAdd ? 'Cancel' : 'Add Reminder'}
            </button>
          )}
        </div>
      </div>

      {/* Setup prerequisite banner */}
      {!profile?.savedAt && (
        <SetupBanner location={location} onSectionChange={onSectionChange} />
      )}

      {/* Add reminder form */}
      {showAdd && (
        <form className="mt-reminder-form" onSubmit={handleAddReminder}>
          <div className="mt-reminder-row">
            <input
              className="mt-reminder-input mt-reminder-input--label"
              placeholder="Reminder label (required)"
              value={formLabel}
              onChange={e => setFormLabel(e.target.value)}
              required
              autoFocus
            />
            <input
              className="mt-reminder-input mt-reminder-input--date"
              type="date"
              value={formDate}
              onChange={e => setFormDate(e.target.value)}
              title="Due date (optional)"
            />
            <select
              className="mt-reminder-select"
              value={formCat}
              onChange={e => setFormCat(e.target.value)}
            >
              {REMINDER_CATEGORIES.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="mt-reminder-row mt-reminder-row--notes">
            <input
              className="mt-reminder-input mt-reminder-input--notes"
              placeholder="Notes (optional)"
              value={formNotes}
              onChange={e => setFormNotes(e.target.value)}
            />
            <button type="submit" className="btn btn--primary" disabled={!formLabel.trim()}>
              <Icon name="plus" size={13} sw={2.5} />
              Add
            </button>
          </div>
        </form>
      )}

      {/* Summary bar */}
      <div className="mt-summary-bar">
        <button
          className={`mt-sum-chip${filter === 'all' ? ' mt-sum-chip--active' : ''}`}
          onClick={() => setFilter('all')}
        >
          <span className="mt-dot mt-dot--neutral" />
          All <strong>{tasks.length}</strong>
        </button>
        <button
          className={`mt-sum-chip${filter === 'overdue' ? ' mt-sum-chip--active' : ''}`}
          onClick={() => setFilter(filter === 'overdue' ? 'all' : 'overdue')}
        >
          <span className="mt-dot mt-dot--overdue" />
          Overdue <strong>{overdue.length}</strong>
        </button>
        <button
          className={`mt-sum-chip${filter === 'soon' ? ' mt-sum-chip--active' : ''}`}
          onClick={() => setFilter(filter === 'soon' ? 'all' : 'soon')}
        >
          <span className="mt-dot mt-dot--soon" />
          Due Soon <strong>{dueSoon.length}</strong>
        </button>
        <button
          className={`mt-sum-chip${filter === 'pending' ? ' mt-sum-chip--active' : ''}`}
          onClick={() => setFilter(filter === 'pending' ? 'all' : 'pending')}
        >
          <span className="mt-dot mt-dot--pending" />
          To Do <strong>{pending.length}</strong>
        </button>
      </div>

      {tasks.length === 0 && (
        <div className="mt-empty">
          <Icon name="check" size={32} sw={1.5} />
          <div className="mt-empty-title">All caught up!</div>
          <div className="mt-empty-sub">
            No outstanding tasks for {location.label}.
            Keep conducting regular tours and refreshing evidence before it expires.
          </div>
        </div>
      )}

      {groups.map(({ key, items }) => {
        const meta = PRIORITY_META[key]
        return (
          <div key={key} className={`mt-group ${meta.css}`}>
            <div className="mt-group-header">
              <span className={`mt-dot ${meta.dot}`} />
              <span className="mt-group-label">{meta.label}</span>
              <span className="mt-group-count">{items.length}</span>
            </div>
            <div className="mt-task-list">
              {items.map(task => {
                const guide = task.domain ? DOMAIN_EVIDENCE_GUIDE[task.domain] : null
                return (
                  <div key={task.id} className={`mt-task mt-task--${key}`}>
                    <div className="mt-task-icon-wrap">
                      <Icon name={TYPE_ICON[task.type] || 'info'} size={16} sw={2} />
                    </div>
                    <div className="mt-task-body">
                      <div className="mt-task-header-row">
                        <span className={`mt-type-badge mt-type--${task.type}`}>
                          {TYPE_LABEL[task.type]}
                        </span>
                        {task.controlNo && (
                          <span className="mt-ctrl-num">{task.controlNo}</span>
                        )}
                        {task.freq && (
                          <span className="mt-freq-chip">{task.freq}</span>
                        )}
                      </div>
                      <div className="mt-task-label">{task.label}</div>
                      {task.sub && <div className="mt-task-sub">{task.sub}</div>}
                      {guide && (
                        <div className="mt-guide">
                          <span className="mt-guide-action">
                            <Icon name={guide.icon || 'info'} size={11} sw={2} />
                            {guide.action}
                          </span>
                          <span className="mt-guide-submit">Submit: {guide.submit}</span>
                        </div>
                      )}
                    </div>
                    <div className="mt-task-btns">
                      {(!task.custom || task.action !== 'tasks') && (
                        <button
                          className="mt-task-btn"
                          onClick={() => onSectionChange(task.action)}
                          title={'Go to ' + task.action}
                        >
                          {task.action === 'tours'    ? 'Start Tour' :
                           task.action === 'evidence' ? 'Upload'     :
                           task.action === 'profile'  ? 'Set Date'   :
                                                        'Review'}
                          <Icon name="chevron" size={11} sw={2.5} />
                        </button>
                      )}
                      {task.custom && onDismissCustomTask && (
                        <button
                          className="mt-dismiss-btn"
                          onClick={() => onDismissCustomTask(task.id)}
                          title="Dismiss reminder"
                        >
                          <Icon name="x" size={11} sw={2.5} />
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
