import { useState } from 'react'
import Icon from './Icon.jsx'
import { StatusBadge, fmtRelative, systemIcon, systemLabel } from './utils.jsx'
import { STATUS, SYSTEMS } from './data.js'

export default function Systems({ devices }) {
  const [activeSystem, setActiveSystem] = useState('all')
  const [sortBy, setSortBy] = useState('system')

  const visible = devices
    .filter((d) => activeSystem === 'all' || d.system === activeSystem)
    .sort((a, b) => {
      if (sortBy === 'status') {
        const order = { fault: 0, offline: 1, warning: 2, operational: 3, unknown: 4 }
        return (order[a.status] ?? 9) - (order[b.status] ?? 9)
      }
      if (sortBy === 'system') return a.system.localeCompare(b.system)
      return a.label.localeCompare(b.label)
    })

  const stats = {
    total:   devices.length,
    ok:      devices.filter((d) => d.status === STATUS.OK).length,
    warn:    devices.filter((d) => d.status === STATUS.WARN).length,
    fault:   devices.filter((d) => d.status === STATUS.FAULT).length,
    offline: devices.filter((d) => d.status === STATUS.OFFLINE).length,
  }

  const statusIcon = {
    [STATUS.OK]:      'check',
    [STATUS.WARN]:    'warn',
    [STATUS.FAULT]:   'x',
    [STATUS.OFFLINE]: 'circle',
    [STATUS.UNKNOWN]: 'info',
  }
  const statusClass = {
    [STATUS.OK]:      'device--ok',
    [STATUS.WARN]:    'device--warn',
    [STATUS.FAULT]:   'device--fault',
    [STATUS.OFFLINE]: 'device--offline',
    [STATUS.UNKNOWN]: 'device--unknown',
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title"><Icon name="shield" size={18} sw={2} />System Status</h2>
        <div className="section-meta">Real-time device monitoring</div>
      </div>

      {/* Status summary strip */}
      <div className="status-strip">
        {[
          { label: 'Total',       val: stats.total,   cls: '' },
          { label: 'Operational', val: stats.ok,      cls: 'strip--ok' },
          { label: 'Warning',     val: stats.warn,    cls: 'strip--warn' },
          { label: 'Fault',       val: stats.fault,   cls: 'strip--fault' },
          { label: 'Offline',     val: stats.offline, cls: 'strip--offline' },
        ].map((s) => (
          <div key={s.label} className={`strip-tile ${s.cls}`}>
            <div className="strip-val">{s.val}</div>
            <div className="strip-lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="filter-group">
          <Icon name="filter" size={13} sw={2} />
          <span>System:</span>
          <button className={`filter-btn${activeSystem === 'all' ? ' active' : ''}`} onClick={() => setActiveSystem('all')}>All</button>
          {SYSTEMS.map((s) => (
            <button key={s.id} className={`filter-btn${activeSystem === s.id ? ' active' : ''}`} onClick={() => setActiveSystem(s.id)}>
              <Icon name={s.icon} size={12} sw={2} />
              {s.label}
            </button>
          ))}
        </div>
        <div className="filter-group">
          <span>Sort:</span>
          {['system', 'status', 'label'].map((key) => (
            <button key={key} className={`filter-btn${sortBy === key ? ' active' : ''}`} onClick={() => setSortBy(key)}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Device cards */}
      <div className="device-grid">
        {visible.map((d) => (
          <div key={d.id} className={`device-card ${statusClass[d.status] || ''}`}>
            <div className="device-card-head">
              <span className="device-icon">
                <Icon name={systemIcon(d.system)} size={16} sw={2} />
              </span>
              <div className="device-info">
                <div className="device-label">{d.label}</div>
                <div className="device-id">{d.id}</div>
              </div>
              <span className={`device-dot device-dot--${d.status}`} title={d.status} />
            </div>
            <div className="device-card-body">
              <StatusBadge status={d.status} />
              <span className="device-sys-tag">{systemLabel(d.system)}</span>
            </div>
            <div className="device-last">
              <Icon name="clock" size={11} sw={2} />
              Last seen: {fmtRelative(d.lastSeen)}
            </div>
          </div>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="empty-state">No devices match the current filter.</div>
      )}

      {/* Per-system detailed table */}
      {SYSTEMS.map((s) => {
        const sysDevices = devices.filter((d) => d.system === s.id)
        if (activeSystem !== 'all' && activeSystem !== s.id) return null
        return (
          <div key={s.id} className="sys-detail-block">
            <div className="sys-detail-header">
              <Icon name={s.icon} size={16} sw={2} />
              <span>{s.label}</span>
              <span className="sys-detail-meta">Team: {s.team} &middot; Schedule: {s.schedule}</span>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Device</th>
                  <th>ID</th>
                  <th>Status</th>
                  <th>Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {sysDevices.map((d) => (
                  <tr key={d.id} className={d.status !== STATUS.OK ? 'row--highlight' : ''}>
                    <td>
                      <span className={`device-dot device-dot--${d.status}`} />
                      {d.label}
                    </td>
                    <td className="mono">{d.id}</td>
                    <td><StatusBadge status={d.status} /></td>
                    <td>{fmtRelative(d.lastSeen)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
    </div>
  )
}
