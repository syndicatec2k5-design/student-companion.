import { useEffect, useState } from 'react'

import { sampleEvents, type StudentEvent } from '@/data/fixtures'
import { cn } from '@/lib/utils'

const kindTone: Record<StudentEvent['kind'], string> = {
  Careers: 'bg-primary text-primary-foreground',
  Funding: 'bg-sun text-sun-foreground',
  Social: 'bg-clay text-clay-foreground',
  Wellness: 'bg-leaf text-white',
  Sport: 'bg-ink text-primary-foreground',
}

/** Sample student events, dated relative to today. */
export function EventList({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  // Dates are computed after mount so server and client markup match.
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])

  const events = [...sampleEvents].sort((a, b) => a.inDays - b.inDays).slice(0, limit)

  return (
    <div>
      <ul className={cn('grid gap-3', !compact && 'sm:grid-cols-2 lg:grid-cols-3')}>
        {events.map((e) => {
          const date = today ? new Date(today.getTime() + e.inDays * 86_400_000) : null
          return (
            <li key={e.id} className="flex gap-4 rounded-2xl border bg-card p-4">
              <div className="grid w-14 shrink-0 place-items-center rounded-xl bg-secondary py-2 text-center">
                <span className="text-xs font-semibold text-muted-foreground uppercase">
                  {date ? date.toLocaleDateString('en-ZA', { weekday: 'short' }) : '—'}
                </span>
                <span className="font-display text-2xl leading-none font-extrabold">
                  {date ? date.getDate() : ''}
                </span>
              </div>
              <div className="min-w-0">
                <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-semibold', kindTone[e.kind])}>
                  {e.kind}
                </span>
                <p className="mt-1.5 font-semibold leading-snug">{e.title}</p>
                <p className="text-sm text-muted-foreground">
                  {e.time} · {e.venue}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        Sample listings to show the layout — confirmed events from student societies and
        campus offices are coming soon.
      </p>
    </div>
  )
}
