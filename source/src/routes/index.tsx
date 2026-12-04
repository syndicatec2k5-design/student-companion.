import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  Bot,
  Compass,
  Lock,
  Map,
  Newspaper,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { UniBadge, UniversityPicker } from '@/components/university-picker'
import { universities } from '@/data/universities'
import { useCompanion } from '@/lib/companion-store'

export const Route = createFileRoute('/')({
  component: Home,
})

const features = [
  {
    to: '/maps',
    icon: Map,
    title: 'Campus maps',
    body: 'Libraries, residences, lecture venues, cafeterias and clinics around your campus — live from OpenStreetMap.',
    tone: 'bg-primary text-primary-foreground',
  },
  {
    to: '/study',
    icon: BookOpen,
    title: 'Study hub',
    body: 'Past exam papers, your learning platform, library catalogue, NSFAS and bursaries — one tap away.',
    tone: 'bg-sun text-sun-foreground',
  },
  {
    to: '/news',
    icon: Newspaper,
    title: 'Daily news',
    body: 'Education headlines, university announcements and funding updates that affect SA students.',
    tone: 'bg-clay text-clay-foreground',
  },
  {
    to: '/explore',
    icon: Compass,
    title: 'Explore nearby',
    body: 'Food, shopping centres, taxis and buses, gyms and things to do around campus, plus student events.',
    tone: 'bg-leaf text-white',
  },
  {
    to: '/assistant',
    icon: Bot,
    title: 'CampusAI',
    body: 'Ask a question in plain language and get pointed to the right resource. Preview version.',
    tone: 'bg-ink text-primary-foreground',
  },
] as const

const principles = [
  { icon: Wallet, title: 'Free, always', body: 'No subscriptions, no paywalls and no registration to get started.' },
  { icon: Lock, title: 'Private by default', body: 'Your university choice and saved links stay on your device.' },
  { icon: Smartphone, title: 'Data-light & mobile', body: 'Designed for phones first, so it works on the go.' },
  {
    icon: ShieldCheck,
    title: 'Independent',
    body: 'Resources are researched and organised independently. No university affiliation or endorsement is claimed.',
  },
]

function Home() {
  const navigate = useNavigate()
  const { setUniversity } = useCompanion()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grain absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto grid max-w-content items-center gap-10 px-4 pt-10 pb-14 sm:px-6 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-medium">
              <span className="size-2 rounded-full bg-leaf" /> Free for every student · No sign-up
            </p>
            <h1 className="text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl">
              Student Companion
              <span className="mt-2 block text-primary">
                your campus, <span className="relative whitespace-nowrap">
                  sorted
                  <svg viewBox="0 0 200 14" className="absolute -bottom-2 left-0 h-3 w-full text-sun" aria-hidden preserveAspectRatio="none">
                    <path d="M2 10 C 50 2, 120 2, 198 8" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
                .
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Campus maps, study resources, student news and nearby places for South African
              university students — in one place, so you spend less time searching across
              websites and more time on what matters.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <UniversityPicker onPicked={() => void navigate({ to: '/dashboard' })}>
                <Button size="lg" className="h-12 rounded-full px-6 text-base">
                  Choose your university <ArrowRight />
                </Button>
              </UniversityPicker>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6 text-base">
                <Link to="/study">Browse the Study hub</Link>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                ['26', 'public universities'],
                ['5', 'tools in one place'],
                ['R0', 'always free'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-extrabold">{n}</dt>
                  <dd className="text-sm text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] bg-sun/50" aria-hidden />
            <img
              src="/img/hero-campus.png"
              srcSet="/.netlify/images?url=/img/hero-campus.png&w=640&fm=webp&q=80 640w, /img/hero-campus.png 1100w"
              sizes="(min-width: 1024px) 560px, 100vw"
              alt="Illustration of students walking and studying on a South African campus lawn under jacaranda trees"
              width={1376}
              height={768}
              className="aspect-[16/10] w-full rounded-[1.6rem] border-4 border-card object-cover shadow-xl"
              fetchPriority="high"
            />
            <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border bg-card p-3 pr-4 shadow-lg sm:left-8">
              <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <div className="text-sm">
                <p className="font-semibold">“Where’s the closest library?”</p>
                <p className="text-muted-foreground">Ask CampusAI · preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Everything you keep searching for</h2>
          <p className="mt-3 text-muted-foreground">
            Five tools built around the questions students ask every week.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {features.map((f, i) => (
            <Link
              key={f.to}
              to={f.to}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg motion-reduce:transition-none ${
                i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div>
                <span className={`mb-5 grid size-12 place-items-center rounded-xl ${f.tone}`}>
                  <f.icon className="size-6" />
                </span>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.body}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Open {f.title}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Universities */}
      <section className="border-y bg-secondary/60">
        <div className="mx-auto max-w-content px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-extrabold">Built for all 26 public universities</h2>
              <p className="mt-2 text-muted-foreground">
                Tap yours to open a personalised dashboard.
              </p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {universities.map((u) => (
              <li key={u.id}>
                <button
                  type="button"
                  onClick={() => {
                    setUniversity(u.id)
                    void navigate({ to: '/dashboard' })
                  }}
                  className="flex items-center gap-2 rounded-full border bg-card py-1 pr-4 pl-1 text-sm font-medium transition-colors hover:border-primary hover:bg-accent motion-reduce:transition-none"
                  title={u.name}
                >
                  <UniBadge u={u} className="size-7 rounded-full text-[9px]" />
                  {u.short}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-3xl font-extrabold">Made with students, not for clicks</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.title} className="rounded-2xl border bg-card p-5">
              <p.icon className="mb-4 size-6 text-primary" />
              <h3 className="font-bold">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-content px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12">
          <div className="absolute -top-16 -right-16 size-64 rounded-full bg-sun/30" aria-hidden />
          <div className="absolute -bottom-20 left-1/3 size-48 rounded-full bg-clay/30" aria-hidden />
          <div className="relative max-w-xl">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Start with your campus</h2>
            <p className="mt-3 text-primary-foreground/80">
              Pick your university once and Student Companion lines up maps, study links and
              nearby places for it.
            </p>
            <UniversityPicker onPicked={() => void navigate({ to: '/dashboard' })}>
              <Button size="lg" variant="secondary" className="mt-6 h-12 rounded-full px-6 text-base">
                Choose your university <ArrowRight />
              </Button>
            </UniversityPicker>
          </div>
        </div>
      </section>
    </>
  )
}
