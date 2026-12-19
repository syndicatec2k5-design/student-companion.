import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CampusDirectory } from './campus-directory'
import { campusSources, universitySources } from '@/data/campus-sources'
import { universities } from '@/data/universities'

describe('campus directory', () => {
  it('covers every institution with official guides and uses valid campus keys', () => {
    for (const university of universities) {
      expect(universitySources[university.id]?.length).toBeGreaterThan(0)
      for (const [campusName, sources] of Object.entries(
        campusSources[university.id] ?? {},
      )) {
        expect(university.campuses.map((campus) => campus.name)).toContain(
          campusName,
        )
        expect(sources.length).toBeGreaterThan(0)
        for (const source of sources)
          expect(new URL(source.url).protocol).toBe('https:')
      }
    }
  })

  it('renders official university links and an area map even without live results', () => {
    const university = universities.find((item) => item.id === 'wits')!
    const campus = university.campuses[0]
    render(<CampusDirectory university={university} campus={campus} />)
    expect(
      screen.getByRole('heading', { name: campus.name }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Open campus area map' }),
    ).toHaveAttribute('href', expect.stringContaining('openstreetmap.org'))
    expect(
      within(
        screen.getByRole('list', { name: 'University-wide links' }),
      ).getAllByRole('link').length,
    ).toBeGreaterThan(1)
  })
})
