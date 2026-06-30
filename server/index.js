import express    from 'express'
import cors       from 'cors'
import Anthropic  from '@anthropic-ai/sdk'
import { config } from 'dotenv'

config()  // loads .env from cwd (project root when started with npm run server)

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:4173',
  ],
}))
app.use(express.json({ limit: '20mb' }))

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, keyConfigured: !!process.env.ANTHROPIC_API_KEY })
})

// ── Evidence classification ───────────────────────────────────────────────────
app.post('/api/classify', async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({
      error: 'ANTHROPIC_API_KEY not configured. Create a .env file in the project root and add: ANTHROPIC_API_KEY=sk-ant-...',
    })
  }

  const { documentText, documentType, controls, locationLabel, classLabel } = req.body

  if (!documentText?.trim()) {
    return res.status(400).json({ error: 'No document text provided.' })
  }
  if (!Array.isArray(controls) || controls.length === 0) {
    return res.status(400).json({ error: 'No controls list provided.' })
  }

  const controlList = controls.map(c => `${c.no} | ${c.desc}`).join('\n')
  const docSnippet  = documentText.slice(0, 28000)   // stay well within context

  const systemPrompt =
    `You are a physical security audit assistant specialising in EPAM's Physical and Infrastructural Security Policy. ` +
    `You analyse evidence documents submitted during office security audits and map document content to specific ` +
    `security controls. Be precise and evidence-based. Only classify a control if the document provides clear, ` +
    `direct evidence. Do not infer or assume compliance from vague mentions.`

  const userPrompt =
    `Analyse the following evidence document for an EPAM office physical security audit.\n\n` +
    `Office: ${locationLabel || 'Unknown'}${classLabel ? ` (${classLabel})` : ''}\n` +
    `Document type: ${documentType || 'General security document'}\n\n` +
    `APPLICABLE CONTROLS (control number | description):\n${controlList}\n\n` +
    `DOCUMENT CONTENT:\n---\n${docSnippet}\n---\n\n` +
    `For each control that the document directly evidences, classify its compliance status. ` +
    `Skip controls not addressed in the document. Be specific in your notes, ` +
    `referencing exact content from the document.`

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 8192,
      system: systemPrompt,
      tools: [{
        name: 'classify_controls',
        description: 'Return structured classification of audit controls based on document evidence',
        input_schema: {
          type: 'object',
          properties: {
            summary: {
              type: 'string',
              description: 'One-paragraph overview: what the document covers and the overall compliance picture',
            },
            classifications: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  controlNo:  { type: 'string',  description: 'Control number e.g. "2.1.3"' },
                  status:     { type: 'string',  enum: ['compliant', 'partial', 'noncompliant', 'naconfirmed'] },
                  confidence: { type: 'string',  enum: ['high', 'medium', 'low'] },
                  notes:      { type: 'string',  description: 'Brief explanation referencing specific document content' },
                },
                required: ['controlNo', 'status', 'confidence', 'notes'],
              },
            },
          },
          required: ['summary', 'classifications'],
        },
      }],
      tool_choice: { type: 'tool', name: 'classify_controls' },
      messages: [{ role: 'user', content: userPrompt }],
    })

    const toolUse = message.content.find(b => b.type === 'tool_use')
    if (!toolUse) {
      return res.status(500).json({ error: 'AI did not return structured output. Please retry.' })
    }

    res.json({
      ...toolUse.input,
      usage: {
        inputTokens:  message.usage.input_tokens,
        outputTokens: message.usage.output_tokens,
      },
    })
  } catch (err) {
    console.error('[/api/classify]', err.message)
    res.status(500).json({ error: err.message || 'Claude API call failed.' })
  }
})

app.listen(PORT, () => {
  const keyStatus = process.env.ANTHROPIC_API_KEY
    ? '✓ configured'
    : '✗ MISSING — create .env in project root with ANTHROPIC_API_KEY=sk-ant-...'
  console.log(`\n  Evidence proxy  →  http://localhost:${PORT}`)
  console.log(`  Anthropic key   :  ${keyStatus}\n`)
})
