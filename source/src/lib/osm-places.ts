/**
 * Live place lookups from OpenStreetMap via the public Overpass API.
 * Runs in the browser; results are cached for the session.
 */

export type Tags = Record<string, string>

export type PlaceCategory = {
  id: string
  label: string
  icon: string
  /** CSS colour for pins and chips */
  color: string
  /** Overpass tag filters, e.g. `["amenity"="library"]` */
  selectors: string[]
  unnamedLabel?: string
  test: (t: Tags) => boolean
}

export type Place = {
  id: string
  name: string
  lat: number
  lng: number
  category: string
  distance: number
  detail?: string
}

const is = (t: Tags, k: string, values: string[]) => values.includes(t[k] ?? '')

const transport: PlaceCategory = {
  id: 'transport',
  label: 'Transport',
  icon: '🚌',
  color: 'oklch(0.43 0.085 195)',
  selectors: [
    '["railway"="station"]',
    '["amenity"~"^(bus_station|taxi)$"]',
    '["highway"="bus_stop"]',
  ],
  test: (t) =>
    t.railway === 'station' ||
    is(t, 'amenity', ['bus_station', 'taxi']) ||
    t.highway === 'bus_stop',
}

export const campusCategories: PlaceCategory[] = [
  {
    id: 'library',
    label: 'Libraries',
    icon: '📚',
    color: 'oklch(0.43 0.085 195)',
    selectors: ['["amenity"="library"]'],
    test: (t) => t.amenity === 'library',
  },
  {
    id: 'lecture',
    label: 'Lecture venues',
    icon: '🎓',
    color: 'oklch(0.45 0.12 265)',
    selectors: [
      '["building"~"^(university|college)$"]',
      '["amenity"="lecture_hall"]',
    ],
    test: (t) =>
      is(t, 'building', ['university', 'college']) ||
      t.amenity === 'lecture_hall',
  },
  {
    id: 'food',
    label: 'Cafeterias & food',
    icon: '🍽️',
    color: 'oklch(0.62 0.15 40)',
    selectors: ['["amenity"~"^(cafe|restaurant|fast_food|food_court)$"]'],
    test: (t) =>
      is(t, 'amenity', ['cafe', 'restaurant', 'fast_food', 'food_court']),
  },
  {
    id: 'residence',
    label: 'Residences',
    icon: '🏠',
    color: 'oklch(0.6 0.11 150)',
    selectors: ['["building"="dormitory"]', '["residential"="university"]'],
    test: (t) => t.building === 'dormitory' || t.residential === 'university',
  },
  {
    id: 'health',
    label: 'Health & pharmacy',
    icon: '➕',
    color: 'oklch(0.58 0.2 25)',
    selectors: ['["amenity"~"^(clinic|pharmacy|doctors|hospital)$"]'],
    test: (t) =>
      is(t, 'amenity', ['clinic', 'pharmacy', 'doctors', 'hospital']),
  },
  {
    id: 'sport',
    label: 'Sport & recreation',
    icon: '🏃',
    color: 'oklch(0.7 0.15 85)',
    selectors: [
      '["leisure"~"^(sports_centre|stadium|swimming_pool|fitness_centre)$"]',
    ],
    test: (t) =>
      is(t, 'leisure', [
        'sports_centre',
        'stadium',
        'swimming_pool',
        'fitness_centre',
      ]),
  },
  transport,
  {
    id: 'printing',
    label: 'Printing & stationery',
    icon: '🖨️',
    color: 'oklch(0.46 0.08 275)',
    selectors: ['["shop"~"^(copyshop|stationery|books)$"]'],
    test: (t) => is(t, 'shop', ['copyshop', 'stationery', 'books']),
  },
  {
    id: 'services',
    label: 'Student services & security',
    icon: 'ℹ️',
    color: 'oklch(0.47 0.1 245)',
    selectors: [
      '["office"~"^(educational_institution|security)$"]',
      '["amenity"="police"]',
    ],
    test: (t) =>
      is(t, 'office', ['educational_institution', 'security']) ||
      t.amenity === 'police',
  },
  {
    id: 'toilets',
    label: 'Toilets',
    icon: '🚻',
    color: 'oklch(0.45 0.09 215)',
    unnamedLabel: 'Toilets',
    selectors: ['["amenity"="toilets"]'],
    test: (t) => t.amenity === 'toilets',
  },
  {
    id: 'parking',
    label: 'Parking',
    icon: '🅿️',
    color: 'oklch(0.5 0.08 255)',
    selectors: ['["amenity"~"^(parking|bicycle_parking)$"]'],
    test: (t) => is(t, 'amenity', ['parking', 'bicycle_parking']),
  },
  {
    id: 'money',
    label: 'ATMs & banks',
    icon: '💳',
    color: 'oklch(0.5 0.05 220)',
    selectors: ['["amenity"~"^(atm|bank)$"]'],
    test: (t) => is(t, 'amenity', ['atm', 'bank']),
  },
]

export const nearbyCategories: PlaceCategory[] = [
  {
    id: 'eat',
    label: 'Restaurants',
    icon: '🍔',
    color: 'oklch(0.62 0.15 40)',
    selectors: ['["amenity"~"^(restaurant|fast_food|cafe)$"]'],
    test: (t) => is(t, 'amenity', ['restaurant', 'fast_food', 'cafe']),
  },
  {
    id: 'shop',
    label: 'Shopping',
    icon: '🛍️',
    color: 'oklch(0.55 0.12 300)',
    selectors: [
      '["shop"~"^(mall|supermarket|stationery|books|department_store)$"]',
    ],
    test: (t) =>
      is(t, 'shop', [
        'mall',
        'supermarket',
        'stationery',
        'books',
        'department_store',
      ]),
  },
  transport,
  {
    id: 'gym',
    label: 'Gyms',
    icon: '🏋️',
    color: 'oklch(0.6 0.11 150)',
    selectors: ['["leisure"="fitness_centre"]'],
    test: (t) => t.leisure === 'fitness_centre',
  },
  {
    id: 'fun',
    label: 'Entertainment',
    icon: '🎬',
    color: 'oklch(0.7 0.15 85)',
    selectors: [
      '["amenity"~"^(cinema|theatre|arts_centre|pub|bar|nightclub)$"]',
      '["leisure"="park"]',
    ],
    test: (t) =>
      is(t, 'amenity', [
        'cinema',
        'theatre',
        'arts_centre',
        'pub',
        'bar',
        'nightclub',
      ]) || t.leisure === 'park',
  },
]

const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
]

const cache = new Map<string, Place[]>()

export function distanceMetres(
  aLat: number,
  aLng: number,
  bLat: number,
  bLng: number,
) {
  const R = 6371000
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(bLat - aLat)
  const dLng = toRad(bLng - aLng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function formatDistance(m: number) {
  return m < 1000
    ? `${Math.round(m / 10) * 10} m`
    : `${(m / 1000).toFixed(1)} km`
}

function describe(t: Tags) {
  const street = [t['addr:housenumber'], t['addr:street']]
    .filter(Boolean)
    .join(' ')
  const wheelchair = (
    {
      yes: 'Wheelchair access tagged',
      limited: 'Limited wheelchair access tagged',
      no: 'No wheelchair access tagged',
    } as Record<string, string>
  )[t.wheelchair]
  return (
    [street, t.cuisine?.replace(/_/g, ' ').replace(/;/g, ', '), wheelchair]
      .filter(Boolean)
      .join(' · ') || undefined
  )
}

type OverpassElement = {
  type: string
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Tags
}

export async function fetchPlaces(
  center: { lat: number; lng: number },
  categories: PlaceCategory[],
  radius: number,
  signal?: AbortSignal,
): Promise<Place[]> {
  const key = `${center.lat},${center.lng},${radius},${categories.map((c) => c.id).join()}`
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')
  const hit = cache.get(key)
  if (hit) return hit

  const body = categories
    .flatMap((c) =>
      c.selectors.map(
        (selector) =>
          `nwr${selector}${c.unnamedLabel ? '' : '["name"]'}(around:${radius},${center.lat},${center.lng});`,
      ),
    )
    .join('')
  const query = `[out:json][timeout:25];(${body});out center tags 800;`

  let lastError: unknown
  for (const endpoint of ENDPOINTS) {
    const controller = new AbortController()
    const abort = () => controller.abort()
    signal?.addEventListener('abort', abort, { once: true })
    const timeout = setTimeout(abort, 12_000)
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      })
      if (!res.ok) throw new Error(`Overpass responded ${res.status}`)
      const json = (await res.json()) as {
        elements?: OverpassElement[]
        remark?: string
      }
      if (!Array.isArray(json.elements) || json.remark)
        throw new Error('Incomplete OpenStreetMap response')
      const places = normalizePlaces(json.elements, center, categories, radius)
      cache.set(key, places)
      return places
    } catch (err) {
      if (signal?.aborted) throw err
      lastError = err
    } finally {
      clearTimeout(timeout)
      signal?.removeEventListener('abort', abort)
    }
  }
  throw lastError ?? new Error('Could not reach OpenStreetMap')
}

export function normalizePlaces(
  elements: OverpassElement[],
  center: { lat: number; lng: number },
  categories: PlaceCategory[],
  radius: number,
): Place[] {
  const places: Place[] = []
  for (const el of elements) {
    if (
      !['node', 'way', 'relation'].includes(el.type) ||
      !Number.isSafeInteger(el.id)
    )
      continue
    const tags = el.tags ?? {}
    if (is(tags, 'access', ['private', 'no'])) continue
    const lat = el.lat ?? el.center?.lat
    const lng = el.lon ?? el.center?.lon
    if (
      lat == null ||
      lng == null ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng)
    )
      continue
    const cat = categories.find((c) => c.test(tags))
    const name = tags.name?.trim() || cat?.unnamedLabel
    if (!cat || !name) continue
    const distance = distanceMetres(center.lat, center.lng, lat, lng)
    if (distance > radius) continue
    if (
      places.some(
        (p) =>
          p.id === `${el.type}/${el.id}` ||
          (p.category === cat.id &&
            p.name.toLowerCase() === name.toLowerCase() &&
            distanceMetres(p.lat, p.lng, lat, lng) < 20),
      )
    )
      continue
    places.push({
      id: `${el.type}/${el.id}`,
      name,
      lat,
      lng,
      category: cat.id,
      distance,
      detail: describe(tags),
    })
  }
  return places.sort((a, b) => a.distance - b.distance)
}

export function osmDirectionsUrl(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number },
) {
  return `https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=${from.lat}%2C${from.lng}%3B${to.lat}%2C${to.lng}`
}

export function osmPlaceUrl(id: string) {
  return `https://www.openstreetmap.org/${id}`
}
