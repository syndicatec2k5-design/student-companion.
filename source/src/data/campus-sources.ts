// Official university pages and published guides, checked against source listings in December 2026.
// A university-wide guide does not establish that a facility is present at a given campus.
export type CampusSource = {
  label: string
  url: string
  category: 'library' | 'map' | 'support'
}

const map = (label: string, url: string): CampusSource => ({
  label,
  url,
  category: 'map',
})
const library = (label: string, url: string): CampusSource => ({
  label,
  url,
  category: 'library',
})
const support = (label: string, url: string): CampusSource => ({
  label,
  url,
  category: 'support',
})

export const universitySources: Record<string, readonly CampusSource[]> = {
  uct: [
    map(
      'All official campus maps',
      'https://www.connect.uct.ac.za/staff/services-facilities-transport-parking/campus-maps',
    ),
    map(
      'Official campus maps',
      'https://undergrad.uct.ac.za/contacts-maps/campus-maps',
    ),
    library('Library maps', 'https://lib.uct.ac.za/about-us/library-maps'),
    map(
      'University route maps',
      'https://www.student.uct.ac.za/contacts-maps/route-maps',
    ),
  ],
  wits: [map('Official campus maps', 'https://www.wits.ac.za/maps/')],
  up: [
    map(
      'Campus maps and information guide',
      'https://www.up.ac.za/media/shared/565/2026/up_infoguide-2026_v5-c.zp275925.pdf#page=50',
    ),
  ],
  uj: [
    library('UJ Library information', 'https://libraryevents.uj.ac.za/about/'),
  ],
  su: [
    map('University campus directory', 'https://susdev.sun.ac.za/su-campuses/'),
    support(
      'Campus visitor information',
      'https://blogs.sun.ac.za/open-day/campus-experience/',
    ),
  ],
  ukzn: [
    map(
      'Official campus addresses',
      'https://ukzn.ac.za/about-ukzn/directions-to-campuses/',
    ),
    map(
      'Directions to campuses',
      'https://coh.ukzn.ac.za/directions-to-campuses/',
    ),
  ],
  unisa: [
    map(
      'Campus maps and addresses',
      'https://www.unisa.ac.za/sites/corporate/default/Contact-us/Campus-maps-%26-addresses',
    ),
    support(
      'Campuses and regional centres',
      'https://unisa.ac.za/sites/corporate/default/Contact-us/Visit-Unisa-from-outside-South-Africa/Quick-guide-of-Unisa-campuses-%26-regional-centres',
    ),
  ],
  tut: [
    map(
      'University campus addresses',
      'https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106',
    ),
    library(
      'TUT campus library directory',
      'https://libraries.tut.ac.za/tutnew/index.php/about-lis/tutcampuslibraries.html',
    ),
    support(
      'Student support services',
      'https://online.tut.ac.za/latest-news/tuts-student-support-services-weve-got-your-back',
    ),
  ],
  uwc: [
    map(
      'Campus tour',
      'https://www.uwc.ac.za/about/uwc-at-a-glance/campus-tour',
    ),
  ],
  cput: [
    map('Full campus directory', 'https://www.cput.ac.za/about-cput/campuses'),
    map(
      'Campus maps in registration guide',
      'https://www.cput.ac.za/images/News/Newsflash/Registration-Book-Jan-2026-121225-V2.pdf#page=118',
    ),
  ],
  ru: [
    support(
      'Student orientation guide',
      'https://www.ru.ac.za/media/rhodesuniversity/content/hughmasekelahall/documents/Rhodes_Orientation_Booklet_2026_DIGITAL.pdf',
    ),
  ],
  mandela: [
    map(
      'University campus roster',
      'https://publications.mandela.ac.za/publications/media/Store/documents/Institutional/59-Nelson-Mandela-University-In-Context-2023.pdf#page=11',
    ),
    map(
      'Campus maps in first-year guide',
      'https://orientation.mandela.ac.za/orientation/media/Store/2027%20FYG/First-Year-Success-Guide-2027.pdf#page=54',
    ),
  ],
  ufs: [
    map(
      'Official campus maps',
      'https://www.ufs.ac.za/about-the-ufs/visit-the-ufs/maps-of-our-campuses',
    ),
  ],
  nwu: [
    map(
      'Maps and directions',
      'https://www.nwu.ac.za/content/maps-and-directions-io',
    ),
  ],
  ul: [
    support(
      'University orientation and services guide',
      'https://www.ul.ac.za/wp-content/uploads/2026/02/2026-OBOOKLET-3.pdf',
    ),
  ],
  univen: [
    map('Campus directions', 'https://www.univen.ac.za/contact/directions/'),
    support('University contacts', 'https://www.univen.ac.za/contact/'),
  ],
  ufh: [
    map('Campus locations', 'https://www.ufh.ac.za/student/our-campuses'),
    support(
      'Orientation guide',
      'https://fye.ufh.ac.za/wp-content/uploads/2026/01/2026-Orientation-Guide.pdf',
    ),
  ],
  wsu: [
    map(
      'Campus and delivery-site directory',
      'https://www.wsu.ac.za/images/Reviewed_WSU_Strategic_Plan_2020-2030.pdf#page=12',
    ),
    map(
      'Official campus navigation information',
      'https://app.wsu.ac.za/appyard/public/app.php?slug=campus-navigation',
    ),
  ],
  unizulu: [
    library('Library locations', 'https://library.unizulu.ac.za/lis/locate_us'),
    support('Campus contacts', 'https://www.unizulu.ac.za/contact-us/'),
  ],
  dut: [
    map(
      'Official campus addresses',
      'https://www.dut.ac.za/student_services/campus-locations/',
    ),
    map('Campus maps and directions', 'https://www.dut.ac.za/maps/'),
  ],
  mut: [
    library('MUT Library Services', 'https://www.mut.ac.za/library-services/'),
    support('University contacts', 'https://www.mut.ac.za/contact-us/'),
  ],
  cut: [
    library(
      'CUT Library and Information Services',
      'https://www.cut.ac.za/library',
    ),
  ],
  vut: [library('VUT Library', 'https://vut.ac.za/library/')],
  smu: [
    map(
      'Campus map in orientation booklet',
      'https://www.smu.ac.za/wp-content/uploads/2026/01/Orinetation-Booklet-2026.pdf#page=65',
    ),
  ],
  ump: [library('UMP Library', 'https://www.ump.ac.za/library')],
  spu: [
    map(
      'Official campus maps',
      'https://www.spu.ac.za/wp-content/uploads/2019/08/2024-SPU-Campus-Maps-.pdf',
    ),
    support(
      'Student affairs handbook',
      'https://www.spu.ac.za/wp-content/uploads/2025/01/STUDENT-AFFAIRS-Handbook-2025-FINAL-DRAFT.pdf',
    ),
  ],
}

export const campusSources: Record<
  string,
  Readonly<Record<string, readonly CampusSource[]>>
> = {
  uct: {
    'Upper Campus': [
      library(
        'Chancellor Oppenheimer Library',
        'https://lib.uct.ac.za/libraries-collections/chancellor-oppenheimer-library',
      ),
    ],
    'Health Sciences': [
      library(
        'Bongani Mayosi Health Sciences Library',
        'https://lib.uct.ac.za/libraries-collections/bongani-mayosi-health-sciences-library',
      ),
    ],
  },
  up: {
    Hatfield: [
      library(
        'Oliver R Tambo Law Library',
        'https://library.up.ac.za/c.php?g=1167971&p=8529481',
      ),
    ],
    Groenkloof: [
      library(
        'Education Library and Research Commons',
        'https://library.up.ac.za/edu/rc',
      ),
    ],
    Onderstepoort: [
      library(
        'Jotello F Soga Veterinary Library',
        'https://library.up.ac.za/vet',
      ),
    ],
  },
  nwu: {
    Potchefstroom: [
      library(
        'Libraries and spaces',
        'https://library.nwu.ac.za/lis-libraries-spaces',
      ),
    ],
    Mahikeng: [
      library('Mahikeng Library', 'https://library.nwu.ac.za/mahikeng-library'),
    ],
    Vanderbijlpark: [
      library(
        'Vanderbijlpark Library',
        'https://library.nwu.ac.za/vanderbijlpark-library',
      ),
    ],
  },
  mandela: {
    'South Campus': [
      map(
        'South Campus map',
        'https://www.mandela.ac.za/www-new/media/Store/documents/About/campuses/campus%20maps/South-Campus-Map-Final-2024.pdf',
      ),
    ],
    'George Campus': [
      map(
        'George Campus map',
        'https://www.mandela.ac.za/www-new/media/Store/documents/About/campuses/campus%20maps/George-Campus-Map-Final-2024.pdf',
      ),
    ],
  },
  dut: {
    'Steve Biko': [
      map(
        'Steve Biko library site map',
        'https://library.dut.ac.za/wp-content/uploads/2023/11/Steve-Biko-site-map.pdf',
      ),
    ],
  },
  wits: {
    'Braamfontein East': [
      map(
        'Braamfontein campus map',
        'https://www.wits.ac.za/media/wits-university/about-wits/documents/2025-Braamfontein-Campus-map.pdf',
      ),
    ],
    'Braamfontein West': [
      map(
        'Braamfontein campus map',
        'https://www.wits.ac.za/media/wits-university/about-wits/documents/2025-Braamfontein-Campus-map.pdf',
      ),
    ],
    'Parktown Education': [
      map(
        'Parktown campus map',
        'https://www.wits.ac.za/media/wits-university/about-wits/documents/2025-Parktown-Campus.pdf',
      ),
    ],
  },
  uj: {
    'Auckland Park Kingsway': [
      map(
        'Kingsway campus and access map',
        'https://ulink.uj.ac.za/Files/maps/apk-road-map.pdf',
      ),
      library(
        'APK Campus Library',
        'https://libraryevents.uj.ac.za/locations/apk-campus-library/',
      ),
    ],
  },
  su: {
    Tygerberg: [
      map(
        'Tygerberg campus map',
        'https://blogs.sun.ac.za/open-day/files/2024/03/Tygerberg-Campus-Map.pdf',
      ),
    ],
  },
  ukzn: {
    Edgewood: [
      library('Edgewood Library', 'https://library.ukzn.ac.za/edgewood/'),
    ],
    Westville: [
      library(
        'Westville Libraries',
        'https://library.ukzn.ac.za/westville-libraries/',
      ),
      map(
        'Westville campus map',
        'https://caes.ukzn.ac.za/wp-content/uploads/2019/07/Westville-campus-map.pdf',
      ),
    ],
    Pietermaritzburg: [
      map(
        'Pietermaritzburg campus map',
        'https://caes.ukzn.ac.za/wp-content/uploads/2021/03/PMB-Main-campus-map.pdf',
      ),
    ],
  },
  uwc: {
    'Bellville Main': [
      map(
        'Bellville campus map',
        'https://www.uwc.ac.za/files/files/campus-map-2021.pdf',
      ),
    ],
  },
  ru: {
    Makhanda: [
      map(
        'Rhodes campus map',
        'https://www.ru.ac.za/media/rhodesuniversity/content/approvedrhodescontent/Rhodes-Map.pdf',
      ),
    ],
  },
  univen: {
    Thohoyandou: [map('Campus map', 'https://www.univen.ac.za/map/')],
  },
  ufh: {
    Bhisho: [
      map(
        'Bhisho campus map',
        'https://fye.ufh.ac.za/wp-content/uploads/2026/01/2026-Orientation-Guide.pdf#page=88',
      ),
    ],
    Alice: [
      map(
        'Alice campus map',
        'https://fye.ufh.ac.za/wp-content/uploads/2026/01/2026-Orientation-Guide.pdf#page=87',
      ),
    ],
    'East London': [
      map(
        'East London campus map',
        'https://fye.ufh.ac.za/wp-content/uploads/2026/01/2026-Orientation-Guide.pdf#page=86',
      ),
    ],
  },
  cut: {
    Bloemfontein: [
      map(
        'Bloemfontein campus information',
        'https://www.cut.ac.za/campus/1/bloemfontein-campus',
      ),
      library(
        'Bethuel Setai Library and study venues',
        'https://www.cut.ac.za/when-do-i-use-the-library',
      ),
    ],
    Welkom: [
      map(
        'Welkom campus map',
        'https://cms.cut.ac.za/Files/Froala/66ce3d8e-235c-4847-97d1-d77d5a4a8582.pdf',
      ),
      library(
        'Clement Tsehloane Keto Library',
        'https://www.cut.ac.za/when-do-i-use-the-library',
      ),
    ],
  },
  unizulu: {
    KwaDlangezwa: [
      library(
        'KwaDlangezwa Library location',
        'https://library.unizulu.ac.za/lis/locate_us',
      ),
    ],
    'Richards Bay': [
      library(
        'Richards Bay Library location',
        'https://library.unizulu.ac.za/lis/locate_us',
      ),
    ],
  },
  ump: {
    Mbombela: [
      map(
        'Mbombela campus information',
        'https://www.ump.ac.za/About-us/Campuses/Mbombela-Campus',
      ),
      library(
        'Mbombela Library address and contacts',
        'https://library.ump.ac.za/c.php?g=1228391&p=8986976',
      ),
    ],
    Siyabuswa: [
      map(
        'Siyabuswa campus information',
        'https://www.ump.ac.za/About-us/Campuses/Siyabuswa-Campus',
      ),
      library(
        'Siyabuswa Library address and contacts',
        'https://library.ump.ac.za/c.php?g=1228391&p=8986976',
      ),
    ],
  },
}
