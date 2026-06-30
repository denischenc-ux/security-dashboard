import { useState, useMemo, useRef, useEffect } from 'react'
import Icon from './Icon.jsx'
import { LOCATIONS, ROLE_TABS } from './data.js'

export default function Header({ locId, onLocChange, section, onSectionChange, alerts, role, onRoleChange }) {
  const [locOpen, setLocOpen] = useState(false)
  const [hoveredCountry, setHoveredCountry] = useState(null)
  const activeCountryRef = useRef(null)

  const loc = LOCATIONS.find((l) => l.id === locId) || LOCATIONS[0]

  const now = new Date().toLocaleString('en-GB', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
  const criticals = alerts.filter((a) => a.severity === 'critical' && !a.ack).length

  const allNavItems = [
    { id: 'overview',  label: 'Overview',  icon: 'home'     },
    { id: 'tasks',     label: 'My Tasks',  icon: 'check'    },
    { id: 'tours',     label: 'Tours',     icon: 'calendar' },
    { id: 'alerts',    label: 'Alerts',    icon: 'bell', badge: criticals },
    { id: 'reports',   label: 'Reports',   icon: 'report'   },
    { id: 'controls',  label: 'Controls',  icon: 'filter'   },
    { id: 'portfolio', label: 'Portfolio', icon: 'trending' },
    { id: 'profile',   label: 'Setup',     icon: 'info'     },
    { id: 'evidence',  label: 'Evidence',  icon: 'eye'      },
  ]
  const roleTabs = ROLE_TABS[role] || ROLE_TABS.both
  const navItems = allNavItems.filter(i => roleTabs.includes(i.id))

  const byCountry = useMemo(() => {
    const map = {}
    for (const l of LOCATIONS) {
      if (!map[l.country]) map[l.country] = []
      map[l.country].push(l)
    }
    return map
  }, [])

  const countries = useMemo(() => Object.keys(byCountry).sort(), [byCountry])
  const displayCountry = hoveredCountry || loc.country
  const citiesForCountry = byCountry[displayCountry] || []

  function openPicker() {
    setHoveredCountry(loc.country)
    setLocOpen(true)
  }

  function selectLocation(id) {
    onLocChange(id)
    setLocOpen(false)
    setHoveredCountry(null)
  }

  useEffect(() => {
    if (locOpen && activeCountryRef.current) {
      activeCountryRef.current.scrollIntoView({ block: 'nearest' })
    }
  }, [locOpen])

  return (
    <header className="app-header">

      {/* ── Row 1: brand + context controls ── */}
      <div className="header-top">

        <div className="header-brand">
          <div className="brand-shield">
            <Icon name="shield" size={22} sw={2} />
          </div>
          <div>
            <div className="brand-title">EPAM Security Dashboard</div>
            <div className="brand-sub">Physical Security &amp; Facilities Management</div>
          </div>
        </div>

        <div className="header-controls">

          <div className="role-toggle">
            <button
              className={'role-btn' + (role === 'member' ? ' role-btn--active' : '')}
              onClick={() => onRoleChange('member')}
              title="Member — operational: tasks, tours, evidence"
            >
              <Icon name="person" size={13} sw={2} />
              Member
            </button>
            <button
              className={'role-btn' + (role === 'both' ? ' role-btn--active' : '')}
              onClick={() => onRoleChange('both')}
              title="Both — all tabs visible"
            >
              <Icon name="users" size={13} sw={2} />
              Both
            </button>
            <button
              className={'role-btn' + (role === 'manager' ? ' role-btn--active' : '')}
              onClick={() => onRoleChange('manager')}
              title="Manager — oversight: portfolio, reports, alerts"
            >
              <Icon name="star" size={13} sw={2} />
              Manager
            </button>
          </div>

          <div className="header-clock">
            <Icon name="clock" size={13} sw={2} />
            <span>{now}</span>
          </div>

          <div className="loc-picker">
            <button className="loc-btn" onClick={openPicker}>
              <Icon name="map" size={14} sw={2} />
              <span>{loc.label}</span>
              {loc.class && <span className="loc-class-badge">C{loc.class}</span>}
              <Icon name="chevDown" size={12} sw={2.5} />
            </button>

            {locOpen && (
              <>
                <div className="loc-backdrop" onClick={() => setLocOpen(false)} />
                <div className="loc-dropdown loc-dropdown--two-col">
                  <div className="loc-countries">
                    {countries.map((country) => {
                      const isActive = country === displayCountry
                      return (
                        <button
                          key={country}
                          ref={isActive && country === loc.country ? activeCountryRef : null}
                          className={'loc-country-btn' + (isActive ? ' loc-country-btn--active' : '')}
                          onMouseEnter={() => setHoveredCountry(country)}
                          onClick={() => {
                            const offices = byCountry[country]
                            if (offices.length === 1) selectLocation(offices[0].id)
                            else setHoveredCountry(country)
                          }}
                        >
                          <span>{country}</span>
                          <span className="loc-country-count">{byCountry[country].length}</span>
                        </button>
                      )
                    })}
                  </div>
                  <div className="loc-cities">
                    <div className="loc-cities-header">{displayCountry}</div>
                    {citiesForCountry.map((l) => (
                      <button
                        key={l.id}
                        className={'loc-option' + (l.id === locId ? ' loc-option--active' : '')}
                        onClick={() => selectLocation(l.id)}
                      >
                        <Icon name="map" size={12} sw={2} />
                        <span>{l.cityLabel}</span>
                        {l.class && <span className="loc-class-tag">Class {l.class}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </div>

      {/* ── Row 2: navigation tab strip ── */}
      <nav className="header-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={'nav-btn' + (section === item.id ? ' nav-btn--active' : '')}
            onClick={() => onSectionChange(item.id)}
          >
            <Icon name={item.icon} size={14} sw={2} />
            {item.label}
            {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}
      </nav>

    </header>
  )
}
