import type { CampusAreas } from './campus-area-types'

export const eastCampusAreas: CampusAreas = {
  ukzn: {
    'Howard College': {
      locality: 'Glenwood, Durban',
      officialUrl: 'https://ukzn.ac.za/about-ukzn/directions-to-campuses/',
      places: [
        {
          category: 'library',
          label: 'Howard College Libraries',
          url: 'https://library.ukzn.ac.za/howard-college-libraries/',
          context: 'On campus',
        },
        {
          category: 'recreation',
          label: 'Durban Botanic Gardens',
          url: 'https://durbanbotanicgardens.org.za/',
          context: 'Durban city destination',
        },
      ],
    },
    Westville: {
      locality: 'University Road, Westville',
      officialUrl: 'https://ukzn.ac.za/about-ukzn/directions-to-campuses/',
      places: [
        {
          category: 'library',
          label: 'Westville Libraries',
          url: 'https://library.ukzn.ac.za/westville-libraries/',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'The Pavilion',
          url: 'https://www.pareto.co.za/portfolio/the-pavilion/',
        },
      ],
    },
    Pietermaritzburg: {
      locality: 'Scottsville, Pietermaritzburg',
      officialUrl: 'https://ukzn.ac.za/about-ukzn/directions-to-campuses/',
      places: [
        {
          category: 'library',
          label: 'Cecil Renaud Library and other branches',
          url: 'https://library.ukzn.ac.za/pietermaritzburg-libraries/',
          context: 'On campus',
        },
        {
          category: 'recreation',
          label: 'Pietermaritzburg attractions guide',
          url: 'https://www.tsogosun.com/hotel/golden-horse-hotel/attractions/',
        },
      ],
    },
    Edgewood: {
      locality: 'Richmond and Mariannhill Roads, Pinetown',
      officialUrl: 'https://ukzn.ac.za/about-ukzn/directions-to-campuses/',
      places: [
        {
          category: 'library',
          label: 'Edgewood Library',
          url: 'https://library.ukzn.ac.za/edgewood/',
          context: 'On campus',
        },
        {
          category: 'library',
          label: 'Pinetown Public Library',
          url: 'https://www.durban.gov.za/storage/PDF%20Documents/Libraries/Library%20Locations.pdf#page=2',
        },
      ],
    },
    'Medical School': {
      locality: 'Umbilo Road, Durban',
      officialUrl: 'https://ukzn.ac.za/about-ukzn/directions-to-campuses/',
      places: [
        {
          category: 'library',
          label: 'Medical School Library',
          url: 'https://library.ukzn.ac.za/medical-school-library/',
          context: 'On campus',
        },
        {
          category: 'health',
          label: 'Victoria Mxenge Hospital',
          url: 'https://www.kznhealth.gov.za/victoria-mxenge-hospital/',
        },
      ],
    },
  },
  dut: {
    'Steve Biko': {
      locality: 'Berea, Durban',
      officialUrl: 'https://www.dut.ac.za/student_services/campus-locations/',
      places: [
        {
          category: 'services',
          label: 'Steve Biko site map',
          url: 'https://library.dut.ac.za/wp-content/uploads/2023/11/Steve-Biko-site-map.pdf',
          context: 'On campus',
        },
        {
          category: 'recreation',
          label: 'Durban Botanic Gardens',
          url: 'https://durbanbotanicgardens.org.za/',
          context: 'Durban city destination',
        },
      ],
    },
    Ritson: {
      locality: 'Berea, Durban',
      officialUrl: 'https://www.dut.ac.za/student_services/campus-locations/',
      places: [
        {
          category: 'services',
          label: 'DUT maps and directions',
          url: 'https://www.dut.ac.za/maps/',
          context: 'University campus maps',
        },
        {
          category: 'recreation',
          label: 'Durban Botanic Gardens',
          url: 'https://durbanbotanicgardens.org.za/',
          context: 'Durban city destination',
        },
      ],
    },
    'ML Sultan': {
      locality: 'Durban',
      officialUrl: 'https://www.dut.ac.za/student_services/campus-locations/',
      places: [
        {
          category: 'library',
          label: 'M L Sultan site map and library information',
          url: 'https://library.dut.ac.za/wp-content/uploads/2023/11/ML-Sultan-site-map.pdf',
          context: 'On campus',
        },
        {
          category: 'recreation',
          label: 'Durban Botanic Gardens',
          url: 'https://durbanbotanicgardens.org.za/',
          context: 'Durban city destination',
        },
      ],
    },
    'City Campus': {
      locality: 'Durban',
      officialUrl: 'https://www.dut.ac.za/student_services/campus-locations/',
      places: [
        {
          category: 'services',
          label: 'DUT maps and directions',
          url: 'https://www.dut.ac.za/maps/',
          context: 'University campus maps',
        },
        {
          category: 'recreation',
          label: 'Durban Botanic Gardens',
          url: 'https://durbanbotanicgardens.org.za/',
          context: 'Durban city destination',
        },
      ],
    },
    'Riverside Campus': {
      locality: 'Scottsville, Pietermaritzburg',
      officialUrl: 'https://www.dut.ac.za/student_services/campus-locations/',
      places: [
        {
          category: 'library',
          label: 'DUT Library portal',
          url: 'https://library.dut.ac.za/',
          context: 'University library directory',
        },
        {
          category: 'recreation',
          label: 'Pietermaritzburg attractions guide',
          url: 'https://www.tsogosun.com/hotel/golden-horse-hotel/attractions/',
        },
      ],
    },
    'Indumiso Campus': {
      locality: 'Edendale, Pietermaritzburg',
      officialUrl: 'https://www.dut.ac.za/student_services/campus-locations/',
      places: [
        {
          category: 'services',
          label: 'DUT maps and directions',
          url: 'https://www.dut.ac.za/maps/',
          context: 'University campus maps',
        },
        {
          category: 'health',
          label: 'Harry Gwala Regional Hospital',
          url: 'https://www2.kznhealth.gov.za/harrygwalahospital.htm',
        },
      ],
    },
  },
  unizulu: {
    KwaDlangezwa: {
      locality: 'KwaDlangezwa',
      officialUrl: 'https://library.unizulu.ac.za/lis/locate_us',
      places: [
        {
          category: 'library',
          label: 'Main campus library',
          url: 'https://library.unizulu.ac.za/lis/locate_us',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Empangeni Centre',
          url: 'https://empangenimall.co.za/Pages/About',
          context: 'In neighbouring Empangeni',
        },
      ],
    },
    'Richards Bay': {
      locality: 'Richards Bay',
      officialUrl: 'https://library.unizulu.ac.za/lis/locate_us',
      places: [
        {
          category: 'library',
          label: 'Richards Bay Campus Library',
          url: 'https://library.unizulu.ac.za/lis/locate_us',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Boardwalk Inkwazi',
          url: 'https://boardwalkinkwazi.co.za/about-us/',
        },
      ],
    },
  },
  mut: {
    Umlazi: {
      locality: 'Umlazi, eThekwini',
      officialUrl: 'https://www.mut.ac.za/contact-us/',
      places: [
        {
          category: 'library',
          label: 'MUT Library Services',
          url: 'https://www.mut.ac.za/library-services/',
          context: 'University library',
        },
        {
          category: 'shopping',
          label: 'Umlazi Mega City',
          url: 'https://www.umlazimegacity.co.za/',
        },
      ],
    },
  },
  ul: {
    Turfloop: {
      locality: 'Mankweng, Polokwane municipality',
      officialUrl: 'https://www.ul.ac.za/',
      places: [
        {
          category: 'library',
          label: 'UL Library Services',
          url: 'https://www.ul.ac.za/library/library-services/',
          context: 'University library',
        },
        {
          category: 'health',
          label: 'Mankweng Clinic',
          url: 'https://www.ldoh.gov.za/health-facilities/clinic/81',
        },
      ],
    },
  },
  univen: {
    Thohoyandou: {
      locality: 'Thohoyandou',
      officialUrl: 'https://www.univen.ac.za/contact/directions/',
      places: [
        {
          category: 'library',
          label: 'UNIVEN Library',
          url: 'https://library.univen.ac.za/about/contact/',
          context: 'University library',
        },
        {
          category: 'shopping',
          label: 'Thavhani Mall',
          url: 'https://thavhanimall.co.za/',
        },
      ],
    },
  },
  ump: {
    Mbombela: {
      locality: 'Mbombela',
      officialUrl: 'https://www.ump.ac.za/About-us/Campuses/Mbombela-Campus',
      places: [
        {
          category: 'library',
          label: 'UMP library services at Mbombela and Siyabuswa',
          url: 'https://www.ump.ac.za/library',
          context: 'University library directory',
        },
        {
          category: 'recreation',
          label: 'Lowveld National Botanical Garden',
          url: 'https://www.sanbi.org/gardens/lowveld/',
        },
      ],
    },
    Siyabuswa: {
      locality: 'Siyabuswa',
      officialUrl: 'https://www.ump.ac.za/About-us/Campuses/Siyabuswa-Campus',
      places: [
        {
          category: 'library',
          label: 'UMP library services at Mbombela and Siyabuswa',
          url: 'https://www.ump.ac.za/library',
          context: 'University library directory',
        },
        {
          category: 'services',
          label: 'Dr JS Moroka municipal offices',
          url: 'https://www.moroka.gov.za/?page_id=158',
        },
      ],
    },
  },
  nwu: {
    Potchefstroom: {
      locality: 'Potchefstroom',
      officialUrl: 'https://www.nwu.ac.za/content/maps-and-directions-io',
      places: [
        {
          category: 'library',
          label: 'Ferdinand Postma Library',
          url: 'https://library.nwu.ac.za/potchefstroom-library',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'MooiRivier Mall',
          url: 'https://attacq.co.za/our-precincts/potchefstroom',
        },
      ],
    },
    Mahikeng: {
      locality: 'Mmabatho, Mahikeng',
      officialUrl: 'https://www.nwu.ac.za/content/maps-and-directions-io',
      places: [
        {
          category: 'library',
          label: 'Mahikeng Library',
          url: 'https://library.nwu.ac.za/mahikeng-library',
          context: 'On campus',
        },
        {
          category: 'health',
          label: 'Dis-Chem at Mega City',
          url: 'https://www.dischem.co.za/mega-city-mall-mafikeng',
        },
      ],
    },
    Vanderbijlpark: {
      locality: 'Vanderbijlpark, Gauteng',
      officialUrl: 'https://www.nwu.ac.za/content/maps-and-directions-io',
      places: [
        {
          category: 'library',
          label: 'Vanderbijlpark Library',
          url: 'https://library.nwu.ac.za/vanderbijlpark-library',
          context: 'On campus',
        },
        {
          category: 'shopping',
          label: 'Vaal Mall',
          url: 'https://vaalmallshopping.co.za/contact/',
        },
      ],
    },
  },
}
