import { useState, useMemo } from 'react'
import Icon from './Icon.jsx'
import {
  CONTROLS, PROFILE_DEFAULTS, PROTECTED_AREA_TYPES,
  resolveApplicability, CLASS_INFO,
} from './data.js'
import { getAuditsForCountry, monthShort, auditUrgency } from './auditSchedule.js'

// ── Security system cards ─────────────────────────────────────────────────────
const SYSTEM_CARDS = [
  {
    key:     'aacs',
    label:   'Electronic Access Control (AACS)',
    icon:    'card',
    desc:    'Card readers, AACS server, electronic door locks',
    type:    '3way',
    affects: '13 controls (2.1.x)',
  },
  {
    key:     'cctv',
    label:   'CCTV / Video Surveillance (VSS)',
    icon:    'camera',
    desc:    'Cameras, NVR/DVR recording equipment',
    type:    '3way',
    affects: '14 controls (3.x)',
  },
  {
    key:     'ids',
    label:   'Intrusion Detection System (IDS)',
    icon:    'bell',
    desc:    'Motion sensors, door/window contacts, perimeter intrusion detection',
    type:    '3way',
    affects: 'Checklist 2.3.3 (conditional on installation)',
  },
  {
    key:     'mechKeys',
    label:   'Mechanical Key System',
    icon:    'lock',
    desc:    'Physical keys with a key register and locked cabinet',
    type:    'toggle',
    affects: '6 controls (2.2.x)',
  },
  {
    key:     'generator',
    label:   'EPAM-owned Generator',
    icon:    'power',
    desc:    'Diesel backup generator for security systems (AACS / CCTV / UPS)',
    type:    'toggle',
    affects: '1 control (5.1.3)',
  },
  {
    key:     'guardService',
    label:   'Security Guards / Guard Service',
    icon:    'person',
    desc:    'On-site security staff — mandatory for Class 1 offices with >500 staff',
    type:    '3way',
    opts:    [
      { value: 'inhouse',    label: 'In-house'    },
      { value: 'contracted', label: 'Contracted'  },
      { value: 'none',       label: 'Not present' },
    ],
    affects: 'Checklist 2.1.R02',
  },
]

const THREE_WAY_OPTS = [
  { value: 'epam',     label: 'EPAM-managed'     },
  { value: 'landlord', label: 'Landlord-managed' },
  { value: 'none',     label: 'Not installed'    },
]

// Group protected area types by Appendix B category
const AREA_GROUPS = (() => {
  const map = {}
  for (const t of PROTECTED_AREA_TYPES) {
    if (!map[t.group]) map[t.group] = []
    map[t.group].push(t)
  }
  return Object.entries(map).map(([name, types]) => ({ name, types }))
})()

const AREA_ICONS = {
  dataCentre:    'refresh',
  serverRoom:    'shield',
  commRoom:      'filter',
  backupTapes:   'report',
  physODC:       'card',
  rdLab:         'info',
  valuableStock: 'lock',
  archive:       'report',
  freestdRack:   'filter',
  dieselGen:     'power',
}

// ── Helper ────────────────────────────────────────────────────────────────────
function computeImpact(classNum, profile) {
  const resolved = CONTROLS.map(c => resolveApplicability(c, classNum, profile))
  return {
    mandatory:     resolved.filter(r => r.appl === 'M').length,
    optional:      resolved.filter(r => r.appl === 'O').length,
    notAppl:       resolved.filter(r => r.appl === 'N/A').length,
    notRequired:   resolved.filter(r => r.appl === '—').length,
    profileDriven: resolved.filter(r => r.appl === 'N/A' && r.reason).length,
  }
}

function normProfile(p) {
  return {
    ...PROFILE_DEFAULTS,
    ...p,
    protectedAreas:  Array.isArray(p?.protectedAreas)  ? [...p.protectedAreas]  : [],
    scheduledAudits: Array.isArray(p?.scheduledAudits) ? [...p.scheduledAudits] : [],
  }
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function OfficeProfile({ location, profile, onSave }) {
  const [draft, setDraft] = useState(() => normProfile(profile))

  const isDirty   = JSON.stringify(draft) !== JSON.stringify(normProfile(profile))
  const classNum  = location.class
  const classInfo = classNum ? CLASS_INFO[classNum] : null
  const impact    = useMemo(() => computeImpact(classNum, draft), [classNum, draft])
  const areaCount = draft.protectedAreas?.length || 0

  function update(key, value) {
    setDraft(prev => ({ ...prev, [key]: value }))
  }

  function toggleArea(key) {
    setDraft(prev => {
      const cur  = prev.protectedAreas || []
      const next = cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key]
      return { ...prev, protectedAreas: next }
    })
  }

  function handleSave() {
    const saved = { ...draft, savedAt: new Date().toISOString() }
    onSave(saved)
    setDraft(saved)
  }

  function handleDiscard() { setDraft(normProfile(profile)) }
  function handleClear()   { setDraft({ ...PROFILE_DEFAULTS }) }

  // ── Audit calendar helpers ───────────────────────────────────────────────
  const [showAddAudit, setShowAddAudit] = useState(false)
  const [newAudit, setNewAudit]         = useState({ standard: '', confirmedDate: '', notes: '' })
  const countryAudits = useMemo(() => getAuditsForCountry(location.country), [location.country])

  function addScheduledAudit(entry) {
    setDraft(prev => ({
      ...prev,
      scheduledAudits: [...(prev.scheduledAudits || []), { ...entry, id: String(Date.now()) }],
    }))
  }
  function removeScheduledAudit(id) {
    setDraft(prev => ({
      ...prev,
      scheduledAudits: (prev.scheduledAudits || []).filter(e => e.id !== id),
    }))
  }
  function handleAddAudit() {
    if (!newAudit.standard || !newAudit.confirmedDate) return
    addScheduledAudit(newAudit)
    setNewAudit({ standard: '', confirmedDate: '', notes: '' })
    setShowAddAudit(false)
  }

  const isDefault = !profile.savedAt

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="info" size={18} sw={2} />
          Office Setup Profile
        </h2>
        <div className="section-meta">{location.label}</div>
      </div>

      {/* Notices */}
      {isDefault && (
        <div className="prof-notice prof-notice--warn">
          <Icon name="warn" size={15} sw={2} />
          <span>
            This office profile has not been configured yet. The Controls tab currently shows
            applicability based on office class only. Fill in the profile below so that
            system-specific controls (AACS, CCTV, protected areas, etc.) are correctly
            included or excluded.
          </span>
        </div>
      )}
      {isDirty && (
        <div className="prof-notice prof-notice--info">
          <Icon name="info" size={15} sw={2} />
          <span>You have unsaved changes. Save the profile to apply them to the Controls tab.</span>
        </div>
      )}

      {/* Class pill */}
      {classInfo && (
        <div className="prof-class-row">
          <span className="prof-class-pill">{classInfo.label} — {classInfo.desc}</span>
          {profile.savedAt && (
            <span className="prof-saved-at">
              Profile last saved: {new Date(profile.savedAt).toLocaleString('en-GB', {
                day: '2-digit', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit',
              })}
            </span>
          )}
        </div>
      )}

      {/* ── Security Systems ──────────────────────────────────────────── */}
      <div className="prof-section-label">
        <Icon name="shield" size={14} sw={2} />
        Security Systems
      </div>
      <div className="prof-grid">
        {SYSTEM_CARDS.map(card => {
          const isActive = card.type === '3way' ? draft[card.key] !== 'none' : draft[card.key]
          return (
            <div key={card.key} className={`prof-card${isActive ? ' prof-card--active' : ''}`}>
              <div className="prof-card-header">
                <span className="prof-card-icon">
                  <Icon name={card.icon} size={16} sw={2} />
                </span>
                <div>
                  <div className="prof-card-label">{card.label}</div>
                  <div className="prof-card-desc">{card.desc}</div>
                </div>
              </div>
              {card.type === '3way' ? (
                <div className="prof-3way">
                  {(card.opts || THREE_WAY_OPTS).map(opt => (
                    <button
                      key={opt.value}
                      className={'prof-3way-btn' + (draft[card.key] === opt.value ? ' prof-3way-btn--active' : '')}
                      onClick={() => update(card.key, opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  className={`prof-toggle${draft[card.key] ? ' prof-toggle--on' : ''}`}
                  onClick={() => update(card.key, !draft[card.key])}
                  aria-pressed={draft[card.key]}
                >
                  <span className="prof-toggle-knob" />
                  <span className="prof-toggle-label">
                    {draft[card.key] ? 'Present' : 'Not present'}
                  </span>
                </button>
              )}
              <div className="prof-card-affects">
                <Icon name="filter" size={11} sw={2} />
                {card.affects}
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Protected Areas (Appendix B) ───────────────────────────────── */}
      <div className="prof-section-label" style={{ marginTop: 8 }}>
        <Icon name="shield" size={14} sw={2} />
        Protected Areas
        <span className="prof-section-count">
          {areaCount === 0 ? 'none selected' : `${areaCount} area${areaCount !== 1 ? 's' : ''} selected`}
        </span>
      </div>
      <p className="prof-area-hint">
        Select all protected area types present at this office (Appendix B — EPAM Physical &amp;
        Infrastructural Security Policy). Each type triggers its own set of mandatory controls
        in the audit checklist.
      </p>

      {AREA_GROUPS.map(group => (
        <div key={group.name} className="prof-area-group">
          <div className="prof-area-group-label">{group.name}</div>
          <div className="prof-area-group-items">
            {group.types.map(type => {
              const selected = (draft.protectedAreas || []).includes(type.key)
              return (
                <button
                  key={type.key}
                  className={`prof-area-item${selected ? ' prof-area-item--on' : ''}`}
                  onClick={() => toggleArea(type.key)}
                >
                  <span className={`prof-area-check${selected ? ' prof-area-check--on' : ''}`}>
                    {selected ? '✓' : ''}
                  </span>
                  <span className="prof-area-icon">
                    <Icon name={AREA_ICONS[type.key] || 'shield'} size={13} sw={2} />
                  </span>
                  <div className="prof-area-text">
                    <span className="prof-area-item-name">{type.label}</span>
                    <span className="prof-area-item-desc">{type.desc}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* ── Backup tape location (shown when backupTapes area is active) ── */}
      {(draft.protectedAreas || []).includes('backupTapes') && (
        <div className="prof-area-detail">
          <label className="prof-field-label">Backup tape storage location</label>
          <input
            type="text"
            className="prof-field-input"
            placeholder="e.g. Floor 3, Room 301, locked metal cabinet"
            value={draft.backupTapeLocation || ''}
            onChange={e => update('backupTapeLocation', e.target.value)}
          />
          <span className="prof-field-hint">
            Physical location of the tape storage area (used in checklist export — checklist 2.2.4 / evidence 3.E14)
          </span>
        </div>
      )}

      {/* ── Other Facilities ──────────────────────────────────────────── */}
      <div className="prof-section-label" style={{ marginTop: 16 }}>
        <Icon name="map" size={14} sw={2} />
        Other Facilities
      </div>
      <div className="prof-grid prof-grid--narrow">
        <div className={`prof-card${draft.loadingBay ? ' prof-card--active' : ''}`}>
          <div className="prof-card-header">
            <span className="prof-card-icon">
              <Icon name="exit" size={16} sw={2} />
            </span>
            <div>
              <div className="prof-card-label">Loading / Receiving Bay</div>
              <div className="prof-card-desc">Dedicated area for courier deliveries or goods receiving</div>
            </div>
          </div>
          <button
            className={`prof-toggle${draft.loadingBay ? ' prof-toggle--on' : ''}`}
            onClick={() => update('loadingBay', !draft.loadingBay)}
            aria-pressed={draft.loadingBay}
          >
            <span className="prof-toggle-knob" />
            <span className="prof-toggle-label">
              {draft.loadingBay ? 'Present' : 'Not present'}
            </span>
          </button>
          <div className="prof-card-affects">
            <Icon name="filter" size={11} sw={2} />
            1 control (1.5)
          </div>
        </div>
      </div>

      {/* ── Governance & Assessment ───────────────────────────────────── */}
      <div className="prof-section-label" style={{ marginTop: 16 }}>
        <Icon name="report" size={14} sw={2} />
        Governance &amp; Assessment
      </div>
      <div className="prof-gov-grid">
        <div className="prof-field">
          <label className="prof-field-label">Staff / employee count</label>
          <input
            type="number"
            className="prof-field-input"
            min={0}
            placeholder="e.g. 350"
            value={draft.staffCount || ''}
            onChange={e => update('staffCount', parseInt(e.target.value) || 0)}
          />
          <span className="prof-field-hint">Used to determine guard service requirement (Class 1 &gt;500 employees)</span>
        </div>
        <div className="prof-field">
          <label className="prof-field-label">Assessor name</label>
          <input
            type="text"
            className="prof-field-input"
            placeholder="Full name of person conducting this assessment"
            value={draft.assessorName || ''}
            onChange={e => update('assessorName', e.target.value)}
          />
        </div>
        <div className="prof-field">
          <label className="prof-field-label">Assessment date</label>
          <input
            type="date"
            className="prof-field-input"
            value={draft.assessedAt || ''}
            onChange={e => update('assessedAt', e.target.value)}
          />
        </div>
        <div className="prof-field">
          <label className="prof-field-label">Last internal security audit</label>
          <input
            type="date"
            className="prof-field-input"
            value={draft.lastAuditDate || ''}
            onChange={e => update('lastAuditDate', e.target.value)}
          />
          <span className="prof-field-hint">Date of last internal physical security audit (leave blank if none conducted)</span>
        </div>
        <div className="prof-field">
          <label className="prof-field-label">Audit report on file</label>
          <button
            className={'prof-toggle' + (draft.auditReportAvailable ? ' prof-toggle--on' : '')}
            onClick={() => update('auditReportAvailable', !draft.auditReportAvailable)}
            aria-pressed={draft.auditReportAvailable}
          >
            <span className="prof-toggle-knob" />
            <span className="prof-toggle-label">
              {draft.auditReportAvailable ? 'Yes — available' : 'No / not applicable'}
            </span>
          </button>
        </div>
      </div>

      {/* ── External Audit Calendar ──────────────────────────────────── */}
      <div className="prof-section-label" style={{ marginTop: 16 }}>
        <Icon name="calendar" size={14} sw={2} />
        External Audit Calendar
      </div>
      <div className="audit-cal-section">
        <div className="audit-cal-head">Country schedule — {location.country} (2026)</div>
        {countryAudits.length === 0 ? (
          <p className="audit-cal-none">No audits scheduled for {location.country} in 2026.</p>
        ) : (
          <div className="audit-cal-list">
            {countryAudits.map(a => (
              <div
                key={a.standard + '-' + a.month}
                className={'audit-cal-row' + (a.meta.relevance === 'primary' ? ' audit-cal-row--primary' : '')}
              >
                <span className="audit-cal-std" style={{ color: a.meta.color }}>{a.standard}</span>
                <span className="audit-cal-month">{monthShort(a.month)}</span>
                {a.daysUntil >= 0 && a.daysUntil <= 60 && (
                  <span className={'audit-cal-urgency audit-cal-urgency--' + auditUrgency(a.daysUntil)}>
                    {a.daysUntil === 0 ? 'Today' : a.daysUntil + 'd'}
                  </span>
                )}
                {a.meta.relevance === 'primary' && (
                  <span className="audit-cal-badge">Physical Security</span>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="audit-cal-head" style={{ marginTop: 14 }}>Confirmed office date(s)</div>
        {(draft.scheduledAudits || []).length === 0 ? (
          <p className="audit-cal-none">No confirmed office-specific audit dates added yet.</p>
        ) : (
          <div className="audit-cal-confirmed-list">
            {(draft.scheduledAudits || []).map(entry => (
              <div key={entry.id} className="audit-cal-confirmed-row">
                <span className="audit-cal-confirmed-std">{entry.standard}</span>
                <span className="audit-cal-confirmed-date">
                  {new Date(entry.confirmedDate + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
                {entry.notes && <span className="audit-cal-confirmed-notes">{entry.notes}</span>}
                <button className="audit-cal-remove" onClick={() => removeScheduledAudit(entry.id)} title="Remove">
                  <Icon name="x" size={12} sw={2.5} />
                </button>
              </div>
            ))}
          </div>
        )}

        {showAddAudit ? (
          <div className="audit-cal-add-form">
            <select
              className="prof-field-input"
              value={newAudit.standard}
              onChange={e => setNewAudit(p => ({ ...p, standard: e.target.value }))}
            >
              <option value="">Select standard…</option>
              {countryAudits.map(a => (
                <option key={a.standard} value={a.standard}>{a.standard}</option>
              ))}
            </select>
            <input
              type="date"
              className="prof-field-input"
              value={newAudit.confirmedDate}
              onChange={e => setNewAudit(p => ({ ...p, confirmedDate: e.target.value }))}
            />
            <input
              type="text"
              className="prof-field-input"
              placeholder="Notes (optional, e.g. Remote assessment)"
              value={newAudit.notes}
              onChange={e => setNewAudit(p => ({ ...p, notes: e.target.value }))}
            />
            <div className="audit-cal-add-btns">
              <button
                className="btn btn--primary"
                style={{ fontSize: 12, padding: '5px 12px' }}
                onClick={handleAddAudit}
                disabled={!newAudit.standard || !newAudit.confirmedDate}
              >
                <Icon name="plus" size={12} sw={2.5} />
                Add date
              </button>
              <button
                className="btn btn--ghost"
                style={{ fontSize: 12, padding: '5px 12px' }}
                onClick={() => setShowAddAudit(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button className="audit-cal-add-btn" onClick={() => setShowAddAudit(true)}>
            <Icon name="plus" size={13} sw={2.5} />
            Add confirmed office date
          </button>
        )}
      </div>

      {/* ── Live Impact Preview ───────────────────────────────────────── */}
      <div className="prof-section-label" style={{ marginTop: 8 }}>
        <Icon name="trending" size={14} sw={2} />
        Control Impact (live preview)
      </div>
      <div className="prof-impact">
        {[
          { label: 'Mandatory',      val: impact.mandatory,   color: 'var(--c-ok)'    },
          { label: 'Optional',       val: impact.optional,    color: 'var(--c-epam)'  },
          { label: 'Not Applicable', val: impact.notAppl,     color: 'var(--c-text3)' },
          { label: 'Not Required',   val: impact.notRequired, color: 'var(--c-text3)' },
        ].map(s => (
          <div key={s.label} className="prof-impact-item">
            <span className="prof-impact-val" style={{ color: s.color }}>{s.val}</span>
            <span className="prof-impact-lbl">{s.label}</span>
          </div>
        ))}
        {impact.profileDriven > 0 && (
          <div className="prof-impact-note">
            <Icon name="info" size={12} sw={2} />
            {impact.profileDriven} controls excluded by profile (system / area not present)
          </div>
        )}
        {!classNum && (
          <div className="prof-impact-note">
            <Icon name="warn" size={12} sw={2} />
            Office class not assigned — class-based filtering unavailable
          </div>
        )}
      </div>

      {/* ── Notes ────────────────────────────────────────────────────── */}
      <div className="prof-section-label" style={{ marginTop: 8 }}>
        <Icon name="report" size={14} sw={2} />
        Notes
      </div>
      <textarea
        className="prof-notes"
        placeholder="Add office-specific notes (e.g. Server room added May 2024, ODC for Client X planned Q3 2026…)"
        value={draft.notes}
        onChange={e => update('notes', e.target.value)}
        rows={3}
      />

      {/* ── Actions ──────────────────────────────────────────────────── */}
      <div className="prof-actions">
        <button className="btn btn--primary" onClick={handleSave} disabled={!isDirty}>
          <Icon name="check" size={14} sw={2.5} />
          Save Profile
        </button>
        {isDirty && (
          <button className="btn btn--ghost" onClick={handleDiscard}>
            Discard Changes
          </button>
        )}
        <button
          className="btn btn--ghost"
          style={{ marginLeft: 'auto', opacity: 0.6 }}
          onClick={handleClear}
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  )
}
