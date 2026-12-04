import { useEffect, useMemo, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Bot,
  CalendarDays,
  Compass,
  ExternalLink,
  Library,
  Map as MapIcon,
  Newspaper,
  Wallet,
} from 'lucide-react'

import { EventList } from '@/components/event-list'
import { StoryRow } from '@/components/news-items'
import { OsmMap } from '@/components/osm-map'
import { CampusSwitcher, PickUniversityPrompt } from '@/components/page-header'
import { ResourceCard } from '@/components/resource-card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { UniBadge, UniversityPicker } from '@/components/university-picker'
import { nationalResources, universityResources, type Resource } from '@/data/fixtures'
import { universities } from '@/data/universities'
import { useCompanion } from '@/lib/companion-store'
import { useNews } from '@/lib/use-news'

export const Route = createFileRoute('/dashboard')({
  head: () => ({ meta: [{ title: 'My dashboard · Student Companion' }] }),
  component: Dashboard,
})

const allResources: Record<string, Resource> = Object.fromEntries(
  [...nationalResources, ...universities.flatMap(universityResources)].map((r) => [r.id, r]),
)

const tools = [
  { to: '/maps', label: 'Campus maps', icon: MapIcon, tone: 'bg-primary text-primary-foreground' },
  { to: '/study', label: 'Study hub', icon: BookOpen, tone: 'bg-sun text-sun-foreground' },
  { to: '/news', label: 'Daily news', icon: Newspaper, tone: 'bg-clay text-clay-foreground' },
  { to: '/explore', label: 'Explore nearby', icon: Compass, tone: 'bg-leaf text-white' },
  { to: '/assistant', label: 'CampusAI', icon: Bot, tone: 'bg-ink text-primary-foreground' },
] as const

function useGreeting() {
  const [greeting, setGreeting] = useState('Welcome back')
  useEffect(() => {
    const h = new Date().getHours()
    setGreeting(h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening')
  }, [])
  return greeting
}

function Dashboard() {
  const { university, ready, campusIndex, saved } = useCompanion()
  const greeting = useGreeting()
  const news = useNews()
  const savedResources = useMemo(
    () => saved.map((id) => allResources[id]).filter((r): r is Resource => Boolean(r)),
    [saved],
  )

  if (!ready) {
    return (
      <div className="mx-auto max-w-content space-y-6 px-4 py-10 sm:px-6">
        <Skeleton className="h-40 w-full rounded-3xl" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-72 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-72 rounded-2xl" />
        </div>
      </div>
    )
  }

  if (!university) {
    return (
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6">
        <h1 className="sr-only">My dashboard</h1>
        <PickUniversityPrompt what="your personalised dashboard, maps and study links" />
      </div>
    )
  }

  const campus = university.campuses[campusIndex] ?? university.campuses[0]

  return (
    <div className="mx-auto max-w-content space-y-8 px-4 py-8 sm:px-6">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-3xl bg-ink p-6 text-primary-foreground sm:p-8">
        <div className="absolute -top-20 -right-10 size-72 rounded-full opacity-30" style={{ background: `oklch(0.6 0.13 ${university.hue})` }} aria-hidden />
        <div className="absolute right-40 -bottom-24 size-52 rounded-full bg-sun/20" aria-hidden />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-sun">{greeting} 👋</p>
            <h1 className="mt-1 flex items-center gap-3 text-3xl font-extrabold sm:text-4xl">
              <UniBadge u={university} className="size-11 text-xs" />
              {university.short} dashboard
            </h1>
            <p className="mt-2 text-primary-foreground/70">
              {university.name} · {university.city}, {university.province}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary" className="rounded-full">
              <a href={university.website} target="_blank" rel="noreferrer">
                {university.lms} <ExternalLink />
              </a>
            </Button>
            <Button asChild variant="secondary" className="rounded-full">
              <a href={university.library} target="_blank" rel="noreferrer">
                <Library /> Library
              </a>
            </Button>
            <UniversityPicker>
              <Button variant="ghost" className="rounded-full text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
                Change
              </Button>
            </UniversityPicker>
          </div>
        </div>
      </section>

      {/* Tools */}
      <nav aria-label="Tools" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tools.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="group flex items-center gap-3 rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md motion-reduce:transition-none"
          >
            <span className={`grid size-10 place-items-center rounded-xl ${t.tone}`}>
              <t.icon className="size-5" />
            </span>
            <span className="font-semibold">{t.label}</span>
          </Link>
        ))}
      </nav>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map */}
        <section className="rounded-2xl border bg-card p-5 lg:col-span-2" aria-labelledby="dash-map">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="dash-map" className="flex items-center gap-2 text-lg font-bold">
              <MapIcon className="size-5 text-primary" /> {campus.name} campus
            </h2>
            <CampusSwitcher />
          </div>
          <OsmMap center={{ ...campus, label: `${university.short} · ${campus.name}` }} zoom={16} className="h-72" />
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild size="sm" className="rounded-full">
              <Link to="/maps">
                Find libraries, food & residences <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="rounded-full">
              <Link to="/explore">What’s nearby</Link>
            </Button>
          </div>
        </section>

        {/* News */}
        <section className="rounded-2xl border bg-card p-5" aria-labelledby="dash-news">
          <div className="mb-1 flex items-center justify-between">
            <h2 id="dash-news" className="flex items-center gap-2 text-lg font-bold">
              <Newspaper className="size-5 text-clay" /> Today’s news
            </h2>
            <Link to="/news" className="text-sm font-semibold text-primary hover:underline">
              All news
            </Link>
          </div>
          {news.status === 'loading' ? (
            <div className="space-y-4 pt-3" aria-busy="true">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <ul className="divide-y">
              {news.items.slice(0, 5).map((n) => (
                <li key={n.id}>
                  <StoryRow item={n} compact />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Saved */}
        <section className="lg:col-span-2" aria-labelledby="dash-saved">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="dash-saved" className="flex items-center gap-2 text-lg font-bold">
              <Bookmark className="size-5 text-primary" /> Saved resources
            </h2>
            <Link to="/study" className="text-sm font-semibold text-primary hover:underline">
              Study hub
            </Link>
          </div>
          {savedResources.length === 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-dashed bg-card p-5 text-sm text-muted-foreground sm:col-span-2">
                Nothing saved yet. Tap the bookmark on any Study hub card to pin it here. A few
                {' '}{university.short} essentials to get you started:
              </div>
              {universityResources(university)
                .slice(0, 2)
                .map((r) => (
                  <ResourceCard key={r.id} r={r} compact />
                ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {savedResources.map((r) => (
                <ResourceCard key={r.id} r={r} compact />
              ))}
            </div>
          )}
        </section>

        {/* Events + funding */}
        <section className="space-y-6" aria-labelledby="dash-events">
          <div>
            <h2 id="dash-events" className="mb-4 flex items-center gap-2 text-lg font-bold">
              <CalendarDays className="size-5 text-leaf" /> Coming up
            </h2>
            <EventList limit={3} compact />
          </div>
          <a
            href="https://my.nsfas.org.za"
            target="_blank"
            rel="noreferrer"
            className="group flex gap-4 rounded-2xl bg-sun p-5 text-sun-foreground"
          >
            <Wallet className="size-6 shrink-0" />
            <div>
              <p className="font-bold">Check your NSFAS status</p>
              <p className="text-sm opacity-80">
                Track your application, allowances and appeals on myNSFAS.
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold">
                Open myNSFAS <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </div>
          </a>
        </section>
      </div>
    </div>
  )
}
