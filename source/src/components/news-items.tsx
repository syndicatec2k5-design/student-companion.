import type { NewsItem, NewsTopic } from '@/data/fixtures'
import { timeAgo } from '@/lib/use-news'
import { cn } from '@/lib/utils'

export const topicTone: Record<NewsTopic, string> = {
  Funding: 'text-[oklch(0.5_0.12_70)]',
  Universities: 'text-primary',
  Policy: 'text-[oklch(0.45_0.12_300)]',
  'Student life': 'text-clay',
}

function Meta({ item }: { item: NewsItem }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-xs font-medium">
      <span className={cn('font-semibold uppercase tracking-wide', topicTone[item.topic])}>{item.topic}</span>
      <span className="text-muted-foreground">·</span>
      <span className="text-muted-foreground">{item.source}</span>
      <span className="text-muted-foreground">·</span>
      <span className="text-muted-foreground">{timeAgo(item.published)}</span>
    </p>
  )
}

export function LeadStory({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className="group relative block overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8"
    >
      <div className="absolute -right-10 -bottom-16 size-56 rounded-full bg-sun/25" aria-hidden />
      <div className="relative">
        <span className="mb-3 inline-block rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-sun-foreground">
          Top story · {item.topic}
        </span>
        <h2 className="max-w-2xl text-2xl font-extrabold leading-tight group-hover:underline sm:text-3xl">
          {item.title}
        </h2>
        {item.summary && <p className="mt-3 max-w-2xl text-primary-foreground/80">{item.summary}</p>}
        <p className="mt-4 text-sm text-primary-foreground/70">
          {item.source} · {timeAgo(item.published)}
        </p>
      </div>
    </a>
  )
}

export function StoryRow({ item, compact = false }: { item: NewsItem; compact?: boolean }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className={cn('group block', compact ? 'py-3' : 'py-4')}
    >
      <Meta item={item} />
      <h3 className={cn('mt-1 font-semibold leading-snug group-hover:text-primary', compact ? 'text-sm' : 'text-lg')}>
        {item.title}
      </h3>
      {!compact && item.summary && <p className="mt-1 text-sm text-muted-foreground">{item.summary}</p>}
    </a>
  )
}
