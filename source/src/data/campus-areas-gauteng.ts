import type { CampusAreas } from './campus-area-types'

export const gautengCampusAreas: CampusAreas = {
  wits: {
    'Braamfontein East': {
      locality: 'Braamfontein, Johannesburg',
      officialUrl: 'https://www.wits.ac.za/maps/braamfontein-campus/',
      places: [
        {
          category: 'library',
          label: 'Wartenweiler Library',
          url: 'https://www.wits.ac.za/library/contact-us/',
          context: 'On campus',
        },
        {
          category: 'transport',
          label: 'Gautrain Park Station',
          url: 'https://www.gautrain.co.za/commuter/stationinfo?stationName=Park',
          context: 'Central Johannesburg rail hub',
        },
      ],
    },
    'Braamfontein West': {
      locality: 'Braamfontein, Johannesburg',
      officialUrl: 'https://www.wits.ac.za/maps/braamfontein-campus/',
      places: [
        {
          category: 'library',
          label: 'Commerce Library',
          url: 'https://libguides.wits.ac.za/CommerceLibrary',
          context: 'On campus',
        },
        {
          category: 'transport',
          label: 'Public transport directions to Wits Digital Dome',
          url: 'https://digitaldome.wits.ac.za/plan-your-visit/directions-using-public-transport/',
          context: 'University visitor transport guide',
        },
      ],
    },
    'Parktown Education': {
      locality: 'Parktown, Johannesburg',
      officialUrl:
        'https://www.wits.ac.za/media/wits-university/about-wits/documents/2025-Parktown-Campus.pdf',
      places: [
        {
          category: 'library',
          label: 'Education Library',
          url: 'https://www.wits.ac.za/library/contact-us/',
          context: 'On campus',
        },
        {
          category: 'health',
          label: 'Charlotte Maxeke Johannesburg Academic Hospital',
          url: 'https://www.wits.ac.za/clinicalmed/departments/paediatrics-and-child-health/contact-us/charlotte-maxeke-johannesburg-academic-hospital/',
          context: 'Parktown teaching hospital',
        },
      ],
    },
  },
  up: {
    Hatfield: {
      locality: 'Hatfield, Pretoria',
      officialUrl:
        'https://www.up.ac.za/media/shared/565/2026/up_infoguide-2026_v5-c.zp275925.pdf#page=50',
      places: [
        {
          category: 'library',
          label: 'Merensky 2 Library',
          url: 'https://library.up.ac.za/merensky',
          context: 'On campus',
        },
        {
          category: 'transport',
          label: 'Gautrain Hatfield Station',
          url: 'https://www.gautrain.co.za/commuter/stationinfo?stationName=Hatfield',
          context: 'Hatfield rail and bus connections',
        },
      ],
    },
    Groenkloof: {
      locality: 'Groenkloof, Pretoria',
      officialUrl:
        'https://www.up.ac.za/media/shared/565/2026/up_infoguide-2026_v5-c.zp275925.pdf#page=50',
      places: [
        {
          category: 'library',
          label: 'Faculty Library for Education',
          url: 'https://library.up.ac.za/edu',
          context: 'On campus',
        },
        {
          category: 'health',
          label: 'Life Groenkloof Hospital',
          url: 'https://www.lifehealthcare.co.za/hospitals/gauteng/pretoria/life-groenkloof-hospital/',
        },
      ],
    },
    Onderstepoort: {
      locality: 'Onderstepoort, north of Pretoria',
      officialUrl:
        'https://www.up.ac.za/media/shared/565/2026/up_infoguide-2026_v5-c.zp275925.pdf#page=50',
      places: [
        {
          category: 'library',
          label: 'Jotello F Soga Library',
          url: 'https://library.up.ac.za/vet',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Wonderboom Junction',
          url: 'https://wonderboomjunction.co.za/',
          context: 'In the wider Pretoria North area',
        },
      ],
    },
  },
  uj: {
    'Auckland Park Kingsway': {
      locality: 'Auckland Park, Johannesburg',
      officialUrl:
        'https://ulink.uj.ac.za/Files/maps/apk-google-map.pdf#page=1',
      places: [
        {
          category: 'library',
          label: 'APK Campus Library',
          url: 'https://libraryevents.uj.ac.za/locations/apk-campus-library/',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Campus Square',
          url: 'https://campussquare.co.za/contact-us',
          context: 'In the Auckland Park–Melville area',
        },
      ],
    },
    'Auckland Park Bunting Road': {
      locality: 'Auckland Park, Johannesburg',
      officialUrl:
        'https://findyourway.uj.mobi/home/our-campuses/auckland-park-bunting-road/',
      places: [
        {
          category: 'library',
          label: 'APB Library',
          url: 'https://ujmobilelink.uj.ac.za/screens/libinfo_01.html',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Rand Steam',
          url: 'https://randsteamcentre.co.za/rand-steam---contact-us.html',
          context: 'In nearby Richmond',
        },
      ],
    },
    Doornfontein: {
      locality: 'Doornfontein, Johannesburg',
      officialUrl: 'https://findyourway.uj.mobi/home/our-campuses/',
      places: [
        {
          category: 'library',
          label: 'DFC Library',
          url: 'https://ujmobilelink.uj.ac.za/screens/libinfo_03.html',
          context: 'On campus',
        },
        {
          category: 'recreation',
          label: 'Ellis Park Stadium',
          url: 'https://joburg.org.za/play_/Pages/Sports/Ellis-Park-Stadium--Coca-Cola-Park.aspx',
        },
      ],
    },
    Soweto: {
      locality: 'Soweto, Johannesburg',
      officialUrl: 'https://findyourway.uj.mobi/home/our-campuses/',
      places: [
        {
          category: 'library',
          label: 'Soweto Campus Library',
          url: 'https://ujmobilelink.uj.ac.za/screens/libinfo_05.html',
          context: 'On campus',
        },
        {
          category: 'health',
          label: 'Chris Hani Baragwanath Academic Hospital',
          url: 'https://www.gcon.ac.za/CHBCPage01.php',
          context: 'In Diepkloof, wider Soweto area',
        },
      ],
    },
  },
  unisa: {
    'Muckleneuk (Main)': {
      locality: 'Muckleneuk, Pretoria',
      officialUrl:
        'https://www.unisa.ac.za/sites/corporate/default/Contact-us/Campus-maps-%26-addresses',
      places: [
        {
          category: 'library',
          label: 'Unisa Muckleneuk Main Library',
          url: 'https://www.unisa.ac.za/sites/corporate/default/Library/Branch-locator/Pretoria%2C-Main-campus-%28Muckleneuk%29',
          context: 'On campus',
        },
        {
          category: 'health',
          label: 'Zuid-Afrikaans Hospital',
          url: 'https://www.zah.co.za/',
          context: 'Private hospital in Muckleneuk',
        },
      ],
    },
  },
  tut: {
    Pretoria: {
      locality: 'Pretoria West, City of Tshwane',
      officialUrl:
        'https://www.tut.ac.za/media/tshwane-interim/site-content/documents/General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'Pretoria Library',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/component/content/article/91-pretoria-library.html',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Quagga Shopping Centre',
          url: 'https://emira.co.za/portfolio/quagga-centre/',
        },
      ],
    },
    Soshanguve: {
      locality: 'Soshanguve, City of Tshwane',
      officialUrl:
        'https://www.tut.ac.za/media/tshwane-interim/site-content/documents/General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'Soshanguve North Library',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/component/content/article/89-the-soshanguve-north-library.html?Itemid=437&layout=edit',
          context: 'On campus (North)',
        },
        {
          category: 'library',
          label: 'Soshanguve South Library',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/component/content/article/88-the-soshanguve-south-library.html?Itemid=437&layout=edit',
          context: 'On campus (South)',
        },
        {
          category: 'shopping',
          label: 'Soshanguve Crossing',
          url: 'https://www.soshanguvecrossingmall.co.za/contact-us',
        },
      ],
    },
    eMalahleni: {
      locality: 'eMalahleni, Mpumalanga',
      officialUrl:
        'https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'TUT campus library directory',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/about-lis/tutcampuslibraries.html',
          context: 'University-wide branch directory',
        },
        {
          category: 'shopping',
          label: 'Highveld Mall',
          url: 'https://www.highveldmall.co.za/highveld-mall---about',
        },
      ],
    },
    Mbombela: {
      locality: 'Madiba Drive, Mbombela',
      officialUrl:
        'https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'TUT campus library directory',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/about-lis/tutcampuslibraries.html',
          context: 'University-wide branch directory',
        },
        {
          category: 'shopping',
          label: 'Riverside Mall',
          url: 'https://riversidemall.co.za/',
        },
      ],
    },
    Polokwane: {
      locality: 'Market and Excelsior streets, Polokwane',
      officialUrl:
        'https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'TUT campus library directory',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/about-lis/tutcampuslibraries.html',
          context: 'University-wide branch directory',
        },
        {
          category: 'library',
          label: 'Polokwane City Library',
          url: 'https://www.polokwane.gov.za/wp-content/uploads/2024/07/PM60-2023-LIBRARY-1.pdf#page=30',
          context: '71 Hans van Rensburg Street, Polokwane CBD',
        },
      ],
    },
    Arcadia: {
      locality: 'Nelson Mandela Drive, Pretoria',
      officialUrl:
        'https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'TUT campus library directory',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/about-lis/tutcampuslibraries.html',
          context: 'University-wide branch directory',
        },
        {
          category: 'culture',
          label: 'Pretoria Art Museum',
          url: 'https://www.tshwane.gov.za/?page_id=2231',
        },
      ],
    },
    Arts: {
      locality: 'Du Toit Street, central Pretoria',
      officialUrl:
        'https://www.tut.ac.za/images/docs/study/2026General-Information-First-Year-Enrolment.pdf#page=106',
      places: [
        {
          category: 'library',
          label: 'TUT campus library directory',
          url: 'https://libraries.tut.ac.za/tutnew/index.php/about-lis/tutcampuslibraries.html',
          context: 'University-wide branch directory',
        },
        {
          category: 'culture',
          label: 'South African State Theatre',
          url: 'https://www.statetheatre.co.za/ticket-loyalties/contact-us/',
        },
      ],
    },
  },
  vut: {
    Vanderbijlpark: {
      locality: 'Vanderbijlpark, Emfuleni',
      officialUrl: 'https://vut.ac.za/library-contact-us/',
      places: [
        {
          category: 'library',
          label: 'VUT Library',
          url: 'https://vut.ac.za/library/',
          context: 'Main university library',
        },
        {
          category: 'shopping',
          label: 'Vaal Mall',
          url: 'https://vaalmallshopping.co.za/contact/',
        },
      ],
    },
  },
  smu: {
    'Ga-Rankuwa': {
      locality: 'Ga-Rankuwa, City of Tshwane',
      officialUrl:
        'https://www.smu.ac.za/wp-content/uploads/2026/01/Orinetation-Booklet-2026.pdf#page=65',
      places: [
        {
          category: 'library',
          label: 'SMU Library and Information Services',
          url: 'https://www.smu.ac.za/students/library/electronic-resources/',
          context: 'University library resources',
        },
        {
          category: 'health',
          label: 'Dr George Mukhari Academic Hospital',
          url: 'https://www.gcon.ac.za/GNCPage01.php',
          context: 'Teaching hospital in Ga-Rankuwa',
        },
        {
          category: 'shopping',
          label: 'Ga-Rankuwa City',
          url: 'https://mowanaproperties.co.za/properties/ga-rankuwa-city/',
        },
      ],
    },
  },
}
