import { ExternalLink, MapPin } from 'lucide-react'

import { campusAreas } from '@/data/campus-areas'
import type { Campus, University } from '@/data/universities'
import type { AreaCategory } from '@/data/campus-area-types'

const labels: Record<AreaCategory, string> = {
  library: 'Library',
  health: 'Health',
  transport: 'Transport',
  shopping: 'Shopping',
  culture: 'Culture',
  recreation: 'Recreation',
  services: 'Services',
}

export function CampusAreaGuide({
  university,
  campus,
}: {
  university: University
  campus: Campus
}) {
  const area = campusAreas[university.id]?.[campus.name]
  if (!area) return null
  return (
    <section
      aria-labelledby="area-heading"
      className="space-y-4 rounded-xl border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-primary">
            <MapPin className="size-4" aria-hidden /> {area.locality}
          </p>
          <h2
            id="area-heading"
            className="mt-1 font-display text-2xl font-bold"
          >
            Campus and local area
          </h2>
        </div>
        <a
          href={area.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Official campus information{' '}
          <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
      <p className="text-sm text-muted-foreground">
        Starter guide, not a complete list. Wider-area listings may need
        transport. Check the source for hours, access and directions.
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {area.places.map((place) => (
          <li key={place.label}>
            <a
              href={place.url}
              target="_blank"
              rel="noreferrer"
              className="flex h-full items-start justify-between gap-3 rounded-lg border bg-background p-3 hover:bg-accent"
            >
              <span className="min-w-0">
                <span className="block text-xs font-semibold tracking-wide text-primary uppercase">
                  {labels[place.category]}
                </span>
                <span className="block font-medium">{place.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {place.context ?? 'In the wider area'}
                </span>
              </span>
              <ExternalLink
                className="mt-1 size-4 shrink-0 text-muted-foreground"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
