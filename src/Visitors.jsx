import { useState } from 'react'
import Icon from './Icon.jsx'
import { fmtDateTime, fmtRelative } from './utils.jsx'

/**
 * visitors / setVisitors / filter / setFilter are owned by App.jsx for
 * localStorage persistence.
 * showForm and form (in-progress pre-registration) are kept local — they are
 * transient and intentionally not persisted across page reloads.
 */
export default function Visitors({ visitors, setVisitors, filter, setFilter, location }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', host: '', purpose: '', expected: '' })

  function checkIn(id) {
    setVisitors((prev) => prev.map((v) => v.id === id ? { ...v, checkedIn: new Date().toISOString(), badge: `V-${2341 + Math.floor(Math.random() * 100)}` } : v))
  }
  function checkOut(id) {
    setVisitors((prev) => prev.map((v) => v.id === id ? { ...v, checkedOut: new Date().toISOString() } : v))
  }

  function addVisitor(e) {
    e.preventDefault()
    setVisitors((prev) => [...prev, {
      id: `pre-${Date.now()}`,
      name: form.name,
      company: form.company,
      host: form.host,
      purpose: form.purpose,
      checkedIn: null,
      checkedOut: null,
      badge: null,
      expected: form.expected ? new Date(form.expected).toISOString() : null,
    }])
    setForm({ name: '', company: '', host: '', purpose: '', expected: '' })
    setShowForm(false)
  }

  const now = new Date()
  const onSite      = visitors.filter((v) => v.checkedIn && !v.checkedOut)
  const expected    = visitors.filter((v) => !v.checkedIn && v.expected)
  const departed    = visitors.filter((v) => v.checkedIn && v.checkedOut)

  const filtered = filter === 'onsite'   ? onSite
    : filter === 'expected' ? expected
    : filter === 'departed' ? departed
    : visitors

  const statusLabel = (v) => {
    if (v.checkedIn && !v.checkedOut) return { label: 'On-site',  cls: 'badge--ok'      }
    if (!v.checkedIn && v.expected)   return { label: 'Expected', cls: 'badge--upcoming' }
    if (v.checkedIn && v.checkedOut)  return { label: 'Departed', cls: 'badge--offline'  }
    return                                   { label: 'Unknown',  cls: 'badge--unknown'  }
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title"><Icon name="users" size={18} sw={2} />Visitor Management</h2>
        <div className="section-actions">
          <span className="section-meta">{location.label}</span>
          <button className="cta-btn cta-btn--primary" onClick={() => setShowForm((s) => !s)}>
            <Icon name="plus" size={14} sw={2.5} />
            {showForm ? 'Cancel' : 'Pre-register Visitor'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="visitor-stats">
        {[
          { label: 'On-site',  val: onSite.length,   cls: 'stat--ok',   icon: 'person'   },
          { label: 'Expected', val: expected.length,  cls: 'stat--warn', icon: 'calendar' },
          { label: 'Departed', val: departed.length,  cls: '',           icon: 'badge'    },
          { label: 'Total',    val: visitors.length,  cls: '',           icon: 'users'    },
        ].map((s) => (
          <div key={s.label} className={`visitor-stat ${s.cls}`}>
            <Icon name={s.icon} size={18} sw={2} />
            <div className="visitor-stat-val">{s.val}</div>
            <div className="visitor-stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Pre-registration form */}
      {showForm && (
        <form className="visitor-form" onSubmit={addVisitor}>
          <div className="form-row">
            <div className="form-field">
              <label>Visitor Name *</label>
              <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Full name" />
            </div>
            <div className="form-field">
              <label>Company</label>
              <input value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} placeholder="Company / organisation" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Host (EPAM employee) *</label>
              <input required value={form.host} onChange={(e) => setForm((f) => ({ ...f, host: e.target.value }))} placeholder="Host name" />
            </div>
            <div className="form-field">
              <label>Purpose of Visit</label>
              <input value={form.purpose} onChange={(e) => setForm((f) => ({ ...f, purpose: e.target.value }))} placeholder="Meeting / Interview / etc." />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Expected Arrival</label>
              <input type="datetime-local" value={form.expected} onChange={(e) => setForm((f) => ({ ...f, expected: e.target.value }))} />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="cta-btn cta-btn--primary">
              <Icon name="check" size={14} sw={2.5} />Save &amp; Pre-register
            </button>
          </div>
        </form>
      )}

      {/* Filter tabs */}
      <div className="filter-bar">
        <div className="filter-group">
          {[
            { key: 'all',      label: `All (${visitors.length})` },
            { key: 'onsite',   label: `On-site (${onSite.length})` },
            { key: 'expected', label: `Expected (${expected.length})` },
            { key: 'departed', label: `Departed (${departed.length})` },
          ].map((f) => (
            <button key={f.key} className={`filter-btn${filter === f.key ? ' active' : ''}`} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visitor table */}
      <table className="data-table">
        <thead>
          <tr>
            <th>Visitor</th>
            <th>Company</th>
            <th>Host</th>
            <th>Purpose</th>
            <th>Badge</th>
            <th>Checked In</th>
            <th>Checked Out</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((v) => {
            const st = statusLabel(v)
            return (
              <tr key={v.id} className={v.checkedIn && !v.checkedOut ? 'row--highlight-soft' : ''}>
                <td>
                  <div className="visitor-name-cell">
                    <span className="visitor-avatar">{v.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</span>
                    <span>{v.name}</span>
                  </div>
                </td>
                <td>{v.company || '—'}</td>
                <td>{v.host}</td>
                <td>{v.purpose || '—'}</td>
                <td className="mono">{v.badge || '—'}</td>
                <td>{v.checkedIn ? fmtDateTime(v.checkedIn) : v.expected ? <span className="expected-time">Exp. {fmtDateTime(v.expected)}</span> : '—'}</td>
                <td>{v.checkedOut ? fmtDateTime(v.checkedOut) : '—'}</td>
                <td><span className={`badge ${st.cls}`}>{st.label}</span></td>
                <td>
                  <div className="row-actions">
                    {!v.checkedIn && (
                      <button className="act-btn act-btn--ok" onClick={() => checkIn(v.id)} title="Check in">
                        <Icon name="check" size={13} sw={2.5} />
                      </button>
                    )}
                    {v.checkedIn && !v.checkedOut && (
                      <button className="act-btn act-btn--neutral" onClick={() => checkOut(v.id)} title="Check out">
                        <Icon name="logout" size={13} sw={2} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty-state">No visitors in this category.</div>}
    </div>
  )
}
