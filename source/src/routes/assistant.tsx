import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Bot, Info, RotateCcw, SendHorizontal } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { assistantSuggestions, demoReply } from '@/data/fixtures'
import { useCompanion } from '@/lib/companion-store'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/assistant')({
  head: () => ({ meta: [{ title: 'CampusAI · Student Companion' }] }),
  component: Assistant,
})

type Message = { id: number; role: 'user' | 'assistant'; text: string }

function Assistant() {
  const { university } = useCompanion()
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [thinking, setThinking] = useState(false)
  const nextId = useRef(1)
  const endRef = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, thinking])

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  function ask(text: string) {
    const q = text.trim()
    if (!q || thinking) return
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text: q }])
    setDraft('')
    setThinking(true)
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, role: 'assistant', text: demoReply(q, university) }])
      setThinking(false)
    }, 700 + Math.min(q.length * 12, 900))
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col px-4 py-8 sm:px-6">
      <div className="mb-5 flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-sun">
          <Bot className="size-6" />
        </span>
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold">CampusAI</h1>
          <p className="text-muted-foreground">
            Ask about funding, study resources, campus places or wellbeing
            {university ? ` at ${university.short}` : ''}.
          </p>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setMessages([])} aria-label="Start a new chat">
            <RotateCcw /> New chat
          </Button>
        )}
      </div>

      <div className="mb-4 flex gap-3 rounded-xl border border-sun bg-sun/25 p-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>
          <strong>Preview.</strong> This demo answers common questions from a fixed set of
          replies and is not yet connected to a live AI model. Don’t share personal information.
        </p>
      </div>

      <section
        aria-label="Conversation"
        aria-live="polite"
        className="flex min-h-[420px] flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-6"
      >
        {messages.length === 0 && (
          <div className="m-auto max-w-md py-8 text-center">
            <p className="font-display text-xl font-bold">Sawubona! How can I help?</p>
            <p className="mt-1 text-sm text-muted-foreground">Try one of these:</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {assistantSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border bg-background px-3.5 py-2 text-sm transition-colors hover:border-primary hover:bg-accent motion-reduce:transition-none"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={cn('flex gap-3', m.role === 'user' && 'flex-row-reverse')}>
            {m.role === 'assistant' && (
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-sun" aria-hidden>
                <Bot className="size-4" />
              </span>
            )}
            <p
              className={cn(
                'max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap',
                m.role === 'user'
                  ? 'rounded-br-sm bg-primary text-primary-foreground'
                  : 'rounded-bl-sm bg-secondary',
              )}
            >
              <span className="sr-only">{m.role === 'user' ? 'You: ' : 'CampusAI: '}</span>
              {m.text}
            </p>
          </div>
        ))}
        {thinking && (
          <div className="flex gap-3" role="status" aria-label="CampusAI is typing">
            <span className="grid size-8 place-items-center rounded-full bg-ink text-sun" aria-hidden>
              <Bot className="size-4" />
            </span>
            <span className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-secondary px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </span>
          </div>
        )}
        <div ref={endRef} />
      </section>

      <form
        className="sticky bottom-3 mt-4 flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-lg"
        onSubmit={(e) => {
          e.preventDefault()
          ask(draft)
        }}
      >
        <label htmlFor="ask" className="sr-only">
          Your question
        </label>
        <Textarea
          id="ask"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              ask(draft)
            }
          }}
          rows={1}
          maxLength={500}
          placeholder="Ask CampusAI a question…"
          className="max-h-40 min-h-11 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
        />
        <Button type="submit" size="icon-lg" className="rounded-xl" disabled={!draft.trim() || thinking} aria-label="Send">
          <SendHorizontal />
        </Button>
      </form>
    </div>
  )
}
