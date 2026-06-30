import Icon from './Icon.jsx'

export default function SetupBanner({ location, onSectionChange }) {
  return (
    <div className="setup-req-banner">
      <Icon name="warn" size={15} sw={2} style={{ flexShrink: 0, color: 'var(--c-warn)' }} />
      <div className="setup-req-text">
        <strong>{location.label}</strong> has no office profile configured.
        Control applicability and tour checklist items may be inaccurate.
      </div>
      <button className="setup-req-btn" onClick={() => onSectionChange('profile')}>
        Configure Setup →
      </button>
    </div>
  )
}
