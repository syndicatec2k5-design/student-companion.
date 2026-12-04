import { Bookmark, BookmarkCheck, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import type { Resource, ResourceCategory } from '@/data/fixtures'
import { useCompanion } from '@/lib/companion-store'
import { cn } from '@/lib/utils'

export const categoryTone: Record<ResourceCategory, string> = {
  Funding: 'bg-sun/35 text-sun-foreground',
  Learning: 'bg-primary/12 text-primary',
  Research: 'bg-[oklch(0.55_0.12_300/0.14)] text-[oklch(0.42_0.12_300)]',
  Wellbeing: 'bg-leaf/18 text-[oklch(0.4_0.1_150)]',
  Admissions: 'bg-clay/15 text-[oklch(0.48_0.14_40)]',
}

export function ResourceCard({ r, compact = false }: { r: Resource; compact?: boolean }) {
  const { isSaved, toggleSaved, ready } = useCompanion()
  const saved = ready && isSaved(r.id)
  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-2xl border bg-card transition-shadow hover:shadow-md motion-reduce:transition-none',
        compact ? 'p-4' : 'p-5',
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', categoryTone[r.category])}>
          {r.category}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative z-10 -mt-1 -mr-1"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${r.title} from saved` : `Save ${r.title}`}
          onClick={() => {
            toggleSaved(r.id)
            toast(saved ? 'Removed from saved' : 'Saved to your dashboard', {
              description: r.title,
            })
          }}
        >
          {saved ? <BookmarkCheck className="text-primary" /> : <Bookmark />}
        </Button>
      </div>
      <h3 className={cn('font-bold leading-snug', compact ? 'text-base' : 'text-lg')}>
        <a href={r.url} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 focus-visible:outline-none">
          {r.title}
        </a>
      </h3>
      {!compact && <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{r.description}</p>}
      <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
        <ExternalLink className="size-3" /> {r.source}
      </p>
    </article>
  )
}
