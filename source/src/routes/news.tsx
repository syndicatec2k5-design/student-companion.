import { useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ExternalLink, Newspaper, Radio, RefreshCw } from 'lucide-react'

import { PageHeader } from '@/components/page-header'
import { Skeleton } from '@/components/ui/skeleton'
import { LeadStory, StoryRow } from '@/components/news-items'
import { newsSources, type NewsTopic } from '@/data/fixtures'
import { useNews } from '@/lib/use-news'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/news')({
  head: () => ({ meta: [{ title: 'Daily news · Student Companion' }] }),
  component: NewsPage,
})

const topics: (NewsTopic | 'All')[] = ['All', 'Funding', 'Universities', 'Policy', 'Student life']


function NewsPage() {
  const news = useNews()
  const [topic, setTopic] = useState<NewsTopic | 'All'>('All')

  const items = useMemo(
    () => news.items.filter((n) => topic === 'All' || n.topic === topic),
    [news.items, topic],
  )
  const [lead, ...rest] = items

  return (
    <>
      <PageHeader
        eyebrow="Daily news"
        icon={<Newspaper className="size-4" />}
        title="What’s happening in South African higher education"
      >
        Funding updates, university announcements and policy changes, gathered from news
        outlets across the country and refreshed through the day.
      </PageHeader>

      <div className="mx-auto grid max-w-content gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center gap-1.5" role="group" aria-label="Topic">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none',
                  topic === t ? 'border-ink bg-ink text-primary-foreground' : 'bg-card hover:bg-accent',
                )}
              >
                {t}
              </button>
            ))}
            {news.status === 'ready' && (
              <div className="ml-auto flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Radio className={cn('size-3.5', news.live ? 'text-leaf' : 'text-muted-foreground')} />
                  {news.live ? 'Live headlines' : 'Live feed unavailable · showing official guides'}
                </span>
                <button type="button" onClick={news.refresh} className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold hover:bg-accent">
                  <RefreshCw className="size-3.5" /> Retry live news
                </button>
              </div>
            )}
          </div>

          {news.status === 'loading' ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading news">
              <Skeleton className="h-44 w-full rounded-2xl" />
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-2 border-b pb-4">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-5 w-4/5" />
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <p className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">
              No {topic.toLowerCase()} stories right now. Check back later today.
            </p>
          ) : (
            <>
              {lead && <LeadStory item={lead} />}
              <ul className="mt-2 divide-y">
                {rest.map((n) => (
                  <li key={n.id}>
                    <StoryRow item={n} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border bg-card p-5">
            <h2 className="mb-3 font-bold">Official sources</h2>
            <ul className="space-y-2 text-sm">
              {newsSources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-accent"
                  >
                    {s.name}
                    <ExternalLink className="size-3.5 text-muted-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-sun/40 p-5 text-sm">
            <h2 className="mb-1 font-bold">Check before you act</h2>
            <p className="text-sun-foreground/80">
              Headlines link to third-party publishers. For deadlines and funding decisions,
              always confirm with NSFAS or your university directly.
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
