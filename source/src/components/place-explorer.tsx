import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ExternalLink,
  Navigation,
  RefreshCw,
  Search,
} from 'lucide-react'

import { OsmMap, type MapMarker } from '@/components/osm-map'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useCompanion } from '@/lib/companion-store'
import {
  fetchPlaces,
  formatDistance,
  osmDirectionsUrl,
  osmPlaceUrl,
  type Place,
  type PlaceCategory,
} from '@/lib/osm-places'
import { cn } from '@/lib/utils'

type Result = { key: string; places: Place[] | null }
const noPlaces: Place[] = []

export function PlaceExplorer({
  categories,
  radius,
  zoom,
}: {
  categories: PlaceCategory[]
  radius: number
  zoom: number
}) {
  const { university, campusIndex } = useCompanion()
  const campus = university?.campuses[campusIndex] ?? university?.campuses[0]
  const [result, setResult] = useState<Result | null>(null)
  const [filter, setFilter] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  const key = `${campus?.lat},${campus?.lng}:${radius}:${categories.map((c) => c.id).join(',')}:${attempt}`
  const current = result?.key === key ? result : null
  const status = !current ? 'loading' : current.places ? 'ready' : 'error'
  const places = current?.places ?? noPlaces

  useEffect(() => {
    if (!campus) return
    const ctrl = new AbortController()
    fetchPlaces(campus, categories, radius, ctrl.signal)
      .then((places) => {
        if (!ctrl.signal.aborted) setResult({ key, places })
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setResult({ key, places: null })
      })
    return () => ctrl.abort()
  }, [campus, categories, radius, key])

  const byCat = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories],
  )

  const counts = useMemo(() => {
    const out: Record<string, number> = {}
    for (const p of places) out[p.category] = (out[p.category] ?? 0) + 1
    return out
  }, [places])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return places
      .filter((p) => !filter || p.category === filter)
      .filter((p) => !q || p.name.toLowerCase().includes(q))
      .slice(0, 150)
  }, [places, filter, query])

  const markers = useMemo<MapMarker[]>(
    () =>
      visible.map((p) => ({
        id: p.id,
        lat: p.lat,
        lng: p.lng,
        title: p.name,
        icon: byCat[p.category]?.icon ?? '•',
        color: byCat[p.category]?.color ?? 'var(--primary)',
      })),
    [visible, byCat],
  )

  if (!university || !campus) return null

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="order-2 lg:order-1">
        <OsmMap
          center={{ ...campus, label: `${university.short} · ${campus.name}` }}
          zoom={zoom}
          markers={markers}
          activeId={activeId}
          onSelect={(id) => {
            setActiveId(id)
            document
              .getElementById(`place-${id}`)
              ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
          }}
          className="h-[420px] lg:sticky lg:top-24 lg:h-[640px]"
        />
        <p className="mt-2 text-xs text-muted-foreground">
          ★ marks the approximate {campus.name} campus centre. Live results are
          community-mapped places around that point, including places off
          campus. Confirm hours and access with the venue. Missing something?{' '}
          <a
            className="underline underline-offset-2 hover:text-foreground"
            href={`https://www.openstreetmap.org/#map=17/${campus.lat}/${campus.lng}`}
            target="_blank"
            rel="noreferrer"
          >
            Add it on OpenStreetMap
          </a>
          .
        </p>
      </div>

      <div className="order-1 flex min-w-0 flex-col gap-3 lg:order-2">
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter places"
        >
          <Chip active={!filter} onClick={() => setFilter(null)}>
            All{' '}
            {status === 'ready' && (
              <span className="opacity-60">{places.length}</span>
            )}
          </Chip>
          {categories.map((c) => (
            <Chip
              key={c.id}
              active={filter === c.id}
              onClick={() => setFilter(filter === c.id ? null : c.id)}
              color={c.color}
            >
              <span aria-hidden>{c.icon}</span> {c.label}
              {status === 'ready' && (
                <span className="opacity-60">{counts[c.id] ?? 0}</span>
              )}
            </Chip>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places by name"
            className="bg-card pl-9"
            aria-label="Search places"
          />
        </div>

        <div className="rounded-xl border bg-card">
          {status === 'loading' && (
            <ul
              className="divide-y"
              aria-busy="true"
              aria-label="Loading places"
            >
              {Array.from({ length: 7 }).map((_, i) => (
                <li key={i} className="flex items-center gap-3 p-3">
                  <Skeleton className="size-9 rounded-lg" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </li>
              ))}
            </ul>
          )}

          {status === 'error' && (
            <div className="space-y-3 p-6 text-center">
              <AlertTriangle className="mx-auto size-6 text-clay" />
              <p className="font-medium">OpenStreetMap is busy right now</p>
              <p className="text-sm text-muted-foreground">
                The free map service limits how often places can be loaded. Give
                it a moment and try again.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveId(null)
                  setAttempt((a) => a + 1)
                }}
              >
                <RefreshCw /> Try again
              </Button>
            </div>
          )}

          {status === 'ready' && visible.length === 0 && (
            <p className="p-6 text-center text-sm text-muted-foreground">
              {places.length === 0
                ? 'No places in these categories were returned for this area.'
                : 'Nothing matches that filter — try another category.'}
            </p>
          )}

          {status === 'ready' && visible.length > 0 && (
            <ul
              className="max-h-[540px] divide-y overflow-y-auto"
              aria-label="Places"
            >
              {visible.map((p) => {
                const cat = byCat[p.category]
                const active = activeId === p.id
                return (
                  <li key={p.id} id={`place-${p.id}`}>
                    <div
                      className={cn(
                        'group flex items-start gap-3 p-3 transition-colors motion-reduce:transition-none',
                        active ? 'bg-accent' : 'hover:bg-muted/70',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveId(p.id)}
                        className="flex min-w-0 flex-1 items-start gap-3 text-left focus-visible:outline-none"
                        aria-label={`Show ${p.name} on map`}
                      >
                        <span
                          className="grid size-9 shrink-0 place-items-center rounded-lg text-base"
                          style={{
                            background: `color-mix(in oklch, ${cat?.color} 16%, transparent)`,
                          }}
                          aria-hidden
                        >
                          {cat?.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-medium">
                            {p.name}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {cat?.label} · {formatDistance(p.distance)}
                            {p.detail ? ` · ${p.detail}` : ''}
                          </span>
                        </span>
                      </button>
                      <div
                        className={cn(
                          'flex shrink-0 gap-1 transition-opacity',
                          active
                            ? 'opacity-100'
                            : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100',
                        )}
                      >
                        <Button
                          asChild
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Walking directions from campus centre to ${p.name}`}
                        >
                          <a
                            href={osmDirectionsUrl(campus, p)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Navigation />
                          </a>
                        </Button>
                        <Button
                          asChild
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Open ${p.name} on OpenStreetMap`}
                        >
                          <a
                            href={osmPlaceUrl(p.id)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <ExternalLink />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

function Chip({
  active,
  onClick,
  children,
  color,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  color?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none',
        active ? 'border-transparent text-white' : 'bg-card hover:bg-accent',
      )}
      style={active ? { background: color ?? 'var(--ink)' } : undefined}
    >
      {children}
    </button>
  )
}
