import Icon from './Icon.jsx'
import { STATUS, SYSTEMS, CHECK_STATUS } from './data.js'

// ── Shared badge components ───────────────────────────────────────────────────

export function StatusBadge({ status }) {
  const map = {
    [STATUS.OK]:      { cls: 'badge--ok',      label: 'Operational' },
    [STATUS.WARN]:    { cls: 'badge--warn',     label: 'Warning'     },
    [STATUS.FAULT]:   { cls: 'badge--fault',    label: 'Fault'       },
    [STATUS.OFFLINE]: { cls: 'badge--offline',  label: 'Offline'     },
    [STATUS.UNKNOWN]: { cls: 'badge--unknown',  label: 'Unknown'     },
  }
  const { cls, label } = map[status] || map[STATUS.UNKNOWN]
  return <span className={`badge ${cls}`}>{label}</span>
}

export function CheckBadge({ status }) {
  const map = {
    [CHECK_STATUS.DONE]:     { cls: 'badge--ok',      label: 'Completed' },
    [CHECK_STATUS.PENDING]:  { cls: 'badge--pending', label: 'Pending'   },
    [CHECK_STATUS.UPCOMING]: { cls: 'badge--upcoming',label: 'Upcoming'  },
    [CHECK_STATUS.OVERDUE]:  { cls: 'badge--fault',   label: 'Overdue'   },
    [CHECK_STATUS.FAILED]:   { cls: 'badge--offline', label: 'Failed'    },
  }
  const { cls, label } = map[status] || { cls: 'badge--unknown', label: status }
  return <span className={`badge ${cls}`}>{label}</span>
}

export function SeverityBadge({ severity }) {
  const map = {
    critical: { cls: 'badge--fault',   label: 'Critical' },
    high:     { cls: 'badge--warn',    label: 'High'     },
    medium:   { cls: 'badge--pending', label: 'Medium'   },
    low:      { cls: 'badge--upcoming',label: 'Low'      },
    info:     { cls: 'badge--ok',      label: 'Info'     },
  }
  const { cls, label } = map[severity] || { cls: 'badge--unknown', label: severity }
  return <span className={`badge ${cls}`}>{label}</span>
}

// ── Time formatting ───────────────────────────────────────────────────────────

export function fmtRelative(iso) {
  if (!iso) return '—'
  const diff  = Date.now() - new Date(iso).getTime()
  const mins  = Math.floor(diff / 60_000)
  const hours = Math.floor(diff / 3_600_000)
  const days  = Math.floor(diff / 86_400_000)
  if (mins  < 1)  return 'just now'
  if (mins  < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function fmtDateTime(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export function fmtDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

export function fmtDueDate(iso) {
  if (!iso) return '—'
  const d    = new Date(iso)
  const now  = new Date()
  now.setHours(0,0,0,0)
  d.setHours(0,0,0,0)
  const diff = Math.round((d - now) / 86_400_000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  if (diff < 0)  return `${Math.abs(diff)}d overdue`
  return `in ${diff}d`
}

// ── System icon lookup ────────────────────────────────────────────────────────
export function systemIcon(sysId) {
  const s = SYSTEMS.find((x) => x.id === sysId)
  return s ? s.icon : 'shield'
}

export function systemLabel(sysId) {
  const s = SYSTEMS.find((x) => x.id === sysId)
  return s ? s.label : sysId
}
