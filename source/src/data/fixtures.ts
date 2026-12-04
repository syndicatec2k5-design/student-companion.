/**
 * Curated content for Student Companion.
 *
 * Everything here is static on purpose: it is the single place later
 * milestones swap for live data (CMS, database or feeds). Links point to
 * official public pages; nothing here implies affiliation with any
 * institution.
 */
import type { University } from './universities'

/* -------------------------------------------------------------------------- */
/* Study hub                                                                  */
/* -------------------------------------------------------------------------- */

export type ResourceCategory =
  | 'Funding'
  | 'Learning'
  | 'Research'
  | 'Wellbeing'
  | 'Admissions'

export type Resource = {
  id: string
  title: string
  description: string
  url: string
  category: ResourceCategory
  source: string
  tags?: string[]
}

export const nationalResources: Resource[] = [
  {
    id: 'nsfas',
    title: 'NSFAS — National Student Financial Aid Scheme',
    description:
      'Apply for government funding, check eligibility, and read allowance and appeal guidelines.',
    url: 'https://www.nsfas.org.za',
    category: 'Funding',
    source: 'nsfas.org.za',
    tags: ['bursary', 'allowances', 'appeals'],
  },
  {
    id: 'mynsfas',
    title: 'myNSFAS student portal',
    description:
      'Log in to track your application status, upload documents and submit appeals.',
    url: 'https://my.nsfas.org.za',
    category: 'Funding',
    source: 'my.nsfas.org.za',
    tags: ['status', 'portal'],
  },
  {
    id: 'funza',
    title: 'Funza Lushaka Bursary (teaching)',
    description:
      'A full-cost bursary for students studying towards a teaching qualification in priority subjects.',
    url: 'https://www.funzalushaka.doe.gov.za',
    category: 'Funding',
    source: 'funzalushaka.doe.gov.za',
    tags: ['education', 'teaching'],
  },
  {
    id: 'isfap',
    title: 'ISFAP — Ikusasa Student Financial Aid Programme',
    description:
      'Funding and wraparound support for "missing middle" students in high-demand fields.',
    url: 'https://www.isfap.co.za',
    category: 'Funding',
    source: 'isfap.co.za',
    tags: ['missing middle', 'bursary'],
  },
  {
    id: 'nrf',
    title: 'NRF postgraduate scholarships',
    description:
      'National Research Foundation funding calls for honours, master’s and doctoral students.',
    url: 'https://www.nrf.ac.za',
    category: 'Research',
    source: 'nrf.ac.za',
    tags: ['postgraduate', 'scholarship'],
  },
  {
    id: 'zabursaries',
    title: 'Bursary listings by field of study',
    description:
      'An independent directory of corporate and government bursaries, sorted by field and closing date.',
    url: 'https://www.zabursaries.co.za',
    category: 'Funding',
    source: 'zabursaries.co.za',
    tags: ['directory', 'corporate'],
  },
  {
    id: 'scielo',
    title: 'SciELO South Africa',
    description:
      'Free, open-access South African journals across science, humanities and health.',
    url: 'https://www.scielo.org.za',
    category: 'Research',
    source: 'scielo.org.za',
    tags: ['journals', 'open access'],
  },
  {
    id: 'scholar',
    title: 'Google Scholar',
    description:
      'Search scholarly articles and theses; link it to your university library for full-text access.',
    url: 'https://scholar.google.com',
    category: 'Research',
    source: 'scholar.google.com',
    tags: ['search', 'citations'],
  },
  {
    id: 'cao',
    title: 'Central Applications Office (KZN)',
    description:
      'One application for several KwaZulu-Natal universities and universities of technology.',
    url: 'https://www.cao.ac.za',
    category: 'Admissions',
    source: 'cao.ac.za',
    tags: ['applications'],
  },
  {
    id: 'dhet',
    title: 'Department of Higher Education and Training',
    description:
      'Policy updates, institution lists and official notices for the post-school sector.',
    url: 'https://www.dhet.gov.za',
    category: 'Admissions',
    source: 'dhet.gov.za',
    tags: ['policy', 'government'],
  },
  {
    id: 'higherhealth',
    title: 'Higher Health — student wellness',
    description:
      'Mental health, GBV and health support for students. 24-hour helpline: 0800 36 36 36.',
    url: 'https://higherhealth.ac.za',
    category: 'Wellbeing',
    source: 'higherhealth.ac.za',
    tags: ['mental health', 'helpline'],
  },
  {
    id: 'sadag',
    title: 'SADAG — mental health support',
    description:
      'Free counselling referrals and crisis support. Suicide crisis line: 0800 567 567.',
    url: 'https://www.sadag.org',
    category: 'Wellbeing',
    source: 'sadag.org',
    tags: ['counselling', 'crisis'],
  },
  {
    id: 'khan',
    title: 'Khan Academy',
    description:
      'Free video lessons and practice for first-year maths, statistics, physics and economics.',
    url: 'https://www.khanacademy.org',
    category: 'Learning',
    source: 'khanacademy.org',
    tags: ['maths', 'practice'],
  },
  {
    id: 'mitocw',
    title: 'MIT OpenCourseWare',
    description:
      'Lecture notes, problem sets and exams from thousands of courses — useful for revision.',
    url: 'https://ocw.mit.edu',
    category: 'Learning',
    source: 'ocw.mit.edu',
    tags: ['lecture notes', 'past exams'],
  },
]

/** Resources generated for the selected university. */
export function universityResources(u: University): Resource[] {
  const domain = new URL(u.website).hostname.replace(/^www\./, '')
  const search = (q: string) =>
    `https://www.google.com/search?q=${encodeURIComponent(`site:${domain} ${q}`)}`
  return [
    {
      id: `${u.id}-lms`,
      title: `${u.lms} — ${u.short} learning platform`,
      description: `Course pages, lecture slides, assignments and announcements for ${u.short} modules.`,
      url: u.website,
      category: 'Learning',
      source: domain,
      tags: ['LMS', 'courses'],
    },
    {
      id: `${u.id}-library`,
      title: `${u.short} library catalogue`,
      description:
        'Search books, e-journals and databases, book study rooms and check loan dates.',
      url: u.library,
      category: 'Research',
      source: new URL(u.library).hostname.replace(/^www\./, ''),
      tags: ['catalogue', 'e-resources'],
    },
    {
      id: `${u.id}-papers`,
      title: `${u.short} past examination papers`,
      description:
        'Most libraries host past papers behind your student login. This search finds the right page.',
      url: search('past exam papers'),
      category: 'Learning',
      source: domain,
      tags: ['past papers', 'revision'],
    },
    {
      id: `${u.id}-aid`,
      title: `${u.short} financial aid office`,
      description:
        'Institutional bursaries, merit awards, fee payment plans and NSFAS queries handled on campus.',
      url: search('financial aid bursaries'),
      category: 'Funding',
      source: domain,
      tags: ['bursary', 'fees'],
    },
    {
      id: `${u.id}-calendar`,
      title: `${u.short} academic calendar`,
      description:
        'Term dates, exam periods, registration deadlines and public holidays for the year.',
      url: search('academic calendar'),
      category: 'Admissions',
      source: domain,
      tags: ['dates', 'deadlines'],
    },
  ]
}

/* -------------------------------------------------------------------------- */
/* News                                                                       */
/* -------------------------------------------------------------------------- */

export type NewsTopic = 'Funding' | 'Universities' | 'Policy' | 'Student life'

export type NewsItem = {
  id: string
  title: string
  source: string
  url: string
  topic: NewsTopic
  /** ISO date string; absent for evergreen guides */
  published?: string
  summary?: string
}

/** Shown when live headlines can't be reached. Evergreen guides to official sources. */
export const fallbackNews: NewsItem[] = [
  {
    id: 'g-nsfas-status',
    title: 'How to check your NSFAS application status and what each stage means',
    source: 'NSFAS',
    url: 'https://www.nsfas.org.za',
    topic: 'Funding',
    summary:
      'Log in to myNSFAS to follow your application from “submitted” through “funding eligible”. Keep your contact details current so you don’t miss requests for documents.',
  },
  {
    id: 'g-appeals',
    title: 'Funding declined? The NSFAS appeal process explained',
    source: 'NSFAS',
    url: 'https://my.nsfas.org.za',
    topic: 'Funding',
    summary:
      'Appeals are submitted through the portal within the published window, with supporting documents. Check the official guidelines for current dates.',
  },
  {
    id: 'g-usaf',
    title: 'Universities South Africa: sector statements and updates',
    source: 'USAf',
    url: 'https://usaf.ac.za',
    topic: 'Universities',
    summary:
      'The umbrella body for public universities publishes statements on registration, funding and sector-wide developments.',
  },
  {
    id: 'g-dhet',
    title: 'Official notices from the Department of Higher Education and Training',
    source: 'DHET',
    url: 'https://www.dhet.gov.za',
    topic: 'Policy',
    summary:
      'Media statements, gazetted policy and the annual list of registered institutions.',
  },
  {
    id: 'g-higherhealth',
    title: 'Exam season stress: where to find free support on and off campus',
    source: 'Higher Health',
    url: 'https://higherhealth.ac.za',
    topic: 'Student life',
    summary:
      'Every public campus has student wellness services. Higher Health’s 24-hour line is 0800 36 36 36.',
  },
  {
    id: 'g-nrf',
    title: 'Planning postgrad study? NRF funding calls open well before the year starts',
    source: 'NRF',
    url: 'https://www.nrf.ac.za',
    topic: 'Funding',
    summary:
      'Check the NRF calls page early — applications usually route through your university’s postgraduate office.',
  },
]

export const newsSources = [
  { name: 'NSFAS media', url: 'https://www.nsfas.org.za' },
  { name: 'DHET statements', url: 'https://www.dhet.gov.za' },
  { name: 'Universities South Africa', url: 'https://usaf.ac.za' },
  { name: 'Higher Health', url: 'https://higherhealth.ac.za' },
  { name: 'SA government news', url: 'https://www.sanews.gov.za' },
]

/* -------------------------------------------------------------------------- */
/* Student opportunities & events (sample)                                    */
/* -------------------------------------------------------------------------- */

export type StudentEvent = {
  id: string
  title: string
  kind: 'Careers' | 'Funding' | 'Social' | 'Wellness' | 'Sport'
  /** days from today */
  inDays: number
  time: string
  venue: string
}

export const sampleEvents: StudentEvent[] = [
  {
    id: 'e1',
    title: 'Bursary application workshop',
    kind: 'Funding',
    inDays: 2,
    time: '13:00',
    venue: 'Student centre',
  },
  {
    id: 'e2',
    title: 'Graduate recruitment & careers fair',
    kind: 'Careers',
    inDays: 5,
    time: '10:00',
    venue: 'Main hall',
  },
  {
    id: 'e3',
    title: 'Exam-prep study jam (silent floor open late)',
    kind: 'Wellness',
    inDays: 1,
    time: '18:00',
    venue: 'Main library',
  },
  {
    id: 'e4',
    title: 'Inter-res five-a-side tournament',
    kind: 'Sport',
    inDays: 6,
    time: '15:30',
    venue: 'Sports fields',
  },
  {
    id: 'e5',
    title: 'Open mic & food market',
    kind: 'Social',
    inDays: 3,
    time: '17:00',
    venue: 'Student plaza',
  },
  {
    id: 'e6',
    title: 'CV clinic with career services',
    kind: 'Careers',
    inDays: 8,
    time: '11:00',
    venue: 'Career centre',
  },
]

/* -------------------------------------------------------------------------- */
/* CampusAI demo                                                              */
/* -------------------------------------------------------------------------- */

export const assistantSuggestions = [
  'How do I check my NSFAS status?',
  'Where can I find past exam papers?',
  'Find a quiet place to study near campus',
  'I’m feeling stressed about exams',
  'What bursaries can I apply for?',
  'How do I get around campus?',
]

type Reply = { match: RegExp; answer: (u?: University) => string }

const replies: Reply[] = [
  {
    match: /nsfas|status|allowance|appeal/i,
    answer: () =>
      'To check your NSFAS status, log in at my.nsfas.org.za with your ID number and password, then open “Track funding progress”. If funding was declined you can appeal through the same portal during the appeal window. The Study hub has direct links to both.',
  },
  {
    match: /past (exam )?papers?|exam papers?|revision|revise/i,
    answer: (u) =>
      u
        ? `${u.short} past papers are usually on the library site behind your student login. Open the Study hub — the “${u.short} past examination papers” card searches ${u.short}’s site for the right page.`
        : 'Past papers are usually hosted by your university library behind your student login. Pick your university and the Study hub will link you straight to the right search.',
  },
  {
    match: /bursar|funding|scholarship|fees?/i,
    answer: () =>
      'Good places to start: NSFAS for government funding, Funza Lushaka for teaching, ISFAP for “missing middle” students, and NRF for postgrad. Your university’s financial aid office also runs its own bursaries. All of these are in the Study hub under Funding.',
  },
  {
    match: /stress|anxious|anxiety|overwhelm|sad|depress|mental/i,
    answer: () =>
      'That sounds tough, and you don’t have to handle it alone. Higher Health runs a free 24-hour line on 0800 36 36 36, and SADAG’s crisis line is 0800 567 567. Your campus student wellness centre offers free counselling too. If you are in danger right now, please call 10111 or go to the nearest emergency unit.',
  },
  {
    match: /study|quiet|library|wifi|wi-fi/i,
    answer: (u) =>
      `Libraries are your best bet for quiet space and Wi-Fi. Open Campus maps${u ? ` for ${u.short}` : ''} and filter by “Libraries”, or check Explore nearby for cafés off campus.`,
  },
  {
    match: /map|where|find|get around|direction|venue|lecture/i,
    answer: (u) =>
      `Campus maps shows libraries, food, residences, lecture buildings and health services${u ? ` around ${u.short}` : ''} using OpenStreetMap. Tap any place to see it on the map and open directions.`,
  },
  {
    match: /taxi|bus|transport|train|gautrain|myciti|uber/i,
    answer: () =>
      'Explore nearby has a Transport filter showing bus stops, stations and taxi ranks mapped in OpenStreetMap around your campus. Many universities also run free shuttle buses — check your student portal for routes.',
  },
  {
    match: /food|eat|restaurant|cafeteria|hungry/i,
    answer: () =>
      'Use the Food filter on Campus maps for cafeterias on campus, or Explore nearby for restaurants and takeaways around it.',
  },
  {
    match: /hello|hi\b|hey|sawubona|molo|dumela|howzit/i,
    answer: (u) =>
      `Hey! I’m CampusAI. Ask me about funding, study resources, campus places or student wellbeing${u ? ` at ${u.short}` : ''}.`,
  },
]

export function demoReply(question: string, u?: University) {
  const hit = replies.find((r) => r.match.test(question))
  if (hit) return hit.answer(u)
  return 'I’m a preview of CampusAI, so I can only answer a few common questions right now — try funding, past papers, maps, transport or wellbeing. The full assistant is on the way.'
}
