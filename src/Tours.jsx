import { useState } from 'react'
import Icon from './Icon.jsx'
import { TOUR_PHASES, PROFILE_DEFAULTS } from './data.js'
import SetupBanner from './SetupBanner.jsx'

const FREQUENCIES = [
  { id: 'daily',   label: 'Daily',   days: 1  },
  { id: 'weekly',  label: 'Weekly',  days: 7  },
  { id: 'monthly', label: 'Monthly', days: 30 },
]

const FREQ_DAYS = { daily: 1, weekly: 7, monthly: 30 }

// Is a tour phase applicable given the office profile?
function phaseAppl(phase, profile, classNum) {
  if (phase.id === 'phase4') return (profile.protectedAreas?.length ?? 0) > 0
  if (phase.id === 'phase5') return profile.mechKeys === true
  if (phase.id === 'phase7') return profile.cctv !== 'none'
  return true
}

// Is an individual checklist item applicable?
function itemAppl(item, profile, classNum) {
  const ref = item.controlRef
  if (ref === '1.4')                           return classNum <= 2
  if (ref === '1.5')                           return profile.loadingBay === true
  if (ref === '4.2.1')                         return classNum === 1
  if (ref === '6.2.2')                         return classNum === 1
  if (ref === '5.1.3')                         return profile.generator === true
  if (ref === '5.2.1' || ref === '5.2.2')      return classNum === 1
  if (['3.6','3.9','3.10','3.11'].includes(ref)) return profile.cctv !== 'none'
  if (['2.1.10','2.1.13'].includes(ref))        return profile.aacs !== 'none'
  return true
}

// Build evidence [controlNo, record] pairs from completed tour results
function buildEvidenceApps(phaseResults, profile, classNum, conductedBy, conductedAt) {
  const controlMap = {}

  for (const phase of TOUR_PHASES) {
    if (!phaseAppl(phase, profile, classNum)) continue
    const pr = phaseResults[phase.id] || {}

    for (const item of phase.items) {
      if (!itemAppl(item, profile, classNum)) continue
      const rowKey = String(item.row)
      const res = pr[rowKey]
      if (!res || res.result === 'na') continue

      const no = item.controlRef.replace(/[a-z]$/, '') // 4.3.2a → 4.3.2
      if (!controlMap[no]) controlMap[no] = { results: [], notesList: [], check: item.check }
      controlMap[no].results.push(res.result)
      if (res.notes?.trim()) controlMap[no].notesList.push(res.notes.trim())
    }
  }

  return Object.entries(controlMap).map(([no, { results, notesList, check }]) => {
    const hasFail = results.includes('fail')
    const hasOk   = results.includes('ok')
    const status  = hasFail && hasOk ? 'partial' : hasFail ? 'noncompliant' : 'compliant'
    const notes   = notesList.length
      ? notesList.join('; ')
      : `${check} — verified during office tour`
    return [no, { status, notes, checkedBy: conductedBy, checkedAt: conductedAt, source: 'tour', confidence: 'high' }]
  })
}

function fmtTourDate(iso) {
  return new Date(iso).toLocaleString('en-GB', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function Tours({ location, profile, tours, onSaveRecord, onSetFrequency, onApplyEvidence, onSectionChange }) {
  const classNum = location.class || 3
  const p  = profile || PROFILE_DEFAULTS
  const t  = tours   || { frequency: 'weekly', records: [] }

  const [view,        setView]        = useState('log')
  const [conductedBy, setConductedBy] = useState('')
  const [phaseResults, setPhaseResults] = useState({})
  const [tourNotes,   setTourNotes]   = useState('')
  const [appliedInfo, setAppliedInfo] = useState(null)

  // ── Schedule status ──────────────────────────────────────────────────────
  const records    = [...(t.records || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
  const lastTour   = records[0] ?? null
  const freq       = t.frequency || 'weekly'
  const freqDays   = FREQ_DAYS[freq]
  const daysSince  = lastTour ? Math.floor((Date.now() - new Date(lastTour.conductedAt)) / 86400000) : null
  const overdue    = daysSince !== null && daysSince > freqDays
  const noTours    = records.length === 0

  // ── Result setters ───────────────────────────────────────────────────────
  function setResult(phaseId, rowKey, result) {
    setPhaseResults(prev => ({
      ...prev,
      [phaseId]: { ...(prev[phaseId] || {}), [rowKey]: { ...(prev[phaseId]?.[rowKey] || {}), result } },
    }))
  }

  function setItemNotes(phaseId, rowKey, notes) {
    setPhaseResults(prev => ({
      ...prev,
      [phaseId]: { ...(prev[phaseId] || {}), [rowKey]: { ...(prev[phaseId]?.[rowKey] || {}), notes } },
    }))
  }

  // ── Tour start / submit ──────────────────────────────────────────────────
  function startTour() {
    setPhaseResults({})
    setTourNotes('')
    setConductedBy('')
    setAppliedInfo(null)
    setView('active')
  }

  function countItems() {
    let total = 0, checked = 0
    for (const phase of TOUR_PHASES) {
      if (!phaseAppl(phase, p, classNum)) continue
      for (const item of phase.items) {
        if (!itemAppl(item, p, classNum)) continue
        total++
        if (phaseResults[phase.id]?.[String(item.row)]?.result) checked++
      }
    }
    return { total, checked }
  }

  function submitTour() {
    const now = new Date().toISOString()
    let ok = 0, fail = 0, na = 0, total = 0

    for (const phase of TOUR_PHASES) {
      if (!phaseAppl(phase, p, classNum)) continue
      const pr = phaseResults[phase.id] || {}
      for (const item of phase.items) {
        if (!itemAppl(item, p, classNum)) continue
        total++
        const r = pr[String(item.row)]?.result
        if (r === 'ok')   ok++
        else if (r === 'fail') fail++
        else if (r === 'na')   na++
      }
    }

    const record = {
      id: `tour-${now}`,
      conductedBy: conductedBy.trim() || location.cityLabel,
      conductedAt: now,
      phaseResults,
      notes: tourNotes,
      summary: { ok, fail, na, total },
    }

    const apps = buildEvidenceApps(phaseResults, p, classNum, record.conductedBy, now)
    onSaveRecord(record)
    onApplyEvidence(apps)
    setAppliedInfo({ count: apps.length, fail })
    setView('log')
  }

  const { total: totalItems, checked: checkedItems } = countItems()
  const allChecked = view === 'active' && checkedItems === totalItems && totalItems > 0

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="calendar" size={18} sw={2} />
          Office Tours
        </h2>
        <div className="section-meta">{location.label}</div>
      </div>

      {/* Setup prerequisite banner */}
      {!profile?.savedAt && onSectionChange && (
        <SetupBanner location={location} onSectionChange={onSectionChange} />
      )}

      {/* Schedule status + frequency selector */}
      <div className="tc-schedule-card">
        <div className="tc-schedule-left">
          <div className={`tc-status-badge ${noTours ? 'tc-status--neutral' : overdue ? 'tc-status--danger' : 'tc-status--ok'}`}>
            <Icon name={overdue ? 'warn' : noTours ? 'info' : 'check'} size={14} sw={2.5} />
            {noTours
              ? 'No tours recorded yet'
              : overdue
              ? `Overdue — ${daysSince}d since last tour (${freq} required)`
              : `On track — ${daysSince}d since last tour`}
          </div>
          <div className="tc-last-tour">
            {lastTour
              ? `Last tour: ${fmtTourDate(lastTour.conductedAt)} · by ${lastTour.conductedBy}`
              : `No tours recorded for ${location.label}.`}
          </div>
        </div>
        <div className="tc-schedule-right">
          <span className="tc-freq-label">Tour frequency:</span>
          <div className="tc-freq-btns">
            {FREQUENCIES.map(f => (
              <button
                key={f.id}
                className={`tc-freq-btn${freq === f.id ? ' tc-freq-btn--active' : ''}`}
                onClick={() => onSetFrequency(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Post-completion success banner */}
      {appliedInfo && (
        <div className="ec-applied-banner">
          <Icon name="check" size={14} sw={2.5} />
          Tour completed — evidence applied to {appliedInfo.count} control{appliedInfo.count !== 1 ? 's' : ''}.
          {appliedInfo.fail > 0 && ` ${appliedInfo.fail} issue${appliedInfo.fail !== 1 ? 's' : ''} flagged as non-compliant.`}
          <button className="ec-sugg-btn" onClick={() => setAppliedInfo(null)} style={{ marginLeft: 'auto' }}>
            Dismiss
          </button>
        </div>
      )}

      {/* ── Log view ─────────────────────────────────────────────────────── */}
      {view === 'log' && (
        <>
          <div className="tc-log-header">
            <h3 className="tc-log-title">Tour History</h3>
            <button className="btn btn--primary tc-start-btn" onClick={startTour}>
              <Icon name="plus" size={14} sw={2.5} />
              Start New Tour
            </button>
          </div>

          {records.length === 0 ? (
            <div className="empty-state">
              <Icon name="calendar" size={36} sw={1.5} />
              <p>No tours recorded for {location.label}.</p>
              <p>Click <strong>Start New Tour</strong> to conduct a walkthrough checklist and automatically populate evidence records for the Controls tab.</p>
            </div>
          ) : (
            <div className="tc-log-list">
              {records.slice(0, 20).map(rec => {
                const { ok = 0, fail = 0, na = 0, total = 0 } = rec.summary || {}
                const hasIssues = fail > 0
                return (
                  <div key={rec.id} className={`tc-log-entry ${hasIssues ? 'tc-log-entry--fail' : 'tc-log-entry--ok'}`}>
                    <div className="tc-log-entry-head">
                      <span className={`tc-result-badge ${hasIssues ? 'tc-result--fail' : 'tc-result--ok'}`}>
                        <Icon name={hasIssues ? 'warn' : 'check'} size={13} sw={2.5} />
                        {hasIssues ? `${fail} issue${fail !== 1 ? 's' : ''}` : 'All passed'}
                      </span>
                      <span className="tc-log-date">{fmtTourDate(rec.conductedAt)}</span>
                      <span className="tc-log-by">by {rec.conductedBy}</span>
                      <span className="tc-log-count">
                        {ok}/{ok + fail} OK &middot; {na} N/A &middot; {total} total
                      </span>
                    </div>
                    {rec.notes && <div className="tc-log-notes">{rec.notes}</div>}
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}

      {/* ── Active tour view ─────────────────────────────────────────────── */}
      {view === 'active' && (
        <div className="tc-active-tour">
          <div className="tc-active-header">
            <div className="tc-active-title">
              <Icon name="calendar" size={16} sw={2} />
              Conducting Tour — {location.label}
            </div>
            <div className="tc-progress-wrap">
              <span className="tc-progress-label">{checkedItems}/{totalItems} items</span>
              <div className="tc-progress-track">
                <div
                  className="tc-progress-fill"
                  style={{ width: `${totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0}%` }}
                />
              </div>
            </div>
            <button className="btn btn--ghost" onClick={() => setView('log')}>← Cancel</button>
          </div>

          <div className="tc-conductor-row">
            <label className="tc-conductor-label">Conducted by</label>
            <input
              className="tc-conductor-input"
              type="text"
              value={conductedBy}
              onChange={e => setConductedBy(e.target.value)}
              placeholder="Your name"
            />
          </div>

          {TOUR_PHASES.map(phase => {
            if (!phaseAppl(phase, p, classNum)) return null
            const applItems = phase.items.filter(item => itemAppl(item, p, classNum))
            if (applItems.length === 0) return null
            const phaseChecked = applItems.filter(item => phaseResults[phase.id]?.[String(item.row)]?.result).length
            const phaseDone    = phaseChecked === applItems.length

            return (
              <div key={phase.id} className={`tc-phase${phaseDone ? ' tc-phase--done' : ''}`}>
                <div className="tc-phase-header">
                  <span className={`tc-phase-num${phaseDone ? ' tc-phase-num--done' : ''}`}>
                    {phaseDone ? <Icon name="check" size={13} sw={2.5} /> : phase.id.replace('phase', '')}
                  </span>
                  <div className="tc-phase-info">
                    <div className="tc-phase-label">{phase.label}</div>
                    <div className="tc-phase-instr">{phase.instruction}</div>
                  </div>
                  <div className="tc-phase-prog">{phaseChecked}/{applItems.length}</div>
                </div>

                <div className="tc-phase-items">
                  {applItems.map(item => {
                    const rowKey   = String(item.row)
                    const result   = phaseResults[phase.id]?.[rowKey]?.result
                    const itemNote = phaseResults[phase.id]?.[rowKey]?.notes || ''

                    return (
                      <div key={rowKey} className={`tc-item${result ? ` tc-item--${result}` : ''}`}>
                        <div className="tc-item-main">
                          <div className="tc-item-check">{item.check}</div>
                          <div className="tc-item-hint">{item.goodLooksLike}</div>
                        </div>
                        <div className="tc-item-btns">
                          <button
                            className={`tc-rbtn tc-rbtn--ok${result === 'ok' ? ' tc-rbtn--active' : ''}`}
                            onClick={() => setResult(phase.id, rowKey, result === 'ok' ? null : 'ok')}
                          >✓ OK</button>
                          <button
                            className={`tc-rbtn tc-rbtn--fail${result === 'fail' ? ' tc-rbtn--active' : ''}`}
                            onClick={() => setResult(phase.id, rowKey, result === 'fail' ? null : 'fail')}
                          >✗ Fail</button>
                          <button
                            className={`tc-rbtn tc-rbtn--na${result === 'na' ? ' tc-rbtn--active' : ''}`}
                            onClick={() => setResult(phase.id, rowKey, result === 'na' ? null : 'na')}
                          >— N/A</button>
                        </div>
                        {result === 'fail' && (
                          <textarea
                            className="tc-item-notes"
                            value={itemNote}
                            onChange={e => setItemNotes(phase.id, rowKey, e.target.value)}
                            placeholder="Describe the issue (optional)…"
                            rows={2}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}

          <div className="tc-tour-footer">
            <label className="tc-conductor-label">Overall notes (optional)</label>
            <textarea
              className="tc-tour-notes"
              value={tourNotes}
              onChange={e => setTourNotes(e.target.value)}
              placeholder="Any general observations from this tour…"
              rows={3}
            />
            <div className="tc-footer-actions">
              <button
                className="btn btn--primary"
                disabled={!allChecked}
                onClick={submitTour}
              >
                <Icon name="check" size={14} sw={2.5} />
                Complete Tour &amp; Apply Evidence
              </button>
              {!allChecked && (
                <span className="tc-submit-hint">
                  {checkedItems}/{totalItems} items checked — mark all items to complete
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
