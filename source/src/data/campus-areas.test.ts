import { describe, expect, it } from 'vitest'

import { campusAreas } from './campus-areas'
import { universities } from './universities'

describe('sourced campus-area listings', () => {
  it('has at least one sourced place per selectable campus and no orphaned entries', () => {
    expect(Object.keys(campusAreas).sort()).toEqual(
      universities.map((u) => u.id).sort(),
    )
    for (const university of universities) {
      const records = campusAreas[university.id]
      expect(Object.keys(records).sort()).toEqual(
        university.campuses.map((campus) => campus.name).sort(),
      )
      for (const area of Object.values(records)) {
        expect(area.locality.trim()).not.toBe('')
        expect(new URL(area.officialUrl).protocol).toBe('https:')
        expect(area.places.length).toBeGreaterThan(0)
        expect(new Set(area.places.map((place) => place.label)).size).toBe(
          area.places.length,
        )
        for (const place of area.places)
          expect(new URL(place.url).protocol).toBe('https:')
      }
    }
  })
})
