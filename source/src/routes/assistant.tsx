import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  Bot,
  Calculator,
  Compass,
  FileEdit,
  FileText,
  GraduationCap,
  Map,
  Newspaper,
  NotebookPen,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Timer,
} from 'lucide-react'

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

const availableTools = [
  {
    title: 'Study hub',
    description: 'Find learning resources, funding and university study links.',
    href: '/study',
    icon: BookOpen,
    tag: 'Available',
  },
  {
    title: 'Campus maps',
    description: 'Explore campus locations and useful places.',
    href: '/maps',
    icon: Map,
    tag: 'Available',
  },
  {
    title: 'Daily news',
    description: 'Read student and higher-education updates.',
    href: '/news',
    icon: Newspaper,
    tag: 'Available',
  },
  {
    title: 'Explore nearby',
    description: 'Discover places and services around your campus.',
    href: '/explore',
    icon: Compass,
    tag: 'Available',
  },
  {
    title: 'Student dashboard',
    description: 'Return to your selected university dashboard.',
    href: '/dashboard',
    icon: GraduationCap,
    tag: 'Available',
  },
] as const

const plannedTools = [
  {
    title: 'PDF to Word',
    description: 'Extract PDF text and create an editable Word document.',
    icon: FileText,
  },
  {
    title: 'Word to PDF',
    description: 'Turn Word documents into shareable PDF files.',
    icon: FileEdit,
  },
  {
    title: 'PDF reader & editor',
    description: 'Read, annotate and organise study documents.',
    icon: NotebookPen,
  },
  {
    title: 'Notes to quizzes',
    description: 'Turn your notes into revision questions and flashcards.',
    icon: Sparkles,
  },
  {
    title: 'Study planner',
    description: 'Organise modules, deadlines and revision sessions.',
    icon: Timer,
  },
  {
    title: 'Grade calculator',
    description: 'Calculate weighted marks and the scores you need.',
    icon: Calculator,
  },
] as const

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
      setMessages((m) => [
        ...m,
        { id: nextId.current++, role: 'assistant', text: demoReply(q, university) },
      ])
      setThinking(false)
    }, 700 + Math.min(q.length * 12, 900))
  }

return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <section className="relative mb-8 overflow-hidden rounded-[2rem] bg-ink px-6 py-8 text-white sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full border-[36px] border-primary/25" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 size-64 rounded-full bg-sun/10 blur-2xl" />
        <div className="relative max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-sun">
            <Sparkles className="size-3.5" /> YOUR STUDENT WORKSPACE
          </div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-white">
              <Bot className="size-6" />
            </span>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">CampusAI</h1>
          </div>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            One place to study smarter. Ask questions, find campus resources and open your student tools without leaving Student Companion.
          </p>
          {university && (
            <p className="mt-3 text-sm text-white/65">
              Your selected campus: <strong className="text-white">{university.name}</strong>
            </p>
          )}
          <a href="#campusai-chat" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-ink transition hover:brightness-105">
            Ask CampusAI <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      <section aria-labelledby="tools-heading" className="mb-9">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">Explore</p>
            <h2 id="tools-heading" className="font-display text-2xl font-bold">Your student tools</h2>
            <p className="mt-1 text-sm text-muted-foreground">Open any available feature inside Student Companion.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {availableTools.map((tool) => (
            <Link
              key={tool.href}
              to={tool.href}
              className="group rounded-2xl border bg-card p-4 transition duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <tool.icon className="size-5" />
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {tool.tag}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{tool.title}</h3>
              <p className="mt-1 min-h-10 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Open feature <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="coming-heading" className="mb-9">
        <div className="mb-4">
          <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">More in CampusAI</p>
          <h2 id="coming-heading" className="font-display text-2xl font-bold">Study and document tools</h2>
          <p className="mt-1 text-sm text-muted-foreground">These tools are planned for this workspace and are not active yet.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {plannedTools.map((tool) => (
            <div key={tool.title} className="rounded-2xl border border-dashed bg-card/70 p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-secondary text-foreground">
                  <tool.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{tool.title}</h3>
                  <span className="text-[11px] font-medium text-muted-foreground">Coming soon</span>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="campusai-chat" aria-labelledby="chat-heading" className="scroll-mt-24">
        <div className="mb-4 flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-sun">
            <Bot className="size-5" />
          </span>
          <div className="flex-1">
            <h2 id="chat-heading" className="font-display text-2xl font-bold">Ask the CampusAI assistant</h2>
            <p className="text-sm text-muted-foreground">
              Get started with questions about funding, learning resources, campus places or student wellbeing.
            </p>
          </div>
          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setMessages([])} aria-label="Start a new chat">
              <RotateCcw /> New chat
            </Button>
          )}
        </div>

        <div className="mb-4 flex gap-3 rounded-xl border border-sun bg-sun/20 p-3 text-sm">
          <span className="font-bold">Preview:</span>
          <p className="text-muted-foreground">
            The chat currently uses a fixed set of demonstration replies; it is not connected to a live AI model. Don’t share personal information.
          </p>
        </div>

        <section
          aria-label="Conversation"
          aria-live="polite"
          className="flex min-h-[360px] flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-6"
        >
          {messages.length === 0 && (
            <div className="m-auto max-w-md py-8 text-center">
              <p className="font-display text-xl font-bold">Sawubona! How can I help?</p>
              <p className="mt-1 text-sm text-muted-foreground">Choose a suggested question or type your own.</p>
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
          <label htmlFor="ask" className="sr-only">Your question</label>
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
      </section>
    </div>
  )
}
