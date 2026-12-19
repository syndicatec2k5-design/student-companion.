import { BookOpen, ExternalLink, Map, MapPin, Users } from 'lucide-react'

import { campusSources, universitySources } from '@/data/campus-sources'
import type { Campus, University } from '@/data/universities'

const icons = { library: BookOpen, map: Map, support: Users } as const

export function CampusDirectory({
  university,
  campus,
}: {
  university: University
  campus: Campus
}) {
  const campusLinks = campusSources[university.id]?.[campus.name] ?? []
  const universityLinks = universitySources[university.id] ?? []
  const mainLinks = [
    ...universityLinks,
    {
      label: 'University library website',
      url: university.library,
      category: 'library' as const,
    },
    {
      label: 'University website',
      url: university.website,
      category: 'support' as const,
    },
  ].filter(
    (item, index, all) =>
      all.findIndex(
        (entry) => entry.url.replace(/\/$/, '') === item.url.replace(/\/$/, ''),
      ) === index,
  )

  function link(item: (typeof mainLinks)[number]) {
    const Icon = icons[item.category]
    return (
      <li key={item.url + item.label}>
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="flex h-full items-start gap-2 rounded-lg border bg-background p-3 text-sm font-medium hover:bg-accent"
        >
          <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          <span className="flex-1">{item.label}</span>
          <ExternalLink
            aria-hidden
            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
          />
        </a>
      </li>
    )
  }

  return (
    <section
      aria-labelledby="campus-directory-heading"
      className="space-y-4 rounded-xl border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">
            Official campus information
          </p>
          <h2
            id="campus-directory-heading"
            className="font-display text-2xl font-bold"
          >
            {campus.name}
          </h2>
        </div>
        <a
          href={`https://www.openstreetmap.org/?mlat=${campus.lat}&mlon=${campus.lng}#map=16/${campus.lat}/${campus.lng}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          <MapPin aria-hidden className="size-4" /> Open campus area map
        </a>
      </div>
      {campusLinks.length ? (
        <ul
          aria-label="Official links for this campus"
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {campusLinks.map(link)}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          No separate campus guide has been verified here. Use the
          university-wide links below to confirm locations, opening hours and
          access.
        </p>
      )}
      <div className="space-y-2">
        <h3 id="university-directory-heading" className="text-sm font-semibold">
          University-wide links
        </h3>
        <ul
          aria-labelledby="university-directory-heading"
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {mainLinks.map(link)}
        </ul>
      </div>
    </section>
  )
}
