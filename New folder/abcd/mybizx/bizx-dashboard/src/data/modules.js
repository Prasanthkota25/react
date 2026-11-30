// SVG icon paths for each module (using inline SVG for crispness)
export const modules = [
  {
    id: 1,
    label: 'Asset Management',
    path: '/asset-management',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
      <path d="M9 2h6M9 22h6"/>
    </svg>`,
    // override with a money-hand icon
    iconType: 'asset'
  },
  {
    id: 2,
    label: 'ELM',
    path: '/elm',
    iconType: 'elm'
  },
  {
    id: 3,
    label: 'Brand Vault',
    path: '/brand-vault',
    iconType: 'brand'
  },
  {
    id: 4,
    label: 'Core HR',
    path: '/core-hr',
    iconType: 'corehr'
  },
  {
    id: 5,
    label: 'Covid Vaccination',
    path: '/covid-vaccination',
    iconType: 'covid'
  },
  {
    id: 6,
    label: 'Expense',
    path: '/expense',
    iconType: 'expense'
  },
  {
    id: 7,
    label: 'Incident Management',
    path: '/incident-management',
    iconType: 'incident'
  },
  {
    id: 8,
    label: 'Infinite Horizons',
    path: '/infinite-horizons',
    iconType: 'infinite'
  },
  {
    id: 9,
    label: 'Information Security',
    path: '/information-security',
    iconType: 'infosec'
  },
  {
    id: 10,
    label: 'Leave',
    path: '/leave',
    iconType: 'leave',
    active: true
  },
  {
    id: 11,
    label: 'MIS',
    path: '/mis',
    iconType: 'mis'
  },
  {
    id: 12,
    label: 'Procurement',
    path: '/procurement',
    iconType: 'procurement'
  },
  {
    id: 13,
    label: 'Project',
    path: '/project',
    iconType: 'project'
  },
  {
    id: 14,
    label: 'Recruitment',
    path: '/recruitment',
    iconType: 'recruitment'
  },
  {
    id: 15,
    label: 'Skill Pack',
    path: '/skill-pack',
    iconType: 'skillpack'
  },
  {
    id: 16,
    label: 'Rootz',
    path: '/rootz',
    iconType: 'rootz'
  },
  {
    id: 17,
    label: 'Timesheet',
    path: '/timesheet',
    iconType: 'timesheet'
  },
  {
    id: 18,
    label: 'Travel',
    path: '/travel',
    iconType: 'travel'
  },
  {
    id: 19,
    label: 'Visa',
    path: '/visa',
    iconType: 'visa'
  },
  {
    id: 20,
    label: 'Service Management',
    path: '/service-management',
    iconType: 'service'
  },
];

export const popularLinks = [
  { id: 1, label: 'Holiday Lists',                  path: '/holiday-lists' },
  { id: 2, label: 'Leave Policy',                   path: '/leave-policy' },
  { id: 3, label: 'Rootz',                          path: '/rootz' },
  { id: 4, label: 'Create RIN (BrassRing)',          path: '/create-rin' },
  { id: 5, label: 'Create RIN(BrassRing - Zyter Employee)', path: '/create-rin-zyter' },
  { id: 6, label: 'Employee Referral Portal',        path: '/referral-portal' },
  { id: 7, label: 'Employee Referral Process',       path: '/referral-process' },
  { id: 8, label: 'Employee Referral Policy',        path: '/referral-policy' },
];
