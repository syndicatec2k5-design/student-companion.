import { useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { BookOpen, GraduationCap, Phone, Search } from 'lucide-react'

import { PageHeader } from '@/components/page-header'
import { ResourceCard } from '@/components/resource-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UniBadge, UniversityPicker } from '@/components/university-picker'
import { nationalResources, universityResources, type ResourceCategory } from '@/data/fixtures'
import { useCompanion } from '@/lib/companion-store'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/study')({
  head: () => ({ meta: [{ title: 'Study hub · Student Companion' }] }),
  component: StudyHub,
})

const categories: (ResourceCategory | 'All')[] = [
  'All',
  'Funding',
  'Learning',
  'Research',
  'Wellbeing',
  'Admissions',
]

function StudyHub() {
  const { university } = useCompanion()
  const [category, setCategory] = useState<ResourceCategory | 'All'>('All')
  const [query, setQuery] = useState('')

  const uniLinks = useMemo(() => (university ? universityResources(university) : []), [university])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return nationalResources.filter(
      (r) =>
        (category === 'All' || r.category === category) &&
        (!q ||
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.tags?.some((t) => t.includes(q))),
    )
  }, [category, query])

  return (
    <>
      <PageHeader
        eyebrow="Study hub"
        icon={<BookOpen className="size-4" />}
        title="Past papers, learning platforms, libraries and funding — all linked"
      >
        Every link goes straight to the official source. Bookmark the ones you use and they’ll
        appear on your dashboard.
      </PageHeader>

      <div className="mx-auto max-w-content space-y-12 px-4 py-10 sm:px-6">
        {/* University block */}
        <section aria-labelledby="uni-links">
          {university ? (
            <>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <UniBadge u={university} />
                <div>
                  <h2 id="uni-links" className="text-2xl font-bold">
                    {university.short} essentials
                  </h2>
                  <p className="text-sm text-muted-foreground">{university.name}</p>
                </div>
                <UniversityPicker>
                  <Button variant="outline" size="sm" className="ml-auto rounded-full">
                    Change
                  </Button>
                </UniversityPicker>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {uniLinks.map((r) => (
                  <ResourceCard key={r.id} r={r} compact />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed bg-card p-6 sm:flex-row sm:items-center">
              <GraduationCap className="size-8 text-primary" />
              <div className="flex-1">
                <h2 id="uni-links" className="text-lg font-bold">
                  Add your university’s learning platform, library and past papers
                </h2>
                <p className="text-sm text-muted-foreground">
                  Pick your university to see links tailored to it.
                </p>
              </div>
              <UniversityPicker>
                <Button className="rounded-full">Choose university</Button>
              </UniversityPicker>
            </div>
          )}
        </section>

        {/* National resources */}
        <section aria-labelledby="national">
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="national" className="text-2xl font-bold">
                National resources
              </h2>
              <p className="text-sm text-muted-foreground">
                Funding, open learning and research tools for every student.
              </p>
            </div>
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resources"
                className="bg-card pl-9"
                aria-label="Search resources"
              />
            </div>
          </div>
          <div className="mb-5 flex flex-wrap gap-1.5" role="group" aria-label="Category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none',
                  category === c ? 'border-ink bg-ink text-primary-foreground' : 'bg-card hover:bg-accent',
                )}
              >
                {c}
              </button>
            ))}
          </div>
          {filtered.length === 0 ? (
            <p className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">
              No resources match “{query}”. Try “bursary”, “journals” or “maths”.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r) => (
                <ResourceCard key={r.id} r={r} />
              ))}
            </div>
          )}
        </section>

        {/* Help lines */}
        <section className="grid gap-4 rounded-2xl bg-ink p-6 text-primary-foreground sm:grid-cols-[auto_1fr] sm:p-8">
          <Phone className="size-8 text-sun" />
          <div>
            <h2 className="text-xl font-bold">Need to talk to someone now?</h2>
            <ul className="mt-3 grid gap-2 text-sm text-primary-foreground/85 sm:grid-cols-3">
              <li>
                <strong className="block text-primary-foreground">Higher Health 24/7</strong>
                <a href="tel:0800363636" className="underline underline-offset-2">0800 36 36 36</a>
              </li>
              <li>
                <strong className="block text-primary-foreground">SADAG suicide crisis line</strong>
                <a href="tel:0800567567" className="underline underline-offset-2">0800 567 567</a>
              </li>
              <li>
                <strong className="block text-primary-foreground">GBV Command Centre</strong>
                <a href="tel:0800428428" className="underline underline-offset-2">0800 428 428</a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  )
}
