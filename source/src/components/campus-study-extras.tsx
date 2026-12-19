import { useEffect, useState } from 'react'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLocalToolState } from '@/components/student-tools-extra'

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const
const lessons = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    day: z.enum(days),
    time: z.string(),
    venue: z.string(),
  }),
)
const modules = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    mark: z.number().min(0).max(100),
    credits: z.number().positive(),
  }),
)
const units = {
  Length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048 },
  Mass: { mg: 0.000001, g: 0.001, kg: 1, lb: 0.45359237 },
  Volume: { mL: 0.001, L: 1, 'm³': 1000 },
  Time: { s: 1, min: 60, h: 3600, day: 86400 },
} satisfies Record<string, Record<string, number>>
const field = 'grid gap-1 text-sm font-medium'
const select = 'h-9 w-full rounded-md border bg-background px-2 text-sm'
const formGrid = 'grid items-end gap-3 sm:grid-cols-2'
const result = 'rounded-lg bg-muted p-3 text-sm'
const names = [
  'Weekly timetable',
  'Focus timer',
  'Semester average',
  'APA 7 citation builder',
  'Unit converter',
] as const
type Name = (typeof names)[number]

export function CampusStudyExtras() {
  const [active, setActive] = useState<Name | null>(null)
  return (
    <section className="my-8 space-y-4" aria-labelledby="more-tools">
      <h2 id="more-tools" className="font-display text-2xl font-bold">
        More student tools
      </h2>
      <div className="flex flex-wrap gap-2">
        {names.map((name) => (
          <Button
            key={name}
            type="button"
            variant={active === name ? 'default' : 'outline'}
            aria-pressed={active === name}
            onClick={() => setActive(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      {active && active !== 'Focus timer' && (
        <section
          aria-label={active}
          className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6"
        >
          <h3 className="font-display text-xl font-bold">{active}</h3>
          {active === 'Weekly timetable' && <Timetable />}
          {active === 'Semester average' && <SemesterAverage />}
          {active === 'APA 7 citation builder' && <Citation />}
          {active === 'Unit converter' && <Converter />}
        </section>
      )}
      <section
        aria-label="Focus timer"
        hidden={active !== 'Focus timer'}
        className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6"
      >
        <h3 className="font-display text-xl font-bold">Focus timer</h3>
        <FocusTimer />
      </section>
    </section>
  )
}

function Timetable() {
  const [entries, setEntries] = useLocalToolState<z.infer<typeof lessons>>(
    'campusai:timetable:v1',
    [],
    lessons,
  )
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Build a repeating weekly schedule. It stays in this browser.
      </p>
      <form
        className={formGrid}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const name = String(data.get('name')).trim()
          const time = String(data.get('time'))
          if (!name || !time) return
          setEntries((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              name,
              time,
              venue: String(data.get('venue')).trim(),
              day: data.get('day') as (typeof days)[number],
            },
          ])
          e.currentTarget.reset()
        }}
      >
        <label className={field}>
          Class or activity
          <Input name="name" required maxLength={100} />
        </label>
        <label className={field}>
          Day
          <select name="day" className={select}>
            {days.map((day) => (
              <option key={day}>{day}</option>
            ))}
          </select>
        </label>
        <label className={field}>
          Start time
          <Input name="time" type="time" required />
        </label>
        <label className={field}>
          Venue (optional)
          <Input name="venue" maxLength={100} />
        </label>
        <Button>Add timetable entry</Button>
      </form>
      {entries.length === 0 ? (
        <p className={result}>No classes scheduled yet.</p>
      ) : (
        days
          .filter((day) => entries.some((entry) => entry.day === day))
          .map((day) => (
            <div key={day}>
              <h4 className="mb-1 font-semibold">{day}</h4>
              <ul className="divide-y rounded-md border px-3">
                {entries
                  .filter((entry) => entry.day === day)
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-2 py-2 text-sm"
                    >
                      <span className="min-w-0 break-words">
                        <strong>{entry.time}</strong> · {entry.name}
                        {entry.venue && ' · ' + entry.venue}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-label={'Remove ' + entry.name}
                        onClick={() =>
                          setEntries((prev) =>
                            prev.filter((x) => x.id !== entry.id),
                          )
                        }
                      >
                        Remove
                      </Button>
                    </li>
                  ))}
              </ul>
            </div>
          ))
      )}
    </>
  )
}

function FocusTimer() {
  const [duration, setDuration] = useState(25)
  const [seconds, setSeconds] = useState(1500)
  const [end, setEnd] = useState<number | null>(null)
  useEffect(() => {
    if (end === null) return
    const update = () => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setSeconds(remaining)
      if (remaining === 0) setEnd(null)
    }
    const timer = window.setInterval(update, 250)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [end])
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Choose a study or break session. Keep this page open; no notification is
        sent.
      </p>
      <label className={field}>
        Session length
        <select
          className={select}
          value={duration}
          onChange={(e) => {
            const next = Number(e.target.value)
            setEnd(null)
            setDuration(next)
            setSeconds(next * 60)
          }}
        >
          <option value={25}>25 minutes: focus</option>
          <option value={50}>50 minutes: deep focus</option>
          <option value={5}>5 minutes: short break</option>
          <option value={15}>15 minutes: long break</option>
        </select>
      </label>
      <p role="timer" className="font-display text-4xl font-bold tabular-nums">
        {String(Math.floor(seconds / 60)).padStart(2, '0')}:
        {String(seconds % 60).padStart(2, '0')}
      </p>
      <p role="status" className="text-sm">
        {seconds === 0
          ? 'Session complete.'
          : end !== null
            ? 'Timer running.'
            : 'Timer stopped.'}
      </p>
      <div className="flex gap-2">
        <Button
          type="button"
          onClick={() => {
            if (end !== null) {
              setSeconds(Math.max(0, Math.ceil((end - Date.now()) / 1000)))
              setEnd(null)
            } else {
              const next = seconds || duration * 60
              setSeconds(next)
              setEnd(Date.now() + next * 1000)
            }
          }}
        >
          {end === null ? 'Start timer' : 'Pause timer'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setEnd(null)
            setSeconds(duration * 60)
          }}
        >
          Reset timer
        </Button>
      </div>
    </>
  )
}

function SemesterAverage() {
  const [rows, setRows] = useLocalToolState<z.infer<typeof modules>>(
    'campusai:weighted-average:v1',
    [],
    modules,
  )
  const credits = rows.reduce((sum, row) => sum + row.credits, 0)
  const average = credits
    ? rows.reduce((sum, row) => sum + row.mark * row.credits, 0) / credits
    : null
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Weight each module by its credits. This estimate is not an official GPA
        or transcript.
      </p>
      <form
        className={formGrid}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const row = {
            id: crypto.randomUUID(),
            name: String(data.get('module')).trim(),
            mark: Number(data.get('mark')),
            credits: Number(data.get('credits')),
          }
          if (!row.name || !modules.safeParse([row]).success) return
          setRows((prev) => [...prev, row])
          e.currentTarget.reset()
        }}
      >
        <label className={field}>
          Module name
          <Input name="module" maxLength={100} required />
        </label>
        <label className={field}>
          Final mark (%)
          <Input
            name="mark"
            type="number"
            min={0}
            max={100}
            step="0.01"
            required
          />
        </label>
        <label className={field}>
          Credits
          <Input name="credits" type="number" min={1} max={300} required />
        </label>
        <Button>Add module</Button>
      </form>
      <p role="status" className={result}>
        {average === null
          ? 'Add a module to calculate your average.'
          : `Weighted average: ${average.toFixed(2)}% · ${credits} credits`}
      </p>
      <ul>
        {rows.map((row) => (
          <li
            key={row.id}
            className="flex items-center justify-between gap-2 border-b py-2 text-sm"
          >
            <span className="min-w-0 break-words">
              {row.name} · {row.mark}% · {row.credits} credits
            </span>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              aria-label={'Remove ' + row.name}
              onClick={() =>
                setRows((prev) => prev.filter((x) => x.id !== row.id))
              }
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
    </>
  )
}

function Citation() {
  const [citation, setCitation] = useState<{
    pre: string
    title: string
    post: string
  } | null>(null)
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Format a standard webpage reference. Enter names as they should appear
        in the reference (e.g. Dlamini, P. or the organisation’s name).{' '}
        <a
          className="underline"
          href="https://apastyle.apa.org/style-grammar-guidelines/references/examples/webpage-website-references/"
          target="_blank"
          rel="noreferrer"
        >
          APA examples
        </a>
      </p>
      <form
        className={formGrid}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const value = (field: string) => String(data.get(field)).trim()
          const [author, date, title, site, url] = [
            'author',
            'date',
            'title',
            'site',
            'url',
          ].map(value)
          if (!title || !/^https?:\/\//i.test(url)) return
          const endPeriod = (s: string) => (/[.!?]$/.test(s) ? s : s + '.')
          setCitation({
            pre: author
              ? endPeriod(author) + ' (' + (date || 'n.d.') + '). '
              : '',
            title: endPeriod(title),
            post:
              (author ? '' : ' (' + (date || 'n.d.') + ').') +
              (site && site.toLowerCase() !== author.toLowerCase()
                ? ' ' + endPeriod(site)
                : '') +
              ' ' +
              url,
          })
        }}
      >
        <label className={field}>
          Author (optional)
          <Input name="author" maxLength={200} />
        </label>
        <label className={field}>
          Publication date (e.g. 2026, March 15)
          <Input name="date" maxLength={60} />
        </label>
        <label className={field}>
          Webpage title
          <Input name="title" maxLength={250} required />
        </label>
        <label className={field}>
          Website name (optional)
          <Input name="site" maxLength={120} />
        </label>
        <label className={field}>
          Webpage URL
          <Input
            name="url"
            type="url"
            pattern="[hH][tT][tT][pP][sS]?://.+"
            title="Use an http or https URL"
            maxLength={2000}
            required
          />
        </label>
        <Button>Format citation</Button>
      </form>
      {citation && (
        <p role="status" className={result + ' break-words'}>
          {citation.pre}
          <i>{citation.title}</i>
          {citation.post}
        </p>
      )}
    </>
  )
}

function Converter() {
  const [category, setCategory] = useState<keyof typeof units>('Length')
  const [value, setValue] = useState('1')
  const [from, setFrom] = useState('m')
  const [to, setTo] = useState('cm')
  const choices: Record<string, number> = units[category]
  const number = value.trim()
    ? (Number(value) * choices[from]) / choices[to]
    : NaN
  return (
    <div className={formGrid}>
      <label className={field}>
        Measurement
        <select
          className={select}
          value={category}
          onChange={(e) => {
            const next = e.target.value as keyof typeof units
            const [first, second] = Object.keys(units[next])
            setCategory(next)
            setFrom(first)
            setTo(second)
          }}
        >
          {Object.keys(units).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className={field}>
        Value
        <Input
          type="number"
          step="any"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <label className={field}>
        From
        <select
          className={select}
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        >
          {Object.keys(choices).map((unit) => (
            <option key={unit}>{unit}</option>
          ))}
        </select>
      </label>
      <label className={field}>
        To
        <select
          className={select}
          value={to}
          onChange={(e) => setTo(e.target.value)}
        >
          {Object.keys(choices).map((unit) => (
            <option key={unit}>{unit}</option>
          ))}
        </select>
      </label>
      <p role="status" className={result}>
        {Number.isFinite(number)
          ? `${Number(number.toPrecision(10))} ${to}`
          : 'Enter a valid number within range.'}
      </p>
    </div>
  )
}
