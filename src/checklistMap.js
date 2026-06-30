// CHECKLIST_MAP — maps every EPAM Onsite Security Assessment Checklist row
// (sections 2.1 / 2.2.x / 2.3.x / 2.4 / Section 3) to dashboard control numbers.
//
// Each section object:  { id, title, rows[] }
// Each row:             { id, topic?, requirement, controls[], evidenceRef? }
//   controls[]  — dashboard control.no values that satisfy / are verified by this row
//   evidenceRef — Section 3 evidence row ids that relate to this row
//
// CHECKLIST_GAPS (bottom of file):
//   noChecklistRow  — dashboard controls not covered by any checklist row
//   noDashboardCtrl — checklist rows not covered by any dashboard control

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.1 — Physical security controls for EPAM Premises
// ─────────────────────────────────────────────────────────────────────────────
const S21 = {
  id: '2.1',
  title: 'Physical security controls for EPAM Premises',
  rows: [
    {
      id: '2.1.R01',
      topic: 'Physical perimeter',
      requirement: 'Closed physical perimeter (doors, walls, barriers)',
      controls: ['1.1'],
    },
    {
      id: '2.1.R02',
      topic: 'Security guards',
      requirement: 'Security guards or person with functions of a Security guard',
      controls: [],
      gap: true,
    },
    {
      id: '2.1.R03',
      topic: 'Access control',
      requirement: 'AACS or other access control (MAC or other type)',
      controls: ['2.1.1', '2.2.1'],
      evidenceRef: ['3.E07'],
    },
    {
      id: '2.1.R04',
      topic: 'Access control',
      requirement: 'Visitor registry on EPAM premises or building level',
      controls: ['2.3.1', '2.3.3'],
      evidenceRef: ['3.E10'],
    },
    {
      id: '2.1.R05',
      topic: 'Access control',
      requirement: 'Emergency exits or Inactive Doors secured and alarmed',
      controls: ['1.4', '2.1.13'],
    },
    {
      id: '2.1.R06',
      topic: 'VSS (CCTV)',
      requirement: 'Entrances to EPAM premises covered by CCTV',
      controls: ['3.9'],
    },
    {
      id: '2.1.R07',
      topic: 'VSS (CCTV)',
      requirement: 'Access to certain Protected Areas covered by CCTV',
      controls: ['1.2', '3.9'],
      evidenceRef: ['3.E27'],
    },
    {
      id: '2.1.R08',
      topic: 'VSS (CCTV)',
      requirement: 'Reception areas covered by CCTV',
      controls: ['3.9', '3.11'],
    },
    {
      id: '2.1.R09',
      topic: 'Fire protection',
      requirement: 'Fire alarm system including smoke/fire detectors installed',
      controls: ['6.1.1'],
    },
    {
      id: '2.1.R10',
      topic: 'Fire protection',
      requirement: 'Firefighting equipment (extinguishers, manual or automatic systems)',
      controls: ['6.1.2'],
      evidenceRef: ['3.E26'],
    },
    {
      id: '2.1.R11',
      topic: 'Fire protection',
      requirement: 'Revision and recharge of fire protection equipment per schedule',
      controls: ['6.1.2'],
      evidenceRef: ['3.E26'],
    },
    {
      id: '2.1.R12',
      topic: 'Fire protection',
      requirement: 'Emergency voice alarm communication systems',
      controls: ['6.2.2'],
    },
    {
      id: '2.1.R13',
      topic: 'HVAC',
      requirement: 'Air conditioning and ventilation system operational',
      controls: ['5.2.1'],
    },
    {
      id: '2.1.R14',
      topic: 'HVAC',
      requirement: 'Heating system operational (where necessary due to weather)',
      controls: ['5.2.2'],
    },
    {
      id: '2.1.R15',
      topic: 'Asset management',
      requirement: 'Asset inventory maintained',
      controls: ['4.1.1'],
      evidenceRef: ['3.E23', '3.E24'],
    },
    {
      id: '2.1.R16',
      topic: 'Asset management',
      requirement: 'Equipment siting and protection (no siting in high-risk areas)',
      controls: ['4.2.1', '4.2.2'],
    },
    {
      id: '2.1.R17',
      topic: 'Asset management',
      requirement: 'Cabling protection (power and data cables physically secured)',
      controls: ['1.6'],
    },
    {
      id: '2.1.R18',
      topic: 'Asset management',
      requirement: 'Registry of equipment and assets taken off-premises',
      controls: ['4.4.2'],
      evidenceRef: ['3.E09'],
    },
    {
      id: '2.1.R19',
      topic: 'Asset management',
      requirement: 'Secure disposal or reuse of equipment (data erased before disposal)',
      controls: ['4.4.1'],
    },
    {
      id: '2.1.R20',
      topic: 'Monitoring',
      requirement: 'Natural surveillance / Office tours conducted with documented report',
      controls: ['5.5.1', '5.5.2'],
      evidenceRef: ['3.E06'],
    },
    {
      id: '2.1.R21',
      topic: 'Maintenance',
      requirement: 'Equipment and systems maintenance — plan and report in place',
      controls: ['5.6.1', '5.6.2'],
      evidenceRef: ['3.E16', '3.E17'],
    },
    {
      id: '2.1.R22',
      topic: 'Audit',
      requirement: 'Internal audit of physical security controls',
      controls: [],
      gap: true,
    },
    {
      id: '2.1.R23',
      topic: 'Training',
      requirement: 'Employee physical security awareness training',
      controls: ['8.1.1'],
    },
    {
      id: '2.1.R24',
      topic: 'Training',
      requirement: 'Security guards physical security training',
      controls: ['6.4'],
      evidenceRef: ['3.E12'],
    },
    {
      id: '2.1.R25',
      topic: 'Training',
      requirement: 'Cleaners and service personnel physical security training',
      controls: ['6.4'],
      evidenceRef: ['3.E13'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.1 — Data center (outsourced or maintained by EPAM)
// ─────────────────────────────────────────────────────────────────────────────
const S221 = {
  id: '2.2.1',
  title: 'Data center (outsourced or maintained by EPAM)',
  rows: [
    { id: '2.2.1.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter', controls: ['1.1', '1.2'] },
    { id: '2.2.1.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.1.R03', topic: 'Physical perimeter', requirement: 'Fire-proof walls/floors/door or fire suppression system', controls: ['1.3'] },
    { id: '2.2.1.R04', topic: 'Power', requirement: 'Two independent electricity power sources', controls: ['5.1.2'] },
    { id: '2.2.1.R05', topic: 'Power', requirement: 'UPS for security or critical communication equipment (≥1 hour)', controls: ['5.1.1', '2.1.8', '3.2'] },
    { id: '2.2.1.R06', topic: 'Access control', requirement: 'Up-to-date and approved access list for the area', controls: ['1.2', '2.3.5'], evidenceRef: ['3.E03', '3.E05'] },
    { id: '2.2.1.R07', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.1.R08', topic: 'Access control', requirement: 'Access log / visitor registry', controls: ['2.1.6', '2.3.1'], evidenceRef: ['3.E10', '3.E11'] },
    { id: '2.2.1.R09', topic: 'VSS (CCTV)', requirement: 'CCTV covering entrances and emergency exits', controls: ['1.2', '3.9'], evidenceRef: ['3.E27'] },
    { id: '2.2.1.R10', topic: 'Security lighting', requirement: 'Security lighting where CCTV requires it', controls: ['3.10'] },
    { id: '2.2.1.R11', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.1.R12', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'], evidenceRef: ['3.E26'] },
    { id: '2.2.1.R13', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.1.R14', topic: 'Fire protection', requirement: 'Meets local fire safety law requirements', controls: ['6.1.3'] },
    { id: '2.2.1.R15', topic: 'Air conditioning', requirement: 'Air conditioning system operational', controls: ['5.2.1'] },
    { id: '2.2.1.R16', topic: 'Air conditioning', requirement: 'Temperature monitoring in place', controls: ['5.4'] },
    { id: '2.2.1.R17', topic: 'Air conditioning', requirement: 'Remote temperature monitoring (EPAM-owned DC only)', controls: ['5.4'] },
    { id: '2.2.1.R18', topic: 'Air conditioning', requirement: 'Temperature logging and/or automated alarms (EPAM-owned DC only)', controls: ['5.4'] },
    { id: '2.2.1.R19', topic: 'Humidity', requirement: 'Humidity monitoring in place', controls: ['5.4'] },
    { id: '2.2.1.R20', topic: 'Humidity', requirement: 'Humidity control equipment (EPAM-owned DC only)', controls: ['5.3', '5.4'] },
    { id: '2.2.1.R21', topic: 'Humidity', requirement: 'Water flood detection (EPAM-owned DC only)', controls: ['5.3'] },
    { id: '2.2.1.R22', topic: 'Asset management', requirement: 'Asset registry maintained', controls: ['4.1.1'], evidenceRef: ['3.E24'] },
    { id: '2.2.1.R23', topic: 'Asset management', requirement: 'Equipment placed in rack shelves (no floor-level siting)', controls: ['4.2.1', '4.2.2'] },
    { id: '2.2.1.R24', topic: 'Asset management', requirement: 'Rack with EPAM equipment is locked (outsourced/shared DC)', controls: ['4.2.2'], evidenceRef: ['3.E24'] },
    { id: '2.2.1.R25', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
    { id: '2.2.1.R26', topic: 'Maintenance', requirement: 'Review of access logs and visitor logs (EPAM-owned DC only)', controls: ['2.1.6', '2.3.4'] },
    { id: '2.2.1.R27', topic: 'Maintenance', requirement: 'Natural surveillance / Visual inspection (EPAM-owned DC only)', controls: ['5.5.1', '5.5.2'] },
    { id: '2.2.1.R28', topic: 'Maintenance', requirement: 'Documented report for each visual inspection', controls: ['5.5.1'] },
    { id: '2.2.1.R29', topic: 'Vendor', requirement: 'Security verification of outsourced DC vendor', controls: ['7.1', '7.5'], evidenceRef: ['3.E05'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.2 — Server rooms (EPAM and Customer servers)
// ─────────────────────────────────────────────────────────────────────────────
const S222 = {
  id: '2.2.2',
  title: 'Server rooms (EPAM and Customer servers)',
  rows: [
    { id: '2.2.2.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter', controls: ['1.1', '1.2'] },
    { id: '2.2.2.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.2.R03', topic: 'Power', requirement: 'UPS for security or critical communication equipment', controls: ['5.1.1', '3.2'] },
    { id: '2.2.2.R04', topic: 'Access control', requirement: 'Approved and up-to-date access list', controls: ['1.2', '8.2.1'], evidenceRef: ['3.E03'] },
    { id: '2.2.2.R05', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.2.R06', topic: 'Access control', requirement: 'Access log / visitor registry', controls: ['2.1.6', '2.3.1'], evidenceRef: ['3.E11'] },
    { id: '2.2.2.R07', topic: 'VSS (CCTV)', requirement: 'CCTV covering entrances and emergency exits', controls: ['1.2', '3.9'], evidenceRef: ['3.E27'] },
    { id: '2.2.2.R08', topic: 'Security lighting', requirement: 'Security lighting where CCTV requires it', controls: ['3.10'] },
    { id: '2.2.2.R09', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.2.R10', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'], evidenceRef: ['3.E26'] },
    { id: '2.2.2.R11', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.2.R12', topic: 'Air conditioning', requirement: 'Air conditioning system operational', controls: ['5.2.1'] },
    { id: '2.2.2.R13', topic: 'Air conditioning', requirement: 'Temperature monitoring in place', controls: ['5.4'] },
    { id: '2.2.2.R14', topic: 'Air conditioning', requirement: 'Remote temperature monitoring', controls: ['5.4'] },
    { id: '2.2.2.R15', topic: 'Air conditioning', requirement: 'Temperature logging and/or automated alarms', controls: ['5.4'] },
    { id: '2.2.2.R16', topic: 'Asset management', requirement: 'Asset registry maintained', controls: ['4.1.1'], evidenceRef: ['3.E24'] },
    { id: '2.2.2.R17', topic: 'Asset management', requirement: 'Equipment placed in rack shelves', controls: ['4.2.1', '4.2.2'] },
    { id: '2.2.2.R18', topic: 'Asset management', requirement: 'Room not used as storage/stock', controls: ['4.2.2'] },
    { id: '2.2.2.R19', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
    { id: '2.2.2.R20', topic: 'Maintenance', requirement: 'Review of access logs and visitor logs', controls: ['2.1.6', '2.3.4'] },
    { id: '2.2.2.R21', topic: 'Maintenance', requirement: 'Natural surveillance / visual inspection', controls: ['5.5.1', '5.5.2'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.3 — Communication rooms (EPAM infrastructure servers)
// ─────────────────────────────────────────────────────────────────────────────
const S223 = {
  id: '2.2.3',
  title: 'Communication rooms (EPAM infrastructure servers)',
  rows: [
    { id: '2.2.3.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter', controls: ['1.1', '1.2'] },
    { id: '2.2.3.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.3.R03', topic: 'Power', requirement: 'UPS for security or critical communication equipment', controls: ['5.1.1', '3.2'] },
    { id: '2.2.3.R04', topic: 'Equipment siting', requirement: 'Room not used as storage/stock', controls: ['4.2.2'] },
    { id: '2.2.3.R05', topic: 'Access control', requirement: 'Approved and up-to-date access list', controls: ['1.2', '8.2.1'], evidenceRef: ['3.E03'] },
    { id: '2.2.3.R06', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.3.R07', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.3.R08', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'], evidenceRef: ['3.E26'] },
    { id: '2.2.3.R09', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.3.R10', topic: 'Air conditioning', requirement: 'Air conditioning (mandatory unless ambient temp below 32°C)', controls: ['5.2.1'] },
    { id: '2.2.3.R11', topic: 'Air conditioning', requirement: 'Temperature monitoring in place', controls: ['5.4'] },
    { id: '2.2.3.R12', topic: 'Asset management', requirement: 'Asset registry maintained', controls: ['4.1.1'] },
    { id: '2.2.3.R13', topic: 'Asset management', requirement: 'Equipment placed in rack shelves', controls: ['4.2.1', '4.2.2'] },
    { id: '2.2.3.R14', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.4 — Physical storage with backup tapes
// ─────────────────────────────────────────────────────────────────────────────
const S224 = {
  id: '2.2.4',
  title: 'Physical storage with backup tapes',
  rows: [
    { id: '2.2.4.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter (e.g. key-locked safe)', controls: ['1.1', '1.2'] },
    { id: '2.2.4.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.4.R03', topic: 'Access control', requirement: 'Approved and up-to-date access list', controls: ['1.2', '8.2.1'] },
    { id: '2.2.4.R04', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.4.R05', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.4.R06', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'] },
    { id: '2.2.4.R07', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.4.R08', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
    { id: '2.2.4.R09', topic: 'Maintenance', requirement: 'Natural surveillance / visual inspection', controls: ['5.5.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.5 — Research & Development laboratory
// ─────────────────────────────────────────────────────────────────────────────
const S225 = {
  id: '2.2.5',
  title: 'Research & Development laboratory',
  rows: [
    { id: '2.2.5.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter', controls: ['1.1', '1.2'] },
    { id: '2.2.5.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.5.R03', topic: 'Access control', requirement: 'Approved and up-to-date access list', controls: ['1.2', '8.2.1'], evidenceRef: ['3.E03'] },
    { id: '2.2.5.R04', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.5.R05', topic: 'Access control', requirement: 'Access log / registry (if AACS)', controls: ['2.1.6'] },
    { id: '2.2.5.R06', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.5.R07', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'] },
    { id: '2.2.5.R08', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.5.R09', topic: 'Asset management', requirement: 'Asset registry maintained', controls: ['4.1.1'] },
    { id: '2.2.5.R10', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.6 — Stock with valuable assets (>$100K USD)
// ─────────────────────────────────────────────────────────────────────────────
const S226 = {
  id: '2.2.6',
  title: 'Stock with valuable assets (total value exceeds $100K USD)',
  rows: [
    { id: '2.2.6.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter', controls: ['1.1', '1.2'] },
    { id: '2.2.6.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.6.R03', topic: 'Access control', requirement: 'Approved and up-to-date access list', controls: ['1.2', '8.2.1'] },
    { id: '2.2.6.R04', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.6.R05', topic: 'VSS (CCTV)', requirement: 'CCTV covering entrances and emergency exits', controls: ['1.2', '3.9'] },
    { id: '2.2.6.R06', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'] },
    { id: '2.2.6.R07', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.6.R08', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.7 — Archive (Accounting and People Management paper docs)
// ─────────────────────────────────────────────────────────────────────────────
const S227 = {
  id: '2.2.7',
  title: 'Archive with paper documentation (Accounting and People Management)',
  rows: [
    { id: '2.2.7.R01', topic: 'Physical perimeter', requirement: 'Closed physical perimeter when personnel are absent', controls: ['1.1', '1.2'] },
    { id: '2.2.7.R02', topic: 'Physical perimeter', requirement: 'Door auto-closing mechanism', controls: ['1.2'] },
    { id: '2.2.7.R03', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2', '2.2.1'] },
    { id: '2.2.7.R04', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.7.R05', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'] },
    { id: '2.2.7.R06', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.8 — Freestanding racks/boxes with communication or security equipment
// ─────────────────────────────────────────────────────────────────────────────
const S228 = {
  id: '2.2.8',
  title: 'Freestanding racks/boxes with communication or security equipment',
  rows: [
    { id: '2.2.8.R01', topic: 'Physical perimeter', requirement: 'Rack/box is closed and locked', controls: ['1.1', '1.2'] },
    { id: '2.2.8.R02', topic: 'Power', requirement: 'UPS for security or critical communication equipment', controls: ['5.1.1'] },
    { id: '2.2.8.R03', topic: 'Access control', requirement: 'Approved and up-to-date access list', controls: ['1.2', '8.2.1'] },
    { id: '2.2.8.R04', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['1.2'] },
    { id: '2.2.8.R05', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment in the room', controls: ['6.1.2'] },
    { id: '2.2.8.R06', topic: 'Asset management', requirement: 'Asset registry maintained', controls: ['4.1.1'], evidenceRef: ['3.E24'] },
    { id: '2.2.8.R07', topic: 'Asset management', requirement: 'Rack with equipment is locked', controls: ['4.2.2'] },
    { id: '2.2.8.R08', topic: 'Maintenance', requirement: 'Access list review at least annually', controls: ['2.1.3', '8.2.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.2.9 — Diesel generator (EPAM-owned Data Center/Delivery Center only)
// ─────────────────────────────────────────────────────────────────────────────
const S229 = {
  id: '2.2.9',
  title: 'Diesel generator for EPAM Data Center or Delivery Center (EPAM-owned only)',
  rows: [
    { id: '2.2.9.R01', topic: 'Physical perimeter', requirement: 'Generator area has closed physical perimeter', controls: ['1.1'] },
    { id: '2.2.9.R02', topic: 'Access control', requirement: 'MAC or AACS access control in place', controls: ['5.1.3'] },
    { id: '2.2.9.R03', topic: 'Fire protection', requirement: 'Fire alarm system including smoke detectors', controls: ['6.1.1'] },
    { id: '2.2.9.R04', topic: 'Fire protection', requirement: 'Firefighting equipment', controls: ['6.1.2'] },
    { id: '2.2.9.R05', topic: 'Fire protection', requirement: 'Revision/recharge of fire protection equipment', controls: ['6.1.2'] },
    { id: '2.2.9.R06', topic: 'Maintenance', requirement: 'Natural surveillance / visual inspection performed', controls: ['5.1.3', '5.5.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.3.1 — AACS (Automated Access Control System)
// ─────────────────────────────────────────────────────────────────────────────
const S231 = {
  id: '2.3.1',
  title: 'Automated Access Control System (AACS)',
  rows: [
    {
      id: '2.3.1.R01',
      requirement: 'Access performed using individually issued credentials; no shared cards or codes',
      controls: ['2.1.1'],
    },
    {
      id: '2.3.1.R02',
      requirement: 'Master cards available, sealed, and protected from unauthorized use',
      controls: ['2.1.2'],
      evidenceRef: ['3.E02'],
    },
    {
      id: '2.3.1.R03',
      requirement: 'AACS admin list maintained, approved by management, reviewed at least annually',
      controls: ['2.1.3'],
      evidenceRef: ['3.E04', '3.E19'],
    },
    {
      id: '2.3.1.R04',
      requirement: 'AACS admins have individual user IDs and passwords (no shared accounts)',
      controls: ['2.1.4'],
    },
    {
      id: '2.3.1.R05',
      requirement: 'AACS configuration changes performed only by authorized administrators',
      controls: ['2.1.5'],
    },
    {
      id: '2.3.1.R06',
      requirement: 'AACS logs all admin actions, card events, entry/exit attempts, and alerts',
      controls: ['2.1.6'],
      evidenceRef: ['3.E20', '3.E22'],
    },
    {
      id: '2.3.1.R07',
      requirement: 'AACS logs stored for minimum 6 months',
      controls: ['2.1.7'],
    },
    {
      id: '2.3.1.R08',
      requirement: 'AACS critical elements (controllers, readers) connected to backup power (UPS/generator) for at least 1 hour',
      controls: ['2.1.8'],
    },
    {
      id: '2.3.1.R09',
      requirement: 'AACS time synchronized with a trustworthy time source (NTP)',
      controls: ['2.1.9'],
    },
    {
      id: '2.3.1.R10',
      requirement: 'AACS server placed in a protected area (data center, server room, or comms room)',
      controls: ['2.1.10'],
    },
    {
      id: '2.3.1.R11',
      requirement: 'AACS database and log data backed up regularly',
      controls: ['2.1.11'],
    },
    {
      id: '2.3.1.R12',
      requirement: 'AACS-controlled doors equipped with door auto-closing mechanism',
      controls: ['1.2'],
    },
    {
      id: '2.3.1.R13',
      requirement: 'All emergency/inactive doors alarmed through AACS or other controls',
      controls: ['1.4'],
    },
    {
      id: '2.3.1.R14',
      requirement: 'Separate logical or physical network for AACS (segregated from corporate LAN)',
      controls: ['2.1.12'],
    },
    {
      id: '2.3.1.R15',
      requirement: 'All AACS-secured doors have a manual local override for emergency exit',
      controls: ['2.1.13'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.3.2 — MAC (Mechanical Access Controls / Physical Keys)
// ─────────────────────────────────────────────────────────────────────────────
const S232 = {
  id: '2.3.2',
  title: 'Mechanical Access Controls (Physical Keys)',
  rows: [
    {
      id: '2.3.2.R01',
      requirement: 'Authorized key users list reviewed annually by management',
      controls: ['2.2.1'],
      evidenceRef: ['3.E07'],
    },
    {
      id: '2.3.2.R02',
      requirement: 'Key register used for every key issue and return (sign-in/sign-out)',
      controls: ['2.2.2'],
      evidenceRef: ['3.E08'],
    },
    {
      id: '2.3.2.R03',
      requirement: 'Key registry retained for at least 1 year',
      controls: ['2.2.3'],
      evidenceRef: ['3.E08'],
    },
    {
      id: '2.3.2.R04',
      requirement: 'Mechanical keys stored in locked box or cabinet when not in use',
      controls: ['2.2.4'],
    },
    {
      id: '2.3.2.R05',
      requirement: 'Every key has room/lock number identifier',
      controls: ['2.2.5'],
    },
    {
      id: '2.3.2.R06',
      requirement: 'Emergency keys available and protected from unauthorized use',
      controls: ['2.2.6'],
      evidenceRef: ['3.E02'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.3.3 — IDS (Intrusion Detection System) — when installed
// NOTE: Both rows are INVERSE GAPS — no dedicated dashboard controls cover IDS.
// ─────────────────────────────────────────────────────────────────────────────
const S233 = {
  id: '2.3.3',
  title: 'Intrusion Detection System (IDS) and Sensors (when installed)',
  rows: [
    {
      id: '2.3.3.R01',
      requirement: 'IDS administrative functions accessible to authorized personnel only',
      controls: [],
      inverseGap: true,
    },
    {
      id: '2.3.3.R02',
      requirement: 'IDS informs security guards and/or local security coordinator of suspicious activity',
      controls: [],
      inverseGap: true,
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.3.4 — VSS (CCTV / Video Surveillance System)
// ─────────────────────────────────────────────────────────────────────────────
const S234 = {
  id: '2.3.4',
  title: 'VSS (CCTV) — Video Surveillance System',
  rows: [
    {
      id: '2.3.4.R01',
      requirement: 'VSS/CCTV admin list maintained, approved by management, reviewed at least annually',
      controls: ['3.1'],
      evidenceRef: ['3.E04', '3.E21'],
    },
    {
      id: '2.3.4.R02',
      requirement: 'VSS recording equipment and cameras connected to backup power (UPS/generator)',
      controls: ['3.2'],
    },
    {
      id: '2.3.4.R03',
      requirement: 'VSS recording equipment placed in a secure area (protected room or locked cabinet)',
      controls: ['3.3'],
    },
    {
      id: '2.3.4.R04',
      requirement: 'Recorded video has accurate time stamps',
      controls: ['3.4'],
      evidenceRef: ['3.E22'],
    },
    {
      id: '2.3.4.R05',
      requirement: 'VSS time synchronized with a trustworthy time source (NTP)',
      controls: ['3.5'],
    },
    {
      id: '2.3.4.R06',
      requirement: 'Clearly visible CCTV warning signs posted at all monitored areas',
      controls: ['3.6'],
    },
    {
      id: '2.3.4.R07',
      requirement: 'VSS network logically or physically segregated from EPAM corporate LAN',
      controls: ['3.7'],
    },
    {
      id: '2.3.4.R08',
      requirement: 'VSS admins have individual user IDs and passwords (no shared accounts)',
      controls: ['3.8'],
    },
    {
      id: '2.3.4.R09',
      requirement: 'Cameras positioned to capture individuals entering/exiting the monitored area',
      controls: ['3.9'],
    },
    {
      id: '2.3.4.R10',
      requirement: 'Sufficient lighting in place for cameras that do not have night vision capability',
      controls: ['3.10'],
    },
    {
      id: '2.3.4.R11',
      requirement: 'CCTV monitors not visible to unauthorized staff or visitors',
      controls: ['3.11'],
    },
    {
      id: '2.3.4.R12',
      requirement: 'Access to CCTV recording and viewing system strictly controlled',
      controls: ['3.12'],
    },
    {
      id: '2.3.4.R13',
      requirement: 'VSS records retained for minimum 30 days (if permitted by local law)',
      controls: ['3.13'],
    },
    {
      id: '2.3.4.R14',
      requirement: 'Access to VSS records granted only per EPAM Physical Security Policy',
      controls: ['3.14'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.3.5 — Fire Protection Controls
// ─────────────────────────────────────────────────────────────────────────────
const S235 = {
  id: '2.3.5',
  title: 'Fire Protection Controls',
  rows: [
    {
      id: '2.3.5.R01',
      requirement: 'Fire protection controls designed and implemented per local law requirements',
      controls: ['6.1.3'],
    },
    {
      id: '2.3.5.R02',
      requirement: 'Fire extinguishers and manual/automatic suppression systems inspected per manufacturer schedule and local law',
      controls: ['6.1.2'],
      evidenceRef: ['3.E26'],
    },
    {
      id: '2.3.5.R03',
      requirement: 'Inspection and charge status label attached to each fire extinguisher',
      controls: ['6.1.2'],
    },
    {
      id: '2.3.5.R04',
      requirement: 'Evacuation routes must be kept clear and unobstructed at all times',
      controls: ['6.2.1'],
    },
    {
      id: '2.3.5.R05',
      requirement: 'Evacuation paths marked with specialized emergency exit signs',
      controls: ['6.2.1'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.3.6 — Climate Control
// ─────────────────────────────────────────────────────────────────────────────
const S236 = {
  id: '2.3.6',
  title: 'Climate Control',
  rows: [
    {
      id: '2.3.6.R01',
      requirement: 'Periodic maintenance of AC/ventilation and heating systems per manufacturer schedule',
      controls: ['5.6.1', '5.6.2'],
      evidenceRef: ['3.E16', '3.E17', '3.E18'],
    },
    {
      id: '2.3.6.R02',
      requirement: 'Climate control systems designed to limit damage from water pipe ruptures',
      controls: ['5.3'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2.4 — Physical security controls for IT assets
// ─────────────────────────────────────────────────────────────────────────────
const S24 = {
  id: '2.4',
  title: 'Physical security controls for IT assets',
  rows: [
    {
      id: '2.4.R01',
      topic: 'IT Asset inventory',
      requirement: 'Asset inventory maintained with Asset ID, owner, and location',
      controls: ['4.1.1'],
      evidenceRef: ['3.E23', '3.E24'],
    },
    {
      id: '2.4.R02',
      topic: 'Cabling protection',
      requirement: 'Infrastructure power cables physically protected',
      controls: ['1.6'],
    },
    {
      id: '2.4.R03',
      topic: 'Cabling protection',
      requirement: 'Critical cables labelled on both ends',
      controls: ['1.6'],
    },
    {
      id: '2.4.R04',
      topic: 'Shared printers',
      requirement: 'Every print zone supplemented by a shredder or shred bins',
      controls: ['4.3.3'],
    },
    {
      id: '2.4.R05',
      topic: 'Assets transferred to third party',
      requirement: 'Data erased or storage physically removed before off-premises asset transfer',
      controls: ['4.4.1'],
    },
    {
      id: '2.4.R06',
      topic: 'Assets transferred to third party',
      requirement: 'Each transferred asset individually registered and tracked',
      controls: ['4.4.2'],
      evidenceRef: ['3.E09'],
    },
    {
      id: '2.4.R07',
      topic: 'Secure disposal',
      requirement: 'Sensitive data securely erased from equipment before disposal or reuse',
      controls: ['4.4.1'],
    },
    {
      id: '2.4.R08',
      topic: 'Wi-Fi passwords',
      requirement: 'Wi-Fi passwords not posted visibly in the office',
      controls: ['4.3.2'],
      gap: true,
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 3 — Evidence table (required evidence to confirm controls)
// ─────────────────────────────────────────────────────────────────────────────
const S3 = {
  id: '3',
  title: 'Required Evidence to Confirm Physical Security Controls',
  rows: [
    { id: '3.E01', requirement: 'Office map / Floor map with protected areas marked', controls: ['1.1', '1.2'] },
    { id: '3.E02', requirement: 'Master card/key handling procedure or instruction', controls: ['2.1.2', '2.2.6'] },
    { id: '3.E03', requirement: 'Approved access list for all protected areas', controls: ['1.2', '8.2.1'] },
    { id: '3.E03a', requirement: 'Comparison of AACS provisioned access vs approved access list', controls: ['8.2.1', '2.1.3'] },
    { id: '3.E04', requirement: 'Approved access list for security systems (VSS, AACS)', controls: ['3.1', '3.14', '2.1.3'] },
    { id: '3.E05', requirement: 'External data center authorized access list and comparison with EPAM list', controls: ['7.5', '1.2'] },
    { id: '3.E06', requirement: 'Physical security incidents registry for previous 12 months', controls: ['5.5.1'] },
    { id: '3.E07', requirement: 'Authorized mechanical key users list', controls: ['2.2.1'] },
    { id: '3.E08', requirement: 'Mechanical key registry (key provisioning and return records)', controls: ['2.2.2', '2.2.3'] },
    { id: '3.E09', requirement: 'Property Removal Registry (assets taken off-site)', controls: ['4.4.2'] },
    { id: '3.E10', requirement: 'Visitor registry on EPAM premises or building level', controls: ['2.3.1', '2.3.3'] },
    { id: '3.E11', requirement: 'Visitor registries for data center and server rooms specifically', controls: ['2.3.1', '2.3.3', '2.3.5'] },
    { id: '3.E12', requirement: 'Training evidence for security guards', controls: ['6.4'] },
    { id: '3.E13', requirement: 'Training evidence for cleaners and facility management staff', controls: ['6.4'] },
    {
      id: '3.E14',
      requirement: 'Verification of backup media (label and secure storage check)',
      controls: ['4.1.1'],
      profileCondition: "protectedAreas.includes('backupTapes')",
      note: 'Required when Backup Tape Storage area is enabled in Setup',
    },
    { id: '3.E15', requirement: 'Secure backup tape disposal registry', controls: ['4.4.1'] },
    { id: '3.E16', requirement: 'Maintenance plan covering AACS, MAC, VSS, IDS, fire, AC, power, UPS', controls: ['5.6.1'] },
    { id: '3.E17', requirement: 'Maintenance report for all performed maintenance activities', controls: ['5.6.2'] },
    { id: '3.E18', requirement: 'Maintenance contracts for third-party services', controls: ['7.2', '7.4'] },
    { id: '3.E19', requirement: 'AACS list of system administrators (screenshot)', controls: ['2.1.3'] },
    { id: '3.E20', requirement: 'Recent AACS alerts/warnings from log (access denial attempt test)', controls: ['2.1.6'] },
    { id: '3.E21', requirement: 'VSS (CCTV) list of system administrators (screenshot)', controls: ['3.1'] },
    { id: '3.E22', requirement: 'Screenshot or photo of CCTV footage during non-authorized access test', controls: ['3.4', '3.9'] },
    { id: '3.E23', requirement: 'Equipment labeling — labels from PC/laptop assets', controls: ['4.1.1'] },
    { id: '3.E24', requirement: 'Equipment labeling — labels from servers, network equipment, and UPS', controls: ['4.1.1', '4.2.2'] },
    { id: '3.E25', requirement: 'Clear Desk Tour report (conducted quarterly/half-yearly/annually by class)', controls: ['4.3.1', '4.3.2'] },
    { id: '3.E26', requirement: 'Fire extinguisher and recharge/inspection status documentation', controls: ['6.1.2'] },
    { id: '3.E27', requirement: 'Photos of all protected areas (data center, server rooms, comms rooms)', controls: ['1.2', '5.5.1'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// All sections as an ordered array
// ─────────────────────────────────────────────────────────────────────────────
export const CHECKLIST_SECTIONS = [
  S21,
  S221, S222, S223, S224, S225, S226, S227, S228, S229,
  S231, S232, S233,
  S234, S235, S236,
  S24,
  S3,
]

// ─────────────────────────────────────────────────────────────────────────────
// GAPS ANALYSIS
// ─────────────────────────────────────────────────────────────────────────────

// Dashboard controls with NO corresponding checklist row
export const CHECKLIST_GAPS = {
  noChecklistRow: [
    { no: '4.1.2', desc: 'Facility-related physical security risks identified and assessed',  domain: 'assets' },
    { no: '5.6.3', desc: 'Local Security Coordinator informed of maintenance issues quarterly', domain: 'infrastructure' },
    { no: '6.2.3', desc: 'Fire/evacuation drills conducted per schedule',                     domain: 'hse' },
    { no: '6.3',   desc: 'Environmental/sustainability compliance checks',                    domain: 'hse' },
    { no: '6.5',   desc: 'Routine facility safety inspections conducted',                     domain: 'hse' },
    { no: '7.3',   desc: 'NDA / confidentiality clause in vendor contracts',                  domain: 'vendor' },
    { no: '8.2.2', desc: 'AACS and CCTV admin access updated when staff change role/leave',   domain: 'governance' },
    { no: '8.2.3', desc: 'Physical keys and access tokens returned during offboarding',       domain: 'governance' },
    { no: '8.3.1', desc: 'Business Continuity / Disaster Recovery plan covering physical security', domain: 'governance' },
    { no: '8.3.2', desc: 'BCP/DR testing performed and results documented',                   domain: 'governance' },
  ],

  // Checklist rows with NO corresponding dashboard control (inverse gaps)
  noDashboardCtrl: [
    {
      id: '2.1.R02',
      section: '2.1',
      requirement: 'Security guards or person with functions of a Security guard',
      note: 'No dedicated dashboard control for guard staffing or guard contract management',
    },
    {
      id: '2.1.R22',
      section: '2.1',
      requirement: 'Internal audit of physical security controls',
      note: 'Internal audit process not modelled as a standalone dashboard control',
    },
    {
      id: '2.3.3.R01',
      section: '2.3.3',
      requirement: 'IDS admin functions accessible to authorized personnel only',
      note: 'Dashboard has no IDS domain; intrusion detection is out of scope for current 8-domain model',
    },
    {
      id: '2.3.3.R02',
      section: '2.3.3',
      requirement: 'IDS informs guards/LSC of suspicious activity',
      note: 'Dashboard has no IDS domain',
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// Lookup helpers
// ─────────────────────────────────────────────────────────────────────────────

// Returns all checklist rows that reference a given control number
export function checklistRowsForControl(controlNo) {
  const rows = []
  for (const section of CHECKLIST_SECTIONS) {
    for (const row of section.rows) {
      if (row.controls.includes(controlNo)) {
        rows.push({ section: section.id, sectionTitle: section.title, ...row })
      }
    }
  }
  return rows
}

// Returns all dashboard control numbers that map to a given checklist section
export function controlsForSection(sectionId) {
  const section = CHECKLIST_SECTIONS.find((s) => s.id === sectionId)
  if (!section) return []
  const set = new Set()
  for (const row of section.rows) {
    for (const c of row.controls) set.add(c)
  }
  return [...set].sort()
}

// Returns true if a control number has at least one checklist row
export function hasChecklistCoverage(controlNo) {
  return !CHECKLIST_GAPS.noChecklistRow.some((g) => g.no === controlNo)
}
