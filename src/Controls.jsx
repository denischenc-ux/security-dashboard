import { useState, useMemo, useRef } from 'react'
import Icon from './Icon.jsx'
import { CONTROLS, SYSTEMS, resolveApplicability, APPL_META, CLASS_INFO, EVIDENCE_STATUS, expiryInfo } from './data.js'
import SetupBanner from './SetupBanner.jsx'

const EVD_STATUSES = Object.entries(EVIDENCE_STATUS).map(([value, meta]) => ({ value, ...meta }))

function parseCsvLine(line) {
  const result = []
  let current = '', inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (c === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++ }
      else inQuotes = !inQuotes
    } else if (c === ',' && !inQuotes) {
      result.push(current); current = ''
    } else {
      current += c
    }
  }
  result.push(current)
  return result
}

export default function Controls({ location, profile, evidence = {}, onSaveEvidence, onSectionChange, onApplyEvidence }) {
  const [filter, setFilter]       = useState('all')
  const [collapsed, setCollapsed] = useState({})
  const [expandedNo, setExpandedNo] = useState(null)
  const [draft, setDraft]           = useState({ status: null, notes: '', checkedBy: '', fileRef: '', fileMime: '', fileData: '' })
  const [csvImport, setCsvImport]   = useState(null)

  const attachInputRef = useRef(null)
  const csvInputRef    = useRef(null)

  const classNum  = location.class
  const classInfo = classNum ? CLASS_INFO[classNum] : null

  // Resolve applicability (class + profile) for every control
  const enriched = useMemo(
    () => CONTROLS.map(c => {
      const { appl, reason } = resolveApplicability(c, classNum, profile || null)
      return { ...c, appl, reason }
    }),
    [classNum, profile],
  )

  // Audit evidence stats (across all applicable controls, unaffected by active filter)
  const evdStats = useMemo(() => {
    const applicable = enriched.filter(c => c.appl !== '—')
    const checked    = applicable.filter(c => evidence[c.no]?.status)
    return {
      total:        applicable.length,
      checked:      checked.length,
      compliant:    checked.filter(c => evidence[c.no].status === 'compliant').length,
      partial:      checked.filter(c => evidence[c.no].status === 'partial').length,
      noncompliant: checked.filter(c => evidence[c.no].status === 'noncompliant').length,
      naconfirmed:  checked.filter(c => evidence[c.no].status === 'naconfirmed').length,
      pct:          applicable.length
                      ? Math.round(checked.length / applicable.length * 100)
                      : 0,
    }
  }, [enriched, evidence])

  // Active filter
  const filtered = useMemo(() => {
    switch (filter) {
      case 'mandatory':    return enriched.filter(c => c.appl === 'M' || c.appl === 'M*')
      case 'optional':     return enriched.filter(c => c.appl === 'O')
      case 'na':           return enriched.filter(c => c.appl === 'N/A' || c.appl === '—')
      case 'reviewed':     return enriched.filter(c => evidence[c.no]?.status)
      case 'unreviewed':   return enriched.filter(c => c.appl !== '—' && !evidence[c.no]?.status)
      default:             return enriched
    }
  }, [enriched, filter, evidence])

  // Group by domain
  const byDomain = useMemo(() => {
    const map = {}
    for (const c of filtered) {
      if (!map[c.domain]) map[c.domain] = []
      map[c.domain].push(c)
    }
    return map
  }, [filtered])

  // Summary counts (always from full enriched set)
  const counts = useMemo(() => ({
    mandatory:    enriched.filter(c => c.appl === 'M' || c.appl === 'M*').length,
    optional:     enriched.filter(c => c.appl === 'O').length,
    na:           enriched.filter(c => c.appl === 'N/A' || c.appl === '—').length,
    profileDriven: profile ? enriched.filter(c => c.reason && c.appl === 'N/A').length : 0,
  }), [enriched, profile])

  const profileSaved = profile?.savedAt

  function toggleDomain(domId) {
    setCollapsed(prev => ({ ...prev, [domId]: !prev[domId] }))
  }

  function openPanel(no) {
    if (expandedNo === no) { setExpandedNo(null); return }
    const saved = evidence[no] || {}
    setDraft({
      status:   saved.status   || null,
      notes:    saved.notes    || '',
      checkedBy: saved.checkedBy || '',
      fileRef:  saved.fileRef  || '',
      fileMime: saved.fileMime || '',
      fileData: saved.fileData || '',
    })
    setExpandedNo(no)
  }

  function handleAttachFile(e) {
    const file = e.target.files[0]
    if (!file) return
    e.target.value = ''
    const isImage = file.type.startsWith('image/')
    if (isImage && file.size <= 512 * 1024) {
      const reader = new FileReader()
      reader.onload = ev => setDraft(d => ({ ...d, fileRef: file.name, fileMime: file.type, fileData: ev.target.result }))
      reader.readAsDataURL(file)
    } else {
      setDraft(d => ({ ...d, fileRef: file.name, fileMime: file.type, fileData: '' }))
    }
  }

  function handleCsvFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    e.target.value = ''
    const reader = new FileReader()
    reader.onload = ev => {
      const lines   = ev.target.result.split(/\r?\n/).filter(l => l.trim())
      if (lines.length < 2) { setCsvImport({ rows: [], error: 'CSV has no data rows.' }); return }
      const headers   = parseCsvLine(lines[0]).map(h => h.trim().toLowerCase())
      const noIdx     = headers.findIndex(h => h.includes('control') || h === 'no' || h === 'control no')
      const statusIdx = headers.findIndex(h => h.includes('status'))
      const notesIdx  = headers.findIndex(h => h.includes('notes'))
      const fileIdx   = headers.findIndex(h => h.includes('file'))
      if (noIdx < 0 || statusIdx < 0) {
        setCsvImport({ rows: [], error: 'CSV must have "Control No" and "Status" columns.' })
        return
      }
      const STATUS_MAP = {
        compliant: 'compliant', noncompliant: 'noncompliant',
        partial: 'partial', naconfirmed: 'naconfirmed', na: 'naconfirmed',
      }
      const rows = []
      for (let i = 1; i < lines.length; i++) {
        const cols   = parseCsvLine(lines[i])
        const no     = cols[noIdx]?.trim()
        const rawSt  = (cols[statusIdx]?.trim() || '').toLowerCase().replace(/[^a-z]/g, '')
        const status = STATUS_MAP[rawSt]
        if (!no || !status) continue
        rows.push({
          no,
          status,
          notes:   notesIdx >= 0 ? (cols[notesIdx]?.trim() || '') : '',
          fileRef: fileIdx  >= 0 ? (cols[fileIdx]?.trim()  || '') : '',
        })
      }
      if (rows.length === 0) {
        setCsvImport({ rows: [], error: 'No valid rows found. Check column names and status values.' })
        return
      }
      setCsvImport({ rows, error: null })
    }
    reader.readAsText(file)
  }

  function handleApplyImport() {
    if (!csvImport?.rows.length || !onApplyEvidence) return
    const controlNos = new Set(CONTROLS.map(c => c.no))
    const apps = csvImport.rows
      .filter(r => controlNos.has(r.no))
      .map(r => [r.no, {
        status:    r.status,
        notes:     r.notes,
        fileRef:   r.fileRef,
        checkedAt: new Date().toISOString(),
        source:    'csv-import',
      }])
    onApplyEvidence(apps)
    setCsvImport(null)
  }

  const classColor =
    classNum === 1 ? 'var(--c-epam)' :
    classNum === 2 ? 'var(--c-warn)' :
                     'var(--c-text3)'

  const classBg =
    classNum === 1 ? 'rgba(255,109,0,.07)'   :
    classNum === 2 ? 'rgba(245,158,11,.07)'  :
                     'rgba(107,114,128,.07)'

  const SUMMARY_ITEMS = [
    { id: 'mandatory',  label: 'Mandatory',      val: counts.mandatory, color: 'var(--c-ok)'    },
    { id: 'optional',   label: 'Optional',       val: counts.optional,  color: 'var(--c-epam)'  },
    { id: 'na',         label: 'Not Applicable', val: counts.na,        color: 'var(--c-text3)' },
    { id: 'reviewed',   label: 'Reviewed',       val: evdStats.checked, color: 'var(--c-info)'  },
    { id: 'unreviewed', label: 'Pending',        val: evdStats.total - evdStats.checked, color: 'var(--c-pending)' },
  ]

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="filter" size={18} sw={2} />
          Audit Framework Controls
        </h2>
        <div className="section-meta">{location.label}</div>
      </div>

      {/* Setup prerequisite banner */}
      {!profile?.savedAt && onSectionChange && (
        <SetupBanner location={location} onSectionChange={onSectionChange} />
      )}

      {/* Class info banner */}
      {classInfo ? (
        <div className="ctrl-class-banner" style={{ borderColor: classColor, background: classBg }}>
          <Icon name="shield" size={16} sw={2} style={{ color: classColor, flexShrink: 0, marginTop: 1 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, color: 'var(--c-heading)', fontSize: 13, marginBottom: 3 }}>
              {classInfo.label} — {classInfo.desc}
            </div>
            <div style={{ color: 'var(--c-text2)', fontSize: 12, lineHeight: 1.5 }}>
              {counts.mandatory} mandatory · {counts.optional} optional · {counts.na} not applicable
              &nbsp;out of {enriched.length} total controls.
              {profileSaved
                ? <span style={{ color: 'var(--c-ok)', marginLeft: 6 }}>✓ Office profile applied</span>
                : <span style={{ color: 'var(--c-warn)', marginLeft: 6 }}>⚠ Office profile not configured — system-specific controls may be inaccurate.</span>
              }
            </div>
          </div>
        </div>
      ) : (
        <div className="ctrl-not-rated">
          <Icon name="info" size={16} sw={2} style={{ flexShrink: 0, marginTop: 1, color: 'var(--c-warn)' }} />
          <span>
            This office is <strong>Not Rated</strong> — no office class has been assigned.
            All {enriched.length} controls are shown below without class-specific filtering.
            Contact the Regional Physical Security Manager to determine the appropriate class.
          </span>
        </div>
      )}

      {/* Audit progress bar */}
      <div className="ctrl-audit-row">
        <div className="ctrl-audit-info">
          <span>Audit progress</span>
          <strong style={{ color: 'var(--c-heading)' }}>{evdStats.checked}/{evdStats.total}</strong>
          <span>controls reviewed ({evdStats.pct}%)</span>
          {evdStats.noncompliant > 0 && (
            <span className="ctrl-audit-chip" style={{ color: 'var(--c-danger)', background: 'var(--c-danger-dim)' }}>
              {evdStats.noncompliant} non-compliant
            </span>
          )}
          {evdStats.partial > 0 && (
            <span className="ctrl-audit-chip" style={{ color: 'var(--c-warn)', background: 'var(--c-warn-dim)' }}>
              {evdStats.partial} partial
            </span>
          )}
          {evdStats.compliant > 0 && (
            <span className="ctrl-audit-chip" style={{ color: 'var(--c-ok)', background: 'var(--c-ok-dim)' }}>
              {evdStats.compliant} compliant
            </span>
          )}
        </div>
        <div className="ctrl-audit-track">
          {evdStats.compliant > 0 && (
            <div className="ctrl-audit-seg" style={{ width: `${evdStats.compliant / evdStats.total * 100}%`, background: 'var(--c-ok)' }} />
          )}
          {evdStats.partial > 0 && (
            <div className="ctrl-audit-seg" style={{ width: `${evdStats.partial / evdStats.total * 100}%`, background: 'var(--c-warn)' }} />
          )}
          {evdStats.noncompliant > 0 && (
            <div className="ctrl-audit-seg" style={{ width: `${evdStats.noncompliant / evdStats.total * 100}%`, background: 'var(--c-danger)' }} />
          )}
          {evdStats.naconfirmed > 0 && (
            <div className="ctrl-audit-seg" style={{ width: `${evdStats.naconfirmed / evdStats.total * 100}%`, background: 'var(--c-text3)' }} />
          )}
        </div>
      </div>

      {/* Summary / filter bar */}
      <div className="ctrl-summary-bar">
        {SUMMARY_ITEMS.map(s => (
          <button
            key={s.id}
            className={`ctrl-sum-item${filter === s.id ? ' ctrl-sum-item--active' : ''}`}
            style={{ '--sum-color': s.color }}
            onClick={() => setFilter(filter === s.id ? 'all' : s.id)}
          >
            <span className="ctrl-sum-val" style={{ color: s.color }}>{s.val}</span>
            <span>{s.label}</span>
          </button>
        ))}
        <button
          className={`ctrl-sum-item${filter === 'all' ? ' ctrl-sum-item--active' : ''}`}
          style={{ '--sum-color': 'var(--c-text2)', marginLeft: 'auto' }}
          onClick={() => setFilter('all')}
        >
          <span className="ctrl-sum-val" style={{ color: 'var(--c-text2)' }}>{enriched.length}</span>
          <span>All Controls</span>
        </button>
        {onApplyEvidence && (
          <>
            <input type="file" ref={csvInputRef} style={{ display: 'none' }} accept=".csv" onChange={handleCsvFileChange} />
            <button className="ctrl-import-btn" onClick={() => csvInputRef.current?.click()} title="Bulk-import evidence from CSV">
              <Icon name="upload" size={13} sw={2} />
              Import CSV
            </button>
          </>
        )}
      </div>

      {/* CSV import preview */}
      {csvImport && (
        <div className={'ctrl-csv-import' + (csvImport.error ? ' ctrl-csv-import--error' : '')}>
          <div className="ctrl-csv-import-hdr">
            <span className="ctrl-csv-import-title">
              {csvImport.error
                ? <><Icon name="warn" size={13} sw={2} /> {csvImport.error}</>
                : <><Icon name="check" size={13} sw={2} /> {csvImport.rows.length} row{csvImport.rows.length !== 1 ? 's' : ''} ready to import</>}
            </span>
            <div className="ctrl-csv-import-actions">
              {!csvImport.error && (
                <button className="btn btn--primary" onClick={handleApplyImport}>
                  Apply Import
                </button>
              )}
              <button className="btn btn--ghost" onClick={() => setCsvImport(null)}>Dismiss</button>
            </div>
          </div>
          {!csvImport.error && csvImport.rows.length > 0 && (
            <div className="ctrl-csv-preview">
              {csvImport.rows.slice(0, 5).map((r, i) => (
                <div key={i} className="ctrl-csv-preview-row">
                  <span className="ctrl-num">{r.no}</span>
                  <span className={'ctrl-csv-status ctrl-csv-status--' + r.status}>{r.status}</span>
                  {r.notes && <span className="ctrl-csv-notes">{r.notes}</span>}
                  {r.fileRef && <span className="ctrl-csv-fileref"><Icon name="paperclip" size={10} sw={2.5} />{r.fileRef}</span>}
                </div>
              ))}
              {csvImport.rows.length > 5 && (
                <div className="ctrl-csv-more">+ {csvImport.rows.length - 5} more rows</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Domain accordion */}
      {SYSTEMS.filter(s => byDomain[s.id]?.length).map(sys => {
        const controls = byDomain[sys.id]
        const isOpen   = !collapsed[sys.id]
        return (
          <div key={sys.id} className="ctrl-domain">
            <div className="ctrl-domain-hdr" onClick={() => toggleDomain(sys.id)}>
              <span className="ctrl-domain-icon"><Icon name={sys.icon} size={15} sw={2} /></span>
              <span className="ctrl-domain-name">{sys.label}</span>
              <span className="ctrl-domain-count">{controls.length} control{controls.length !== 1 ? 's' : ''}</span>
              <span className={`ctrl-domain-chevron${isOpen ? ' ctrl-domain-chevron--open' : ''}`}>
                <Icon name="chevron" size={14} sw={2.5} />
              </span>
            </div>

            {isOpen && (
              <div className="ctrl-rows">
                {controls.map(c => {
                  const meta      = c.appl ? APPL_META[c.appl] : null
                  const isDim     = c.appl === 'N/A' || c.appl === '—'
                  const isExpanded = expandedNo === c.no
                  const evdRec    = evidence[c.no]
                  const evdMeta   = evdRec?.status ? EVIDENCE_STATUS[evdRec.status] : null
                  const expiry    = evdRec ? expiryInfo(c.freq, evdRec.checkedAt) : null
                  const cantCheck = c.appl === '—'

                  return (
                    <div key={c.no} className="ctrl-row-wrapper">
                      <div className={`ctrl-row${isDim ? ' ctrl-row--na' : ''}${isExpanded ? ' ctrl-row--open' : ''}`}>

                        {/* Status dot */}
                        <span
                          className={`ctrl-status-dot${evdMeta ? ' ctrl-status-dot--set' : ''}`}
                          style={evdMeta ? { background: evdMeta.color } : undefined}
                          title={evdMeta ? evdMeta.label : 'Not yet reviewed'}
                        />

                        <span className="ctrl-num">{c.no}</span>
                        <div className="ctrl-desc-col">
                          <div className="ctrl-desc">{c.desc}</div>
                          {c.reason && (
                            <div className="ctrl-reason">
                              <Icon name="info" size={10} sw={2} />
                              {c.reason}
                            </div>
                          )}
                          {!c.reason && c.notes && <div className="ctrl-notes">{c.notes}</div>}
                        </div>
                        <span className="ctrl-freq">{c.freq}</span>

                        {/* Applicability badge */}
                        {meta ? (
                          <span className="appl-badge" style={{ color: meta.color, background: meta.bg }}>
                            {meta.label}
                          </span>
                        ) : (
                          <span className="appl-badge" style={{ color: 'var(--c-text3)', background: 'var(--c-surface3)' }}>
                            All Classes
                          </span>
                        )}

                        {/* Evidence badge (shown when reviewed) */}
                        {evdMeta && (
                          <span className="evd-badge" style={{ color: evdMeta.color, background: evdMeta.bg }}>
                            {evdMeta.label}
                          </span>
                        )}

                        {/* File attachment chip */}
                        {evdRec?.fileRef && (
                          <span className="ctrl-file-chip" title={evdRec.fileRef}>
                            <Icon name="paperclip" size={10} sw={2.5} />
                            {evdRec.fileRef.length > 14 ? evdRec.fileRef.slice(0, 14) + '…' : evdRec.fileRef}
                          </span>
                        )}

                        {/* Expiry chip */}
                        {expiry?.css && (
                          <span className={`ctrl-expiry-chip ctrl-expiry--${expiry.css}`}>
                            <Icon name="clock" size={10} sw={2.5} />
                            {expiry.label}
                          </span>
                        )}

                        {/* Review expand button */}
                        {!cantCheck && (
                          <button
                            className={`ctrl-review-btn${isExpanded ? ' ctrl-review-btn--open' : ''}`}
                            onClick={() => openPanel(c.no)}
                            title={isExpanded ? 'Close review panel' : 'Review this control'}
                          >
                            <Icon name={isExpanded ? 'chevDown' : 'chevron'} size={12} sw={2.5} />
                          </button>
                        )}
                      </div>

                      {/* Inline evidence panel */}
                      {isExpanded && (
                        <div className="ctrl-evd-panel">
                          <div className="ctrl-evd-label">Audit check status</div>
                          <div className="ctrl-evd-status-row">
                            {EVD_STATUSES.map(s => (
                              <button
                                key={s.value}
                                className={`ctrl-evd-status-btn${draft.status === s.value ? ' ctrl-evd-status-btn--active' : ''}`}
                                style={draft.status === s.value
                                  ? { color: s.color, borderColor: s.color, background: s.bg }
                                  : undefined
                                }
                                onClick={() => setDraft(d => ({ ...d, status: d.status === s.value ? null : s.value }))}
                              >
                                {s.label}
                              </button>
                            ))}
                          </div>

                          <textarea
                            className="ctrl-evd-notes"
                            placeholder="Evidence notes (e.g. policy document location, last audit date, screenshots…)"
                            value={draft.notes}
                            onChange={e => setDraft(d => ({ ...d, notes: e.target.value }))}
                            rows={2}
                          />

                          {/* File attachment */}
                          <div className="ctrl-evd-attach-row">
                            <input
                              type="file"
                              ref={attachInputRef}
                              style={{ display: 'none' }}
                              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                              onChange={handleAttachFile}
                            />
                            <button
                              type="button"
                              className={'ctrl-evd-attach-btn' + (draft.fileRef ? ' ctrl-evd-attach-btn--set' : '')}
                              onClick={() => attachInputRef.current?.click()}
                              title="Attach a file (image or document)"
                            >
                              <Icon name="paperclip" size={13} sw={2} />
                              {draft.fileRef || 'Attach file'}
                            </button>
                            {draft.fileRef && (
                              <button
                                type="button"
                                className="ctrl-evd-attach-clear"
                                onClick={() => setDraft(d => ({ ...d, fileRef: '', fileMime: '', fileData: '' }))}
                                title="Remove attachment"
                              >
                                <Icon name="x" size={11} sw={2.5} />
                              </button>
                            )}
                            {draft.fileData && draft.fileMime?.startsWith('image/') && (
                              <img src={draft.fileData} alt="preview" className="ctrl-evd-img-preview" />
                            )}
                          </div>

                          <div className="ctrl-evd-footer">
                            <input
                              className="ctrl-evd-by"
                              placeholder="Checked by (name or email)"
                              value={draft.checkedBy}
                              onChange={e => setDraft(d => ({ ...d, checkedBy: e.target.value }))}
                            />
                            {evdRec?.checkedAt && (
                              <span className="ctrl-evd-at">
                                Saved {new Date(evdRec.checkedAt).toLocaleString('en-GB', {
                                  day: '2-digit', month: 'short', year: 'numeric',
                                  hour: '2-digit', minute: '2-digit',
                                })}
                                {evdRec.checkedBy && ` · ${evdRec.checkedBy}`}
                              </span>
                            )}
                            <div className="ctrl-evd-actions">
                              <button
                                className="btn btn--primary"
                                disabled={!draft.status}
                                onClick={() => {
                                  onSaveEvidence(c.no, { ...draft, checkedAt: new Date().toISOString() })
                                  setExpandedNo(null)
                                }}
                              >
                                <Icon name="check" size={13} sw={2.5} />
                                Save check
                              </button>
                              <button className="btn btn--ghost" onClick={() => setExpandedNo(null)}>
                                Close
                              </button>
                              {evdRec?.status && (
                                <button
                                  className="btn btn--ghost"
                                  style={{ color: 'var(--c-danger)', marginLeft: 'auto' }}
                                  onClick={() => { onSaveEvidence(c.no, null); setExpandedNo(null) }}
                                >
                                  Clear check
                                </button>
                              )}
                              {onSectionChange && (
                                <button
                                  className="btn btn--ghost ctrl-evd-ai-btn"
                                  onClick={() => { setExpandedNo(null); onSectionChange('evidence') }}
                                  title="Go to AI Evidence Collection"
                                >
                                  <Icon name="eye" size={13} sw={2} />
                                  Analyze with AI
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--c-text3)', fontSize: 14 }}>
          No controls match the selected filter.
        </div>
      )}
    </div>
  )
}
