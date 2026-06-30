import { CONTROLS, resolveApplicability, expiryInfo } from './data.js'

export function exportCsv({ location, profile, evidence }) {
  const prof     = profile || {}
  const ev       = evidence || {}
  const classNum = location.class

  const HEADERS = [
    'Control No', 'Domain', 'Name', 'Class Applicability',
    'Status', 'Notes', 'File Reference', 'Last Checked', 'Expiry',
  ]

  const rows = CONTROLS.map(c => {
    const { appl } = resolveApplicability(c, classNum, prof)
    const rec      = ev[c.no]
    const expiry   = rec?.checkedAt ? expiryInfo(c.freq, rec.checkedAt) : null
    const expiryLabel = expiry
      ? (expiry.expired ? 'Expired' : expiry.css === 'soon' ? 'Expiring Soon' : 'Valid')
      : ''

    return [
      c.no,
      c.domain,
      c.name,
      appl || 'N/A',
      rec?.status     || '',
      rec?.notes      || '',
      rec?.fileRef    || '',
      rec?.checkedAt  || '',
      expiryLabel,
    ]
  })

  const esc = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'
  const csv = [HEADERS, ...rows].map(r => r.map(esc).join(',')).join('\r\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url  = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href     = url
  link.download = 'EPAM_PhysSec_'
    + location.label.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_')
    + '_' + new Date().toISOString().slice(0, 10) + '.csv'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
