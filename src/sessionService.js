/**
 * sessionService.js
 * -----------------
 * Saves and restores dashboard session state using localStorage.
 *
 * Stored JSON shape:
 * {
 *   "version": 1,
 *   "savedAt": "<ISO-8601 timestamp>",
 *   "locId": "waw",
 *   "section": "maintenance",
 *   "alerts": {
 *     "severityFilter": "all",
 *     "systemFilter": "all",
 *     "showAcked": false,
 *     "acked": ["<alertId>", ...]          // which alerts the user acknowledged
 *   },
 *   "maintenance": {
 *     "activeSystem": "all",
 *     "activeStatus": "all",
 *     "checks": [                           // full mutable check objects
 *       { "id": "...", "status": "completed", "completedAt": "...", "notes": "..." },
 *       ...
 *     ]
 *   },
 *   "visitors": {
 *     "filter": "all",
 *     "visitors": [...]                     // full mutable visitor objects
 *   }
 * }
 */

const STORAGE_KEY = 'epam_security_session'
const SCHEMA_VERSION = 1

// ─── Write ────────────────────────────────────────────────────────────────────

/**
 * Persist the entire dashboard session to localStorage.
 * @param {object} session
 */
export function saveSession(session) {
  try {
    const payload = {
      version: SCHEMA_VERSION,
      savedAt: new Date().toISOString(),
      ...session,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch (err) {
    // Storage quota exceeded or private-browsing restriction — fail silently.
    console.warn('[sessionService] Could not save session:', err)
  }
}

// ─── Read ─────────────────────────────────────────────────────────────────────

/**
 * Load the previously saved session from localStorage.
 * Returns null if nothing was saved or the schema version does not match.
 * @returns {object|null}
 */
export function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed.version !== SCHEMA_VERSION) {
      // Schema changed — discard stale data.
      clearSession()
      return null
    }
    return parsed
  } catch {
    return null
  }
}

// ─── Clear ────────────────────────────────────────────────────────────────────

/**
 * Remove the saved session from localStorage.
 */
export function clearSession() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Returns true when a saved session exists.
 */
export function hasSession() {
  return localStorage.getItem(STORAGE_KEY) !== null
}

/**
 * Returns a human-readable "saved X minutes ago" string for the banner.
 * @param {string} iso
 * @returns {string}
 */
export function formatSavedAt(iso) {
  if (!iso) return ''
  const diffMs  = Date.now() - new Date(iso).getTime()
  const diffMin = Math.floor(diffMs / 60_000)
  if (diffMin < 1)  return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffH = Math.floor(diffMin / 60)
  if (diffH < 24)   return `${diffH}h ago`
  return `${Math.floor(diffH / 24)}d ago`
}
