import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import Header           from './Header.jsx'
import Overview         from './Overview.jsx'
import Tours            from './Tours.jsx'
import MyTasks          from './MyTasks.jsx'
import Portfolio        from './Portfolio.jsx'
import Alerts           from './Alerts.jsx'
import Reports          from './Reports.jsx'
import Controls         from './Controls.jsx'
import OfficeProfile    from './OfficeProfile.jsx'
import EvidenceCollection from './EvidenceCollection.jsx'
import SessionBanner    from './SessionBanner.jsx'
import { LOCATIONS, CONTROLS, buildLocationData, PROFILE_DEFAULTS, ROLE_TABS } from './data.js'
import { loadSession, saveSession, clearSession } from './sessionService.js'
import { buildAuditAlerts } from './auditSchedule.js'
import './index.css'

const SAVE_DELAY = 800

export default function App() {
  const [pendingSession] = useState(() => loadSession())
  const [bannerVisible, setBannerVisible] = useState(() => pendingSession !== null)

  const [locId,   setLocIdRaw]   = useState(LOCATIONS[0].id)
  const [section, setSectionRaw] = useState('overview')
  const [baseData, setBaseData]  = useState(() => buildLocationData(LOCATIONS[0].id))

  // ── Office profiles ───────────────────────────────────────────────────────
  const [profiles, setProfiles] = useState({})
  function getProfile(id) { return profiles[id] || PROFILE_DEFAULTS }
  function saveProfile(id, p) { setProfiles(prev => ({ ...prev, [id]: p })) }

  // ── Control evidence ──────────────────────────────────────────────────────
  const [controlEvidence, setControlEvidence] = useState({})
  function getEvidence(id) { return controlEvidence[id] || {} }
  function saveEvidence(id, no, rec) {
    setControlEvidence(prev => {
      const loc = { ...(prev[id] || {}) }
      if (rec === null) delete loc[no]
      else loc[no] = rec
      return { ...prev, [id]: loc }
    })
  }
  function applyEvidence(id, applications) {
    setControlEvidence(prev => {
      const loc = { ...(prev[id] || {}) }
      for (const [no, rec] of applications) loc[no] = rec
      return { ...prev, [id]: loc }
    })
  }

  // ── Role (member / both / manager) ───────────────────────────────────────
  const [role, setRole] = useState('both')

  function handleRoleChange(newRole) {
    setRole(newRole)
    const tabs = ROLE_TABS[newRole] || ROLE_TABS.both
    if (!tabs.includes(section)) setSectionRaw(tabs[0])
  }

  // ── Custom reminders (per location) ──────────────────────────────────────
  const [customTasks, setCustomTasks] = useState({})
  function getCustomTasks(id)         { return customTasks[id] || [] }
  function addCustomTask(id, task)    { setCustomTasks(prev => ({ ...prev, [id]: [...(prev[id] || []), task] })) }
  function dismissCustomTask(id, tid) { setCustomTasks(prev => ({ ...prev, [id]: (prev[id] || []).filter(t => t.id !== tid) })) }

  // ── Tours (per location) ──────────────────────────────────────────────────
  // Shape: { [locId]: { frequency: 'daily'|'weekly'|'monthly', records: [...] } }
  const [tours, setTours] = useState({})
  function getTours(id) { return tours[id] || { frequency: 'weekly', records: [] } }
  function setTourFrequency(id, freq) {
    setTours(prev => ({
      ...prev,
      [id]: { ...getTours(id), frequency: freq },
    }))
  }
  function saveTourRecord(id, record) {
    setTours(prev => {
      const loc = prev[id] || { frequency: 'weekly', records: [] }
      return { ...prev, [id]: { ...loc, records: [record, ...(loc.records || [])] } }
    })
  }

  // ── Alerts (mutable — can be acknowledged) ────────────────────────────────
  const [alerts, setAlerts] = useState(() => [
    ...baseData.alerts,
    ...buildAuditAlerts(LOCATIONS[0].country, LOCATIONS[0].id),
  ])

  const [alertSeverityFilter, setAlertSeverityFilter] = useState('all')
  const [alertSystemFilter,   setAlertSystemFilter]   = useState('all')
  const [alertShowAcked,      setAlertShowAcked]      = useState(false)

  // ── Location change ───────────────────────────────────────────────────────
  function applyLocation(id) {
    const fresh  = buildLocationData(id)
    const loc    = LOCATIONS.find(l => l.id === id) || LOCATIONS[0]
    setBaseData(fresh)
    setAlerts([...fresh.alerts, ...buildAuditAlerts(loc.country, id)])
    setAlertSeverityFilter('all')
    setAlertSystemFilter('all')
    setAlertShowAcked(false)
    setSectionRaw('overview')
  }

  function setLocId(id) {
    setLocIdRaw(id)
    applyLocation(id)
  }

  function setSection(s) { setSectionRaw(s) }

  // ── Session restore ───────────────────────────────────────────────────────
  function handleRestore() {
    if (!pendingSession) return
    const s = pendingSession

    if (s.locId) {
      setLocIdRaw(s.locId)
      const fresh     = buildLocationData(s.locId)
      const loc       = LOCATIONS.find(l => l.id === s.locId) || LOCATIONS[0]
      const auditAl   = buildAuditAlerts(loc.country, s.locId)
      const allAlerts = [...fresh.alerts, ...auditAl]
      setBaseData(fresh)

      if (s.alerts?.acked?.length) {
        const ackedSet = new Set(s.alerts.acked)
        setAlerts(allAlerts.map(a => ackedSet.has(a.id) ? { ...a, ack: true } : a))
      } else {
        setAlerts(allAlerts)
      }
    }

    if (s.alerts) {
      setAlertSeverityFilter(s.alerts.severityFilter || 'all')
      setAlertSystemFilter(s.alerts.systemFilter    || 'all')
      setAlertShowAcked(s.alerts.showAcked          ?? false)
    }
    if (s.section)         setSectionRaw(s.section)
    if (s.role)            setRole(s.role)
    if (s.profiles)        setProfiles(s.profiles)
    if (s.controlEvidence) setControlEvidence(s.controlEvidence)
    if (s.tours)           setTours(s.tours)
    if (s.customTasks)     setCustomTasks(s.customTasks)

    setBannerVisible(false)
    clearSession()
  }

  function handleDiscard() {
    clearSession()
    setBannerVisible(false)
  }

  // ── Auto-save ─────────────────────────────────────────────────────────────
  const saveTimer = useRef(null)

  const scheduleAutoSave = useCallback(() => {
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveSession({
        locId,
        section,
        role,
        alerts: {
          severityFilter: alertSeverityFilter,
          systemFilter:   alertSystemFilter,
          showAcked:      alertShowAcked,
          acked:          alerts.filter(a => a.ack).map(a => a.id),
        },
        profiles,
        controlEvidence,
        tours,
        customTasks,
      })
    }, SAVE_DELAY)
  }, [
    locId, section, role,
    alertSeverityFilter, alertSystemFilter, alertShowAcked, alerts,
    profiles, controlEvidence, tours, customTasks,
  ])

  useEffect(() => {
    if (bannerVisible) return
    scheduleAutoSave()
    return () => clearTimeout(saveTimer.current)
  }, [bannerVisible, scheduleAutoSave])

  // ── Derived ───────────────────────────────────────────────────────────────
  const location = LOCATIONS.find(l => l.id === locId) || LOCATIONS[0]
  const locTours = getTours(locId)

  // Lightweight portfolio summary for manager overview KPIs
  const portfolioSummary = useMemo(() => {
    let atRisk = 0, tourIssues = 0, withData = 0, totalPct = 0
    for (const loc of LOCATIONS) {
      const ev = controlEvidence[loc.id] || {}
      const tr = tours[loc.id] || { frequency: 'weekly', records: [] }
      const evCount = Object.keys(ev).length
      if (evCount > 0) {
        const pct = Math.round(evCount / CONTROLS.length * 100)
        totalPct += pct
        withData++
        if (pct < 50) atRisk++
      }
      const sorted = [...(tr.records || [])].sort((a, b) => new Date(b.conductedAt) - new Date(a.conductedAt))
      const last = sorted[0]
      if (last) {
        const freqDays = { daily: 1, weekly: 7, monthly: 30 }[tr.frequency || 'weekly']
        const daysSince = Math.floor((Date.now() - new Date(last.conductedAt)) / 86400000)
        if (daysSince > freqDays) tourIssues++
      }
    }
    return {
      totalOffices: LOCATIONS.length,
      withData,
      atRisk,
      tourIssues,
      avgPct: withData > 0 ? Math.round(totalPct / withData) : 0,
    }
  }, [controlEvidence, tours])

  const sectionMap = {
    tasks:    <MyTasks
                location={location}
                profile={getProfile(locId)}
                evidence={getEvidence(locId)}
                tours={locTours}
                onSectionChange={setSection}
                role={role}
                customTasks={getCustomTasks(locId)}
                onAddCustomTask={task => addCustomTask(locId, task)}
                onDismissCustomTask={tid => dismissCustomTask(locId, tid)}
              />,
    portfolio:<Portfolio
                profiles={profiles}
                controlEvidence={controlEvidence}
                toursData={tours}
                onLocChange={setLocId}
                role={role}
              />,
    overview: <Overview
                data={{ alerts, report: baseData.report }}
                location={location}
                onSectionChange={setSection}
                tours={locTours}
                evidence={getEvidence(locId)}
                role={role}
                portfolioSummary={portfolioSummary}
                profile={getProfile(locId)}
              />,
    tours:    <Tours
                location={location}
                profile={getProfile(locId)}
                tours={locTours}
                onSaveRecord={rec => saveTourRecord(locId, rec)}
                onSetFrequency={freq => setTourFrequency(locId, freq)}
                onApplyEvidence={apps => applyEvidence(locId, apps)}
                onSectionChange={setSection}
              />,
    alerts:   <Alerts
                alerts={alerts}               setAlerts={setAlerts}
                severityFilter={alertSeverityFilter} setSeverityFilter={setAlertSeverityFilter}
                systemFilter={alertSystemFilter}     setSystemFilter={setAlertSystemFilter}
                showAcked={alertShowAcked}            setShowAcked={setAlertShowAcked}
                location={location}
              />,
    reports:  <Reports
                report={baseData.report}
                checks={baseData.checks}
                location={location}
                profile={getProfile(locId)}
                evidence={getEvidence(locId)}
                tours={locTours}
                alerts={alerts}
                onSectionChange={setSection}
              />,
    controls: <Controls
                location={location}
                profile={getProfile(locId)}
                evidence={getEvidence(locId)}
                onSaveEvidence={(no, rec) => saveEvidence(locId, no, rec)}
                onApplyEvidence={apps => applyEvidence(locId, apps)}
                onSectionChange={setSection}
              />,
    profile:  <OfficeProfile
                location={location}
                profile={getProfile(locId)}
                onSave={p => saveProfile(locId, p)}
              />,
    evidence: <EvidenceCollection
                location={location}
                profile={getProfile(locId)}
                evidence={getEvidence(locId)}
                onApplyEvidence={apps => applyEvidence(locId, apps)}
              />,
  }

  const savedLoc = pendingSession
    ? (LOCATIONS.find(l => l.id === pendingSession.locId) || LOCATIONS[0])
    : null

  return (
    <div className="app-shell">
      {bannerVisible && pendingSession && (
        <SessionBanner
          savedAt={pendingSession.savedAt}
          locLabel={savedLoc?.label || pendingSession.locId}
          section={pendingSession.section}
          onRestore={handleRestore}
          onDiscard={handleDiscard}
        />
      )}
      <Header
        locId={locId}
        onLocChange={setLocId}
        section={section}
        onSectionChange={setSection}
        alerts={alerts}
        role={role}
        onRoleChange={handleRoleChange}
      />
      <main className="app-main">
        {sectionMap[section] || sectionMap.overview}
      </main>
    </div>
  )
}
