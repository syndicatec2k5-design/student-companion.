import { useMemo, useState } from 'react'
import { Check, MapPin, Search } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { provinces, universities, type University } from '@/data/universities'
import { useCompanion } from '@/lib/companion-store'
import { cn } from '@/lib/utils'

export function UniBadge({ u, className }: { u: University; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-grid size-9 shrink-0 place-items-center rounded-lg font-display text-[11px] font-bold tracking-tight text-white',
        className,
      )}
      style={{ background: `oklch(0.5 0.11 ${u.hue})` }}
    >
      {u.short.slice(0, 4)}
    </span>
  )
}

export function UniversityPicker({
  children,
  onPicked,
}: {
  children: React.ReactNode
  onPicked?: (u: University) => void
}) {
  const { university, setUniversity } = useCompanion()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [province, setProvince] = useState<string | null>(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return universities.filter(
      (u) =>
        (!province || u.province === province) &&
        (!q ||
          u.name.toLowerCase().includes(q) ||
          u.short.toLowerCase().includes(q) ||
          u.city.toLowerCase().includes(q)),
    )
  }, [query, province])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[88vh] gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogHeader className="border-b p-5 pb-4">
          <DialogTitle className="font-display text-xl">Choose your university</DialogTitle>
          <DialogDescription>
            Your dashboard, maps and study links adapt to it. Saved only on this device.
          </DialogDescription>
          <div className="relative mt-3">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, abbreviation or city"
              className="pl-9"
              aria-label="Search universities"
            />
          </div>
          <div className="-mx-1 mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {[null, ...provinces].map((p) => (
              <button
                key={p ?? 'all'}
                type="button"
                onClick={() => setProvince(p)}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors motion-reduce:transition-none',
                  province === p
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'bg-card hover:bg-accent',
                )}
              >
                {p ?? 'All provinces'}
              </button>
            ))}
          </div>
        </DialogHeader>
        <ul className="max-h-[52vh] overflow-y-auto p-2" aria-label="Universities">
          {results.length === 0 && (
            <li className="p-6 text-center text-sm text-muted-foreground">
              No universities match “{query}”.
            </li>
          )}
          {results.map((u) => {
            const active = university?.id === u.id
            return (
              <li key={u.id}>
                <button
                  type="button"
                  onClick={() => {
                    setUniversity(u.id)
                    setOpen(false)
                    onPicked?.(u)
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none motion-reduce:transition-none',
                    active && 'bg-secondary',
                  )}
                >
                  <UniBadge u={u} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{u.name}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3" /> {u.city}, {u.province} · {u.type}
                    </span>
                  </span>
                  {active && <Check className="size-4 text-primary" aria-label="Selected" />}
                </button>
              </li>
            )
          })}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
