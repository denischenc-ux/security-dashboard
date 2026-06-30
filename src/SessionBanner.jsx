import Icon from './Icon.jsx'
import { formatSavedAt } from './sessionService.js'

/**
 * SessionBanner
 * -------------
 * Shown at the top of the page when a saved session is detected on load.
 * Gives the user two choices: restore (resume) or discard (start fresh).
 *
 * Props:
 *   savedAt   {string}   ISO timestamp from the saved session
 *   locLabel  {string}   Human-readable location label
 *   section   {string}   Section that was active when saved
 *   onRestore {function} Called when user clicks "Resume session"
 *   onDiscard {function} Called when user clicks "Start fresh"
 */
export default function SessionBanner({ savedAt, locLabel, section, onRestore, onDiscard }) {
  return (
    <div className="session-banner" role="alert">
      <span className="session-banner__icon">
        <Icon name="refresh" size={16} sw={2} />
      </span>
      <div className="session-banner__body">
        <span className="session-banner__title">Unsaved session found</span>
        <span className="session-banner__meta">
          {locLabel} &middot; {section} &middot; saved {formatSavedAt(savedAt)}
        </span>
      </div>
      <div className="session-banner__actions">
        <button className="cta-btn cta-btn--primary session-banner__btn" onClick={onRestore}>
          <Icon name="refresh" size={13} sw={2.5} />
          Resume session
        </button>
        <button className="cta-btn cta-btn--neutral session-banner__btn" onClick={onDiscard}>
          <Icon name="x" size={13} sw={2.5} />
          Start fresh
        </button>
      </div>
    </div>
  )
}
