import { z } from 'zod'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export const taskList = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    date: z.string(),
    done: z.boolean(),
  }),
)
export type Task = z.infer<typeof taskList>[number]

export function useLocalToolState<T>(
  key: string,
  initial: T,
  schema: z.ZodType<T>,
) {
  const [state, setState] = useState(initial)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) {
        const parsed = schema.safeParse(JSON.parse(raw))
        // Bootstrap persisted data after hydration rather than rendering browser state on the server.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (parsed.success) setState(parsed.data)
      }
    } catch {
      // Blocked storage falls back to this session.
    }
    setReady(true)
  }, [key, schema])
  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // Continue working in this session.
    }
  }, [key, ready, state])
  return [state, setState] as const
}

const budgetFields = [
  ['income', 'Monthly income or allowance'],
  ['rent', 'Rent or residence'],
  ['food', 'Groceries and meals'],
  ['transport', 'Transport'],
  ['study', 'Study costs and data'],
  ['other', 'Other expenses'],
] as const
type Budget = Partial<Record<(typeof budgetFields)[number][0], string>>
const budgetSchema = z.partialRecord(
  z.enum(budgetFields.map(([id]) => id)),
  z.string(),
)
const currency = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
})

export function BudgetTool() {
  const [budget, setBudget] = useLocalToolState<Budget>(
    'campusai:student-budget:v1',
    {},
    budgetSchema,
  )
  const toCents = (amount?: string) => {
    const value = Number(amount)
    return Number.isFinite(value)
      ? Math.round(Math.max(0, Math.min(1_000_000, value)) * 100)
      : 0
  }
  const expenses = budgetFields
    .slice(1)
    .reduce((total, [id]) => total + toCents(budget[id]), 0)
  const remainder = toCents(budget.income) - expenses
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Enter monthly amounts in rand. This planner provides a simple estimate,
        not financial advice.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {budgetFields.map(([id, label]) => (
          <label key={id} className="space-y-1 text-sm font-medium">
            <span>{label} (R)</span>
            <Input
              type="number"
              min="0"
              max="1000000"
              inputMode="decimal"
              step="0.01"
              value={budget[id] ?? ''}
              onChange={(e) =>
                setBudget((b) => ({ ...b, [id]: e.target.value }))
              }
            />
          </label>
        ))}
      </div>
      <div className="rounded-xl bg-secondary p-4" aria-live="polite">
        <p>
          Estimated expenses: <strong>{currency.format(expenses / 100)}</strong>
        </p>
        <p>
          {remainder < 0 ? 'Monthly shortfall' : 'Monthly balance'}:{' '}
          <strong>{currency.format(Math.abs(remainder) / 100)}</strong>
        </p>
      </div>
      <p className="text-xs text-muted-foreground">
        The planner stores amounts in this browser when storage is available. No
        account sync. Avoid sensitive details and clear the budget on shared
        devices.
      </p>
      <Button type="button" variant="outline" onClick={() => setBudget({})}>
        Clear budget
      </Button>
    </div>
  )
}

const promptTypes = {
  Explain:
    'Explain this topic in plain language, then show one worked example and ask me one question to check understanding.',
  Quiz: 'Make five practice questions. Wait until I answer before showing solutions. Explain any mistakes.',
  Flashcards:
    'Make ten concise question-and-answer flashcards. Flag anything uncertain and do not invent sources.',
}

export function StudyPromptTool() {
  const [topic, setTopic] = useState('')
  const [kind, setKind] = useState<keyof typeof promptTypes>('Explain')
  const [feedback, setFeedback] = useState('')
  const prompt = topic.trim()
    ? `Act as a university study tutor. Topic: ${topic.trim()}\n\n${promptTypes[kind]} Only use details I provide or clearly state assumptions.`
    : ''
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setFeedback('Prompt copied.')
    } catch {
      setFeedback(
        'Clipboard access is unavailable. Select and copy the text manually.',
      )
    }
  }
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Nothing is sent to an AI service from this page. Copy the prompt into a
        tool you trust and verify its answers against your course materials.
      </p>
      <label className="block space-y-1 text-sm font-medium">
        <span>Study activity</span>
        <select
          className="block h-10 w-full rounded-lg border bg-background px-3"
          value={kind}
          onChange={(e) => {
            setKind(e.target.value as keyof typeof promptTypes)
            setFeedback('')
          }}
        >
          {Object.keys(promptTypes).map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <label className="block space-y-1 text-sm font-medium">
        <span>Topic or concepts</span>
        <Textarea
          value={topic}
          maxLength={1000}
          placeholder="Example: Kirchhoff’s circuit laws"
          onChange={(e) => {
            setTopic(e.target.value)
            setFeedback('')
          }}
        />
      </label>
      {prompt && (
        <label className="block space-y-1 text-sm font-medium">
          <span>Generated prompt</span>
          <Textarea value={prompt} readOnly rows={5} />
        </label>
      )}
      <Button type="button" disabled={!prompt} onClick={() => void copy()}>
        Copy study prompt
      </Button>
      <p role="status" className="text-sm">
        {feedback}
      </p>
    </div>
  )
}
