// =============================================================
//  Single source of truth for all portfolio content.
//  Edit this file to update any text shown on the site.
// =============================================================

export const profile = {
  name: 'Alina Maharjan',
  title: 'Advocate',
  subtitle: 'Litigation • Family Law • Human Rights',
  // Short, professional hero statement
  tagline:
    'A dedicated advocate committed to upholding justice — representing clients in civil, family, and human-rights matters with integrity, diligence, and a sharp eye for detail.',
  location: 'Chandragiri-3, Thankot, Kathmandu, Nepal',
  phone: '+977 9860831094',
  phoneRaw: '9779860831094',
  email: 'alinamaharjan46@gmail.com',
  nationality: 'Nepalese',
  // Path is relative to /public. Drop the headshot there as `alina.jpg`.
  photo: '/alina.jpg',
  // Resume file placed in /public (optional). Update or remove the button in Hero if unused.
  resume: '/Alina-Maharjan-CV.pdf',

  // Quick stat band shown under the hero
  stats: [
    { value: '5+', label: 'Years in Legal Practice' },
    { value: 'LL.M.', label: "Master of Laws" },
    { value: '4', label: 'Languages Spoken' },
    { value: 'JCI', label: 'National Vice President' },
  ],
}

export const about = {
  heading: 'About Me',
  lead:
    'Advocate with a Master of Laws (LL.M.) and a strong foundation in litigation, legal research, and client advocacy.',
  paragraphs: [
    'I am a practising Advocate based in Kathmandu, with hands-on experience representing clients across civil and family-law disputes. My work spans the full lifecycle of a case — from the first client consultation and legal research, through drafting pleadings and briefs, to argument and resolution before the courts.',
    'I completed my Bachelor of Laws (B.A.LL.B.) in 2020 and my Master of Laws (LL.M.) in 2024, both from Purbanchal University. Alongside my practice, I am deeply engaged in civic leadership as the National Vice President of JCI Nepal, where I champion youth development, public speaking, and community service.',
    'I believe that effective advocacy is built on three pillars: meticulous preparation, clear communication, and genuine care for the people I represent. Every client deserves to feel heard, understood, and confidently guided through the legal process.',
  ],
}

export const practiceAreas = [
  {
    icon: 'gavel',
    title: 'Litigation & Trial Advocacy',
    description:
      'Representing clients before the courts in civil and family disputes — from case strategy and trial preparation to courtroom advocacy and final argument.',
  },
  {
    icon: 'family',
    title: 'Family Law',
    description:
      'Sensitive, confidential handling of divorce, partition, marriage, custody, and inheritance matters, always with the client’s wellbeing at the centre.',
  },
  {
    icon: 'scroll',
    title: 'Contract Drafting & Negotiation',
    description:
      'Drafting, reviewing, and negotiating agreements with precision and clarity — protecting your interests while keeping terms enforceable and fair.',
  },
  {
    icon: 'search',
    title: 'Legal Research & Writing',
    description:
      'Comprehensive legal research and persuasive drafting of pleadings, motions, briefs, and opinions, grounded in current statute and precedent.',
  },
  {
    icon: 'shield',
    title: 'Human Rights & Advocacy',
    description:
      'Advancing human-rights awareness and access to justice, informed by formal training and field engagement at home and abroad.',
  },
  {
    icon: 'briefcase',
    title: 'Case Management & Counsel',
    description:
      'End-to-end management of matters with proactive client communication, clear timelines, and strategic advice at every stage.',
  },
]

export const experience = [
  {
    role: 'Associate Advocate',
    org: 'Easy Legal Service',
    location: 'Anamnagar, Kathmandu',
    period: 'Jan 2023 – Present',
    current: true,
    points: [
      'Represent clients in civil and family-law proceedings before the courts.',
      'Lead and manage complex litigation from intake through resolution.',
      'Draft pleadings, motions, and briefs with accuracy and full compliance with legal standards.',
      'Conduct comprehensive legal research and deliver strategic, practical advice to clients.',
    ],
  },
  {
    role: 'Legal Assistant',
    org: 'Jansewa Kanuni Paramarsha Kendra',
    location: 'Anamnagar, Kathmandu',
    period: 'Jul 2020 – Sep 2022',
    current: false,
    points: [
      'Assisted senior advocates in preparing for trials and hearings, contributing to successful case outcomes.',
      'Managed client consultations and provided clear, accessible legal guidance.',
      'Prepared detailed legal-research reports and drafted key legal documents.',
    ],
  },
]

export const education = [
  {
    degree: 'Master of Laws — LL.M.',
    institute: 'Chakrabarti Habi Education Academy',
    board: 'Purbanchal University',
    year: '2024',
  },
  {
    degree: 'Bachelor of Laws — B.A.LL.B.',
    institute: 'Chakrabarti Habi Education Academy',
    board: 'Purbanchal University',
    year: '2020',
  },
  {
    degree: 'Higher Secondary (+2)',
    institute: 'Kathmandu Model College, Bagbazar',
    board: 'HSEB',
    year: '2015',
  },
  {
    degree: 'School Leaving Certificate (SLC)',
    institute: 'Bright Future School',
    board: 'Government of Nepal',
    year: '2013',
  },
]

export const skills = [
  'Litigation & Trial Preparation',
  'Legal Research & Writing',
  'Client Representation & Advocacy',
  'Contract Negotiation & Drafting',
  'Case Management',
  'Legal Compliance & Policy',
]

export const strengths = [
  'Strong work ethic and reliability',
  'Effective, persuasive communication',
  'Proven leadership qualities',
  'Sound knowledge of legal terms & policy',
  'Skilled negotiation & client counselling',
  'Collaborative team player',
]

export const courses = [
  'Human Rights Summer School — Bangladesh, 2019',
  'Parliamentary Meeting Procedure Training',
  'Public Speaking Training',
  'Leadership Development Programme',
  'Master of Ceremony Training',
]

export const achievements = [
  {
    year: '2024',
    title: 'National Vice President, JCI Nepal',
    detail:
      'Elected to national leadership, guiding chapters across the country in youth development and civic engagement.',
  },
  {
    year: '2024',
    title: 'Member, Board of Directors — JCI Nepal',
    detail: 'Appointed to the national board, contributing to organisational governance and strategy.',
  },
  {
    year: '2023',
    title: 'Chapter President, JCI Thankot, Chandragiri',
    detail: 'Led the local chapter through a year of community service and member development.',
  },
  {
    year: '—',
    title: 'Certified by Chandragiri Municipality',
    detail: 'Recognised for legal and community service contributions in the municipality.',
  },
]

export const languages = [
  { name: 'Nepali', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Newari', level: 'Fluent' },
  { name: 'Hindi', level: 'Conversational' },
]

export const interests = ['Photography', 'Legal Research', 'Sports', 'Travelling']

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'practice', label: 'Practice Areas' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
