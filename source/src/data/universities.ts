/**
 * Directory of South Africa's 26 public universities.
 *
 * Coordinates mark each institution's main campus and are approximate —
 * good enough to centre a map and query OpenStreetMap around it.
 * Portal names reflect each university's publicly documented systems;
 * always link to the official homepage so students land somewhere current.
 */

export type UniversityType = 'Traditional' | 'Comprehensive' | 'Technology'

export type Campus = {
  name: string
  lat: number
  lng: number
}

export type University = {
  id: string
  name: string
  short: string
  city: string
  province: string
  type: UniversityType
  website: string
  /** Name of the main learning platform students log into */
  lms: string
  library: string
  campuses: Campus[]
  /** Accent colour for the university badge (purely decorative) */
  hue: number
}

export const universities: University[] = [
  {
    id: 'uct',
    name: 'University of Cape Town',
    short: 'UCT',
    city: 'Cape Town',
    province: 'Western Cape',
    type: 'Traditional',
    website: 'https://www.uct.ac.za',
    lms: 'Amathuba',
    library: 'https://lib.uct.ac.za',
    campuses: [
      { name: 'Upper Campus', lat: -33.9577, lng: 18.4612 },
      { name: 'Health Sciences', lat: -33.9415, lng: 18.4652 },
    ],
    hue: 220,
  },
  {
    id: 'wits',
    name: 'University of the Witwatersrand',
    short: 'Wits',
    city: 'Johannesburg',
    province: 'Gauteng',
    type: 'Traditional',
    website: 'https://www.wits.ac.za',
    lms: 'Ulwazi',
    library: 'https://www.wits.ac.za/library/',
    campuses: [
      { name: 'Braamfontein East', lat: -26.1912, lng: 28.0302 },
      { name: 'Braamfontein West', lat: -26.1903, lng: 28.0258 },
      { name: 'Parktown Education', lat: -26.1778, lng: 28.0331 },
    ],
    hue: 250,
  },
  {
    id: 'up',
    name: 'University of Pretoria',
    short: 'UP',
    city: 'Pretoria',
    province: 'Gauteng',
    type: 'Traditional',
    website: 'https://www.up.ac.za',
    lms: 'clickUP',
    library: 'https://www.library.up.ac.za',
    campuses: [
      { name: 'Hatfield', lat: -25.7545, lng: 28.2314 },
      { name: 'Groenkloof', lat: -25.7735, lng: 28.2045 },
      { name: 'Onderstepoort', lat: -25.6475, lng: 28.1795 },
    ],
    hue: 15,
  },
  {
    id: 'uj',
    name: 'University of Johannesburg',
    short: 'UJ',
    city: 'Johannesburg',
    province: 'Gauteng',
    type: 'Comprehensive',
    website: 'https://www.uj.ac.za',
    lms: 'uLink',
    library: 'https://www.uj.ac.za/library/',
    campuses: [
      { name: 'Auckland Park Kingsway', lat: -26.1829, lng: 27.9996 },
      { name: 'Auckland Park Bunting Road', lat: -26.1903, lng: 28.0071 },
      { name: 'Doornfontein', lat: -26.1925, lng: 28.0577 },
      { name: 'Soweto', lat: -26.2552, lng: 27.9271 },
    ],
    hue: 30,
  },
  {
    id: 'su',
    name: 'Stellenbosch University',
    short: 'SU',
    city: 'Stellenbosch',
    province: 'Western Cape',
    type: 'Traditional',
    website: 'https://www.sun.ac.za',
    lms: 'SUNLearn',
    library: 'https://library.sun.ac.za',
    campuses: [
      { name: 'Stellenbosch', lat: -33.9328, lng: 18.8644 },
      { name: 'Tygerberg', lat: -33.9116, lng: 18.6131 },
    ],
    hue: 350,
  },
  {
    id: 'ukzn',
    name: 'University of KwaZulu-Natal',
    short: 'UKZN',
    city: 'Durban',
    province: 'KwaZulu-Natal',
    type: 'Traditional',
    website: 'https://www.ukzn.ac.za',
    lms: 'UKZN Moodle (learn2025)',
    library: 'https://library.ukzn.ac.za',
    campuses: [
      // University-published GPS points: https://ukzn.ac.za/about-ukzn/directions-to-campuses/
      { name: 'Howard College', lat: -29.867145, lng: 30.976453 },
      { name: 'Westville', lat: -29.817897, lng: 30.942771 },
      { name: 'Pietermaritzburg', lat: -29.616819, lng: 30.394263 },
      { name: 'Edgewood', lat: -29.817413, lng: 30.846677 },
      { name: 'Medical School', lat: -29.874364, lng: 30.990272 },
    ],
    hue: 210,
  },
  {
    id: 'unisa',
    name: 'University of South Africa',
    short: 'UNISA',
    city: 'Pretoria',
    province: 'Gauteng',
    type: 'Comprehensive',
    website: 'https://www.unisa.ac.za',
    lms: 'myUnisa',
    library: 'https://www.unisa.ac.za/sites/corporate/default/Library',
    campuses: [{ name: 'Muckleneuk (Main)', lat: -25.7676, lng: 28.1996 }],
    hue: 280,
  },
  {
    id: 'tut',
    name: 'Tshwane University of Technology',
    short: 'TUT',
    city: 'Pretoria',
    province: 'Gauteng',
    type: 'Technology',
    website: 'https://www.tut.ac.za',
    lms: 'myTUTor',
    library: 'https://library.tut.ac.za',
    campuses: [
      { name: 'Pretoria', lat: -25.7317, lng: 28.163 },
      { name: 'Soshanguve', lat: -25.5402, lng: 28.0967 },
      // Published GPS points: https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106
      { name: 'eMalahleni', lat: -25.879, lng: 29.236081 },
      { name: 'Mbombela', lat: -25.500308, lng: 30.954731 },
      { name: 'Polokwane', lat: -23.914114, lng: 29.449706 },
      { name: 'Arcadia', lat: -25.744953, lng: 28.200053 },
      { name: 'Arts', lat: -25.7406, lng: 28.196108 },
    ],
    hue: 200,
  },
  {
    id: 'uwc',
    name: 'University of the Western Cape',
    short: 'UWC',
    city: 'Bellville, Cape Town',
    province: 'Western Cape',
    type: 'Traditional',
    website: 'https://www.uwc.ac.za',
    lms: 'iKamva',
    library: 'https://www.uwc.ac.za/library',
    campuses: [{ name: 'Bellville Main', lat: -33.9337, lng: 18.6276 }],
    hue: 45,
  },
  {
    id: 'cput',
    name: 'Cape Peninsula University of Technology',
    short: 'CPUT',
    city: 'Cape Town',
    province: 'Western Cape',
    type: 'Technology',
    website: 'https://www.cput.ac.za',
    lms: 'Blackboard',
    library: 'https://libguides.cput.ac.za',
    campuses: [
      { name: 'Bellville', lat: -33.9312, lng: 18.6413 },
      { name: 'District Six', lat: -33.9326, lng: 18.4316 },
    ],
    hue: 190,
  },
  {
    id: 'ru',
    name: 'Rhodes University',
    short: 'Rhodes',
    city: 'Makhanda',
    province: 'Eastern Cape',
    type: 'Traditional',
    website: 'https://www.ru.ac.za',
    lms: 'RUconnected',
    library: 'https://www.ru.ac.za/library/',
    campuses: [{ name: 'Makhanda', lat: -33.3133, lng: 26.517 }],
    hue: 260,
  },
  {
    id: 'mandela',
    name: 'Nelson Mandela University',
    short: 'Mandela Uni',
    city: 'Gqeberha',
    province: 'Eastern Cape',
    type: 'Comprehensive',
    website: 'https://www.mandela.ac.za',
    lms: 'Moodle',
    library: 'https://library.mandela.ac.za',
    campuses: [
      { name: 'South Campus', lat: -34.0007, lng: 25.67 },
      { name: 'George Campus', lat: -33.9636, lng: 22.5235 },
    ],
    hue: 40,
  },
  {
    id: 'ufs',
    name: 'University of the Free State',
    short: 'UFS',
    city: 'Bloemfontein',
    province: 'Free State',
    type: 'Traditional',
    website: 'https://www.ufs.ac.za',
    lms: 'Blackboard Learn',
    library: 'https://www.ufs.ac.za/library',
    campuses: [
      // University-published GPS points: /about-the-ufs/visit-the-ufs/maps-of-our-campuses.
      { name: 'Bloemfontein', lat: -29.107376, lng: 26.187284 },
      { name: 'South Campus', lat: -29.181819, lng: 26.216364 },
      { name: 'Qwaqwa', lat: -28.486241, lng: 28.823281 },
    ],
    hue: 15,
  },
  {
    id: 'nwu',
    name: 'North-West University',
    short: 'NWU',
    city: 'Potchefstroom',
    province: 'North West',
    type: 'Comprehensive',
    website: 'https://www.nwu.ac.za',
    lms: 'eFundi',
    library: 'https://library.nwu.ac.za',
    campuses: [
      { name: 'Potchefstroom', lat: -26.6879, lng: 27.0937 },
      { name: 'Mahikeng', lat: -25.8197, lng: 25.6153 },
      { name: 'Vanderbijlpark', lat: -26.7082, lng: 27.8604 },
    ],
    hue: 290,
  },
  {
    id: 'ul',
    name: 'University of Limpopo',
    short: 'UL',
    city: 'Polokwane (Turfloop)',
    province: 'Limpopo',
    type: 'Traditional',
    website: 'https://www.ul.ac.za',
    lms: 'Blackboard',
    library: 'https://www.ul.ac.za/library/',
    campuses: [{ name: 'Turfloop', lat: -23.8877, lng: 29.7383 }],
    hue: 140,
  },
  {
    id: 'univen',
    name: 'University of Venda',
    short: 'Univen',
    city: 'Thohoyandou',
    province: 'Limpopo',
    type: 'Comprehensive',
    website: 'https://www.univen.ac.za',
    lms: 'Blackboard',
    library: 'https://www.univen.ac.za/library/',
    campuses: [{ name: 'Thohoyandou', lat: -22.9765, lng: 30.4446 }],
    hue: 120,
  },
  {
    id: 'ufh',
    name: 'University of Fort Hare',
    short: 'UFH',
    city: 'Alice',
    province: 'Eastern Cape',
    type: 'Traditional',
    website: 'https://www.ufh.ac.za',
    lms: 'Blackboard',
    library: 'https://www.ufh.ac.za/library',
    campuses: [
      { name: 'Alice', lat: -32.7856, lng: 26.8455 },
      // Pin from UFH's directions link for 50 Independence Avenue: https://maps.app.goo.gl/nBmURX5No2HShDSM7
      { name: 'Bhisho', lat: -32.861796, lng: 27.4282455 },
      { name: 'East London', lat: -33.0151, lng: 27.9061 },
    ],
    hue: 210,
  },
  {
    id: 'wsu',
    name: 'Walter Sisulu University',
    short: 'WSU',
    city: 'Mthatha',
    province: 'Eastern Cape',
    type: 'Comprehensive',
    website: 'https://www.wsu.ac.za',
    lms: 'Blackboard',
    library: 'https://www.wsu.ac.za/index.php/library',
    campuses: [
      { name: 'Mthatha (Nelson Mandela Drive)', lat: -31.5466, lng: 28.7574 },
      { name: 'Buffalo City', lat: -33.0156, lng: 27.9045 },
    ],
    hue: 170,
  },
  {
    id: 'unizulu',
    name: 'University of Zululand',
    short: 'UniZulu',
    city: 'KwaDlangezwa',
    province: 'KwaZulu-Natal',
    type: 'Comprehensive',
    website: 'https://www.unizulu.ac.za',
    lms: 'Moodle',
    library: 'https://www.unizulu.ac.za/library/',
    campuses: [
      // University-published library GPS points: https://library.unizulu.ac.za/lis/locate_us
      { name: 'KwaDlangezwa', lat: -28.835223, lng: 31.844456 },
      { name: 'Richards Bay', lat: -28.782118, lng: 32.038926 },
    ],
    hue: 30,
  },
  {
    id: 'dut',
    name: 'Durban University of Technology',
    short: 'DUT',
    city: 'Durban',
    province: 'KwaZulu-Natal',
    type: 'Technology',
    website: 'https://www.dut.ac.za',
    lms: 'Moodle',
    library: 'https://library.dut.ac.za',
    campuses: [
      // University-published map points: https://www.dut.ac.za/student_services/campus-locations/
      { name: 'Steve Biko', lat: -29.852923, lng: 31.005968 },
      { name: 'Ritson', lat: -29.850641, lng: 31.007337 },
      { name: 'ML Sultan', lat: -29.849463, lng: 31.011211 },
      { name: 'City Campus', lat: -29.860788, lng: 31.010702 },
      { name: 'Riverside Campus', lat: -29.603510, lng: 30.395468 },
      { name: 'Indumiso Campus', lat: -29.646524, lng: 30.349463 },
    ],
    hue: 200,
  },
  {
    id: 'mut',
    name: 'Mangosuthu University of Technology',
    short: 'MUT',
    city: 'Umlazi, Durban',
    province: 'KwaZulu-Natal',
    type: 'Technology',
    website: 'https://www.mut.ac.za',
    lms: 'Moodle',
    library: 'https://www.mut.ac.za/library/',
    campuses: [{ name: 'Umlazi', lat: -29.9686, lng: 30.9018 }],
    hue: 0,
  },
  {
    id: 'cut',
    name: 'Central University of Technology',
    short: 'CUT',
    city: 'Bloemfontein',
    province: 'Free State',
    type: 'Technology',
    website: 'https://www.cut.ac.za',
    lms: 'eThuto',
    library: 'https://www.cut.ac.za/library',
    campuses: [
      { name: 'Bloemfontein', lat: -29.1213, lng: 26.2155 },
      { name: 'Welkom', lat: -27.9797, lng: 26.7346 },
    ],
    hue: 220,
  },
  {
    id: 'vut',
    name: 'Vaal University of Technology',
    short: 'VUT',
    city: 'Vanderbijlpark',
    province: 'Gauteng',
    type: 'Technology',
    website: 'https://www.vut.ac.za',
    lms: 'Moodle',
    library: 'https://www.vut.ac.za/library/',
    campuses: [{ name: 'Vanderbijlpark', lat: -26.7096, lng: 27.8626 }],
    hue: 230,
  },
  {
    id: 'smu',
    name: 'Sefako Makgatho Health Sciences University',
    short: 'SMU',
    city: 'Ga-Rankuwa',
    province: 'Gauteng',
    type: 'Traditional',
    website: 'https://www.smu.ac.za',
    lms: 'Blackboard',
    library: 'https://www.smu.ac.za/library/',
    campuses: [{ name: 'Ga-Rankuwa', lat: -25.6178, lng: 27.9928 }],
    hue: 160,
  },
  {
    id: 'ump',
    name: 'University of Mpumalanga',
    short: 'UMP',
    city: 'Mbombela',
    province: 'Mpumalanga',
    type: 'Comprehensive',
    website: 'https://www.ump.ac.za',
    lms: 'Moodle',
    library: 'https://www.ump.ac.za/Library',
    campuses: [
      { name: 'Mbombela', lat: -25.437, lng: 30.9817 },
      { name: 'Siyabuswa', lat: -25.1131, lng: 29.0447 },
    ],
    hue: 110,
  },
  {
    id: 'spu',
    name: 'Sol Plaatje University',
    short: 'SPU',
    city: 'Kimberley',
    province: 'Northern Cape',
    type: 'Comprehensive',
    website: 'https://www.spu.ac.za',
    lms: 'Moodle',
    library: 'https://www.spu.ac.za/library/',
    campuses: [{ name: 'Central Campus', lat: -28.7419, lng: 24.7637 }],
    hue: 50,
  },
]

export const provinces = Array.from(
  new Set(universities.map((u) => u.province)),
).sort()

export function getUniversity(id: string | null | undefined) {
  if (!id) return undefined
  return universities.find((u) => u.id === id)
}
