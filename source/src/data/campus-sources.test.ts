import { describe, expect, it } from 'vitest'

import { campusSources, universitySources } from './campus-sources'
import { universities } from './universities'

describe('official campus directory', () => {
  it('provides official reference material for all 26 universities', () => {
    expect(Object.keys(universitySources).sort()).toEqual(
      universities.map(({ id }) => id).sort(),
    )
    for (const links of Object.values(universitySources))
      expect(links.length).toBeGreaterThan(0)
  })

  it('attaches campus links only to selectable campuses', () => {
    for (const [id, campuses] of Object.entries(campusSources)) {
      const valid = universities.find(
        (university) => university.id === id,
      )?.campuses
      for (const campus of Object.keys(campuses)) {
        expect(
          valid?.some(({ name }) => name === campus),
          `${id}/${campus}`,
        ).toBe(true)
      }
    }
  })

  it('only stores HTTPS references', () => {
    const lists = [
      ...Object.values(universitySources),
      ...Object.values(campusSources).flatMap(Object.values),
    ]
    for (const list of lists) {
      for (const { url } of list) expect(new URL(url).protocol).toBe('https:')
    }
  })
})
