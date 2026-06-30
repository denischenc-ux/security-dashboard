import { useState, useEffect, useMemo, useRef } from 'react'
import Icon from './Icon.jsx'
import {
  CONTROLS, EVIDENCE_STATUS, CLASS_INFO, resolveApplicability,
} from './data.js'

const PROXY_URL = 'http://localhost:3001'

// ── Document types ────────────────────────────────────────────────────────────
const DOC_TYPES = [
  { id: 'tour',        label: 'Office Tour Checklist',   hint: 'Physical walkthrough assessment'     },
  { id: 'visitor',     label: 'Visitor Log Review',      hint: 'Visitor register or access log'      },
  { id: 'aacs',        label: 'AACS Audit Report',       hint: 'Access control system review'        },
  { id: 'keys',        label: 'Key Register Review',     hint: 'Mechanical key issue / return log'   },
  { id: 'cctv',        label: 'CCTV System Check',       hint: 'Camera coverage & recording review'  },
  { id: 'fire',        label: 'Fire Safety Inspection',  hint: 'Fire equipment & escape route check' },
  { id: 'maintenance', label: 'Maintenance Report',      hint: 'Service or maintenance log'          },
  { id: 'assessment',  label: 'Security Assessment',     hint: 'Previous audit or assessment report' },
  { id: 'other',       label: 'Other Document',          hint: 'Any other security-related document' },
]

const CONF_META = {
  high:   { label: 'High',   color: 'var(--c-ok)'     },
  medium: { label: 'Medium', color: 'var(--c-warn)'   },
  low:    { label: 'Low',    color: 'var(--c-text3)'  },
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function EvidenceCollection({ location, profile, evidence, onApplyEvidence }) {
  // ── Proxy status ──────────────────────────────────────────────────────────
  const [proxyStatus, setProxyStatus] = useState('checking') // checking|ok|no-key|offline

  // ── Upload / extraction state ─────────────────────────────────────────────
  const [file,         setFile]        = useState(null)
  const [rawText,      setRawText]     = useState('')
  const [docType,      setDocType]     = useState('tour')
  const [isExtracting, setExtracting]  = useState(false)
  const [extractError, setExtractErr]  = useState(null)
  const [dragOver,     setDragOver]    = useState(false)

  // ── Analysis state ────────────────────────────────────────────────────────
  const [isAnalysing,  setAnalysing]   = useState(false)
  const [result,       setResult]      = useState(null)    // { summary, classifications, usage }
  const [analysisErr,  setAnalysisErr] = useState(null)

  // ── Approval state ────────────────────────────────────────────────────────
  const [rejected, setRejected] = useState(new Set())
  const [applied,  setApplied]  = useState(false)

  const fileInputRef = useRef(null)

  // ── Proxy health check on mount ───────────────────────────────────────────
  useEffect(() => {
    const controller = new AbortController()
    fetch(`${PROXY_URL}/api/health`, { signal: controller.signal })
      .then(r => r.json())
      .then(d => setProxyStatus(d.keyConfigured ? 'ok' : 'no-key'))
      .catch(() => setProxyStatus('offline'))
    return () => controller.abort()
  }, [])

  // ── Applicable controls for this office ──────────────────────────────────
  const classNum  = location.class
  const classInfo = classNum ? CLASS_INFO[classNum] : null

  const appControls = useMemo(() => {
    return CONTROLS
      .map(c => ({ ...c, ...resolveApplicability(c, classNum, profile) }))
      .filter(c => c.appl === 'M' || c.appl === 'O')
  }, [classNum, profile])

  // ── File handling ─────────────────────────────────────────────────────────
  function reset() {
    setFile(null)
    setRawText('')
    setExtractErr(null)
    setResult(null)
    setApplied(false)
    setRejected(new Set())
    setAnalysisErr(null)
  }

  async function handleFile(f) {
    if (!f) return
    setFile(f)
    setRawText('')
    setExtractErr(null)
    setResult(null)
    setApplied(false)
    setRejected(new Set())
    setAnalysisErr(null)
    setExtracting(true)

    try {
      const ext = f.name.split('.').pop().toLowerCase()

      if (ext === 'txt' || ext === 'csv' || ext === 'md') {
        const text = await readAsText(f)
        setRawText(text)

      } else if (ext === 'docx') {
        const mammoth = await import(/* @vite-ignore */ 'mammoth')
        const buf = await f.arrayBuffer()
        const res = await mammoth.extractRawText({ arrayBuffer: buf })
        if (!res.value?.trim()) {
          setExtractErr('The DOCX file appears to be empty or protected. Try saving as .txt and re-uploading.')
        } else {
          setRawText(res.value)
        }

      } else if (ext === 'pdf') {
        setExtractErr(
          'PDF text extraction is not yet supported. ' +
          'Open the PDF, select all text (Ctrl+A), copy it, and paste it in the text box below.'
        )
      } else {
        setExtractErr(
          `Unsupported file type (.${ext}). Supported formats: .docx and .txt. ` +
          'You can also paste document text directly in the box below.'
        )
      }
    } catch (e) {
      setExtractErr(`Text extraction failed: ${e.message}`)
    } finally {
      setExtracting(false)
    }
  }

  function readAsText(f) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload  = e => resolve(e.target.result)
      reader.onerror = () => reject(new Error('Could not read file'))
      reader.readAsText(f, 'utf-8')
    })
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files?.[0]
    if (f) handleFile(f)
  }

  // ── AI analysis ───────────────────────────────────────────────────────────
  async function handleAnalyse() {
    if (!rawText.trim() || isAnalysing) return
    setAnalysing(true)
    setAnalysisErr(null)
    setResult(null)
    setApplied(false)
    setRejected(new Set())

    try {
      const docTypeLabel = DOC_TYPES.find(d => d.id === docType)?.label || docType

      const res = await fetch(`${PROXY_URL}/api/classify`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentText:  rawText,
          documentType:  docTypeLabel,
          controls:      appControls.map(c => ({ no: c.no, desc: c.desc })),
          locationLabel: location.label,
          classLabel:    classInfo?.label || '',
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || `Server error ${res.status}`)
      setResult(data)

    } catch (e) {
      setAnalysisErr(e.message)
    } finally {
      setAnalysing(false)
    }
  }

  // ── Apply approved suggestions ────────────────────────────────────────────
  function handleApply() {
    if (!result) return
    const fileName = file?.name || 'pasted text'
    const now      = new Date().toISOString()

    const applications = result.classifications
      .filter(s => !rejected.has(s.controlNo))
      .map(s => [
        s.controlNo,
        {
          status:     s.status,
          notes:      s.notes,
          checkedBy:  `AI — ${fileName}`,
          checkedAt:  now,
          source:     'ai',
          sourceFile: fileName,
          confidence: s.confidence,
        },
      ])

    onApplyEvidence(applications)
    setApplied(true)
  }

  // ── Derived ───────────────────────────────────────────────────────────────
  const approvedCount = result
    ? result.classifications.filter(s => !rejected.has(s.controlNo)).length
    : 0
  const hasText = rawText.trim().length > 0

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">
          <Icon name="eye" size={18} sw={2} />
          Evidence Collection
        </h2>
        <div className="section-meta">{location.label}</div>
      </div>

      {/* ── Proxy status banner ──────────────────────────────────────────── */}
      {proxyStatus === 'offline' && (
        <div className="ec-banner ec-banner--warn">
          <Icon name="warn" size={15} sw={2} />
          <div>
            <strong>AI proxy not running.</strong>{' '}
            Open a second terminal in the project folder and run:{' '}
            <code className="ec-code">npm run server</code>
            {' '}— or run both Vite and the proxy together with{' '}
            <code className="ec-code">npm run dev:full</code>.
          </div>
        </div>
      )}
      {proxyStatus === 'no-key' && (
        <div className="ec-banner ec-banner--warn">
          <Icon name="warn" size={15} sw={2} />
          <div>
            <strong>Anthropic API key not configured.</strong>{' '}
            Copy <code className="ec-code">.env.example</code> to{' '}
            <code className="ec-code">.env</code> and set{' '}
            <code className="ec-code">ANTHROPIC_API_KEY=sk-ant-...</code>,
            then restart the proxy server.
          </div>
        </div>
      )}
      {proxyStatus === 'ok' && (
        <div className="ec-banner ec-banner--ok">
          <Icon name="check" size={15} sw={2.5} />
          <span>
            AI proxy connected &mdash; {appControls.length} applicable controls loaded for {location.label}.
          </span>
        </div>
      )}

      {/* ── Step 1: Upload ───────────────────────────────────────────────── */}
      <div className="ec-step-label">
        <span className="ec-step-num">1</span>
        Upload Evidence Document
      </div>

      <div
        className={`ec-upload-zone${dragOver ? ' ec-upload-zone--drag' : ''}${file ? ' ec-upload-zone--file' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !file && fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && !file && fileInputRef.current?.click()}
      >
        {isExtracting ? (
          <div className="ec-upload-inner">
            <Icon name="refresh" size={22} sw={1.5} className="ec-spin" />
            <span className="ec-upload-main">Extracting text…</span>
          </div>
        ) : file ? (
          <div className="ec-upload-inner ec-upload-inner--file">
            <Icon name="report" size={22} sw={1.5} />
            <div className="ec-upload-meta">
              <span className="ec-upload-name">{file.name}</span>
              <span className="ec-upload-chars">
                {rawText.length.toLocaleString()} characters extracted
              </span>
            </div>
            <button
              className="ec-upload-clear"
              title="Remove file"
              onClick={e => { e.stopPropagation(); reset() }}
            >
              <Icon name="x" size={14} sw={2} />
            </button>
          </div>
        ) : (
          <div className="ec-upload-inner">
            <Icon name="plus" size={26} sw={1.5} />
            <div>
              <div className="ec-upload-main">Drop a file here or click to browse</div>
              <div className="ec-upload-hint">Supported: .docx, .txt — or paste text below</div>
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".docx,.txt,.csv,.md"
        style={{ display: 'none' }}
        onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      {extractError && (
        <div className="ec-extract-error">
          <Icon name="warn" size={14} sw={2} />
          <span>{extractError}</span>
        </div>
      )}

      {/* Paste fallback */}
      <div className="ec-paste-header">
        <span className="ec-paste-label">Or paste document text directly:</span>
        {rawText && (
          <button className="ec-paste-clear" onClick={() => { setRawText(''); setFile(null) }}>
            Clear
          </button>
        )}
      </div>
      <textarea
        className="ec-paste-area"
        placeholder="Paste the text content of your evidence document here…"
        value={rawText}
        onChange={e => { setRawText(e.target.value) }}
        rows={6}
      />

      {/* ── Step 2: Document type ────────────────────────────────────────── */}
      <div className="ec-step-label" style={{ marginTop: 22 }}>
        <span className="ec-step-num">2</span>
        Select Document Type
        <span className="ec-step-hint">Helps the AI focus its analysis</span>
      </div>

      <div className="ec-doctype-grid">
        {DOC_TYPES.map(d => (
          <button
            key={d.id}
            className={`ec-doctype-btn${docType === d.id ? ' ec-doctype-btn--active' : ''}`}
            onClick={() => setDocType(d.id)}
          >
            <span className="ec-doctype-label">{d.label}</span>
            <span className="ec-doctype-hint">{d.hint}</span>
          </button>
        ))}
      </div>

      {/* ── Step 3: Analyse ──────────────────────────────────────────────── */}
      <div className="ec-step-label" style={{ marginTop: 22 }}>
        <span className="ec-step-num">3</span>
        Analyse with AI
      </div>

      <div className="ec-analyse-row">
        <button
          className="btn btn--primary"
          onClick={handleAnalyse}
          disabled={!hasText || isAnalysing || proxyStatus !== 'ok'}
        >
          {isAnalysing
            ? <><Icon name="refresh" size={14} sw={2} className="ec-spin" /> Analysing…</>
            : <><Icon name="eye" size={14} sw={2} /> Analyse Document</>
          }
        </button>
        <span className="ec-analyse-hint">
          {!hasText && 'Upload a file or paste text first.'}
          {hasText && proxyStatus !== 'ok' && proxyStatus !== 'checking' && 'Start the proxy server first.'}
          {isAnalysing && 'Sending to Claude API — this may take 15–30 seconds.'}
        </span>
      </div>

      {analysisErr && (
        <div className="ec-error-box">
          <Icon name="warn" size={15} sw={2} />
          <div><strong>Analysis failed:</strong> {analysisErr}</div>
        </div>
      )}

      {/* ── Step 4: Review results ───────────────────────────────────────── */}
      {result && (
        <>
          <div className="ec-step-label" style={{ marginTop: 26 }}>
            <span className="ec-step-num">4</span>
            Review AI Suggestions
            <span className="ec-step-hint">
              {result.classifications.length} control{result.classifications.length !== 1 ? 's' : ''} identified
            </span>
          </div>

          {/* Summary card */}
          <div className="ec-summary">
            <div className="ec-summary-head">
              <Icon name="info" size={14} sw={2} />
              AI Analysis Summary
            </div>
            <p className="ec-summary-text">{result.summary}</p>
            {result.usage && (
              <div className="ec-usage">
                Tokens: {result.usage.inputTokens?.toLocaleString()} in ·{' '}
                {result.usage.outputTokens?.toLocaleString()} out
              </div>
            )}
          </div>

          {/* Suggestion cards */}
          <div className="ec-suggestions">
            {result.classifications.map(s => {
              const ctrl       = appControls.find(c => c.no === s.controlNo)
              const statusMeta = EVIDENCE_STATUS[s.status]
              const confMeta   = CONF_META[s.confidence] || CONF_META.medium
              const isRejected = rejected.has(s.controlNo)
              const existing   = evidence?.[s.controlNo]

              return (
                <div
                  key={s.controlNo}
                  className={`ec-sugg${isRejected ? ' ec-sugg--rejected' : ' ec-sugg--approved'}`}
                >
                  <div className="ec-sugg-head">
                    <span className="ec-sugg-no">{s.controlNo}</span>
                    {ctrl && <span className="ec-sugg-desc">{ctrl.desc}</span>}
                    <div className="ec-sugg-badges">
                      {statusMeta && (
                        <span
                          className="ec-sugg-status"
                          style={{ background: statusMeta.bg, color: statusMeta.color }}
                        >
                          {statusMeta.label}
                        </span>
                      )}
                      <span className="ec-sugg-conf" style={{ color: confMeta.color }}>
                        {confMeta.label}
                      </span>
                    </div>
                  </div>

                  <div className="ec-sugg-notes">{s.notes}</div>

                  {existing && (
                    <div className="ec-sugg-existing">
                      <Icon name="warn" size={12} sw={2} />
                      Existing record ({EVIDENCE_STATUS[existing.status]?.label || existing.status}) — applying will overwrite it.
                    </div>
                  )}

                  <div className="ec-sugg-footer">
                    <button
                      className={`ec-sugg-btn${!isRejected ? ' ec-sugg-btn--approve' : ''}`}
                      onClick={() => setRejected(prev => {
                        const n = new Set(prev); n.delete(s.controlNo); return n
                      })}
                    >
                      <Icon name="check" size={12} sw={2.5} />
                      Approve
                    </button>
                    <button
                      className={`ec-sugg-btn${isRejected ? ' ec-sugg-btn--reject' : ''}`}
                      onClick={() => setRejected(prev => new Set([...prev, s.controlNo]))}
                    >
                      <Icon name="x" size={12} sw={2.5} />
                      Reject
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Apply bar */}
          {!applied ? (
            <div className="ec-apply-bar">
              <div className="ec-apply-info">
                <strong>{approvedCount}</strong> of {result.classifications.length} suggestions approved
                {rejected.size > 0 && ` · ${rejected.size} rejected`}
              </div>
              <div className="ec-apply-actions">
                <button
                  className="btn btn--ghost"
                  onClick={() => setRejected(new Set(result.classifications.map(s => s.controlNo)))}
                >
                  Reject all
                </button>
                <button
                  className="btn btn--ghost"
                  onClick={() => setRejected(new Set())}
                >
                  Approve all
                </button>
                <button
                  className="btn btn--primary"
                  onClick={handleApply}
                  disabled={approvedCount === 0}
                >
                  <Icon name="check" size={14} sw={2.5} />
                  Apply {approvedCount} to Controls
                </button>
              </div>
            </div>
          ) : (
            <div className="ec-applied-banner">
              <Icon name="check" size={16} sw={2.5} />
              <div>
                <strong>{approvedCount} evidence record{approvedCount !== 1 ? 's' : ''} applied.</strong>{' '}
                Open the Controls tab to review and adjust individual records.
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
