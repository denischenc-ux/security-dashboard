import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'
import { LOCATIONS, CONTROLS, resolveApplicability, PROFILE_DEFAULTS, expiryInfo } from './data.js'
import { getNextPrimaryAudit, monthShort, auditUrgency } from './auditSchedule.js'

const FREQ_DAYS = { daily: 1, weekly: 7, monthly: 30 }

function readiness(pct) {
  if (pct >= 80) return { css: 'pf-ok',   bar: 'pf-bar--ok'   }
  if (pct >= 50) return { css: 'pf-warn',  bar: 'pf-bar--warn' }
  return               { css: 'pf-danger', bar: 'pf-bar--danger' }
}

function computeRow(loc, profile, evidence, tours) {
  const classNum    = loc.class
  const prof        = profile || PROFILE_DEFAULTS
  const ev          = evidence || {}

  // Mandatory controls for this office
  const mandatory = CONTROLS.filter(c => {
    const { appl } = resolveApplicability(c, classNum, prof)
    return appl === 'M' || appl === 'M*'
  })
  const mandatoryCount = mandatory.length
  const evidenced      = mandatory.filter(c => ev[c.no]?.status).length

  // Any expired evidence
  const expired = mandatory.filter(c => {
    const rec = ev[c.no]
    if (!rec?.checkedAt) return false
    return expiryInfo(c.freq, rec.checkedAt).expired
  }).length

  // Tour status
  const tourRecords = [...((tours?.records) || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
  const lastTour    = tourRecords[0] ?? null
  const freqDays    = FREQ_DAYS[tours?.frequency || 'weekly']
  const daysSince   = lastTour ? Math.floor((Date.now() - new Date(lastTour.conductedAt)) / 86400000) : null
  const tourOverdue = !lastTour || (daysSince !== null && daysSince > freqDays)

  const pct = mandatoryCount > 0 ? Math.round(evidenced / mandatoryCount * 100) : 0

  return {
    id:            loc.id,
    label:         loc.label,
    country:       loc.country,
    classNum,
    mandatoryCount,
    evidenced,
    expired,
    pct,
    tourOverdue,
    lastTourDate:  lastTour ? lastTour.conductedAt : null,
    tourFreq:      tours?.frequency || 'weekly',
    hasProfile:    !!profile?.savedAt,
  }
}

export default function Portfolio({ profiles, controlEvidence, toursData, onLocChange, role }) {
  const [search,  setSearch]  = useState('')
  const [sortKey, setSortKey] = useState('pct')
  const [sortDir, setSortDir] = useState('asc')

  const rows = useMemo(() => LOCATIONS.map(loc => computeRow(
    loc,
    profiles[loc.id] || null,
    controlEvidence[loc.id] || {},
    toursData[loc.id] || { frequency: 'weekly', records: [] },
  )), [profiles, controlEvidence, toursData])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return rows
      .filter(r => !q || r.label.toLowerCase().includes(q) || r.country.toLowerCase().includes(q))
      .sort((a, b) => {
        const mul = sortDir === 'asc' ? 1 : -1
        if (sortKey === 'pct')     return (a.pct - b.pct) * mul
        if (sortKey === 'label')   return a.label.localeCompare(b.label) * mul
        if (sortKey === 'country') return a.country.localeCompare(b.country) * mul
        if (sortKey === 'expired') return (a.expired - b.expired) * mul
        return 0
      })
  }, [rows, search, sortKey, sortDir])

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  function handleExportCsv() {
    const HEADERS = [
      'Office', 'Country', 'Class', 'Readiness %',
      'Evidenced', 'Mandatory', 'Expired',
      'Tour Status', 'Last Tour', 'Tour Frequency',
    ]
    const esc = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'
    const dataRows = rows.map(r => [
      r.label,
      r.country,
      r.classNum ? 'Class ' + r.classNum : 'Not Rated',
      r.pct,
      r.evidenced,
      r.mandatoryCount,
      r.expired,
      !r.lastTourDate ? 'No tours' : r.tourOverdue ? 'Overdue' : 'OK',
      r.lastTourDate
        ? new Date(r.lastTourDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        : '',
      r.tourFreq,
    ])
    const csv  = [HEADERS, ...dataRows].map(row => row.map(esc).join(',')).join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href     = url
    link.download = 'EPAM_PhysSec_Portfolio_' + new Date().toISOString().slice(0, 10) + '.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const totalOffices = rows.length
  const noEvidence   = rows.filter(r => r.evidenced === 0).length
  const expiredAny   = rows.filter(r => r.expired > 0).length
  const tourIssues   = rows.filter(r => r.tourOverdue).length
  const avgPct       = Math.round(rows.reduce((s, r) => s + r.pct, 0) / rows.length)

  function SortHdr({ col, children }) {
    const active = sortKey === col
    return (
      <th className={`pf-th${active ? ' pf-th--active' : ''}`} onClick={() => toggleSort(col)}>
        {children}
        <Icon name={active ? (sortDir === 'asc' ? 'chevron' : 'chevDown') : 'chevron'}
              size={11} sw={2.5}
              style={{ opacity: active ? 1 : 0.3 }} />
      </th>
    )
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="trending" size={18} sw={2} />
          Portfolio Overview
        </h2>
        <div className="section-meta">
          {role === 'manager' ? 'Manager View' : 'Member View'} &mdash; {totalOffices} offices
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="pf-kpi-row">
        <div className="pf-kpi">
          <div className="pf-kpi-val">{totalOffices}</div>
          <div className="pf-kpi-lbl">Total Offices</div>
        </div>
        <div className="pf-kpi">
          <div className="pf-kpi-val pf-ok">{avgPct}%</div>
          <div className="pf-kpi-lbl">Avg Readiness</div>
        </div>
        <div className={`pf-kpi${noEvidence > 0 ? ' pf-kpi--warn' : ''}`}>
          <div className={`pf-kpi-val${noEvidence > 0 ? ' pf-warn' : ' pf-ok'}`}>{noEvidence}</div>
          <div className="pf-kpi-lbl">No Evidence Yet</div>
        </div>
        <div className={`pf-kpi${expiredAny > 0 ? ' pf-kpi--danger' : ''}`}>
          <div className={`pf-kpi-val${expiredAny > 0 ? ' pf-danger' : ' pf-ok'}`}>{expiredAny}</div>
          <div className="pf-kpi-lbl">Expired Evidence</div>
        </div>
        <div className={`pf-kpi${tourIssues > 0 ? ' pf-kpi--warn' : ''}`}>
          <div className={`pf-kpi-val${tourIssues > 0 ? ' pf-warn' : ' pf-ok'}`}>{tourIssues}</div>
          <div className="pf-kpi-lbl">Tour Issues</div>
        </div>
      </div>

      {/* Search + Export toolbar */}
      <div className="pf-toolbar">
        <div className="pf-search-wrap">
          <Icon name="filter" size={14} sw={2} />
          <input
            className="pf-search"
            placeholder="Filter by office or country…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="pf-clear" onClick={() => setSearch('')}>
              <Icon name="x" size={12} sw={2.5} />
            </button>
          )}
        </div>
        <span className="pf-showing">{filtered.length} of {totalOffices} shown</span>
        <button className="pf-export-btn" onClick={handleExportCsv} title="Export all offices as CSV">
          <Icon name="download" size={13} sw={2} />
          Export All Offices CSV
        </button>
      </div>

      {/* Table */}
      <div className="pf-table-wrap">
        <table className="pf-table">
          <thead>
            <tr>
              <SortHdr col="label">Office</SortHdr>
              <SortHdr col="country">Country</SortHdr>
              <th className="pf-th">Class</th>
              <SortHdr col="pct">Readiness</SortHdr>
              <th className="pf-th">Mandatory</th>
              <SortHdr col="expired">Expired</SortHdr>
              <th className="pf-th">Last Tour</th>
              <th className="pf-th">Next Audit</th>
              <th className="pf-th">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => {
              const { css, bar } = readiness(row.pct)
              return (
                <tr key={row.id} className="pf-row">
                  <td className="pf-td pf-td--name">
                    <span className="pf-office-name">{row.label.split(',')[0]}</span>
                    {!row.hasProfile && (
                      <span className="pf-no-profile" title="Office profile not configured">
                        <Icon name="warn" size={11} sw={2.5} />
                      </span>
                    )}
                  </td>
                  <td className="pf-td pf-td--country">{row.country}</td>
                  <td className="pf-td pf-td--class">
                    {row.classNum
                      ? <span className="pf-class-badge">C{row.classNum}</span>
                      : <span className="pf-unrated">—</span>}
                  </td>
                  <td className="pf-td pf-td--readiness">
                    <div className="pf-readiness-wrap">
                      <span className={`pf-pct ${css}`}>{row.pct}%</span>
                      <div className="pf-bar-track">
                        <div className={`pf-bar ${bar}`} style={{ width: `${row.pct}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="pf-td pf-td--count">
                    <span className="pf-count">{row.evidenced}/{row.mandatoryCount}</span>
                  </td>
                  <td className="pf-td pf-td--expired">
                    {row.expired > 0
                      ? <span className="pf-expired-badge">{row.expired} expired</span>
                      : <span className="pf-ok-chip">✓</span>}
                  </td>
                  <td className="pf-td pf-td--tour">
                    {row.lastTourDate
                      ? <span className={row.tourOverdue ? 'pf-tour-overdue' : 'pf-tour-ok'}>
                          {new Date(row.lastTourDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                          {row.tourOverdue && ' ⚠'}
                        </span>
                      : <span className="pf-no-tour">No tours</span>}
                  </td>
                  <td className="pf-td pf-td--audit">
                    {(() => {
                      const na = getNextPrimaryAudit(row.country)
                      if (!na) return <span className="pf-no-audit">—</span>
                      const urg = auditUrgency(na.daysUntil)
                      return (
                        <span className={'pf-audit-chip pf-audit--' + urg} title={na.standard + ' — ' + monthShort(na.month) + ' 2026'}>
                          {na.standard.replace('ISO ', '')} {monthShort(na.month)}
                        </span>
                      )
                    })()}
                  </td>
                  <td className="pf-td pf-td--action">
                    <button className="pf-goto-btn" onClick={() => onLocChange(row.id)}>
                      Open <Icon name="chevron" size={11} sw={2.5} />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="pf-empty">No offices match your search.</div>
        )}
      </div>
    </div>
  )
}
