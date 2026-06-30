import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, WidthType, ShadingType, PageBreak, BorderStyle,
} from 'docx'
import { CHECKLIST_SECTIONS } from './checklistMap.js'

// ── Section applicability ─────────────────────────────────────────────────────
const SECTION_FILTER = {
  '2.2.1': p => (p.protectedAreas || []).includes('dataCentre'),
  '2.2.2': p => (p.protectedAreas || []).includes('serverRoom'),
  '2.2.3': p => (p.protectedAreas || []).includes('commRoom'),
  '2.2.4': p => (p.protectedAreas || []).includes('backupTapes'),
  '2.2.5': p => (p.protectedAreas || []).includes('rdLab'),
  '2.2.6': p => (p.protectedAreas || []).includes('valuableStock'),
  '2.2.7': p => (p.protectedAreas || []).includes('archive'),
  '2.2.8': p => (p.protectedAreas || []).includes('freestdRack'),
  '2.2.9': p => !!(p.generator || (p.protectedAreas || []).includes('dieselGen')),
  '2.3.1': p => p.aacs && p.aacs !== 'none',
  '2.3.2': p => !!p.mechKeys,
  '2.3.3': p => p.ids && p.ids !== 'none',
  '2.3.4': p => p.cctv && p.cctv !== 'none',
}

function applicableSections(profile) {
  const p = profile || {}
  return CHECKLIST_SECTIONS.filter(s => {
    const f = SECTION_FILTER[s.id]
    return !f || f(p)
  })
}

// ── Row status / evidence notes ───────────────────────────────────────────────
const STATUS_FILL = {
  'Compliant':     'DCFCE7',
  'Non-Compliant': 'FEE2E2',
  'Partial':       'FEF9C3',
  'Not Evidenced': 'F3F4F6',
  'N/A':           'F9FAFB',
}

function getRowStatus(row, ev) {
  if (!row.controls || row.controls.length === 0) return 'N/A'
  const statuses = row.controls.map(c => ev[c]?.status).filter(Boolean)
  if (statuses.includes('noncompliant')) return 'Non-Compliant'
  if (statuses.length === 0) return 'Not Evidenced'
  if (statuses.length < row.controls.length) return 'Partial'
  return 'Compliant'
}

function getRowNotes(row, ev) {
  if (!row.controls) return ''
  return row.controls
    .map(c => ev[c])
    .filter(Boolean)
    .flatMap(r => [r.notes, r.fileRef].filter(s => s && s.trim()))
    .join(' | ')
}

// ── Cell builders ─────────────────────────────────────────────────────────────
const NB = { style: BorderStyle.NONE, size: 0 }

function dataCell(text, opts = {}) {
  return new TableCell({
    shading: opts.fill ? { type: ShadingType.SOLID, fill: opts.fill, color: 'auto' } : undefined,
    margins:  { top: 80, bottom: 80, left: 120, right: 120 },
    width:    opts.pct ? { size: opts.pct, type: WidthType.PERCENTAGE } : undefined,
    children: [new Paragraph({
      spacing: { before: 0, after: 0 },
      children: [new TextRun({
        text:  String(text || ''),
        size:  opts.size || 18,
        bold:  opts.bold || false,
        color: opts.color || '374151',
      })],
    })],
  })
}

function hdrCell(text, pct) {
  return new TableCell({
    shading:  { type: ShadingType.SOLID, fill: '1E3A5F', color: 'auto' },
    margins:  { top: 80, bottom: 80, left: 120, right: 120 },
    width:    { size: pct, type: WidthType.PERCENTAGE },
    children: [new Paragraph({
      spacing: { before: 0, after: 0 },
      children: [new TextRun({ text, size: 18, bold: true, color: 'FFFFFF' })],
    })],
  })
}

// ── Checklist section table ───────────────────────────────────────────────────
function buildSectionTable(section, ev) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          hdrCell('Row ID', 9),
          hdrCell('Requirement', 43),
          hdrCell('Controls', 11),
          hdrCell('Status', 14),
          hdrCell('Notes / Evidence', 23),
        ],
      }),
      ...section.rows.map(row => {
        const status = getRowStatus(row, ev)
        const notes  = getRowNotes(row, ev)
        return new TableRow({ children: [
          dataCell(row.id,                          { pct: 9,  size: 16 }),
          dataCell(row.requirement,                 { pct: 43, size: 16 }),
          dataCell(row.controls.join(', ') || '—',  { pct: 11, size: 16 }),
          dataCell(status, { pct: 14, size: 16, fill: STATUS_FILL[status] || 'F9FAFB' }),
          dataCell(notes,                           { pct: 23, size: 16 }),
        ]})
      }),
    ],
  })
}

// ── Main export function ──────────────────────────────────────────────────────
export async function exportDocx({ location, profile, evidence, tours, alerts }) {
  const prof       = profile || {}
  const ev         = evidence || {}
  const sections   = applicableSections(prof)
  const tourRecs   = [...(tours?.records || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
  const openAlerts = (alerts || []).filter(a => !a.ack)

  const fmtDate = iso => iso
    ? new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
    : '—'

  const h1 = text => new Paragraph({
    heading: HeadingLevel.HEADING_1,
    text,
    spacing: { before: 560, after: 200 },
  })
  const spacer = () => new Paragraph({ text: '', spacing: { after: 200 } })

  // ── Cover page ──────────────────────────────────────────────────────────────
  const coverMeta = [
    ['Office',                location.label],
    ['Address',               location.address || '—'],
    ['Office Class',          location.class ? 'Class ' + location.class : 'Not Rated'],
    ['Assessor',              prof.assessorName || '—'],
    ['Assessment Date',       fmtDate(prof.assessedAt)],
    ['Previous Internal Audit', fmtDate(prof.lastAuditDate)],
    ['Report Generated',      new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })],
  ]

  const cover = [
    new Paragraph({
      spacing: { before: 1440, after: 480 },
      children: [new TextRun({ text: 'EPAM Physical & Infrastructural Security Assessment', size: 52, bold: true, color: '1E3A5F' })],
    }),
    new Paragraph({
      spacing: { before: 0, after: 720 },
      children: [new TextRun({ text: location.label, size: 36, color: '374151' })],
    }),
    new Table({
      width: { size: 70, type: WidthType.PERCENTAGE },
      borders: { top: NB, bottom: NB, left: NB, right: NB, insideH: NB, insideV: NB },
      rows: coverMeta.map(([k, v]) => new TableRow({ children: [
        dataCell(k, { bold: true, size: 20, fill: 'F3F4F6' }),
        dataCell(v, { size: 20 }),
      ]})),
    }),
    new Paragraph({ children: [new PageBreak()], spacing: { before: 1440 } }),
  ]

  // ── Checklist body ──────────────────────────────────────────────────────────
  const body = []
  for (const section of sections) {
    body.push(h1(section.id + ' — ' + section.title))
    body.push(buildSectionTable(section, ev))
    body.push(spacer())
  }

  // ── Appendix A: Tour records ────────────────────────────────────────────────
  const tourSection = [h1('Appendix A — Office Tour Records')]
  if (tourRecs.length === 0) {
    tourSection.push(new Paragraph({
      spacing: { before: 120, after: 120 },
      children: [new TextRun({ text: 'No tour records on file.', size: 20, color: '6B7280' })],
    }))
  } else {
    tourSection.push(new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            hdrCell('Date',         15),
            hdrCell('Conducted By', 22),
            hdrCell('Frequency',    11),
            hdrCell('Issues',        9),
            hdrCell('Passed',        9),
            hdrCell('Total',         8),
            hdrCell('Notes',        26),
          ],
        }),
        ...tourRecs.map(rec => {
          const { ok = 0, fail = 0, total = 0 } = rec.summary || {}
          return new TableRow({ children: [
            dataCell(new Date(rec.conductedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), { size: 16 }),
            dataCell(rec.conductedBy || '—', { size: 16 }),
            dataCell(tours?.frequency || 'weekly', { size: 16 }),
            dataCell(String(fail), { size: 16, fill: fail > 0 ? 'FEE2E2' : 'DCFCE7' }),
            dataCell(String(ok),   { size: 16 }),
            dataCell(String(total),{ size: 16 }),
            dataCell(rec.notes || '', { size: 16 }),
          ]})
        }),
      ],
    }))
  }

  // ── Appendix B: Open alerts ─────────────────────────────────────────────────
  const alertSection = [h1('Appendix B — Open Security Alerts')]
  if (openAlerts.length === 0) {
    alertSection.push(new Paragraph({
      spacing: { before: 120, after: 120 },
      children: [new TextRun({ text: 'No open alerts at time of export.', size: 20, color: '6B7280' })],
    }))
  } else {
    const sevFill = { critical: 'FEE2E2', high: 'FEF3C7', medium: 'FEF9C3', low: 'F3F4F6', info: 'F9FAFB' }
    alertSection.push(new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          children: [hdrCell('Severity', 12), hdrCell('System', 15), hdrCell('Alert Message', 55), hdrCell('Date', 18)],
        }),
        ...openAlerts.map(a => new TableRow({ children: [
          dataCell(a.severity.toUpperCase(), { size: 16, fill: sevFill[a.severity] || 'F9FAFB' }),
          dataCell(a.system || '—', { size: 16 }),
          dataCell(a.message, { size: 16 }),
          dataCell(new Date(a.ts).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), { size: 16 }),
        ]})),
      ],
    }))
  }

  // ── Assemble & download ─────────────────────────────────────────────────────
  const doc = new Document({
    title:    'EPAM Physical Security Assessment — ' + location.label,
    creator:  prof.assessorName || 'EPAM Physical Security Dashboard',
    sections: [{
      properties: { page: { margin: { top: 1440, right: 1296, bottom: 1440, left: 1296 } } },
      children: [...cover, ...body, ...tourSection, ...alertSection],
    }],
  })

  const blob  = await Packer.toBlob(doc)
  const url   = URL.createObjectURL(blob)
  const link  = document.createElement('a')
  link.href     = url
  link.download = 'EPAM_PhysSec_'
    + location.label.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_')
    + '_' + new Date().toISOString().slice(0, 10) + '.docx'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
