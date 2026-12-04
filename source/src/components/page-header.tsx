import { MapPin } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { UniversityPicker } from '@/components/university-picker'
import { useCompanion } from '@/lib/companion-store'
import { cn } from '@/lib/utils'

export function PageHeader({
  eyebrow,
  title,
  children,
  icon,
  className,
}: {
  eyebrow: string
  title: string
  children?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn('relative overflow-hidden border-b bg-secondary/60', className)}>
      <div className="bg-grain absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-12">
        <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
          {icon}
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {children && <div className="mt-3 max-w-2xl text-muted-foreground">{children}</div>}
      </div>
    </section>
  )
}

export function CampusSwitcher() {
  const { university, campusIndex, setCampusIndex } = useCompanion()
  if (!university || university.campuses.length < 2) return null
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Campus">
      {university.campuses.map((c, i) => (
        <button
          key={c.name}
          type="button"
          onClick={() => setCampusIndex(i)}
          aria-pressed={campusIndex === i}
          className={cn(
            'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none',
            campusIndex === i
              ? 'border-ink bg-ink text-primary-foreground'
              : 'bg-card hover:bg-accent',
          )}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}

export function PickUniversityPrompt({ what }: { what: string }) {
  return (
    <div className="mx-auto my-12 max-w-lg rounded-2xl border border-dashed bg-card p-8 text-center">
      <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-sun text-2xl">
        🎓
      </span>
      <h2 className="text-xl font-bold">Pick your university first</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Choose from all 26 public universities and we’ll show {what} around your campus.
      </p>
      <UniversityPicker>
        <Button className="mt-5 rounded-full" size="lg">
          <MapPin /> Choose university
        </Button>
      </UniversityPicker>
    </div>
  )
}
