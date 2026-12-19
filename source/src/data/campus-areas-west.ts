import type { CampusAreas } from './campus-area-types'

export const westCampusAreas: CampusAreas = {
  uct: {
    'Upper Campus': {
      locality: 'Rondebosch, Cape Town',
      officialUrl: 'https://undergrad.uct.ac.za/contacts-maps/campus-maps',
      places: [
        {
          category: 'library',
          label: 'Chancellor Oppenheimer Library',
          url: 'https://lib.uct.ac.za/libraries-collections/chancellor-oppenheimer-library',
          context: 'On campus',
        },
        {
          category: 'library',
          label: 'Rondebosch Public Library',
          url: 'https://www.capetown.gov.za/family-and-home/see-all-city-facilities/our-service-facilities/libraries/rondebosch-public-library',
        },
      ],
    },
    'Health Sciences': {
      locality: 'Observatory, Cape Town',
      officialUrl: 'https://undergrad.uct.ac.za/contacts-maps/campus-maps',
      places: [
        {
          category: 'library',
          label: 'Bongani Mayosi Health Sciences Library',
          url: 'https://lib.uct.ac.za/about-us/contact-us',
          context: 'On campus',
        },
        {
          category: 'library',
          label: 'Observatory Public Library',
          url: 'https://www.capetown.gov.za/work-and-business/see-all-city-facilities/our-service-facilities/libraries/observatory-public-library/',
        },
      ],
    },
  },
  su: {
    Stellenbosch: {
      locality: 'Central Stellenbosch',
      officialUrl: 'https://blogs.sun.ac.za/open-day/campus-experience/',
      places: [
        {
          category: 'library',
          label: 'Plein Street Library',
          url: 'https://stellenbosch.gov.za/2026/06/24/a-new-chapter-begins-plein-street-library-is-open-oppit/',
        },
      ],
    },
    Tygerberg: {
      locality: 'Tygerberg, Cape Town',
      officialUrl:
        'https://blogs.sun.ac.za/open-day/files/2024/03/Tygerberg-Campus-Map.pdf',
      places: [
        {
          category: 'health',
          label: 'Tygerberg Hospital',
          url: 'https://www.westerncape.gov.za/health-wellness/facility/tygerberg-hospital',
        },
      ],
    },
  },
  uwc: {
    'Bellville Main': {
      locality: 'Robert Sobukwe Road, Bellville',
      officialUrl: 'https://www.uwc.ac.za/about/uwc-at-a-glance/campus-tour',
      places: [
        {
          category: 'library',
          label: 'Bellville South Public Library',
          url: 'https://www.capetown.gov.za/local-and-communities/see-all-city-facilities/our-service-facilities/libraries/bellville-south-public-library/',
        },
      ],
    },
  },
  cput: {
    Bellville: {
      locality: 'Bellville South, Cape Town',
      officialUrl: 'https://www.cput.ac.za/about-cput/contact-details',
      places: [
        {
          category: 'library',
          label: 'Bellville South Public Library',
          url: 'https://www.capetown.gov.za/local-and-communities/see-all-city-facilities/our-service-facilities/libraries/bellville-south-public-library/',
        },
      ],
    },
    'District Six': {
      locality: 'District Six, Cape Town',
      officialUrl: 'https://www.cput.ac.za/about-cput/contact-details',
      places: [
        {
          category: 'library',
          label: 'Central Public Library',
          url: 'https://www.capetown.gov.za/see-all-city-facilities/our-service-facilities/libraries/central-public-library/',
        },
      ],
    },
  },
  ru: {
    Makhanda: {
      locality: 'Makhanda, Eastern Cape',
      officialUrl: 'https://www.ru.ac.za/maps/googlemaps/',
      places: [
        {
          category: 'culture',
          label: 'Albany Museum',
          url: 'https://tickets.nationalartsfestival.co.za/en/venues/45/albany-museum',
        },
      ],
    },
  },
  mandela: {
    'South Campus': {
      locality: 'Summerstrand, Gqeberha',
      officialUrl:
        'https://www.mandela.ac.za/www-new/media/Store/documents/About/campuses/campus%20maps/South-Campus-Map-Final-2024.pdf',
      places: [
        {
          category: 'culture',
          label: 'Bayworld',
          url: 'https://www.bayworld.co.za/index.php',
          context: 'Beachfront destination; check exhibit access',
        },
      ],
    },
    'George Campus': {
      locality: 'Saasveld, George',
      officialUrl:
        'https://orientation.mandela.ac.za/orientation/media/Store/documents/2021%20Maps/Nelson-Mandela-University-George-Campus-map.pdf',
      places: [
        {
          category: 'recreation',
          label: 'Victoria Bay',
          url: 'https://www.george.gov.za/notices/explore-georges-spectacular-beaches/',
          context: 'Regional beach destination',
        },
      ],
    },
  },
  ufh: {
    Alice: {
      locality: 'Alice, Raymond Mhlaba',
      officialUrl: 'https://www.ufh.ac.za/find-us',
      places: [
        {
          category: 'health',
          label: 'Victoria Hospital (Alice)',
          url: 'https://www.echealth.gov.za/index.php/document-library/patient-rights/14-sample-data-articles/130-institutions',
        },
      ],
    },
    'East London': {
      locality: 'East London, Buffalo City',
      officialUrl: 'https://www.ufh.ac.za/find-us',
      places: [
        {
          category: 'culture',
          label: 'East London Museum',
          url: 'https://elmuseum.za.org/plan-your-visit/',
        },
      ],
    },
    Bhisho: {
      locality: '50 Independence Avenue, Bhisho',
      officialUrl: 'https://www.ufh.ac.za/find-us',
      places: [
        {
          category: 'health',
          label: 'Bhisho Hospital',
          url: 'https://www.echealth.gov.za/index.php/document-library/patient-rights/14-sample-data-articles/130-institutions',
        },
      ],
    },
  },
  wsu: {
    'Mthatha (Nelson Mandela Drive)': {
      locality: 'Nelson Mandela Drive, Mthatha',
      officialUrl: 'https://www.wsu.ac.za/en/contact-us',
      places: [
        {
          category: 'culture',
          label: 'Nelson Mandela Museum (Bhunga Building)',
          url: 'https://www.nelsonmandelamuseum.org.za/contact-us/',
        },
      ],
    },
    'Buffalo City': {
      locality: 'East London and Potsdam; check your teaching site',
      officialUrl: 'https://www.wsu.ac.za/en/contact-us',
      places: [
        {
          category: 'culture',
          label: 'East London Museum',
          url: 'https://elmuseum.za.org/plan-your-visit/',
          context: 'East London city destination',
        },
      ],
    },
  },
  spu: {
    'Central Campus': {
      locality: 'Kimberley city centre',
      officialUrl:
        'https://www.spu.ac.za/wp-content/uploads/2019/08/2024-SPU-Campus-Maps-.pdf',
      places: [
        {
          category: 'culture',
          label: 'McGregor Museum',
          url: 'https://www.nationalarchives.gov.za/node/2731',
        },
      ],
    },
  },
  ufs: {
    Bloemfontein: {
      locality: 'Nelson Mandela Drive, Bloemfontein',
      officialUrl:
        'https://www.ufs.ac.za/about-the-ufs/visit-the-ufs/maps-of-our-campuses',
      places: [
        {
          category: 'health',
          label: 'Universitas Academic Hospital',
          url: 'https://www.health.fs.gov.za/files/health-facilities/mangaung/Bloemfontein%20Mangaung%20Hospitals.pdf',
        },
      ],
    },
    'South Campus': {
      locality: 'Oliver Tambo Road, Bloemfontein',
      officialUrl:
        'https://www.ufs.ac.za/about-the-ufs/visit-the-ufs/maps-of-our-campuses',
      places: [
        {
          category: 'shopping',
          label: 'Twin City Mall (Heidedal)',
          url: 'https://twincitymall.co.za/',
        },
      ],
    },
    Qwaqwa: {
      locality: 'Phuthaditjhaba',
      officialUrl:
        'https://www.ufs.ac.za/about-the-ufs/visit-the-ufs/maps-of-our-campuses',
      places: [
        {
          category: 'health',
          label: 'Mofumahadi Manapo Mopeli Regional Hospital',
          url: 'https://www.health.fs.gov.za/wp-content/uploads/2012/04/MOFUMAHADI-MANAPO-MOPELI-REGIONAL-HOSPITAL.pdf',
        },
      ],
    },
  },
  cut: {
    Bloemfontein: {
      locality: '20 President Brand Street, central Bloemfontein',
      officialUrl: 'https://www.cut.ac.za/home/contact',
      places: [
        {
          category: 'library',
          label: 'Mangaung Public Library',
          url: 'https://www.gov.za/about-government/contact-directory/legal-deposit/mangaung-public-library',
        },
      ],
    },
    Welkom: {
      locality: '1 Mothusi Road, Thabong, Welkom',
      officialUrl: 'https://www.cut.ac.za/home/contact',
      places: [
        {
          category: 'shopping',
          label: 'Goldfields Mall',
          url: 'https://dorpstraat.net/project/goldfields-mall/',
          context: 'City destination; check transport from Thabong',
        },
      ],
    },
  },
}
