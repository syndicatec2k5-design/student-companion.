import { describe, expect, it, vi } from 'vitest'

import { campusCategories, fetchPlaces, normalizePlaces } from './osm-places'

const campus = { lat: -33.9577, lng: 18.4612 }

describe('campus places', () => {
  it('keeps distinct branches, drops duplicate and private entries, and supports unnamed toilets', () => {
    const node = (id: number, lat: number, tags: Record<string, string>) => ({
      type: 'node',
      id,
      lat,
      lon: campus.lng,
      tags,
    })
    const places = normalizePlaces(
      [
        node(1, campus.lat, { amenity: 'library', name: 'Library' }),
        node(2, campus.lat + 0.00005, { amenity: 'library', name: 'Library' }),
        node(3, campus.lat + 0.005, { amenity: 'library', name: 'Library' }),
        node(4, campus.lat, {
          amenity: 'library',
          name: 'Private study room',
          access: 'private',
        }),
        node(5, campus.lat + 0.002, {
          amenity: 'toilets',
          wheelchair: 'limited',
        }),
        node(6, campus.lat + 0.02, {
          amenity: 'library',
          name: 'Outside radius',
        }),
        node(7, campus.lat, { highway: 'bus_stop', name: 'Campus Gate' }),
      ],
      campus,
      campusCategories,
      1200,
    )
    expect(places.map((place) => place.id)).toEqual([
      'node/1',
      'node/7',
      'node/5',
      'node/3',
    ])
    expect(places[2]).toMatchObject({
      name: 'Toilets',
      detail: 'Limited wheelchair access tagged',
    })
  })

  it('falls back to the second provider when the first returns incomplete data', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json({ elements: [], remark: 'timed out' }),
      )
      .mockResolvedValueOnce(
        Response.json({
          elements: [
            {
              type: 'node',
              id: 7,
              lat: campus.lat,
              lon: campus.lng,
              tags: { amenity: 'library', name: 'Test library' },
            },
          ],
        }),
      )
    vi.stubGlobal('fetch', fetcher)
    try {
      const places = await fetchPlaces(campus, campusCategories, 987)
      expect(places).toMatchObject([
        { name: 'Test library', category: 'library' },
      ])
      expect(fetcher).toHaveBeenCalledTimes(2)
      expect(decodeURIComponent(fetcher.mock.calls[0][1].body)).toContain(
        '["amenity"="toilets"](around:',
      )
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
