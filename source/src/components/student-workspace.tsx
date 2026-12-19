import { useEffect, useRef, useState } from 'react'
import { CampusStudyExtras } from '@/components/campus-study-extras'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  Bot,
  Calculator,
  Clock3,
  Compass,
  Download,
  FileEdit,
  FileText,
  GraduationCap,
  Map as MapIcon,
  Newspaper,
  NotebookPen,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Timer,
  UploadCloud,
  Wallet,
  X,
} from 'lucide-react'

import pdfWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import type { ISectionOptions } from 'docx'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { assistantSuggestions, demoReply } from '@/data/fixtures'
import { useCompanion } from '@/lib/companion-store'
import {
  BudgetTool,
  StudyPromptTool,
  taskList,
  useLocalToolState,
  type Task,
} from '@/components/student-tools-extra'
import { cn } from '@/lib/utils'

type Message = { id: number; role: 'user' | 'assistant'; text: string }
type ToolKey =
  | 'pdf-word'
  | 'word-pdf'
  | 'editor'
  | 'quiz'
  | 'planner'
  | 'grades'
  | 'budget'
  | 'study-prompt'
type DocData = { name: string; text: string; pages?: number }

const availableTools = [
  {
    title: 'Study hub',
    description: 'Find learning resources, funding and university study links.',
    href: '/study',
    icon: BookOpen,
  },
  {
    title: 'Campus maps',
    description: 'Explore campus locations and useful places.',
    href: '/maps',
    icon: MapIcon,
  },
  {
    title: 'Daily news',
    description: 'Read student and higher-education updates.',
    href: '/news',
    icon: Newspaper,
  },
  {
    title: 'Explore nearby',
    description: 'Discover places and services around your campus.',
    href: '/explore',
    icon: Compass,
  },
  {
    title: 'Student dashboard',
    description: 'Return to your selected university dashboard.',
    href: '/dashboard',
    icon: GraduationCap,
  },
] as const

const tools: {
  key: ToolKey
  title: string
  description: string
  icon: typeof FileText
}[] = [
  {
    key: 'pdf-word',
    title: 'PDF to Word',
    description:
      'Preserve the original PDF page layout and word positions in Word.',
    icon: FileText,
  },
  {
    key: 'word-pdf',
    title: 'Word to PDF',
    description: 'Convert a DOCX document into a shareable PDF.',
    icon: FileEdit,
  },
  {
    key: 'editor',
    title: 'PDF editor',
    description:
      'Add text annotations to a PDF and download your edited document.',
    icon: NotebookPen,
  },
  {
    key: 'quiz',
    title: 'Notes to quizzes',
    description: 'Turn your notes into revision questions and flashcards.',
    icon: Sparkles,
  },
  {
    key: 'planner',
    title: 'Study planner',
    description: 'Add modules, deadlines and revision sessions.',
    icon: Timer,
  },
  {
    key: 'budget',
    title: 'Student budget',
    description: 'Plan monthly income and expenses in South African rand.',
    icon: Wallet,
  },
  {
    key: 'study-prompt',
    title: 'AI study prompt builder',
    description:
      'Build revision prompts to copy to an AI service of your choice.',
    icon: Bot,
  },
  {
    key: 'grades',
    title: 'Grade calculator',
    description: 'Calculate weighted marks and the scores you need.',
    icon: Calculator,
  },
]

const MAX_BYTES = 20 * 1024 * 1024

async function readPdf(file: File): Promise<DocData> {
  // Keep PDF.js and its worker on the same pinned version.
  const pdfjsModule = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const pdfjsLib = (
    'default' in pdfjsModule && pdfjsModule.default
      ? pdfjsModule.default
      : pdfjsModule
  ) as typeof pdfjsModule
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    useSystemFonts: true,
  }).promise
  const pages: string[] = []
  try {
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n)
      try {
        const content = await page.getTextContent()
        const rows = new Map<number, string[]>()
        for (const item of content.items) {
          if (
            !('str' in item) ||
            typeof item.str !== 'string' ||
            !item.str.trim()
          )
            continue
          const y = Math.round(Number(item.transform?.[5] ?? 0))
          const row = rows.get(y) ?? []
          row.push(item.str)
          rows.set(y, row)
        }
        const orderedRows = [...rows.entries()].sort((a, b) => b[0] - a[0])
        pages.push(
          orderedRows.map(([, words]) => words.join(' ').trim()).join('\n'),
        )
      } finally {
        page.cleanup()
      }
    }
    return { name: file.name, text: pages.join('\n\n'), pages: pdf.numPages }
  } finally {
    await pdf.destroy()
  }
}

// Exact-layout PDF -> Word conversion. Each PDF page is rendered at high
// resolution and placed as a full-page image on a matching-size Word page.
// This deliberately prioritizes visual fidelity over editable text.
async function convertPdfToExactWord(file: File, base: string) {
  const pdfjsModule = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const pdfjsLib = (
    'default' in pdfjsModule && pdfjsModule.default
      ? pdfjsModule.default
      : pdfjsModule
  ) as typeof pdfjsModule
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    useSystemFonts: true,
  }).promise

  if (pdf.numPages > 80) {
    await pdf.destroy()
    throw new Error(
      'Exact-layout conversion supports up to 80 pages at a time. Split this PDF and try again.',
    )
  }

  const { Document, ImageRun, Packer, Paragraph, SectionType } =
    await import('docx')
  const sections: ISectionOptions[] = []
  let totalPixels = 0
  const MAX_TOTAL_PIXELS = 100_000_000

  try {
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber)
      const viewport = page.getViewport({ scale: 1 })
      const pageWidthTwips = Math.round(viewport.width * 20)
      const pageHeightTwips = Math.round(viewport.height * 20)
      if (pageWidthTwips > 31680 || pageHeightTwips > 31680) {
        page.cleanup()
        throw new Error(
          'Page ' + pageNumber + ' is larger than Word’s 22-inch page limit.',
        )
      }
      const basePixels = Math.max(1, viewport.width * viewport.height)
      const remainingPixels = MAX_TOTAL_PIXELS - totalPixels
      const scale = Math.min(
        2.25,
        Math.sqrt(remainingPixels / basePixels),
        12000 / viewport.width,
        12000 / viewport.height,
      )
      const renderViewport = page.getViewport({ scale: Math.max(1, scale) })
      const pixelCount =
        Math.ceil(renderViewport.width) * Math.ceil(renderViewport.height)
      if (
        pixelCount > remainingPixels ||
        totalPixels + pixelCount > MAX_TOTAL_PIXELS
      ) {
        page.cleanup()
        throw new Error(
          'This PDF is too large to convert safely in one pass. Split it into smaller files.',
        )
      }
      totalPixels += pixelCount

      const canvas = window.document.createElement('canvas')
      canvas.width = Math.ceil(renderViewport.width)
      canvas.height = Math.ceil(renderViewport.height)
      const context = canvas.getContext('2d', { alpha: false })
      if (!context)
        throw new Error(
          'Your browser could not create a page-rendering canvas.',
        )
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      await page.render({
        canvas,
        viewport: renderViewport,
        background: '#ffffff',
      }).promise

      const imageBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (blob) =>
            blob
              ? resolve(blob)
              : reject(
                  new Error('Could not render PDF page ' + pageNumber + '.'),
                ),
          'image/png',
        )
      })
      const imageData = new Uint8Array(await imageBlob.arrayBuffer())
      canvas.width = 0
      canvas.height = 0

      // PDF.js page dimensions are CSS pixels at 72 dpi. docx ImageRun
      // dimensions are CSS pixels at 96 dpi, so convert physical size by 4/3.
      const wordWidth = viewport.width * (4 / 3)
      const wordHeight = viewport.height * (4 / 3)
      sections.push({
        properties: {
          type: SectionType.NEXT_PAGE,
          page: {
            size: { width: pageWidthTwips, height: pageHeightTwips },
            margin: { top: 0, right: 0, bottom: 0, left: 0 },
          },
        },
        children: [
          new Paragraph({
            spacing: { before: 0, after: 0 },
            children: [
              new ImageRun({
                type: 'png',
                data: imageData,
                transformation: { width: wordWidth, height: wordHeight },
              }),
            ],
          }),
        ],
      })
      page.cleanup()
    }
  } finally {
    await pdf.destroy()
  }

  const document = new Document({ sections })
  const blob = await Packer.toBlob(document)
  downloadBlob(blob, base + '-exact-layout.docx')
}

async function readDocx(file: File): Promise<DocData> {
  const mammothModule = await import('mammoth')
  const mammoth = (
    'default' in mammothModule && mammothModule.default
      ? mammothModule.default
      : mammothModule
  ) as typeof mammothModule
  if (typeof mammoth.extractRawText !== 'function') {
    throw new Error(
      'The Word document reader did not load correctly. Please refresh and try again.',
    )
  }
  const result = await mammoth.extractRawText({
    arrayBuffer: await file.arrayBuffer(),
  })
  return { name: file.name, text: result.value }
}

function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const anchor = window.document.createElement('a')
  anchor.href = url
  anchor.download = name
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function StudentWorkspace({ mode }: { mode: 'assistant' | 'tools' }) {
  const toolsOnly = mode === 'tools'
  const { university } = useCompanion()
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [thinking, setThinking] = useState(false)
  const [activeTool, setActiveTool] = useState<ToolKey | null>(null)
  const [file, setFile] = useState<DocData | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notes, setNotes] = useState('')
  const [tasks, setTasks] = useLocalToolState<Task[]>(
    'campusai:study-tasks:v1',
    [],
    taskList,
  )
  const [taskDraft, setTaskDraft] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [mark, setMark] = useState('70')
  const [weight, setWeight] = useState('40')
  const [target, setTarget] = useState('50')
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [editText, setEditText] = useState('')
  const [editPage, setEditPage] = useState('1')
  const [editX, setEditX] = useState('50')
  const [editY, setEditY] = useState('100')
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)
  const endRef = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, thinking])
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  async function handleFile(selected?: File) {
    if (!selected) return
    setError('')
    setBusy(true)
    try {
      if (selected.size > MAX_BYTES)
        throw new Error('File is larger than 20 MB.')
      const ext = selected.name.split('.').pop()?.toLowerCase()
      if (activeTool === 'editor' && ext !== 'pdf')
        throw new Error('PDF Editor accepts PDF files only.')
      if (activeTool === 'pdf-word' && ext !== 'pdf')
        throw new Error('PDF to Word accepts PDF files only.')
      if (activeTool === 'word-pdf' && ext !== 'docx')
        throw new Error(
          'Word to PDF accepts .docx files only. Save older .doc files as .docx first.',
        )
      let result: DocData
      if (ext === 'pdf') result = await readPdf(selected)
      else if (ext === 'docx') result = await readDocx(selected)
      else if (['txt', 'md', 'csv'].includes(ext ?? ''))
        result = { name: selected.name, text: await selected.text() }
      else throw new Error('Choose a PDF, DOCX, TXT, MD or CSV file.')
      if (!result.text.trim() && activeTool !== 'pdf-word')
        throw new Error(
          'No selectable text was found in this file. Scanned PDFs can still be converted with PDF to Word.',
        )
      setFile(result)
      setUploadedFile(selected)
    } catch (e) {
      setFile(null)
      setUploadedFile(null)
      setError(e instanceof Error ? e.message : 'Could not read this file.')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  async function runConversion() {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const base = file.name.replace(/\.[^.]+$/, '')
      if (activeTool === 'pdf-word') {
        if (!uploadedFile)
          throw new Error('Please upload the PDF again before converting.')
        await convertPdfToExactWord(uploadedFile, base)
      } else if (activeTool === 'word-pdf') {
        const { jsPDF } = await import('jspdf')
        const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
        const margin = 18
        const pageWidth = pdf.internal.pageSize.getWidth()
        const pageHeight = pdf.internal.pageSize.getHeight()
        const maxWidth = pageWidth - margin * 2
        let y = 22
        pdf.setFont('helvetica', 'bold')
        pdf.setFontSize(16)
        pdf.text(base.slice(0, 80), margin, y)
        y += 12
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(10.5)
        for (const paragraph of file.text.split(/\r?\n/)) {
          const lines = pdf.splitTextToSize(paragraph || ' ', maxWidth)
          for (const line of lines) {
            if (y > pageHeight - margin) {
              pdf.addPage()
              y = margin
            }
            pdf.text(line, margin, y)
            y += 5.5
          }
          y += 2.5
        }
        pdf.save(base + '.pdf')
      }
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Conversion failed. Please try another document.',
      )
    } finally {
      setBusy(false)
    }
  }

  const quizPairs = notes
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(
        /^(.{2,90}?)(?:\s*:\s*|\s+(?:is|are|means|refers to)\s+)(.{5,})$/i,
      )
      return match ? { prompt: match[1].trim(), answer: match[2].trim() } : null
    })
    .filter((item): item is { prompt: string; answer: string } => Boolean(item))
  const quizQuestions = quizPairs
    .map((pair, index) => {
      const distractors = quizPairs
        .filter((_, i) => i !== index)
        .map((item) => item.answer)
      const options = [pair.answer, ...distractors.slice(0, 3)]
      return {
        prompt: pair.prompt,
        answer: pair.answer,
        options: options
          .map((label, i) => ({ label, original: i }))
          .sort(
            (a, b) =>
              ((a.original * 17 + index * 7) % 11) -
              ((b.original * 17 + index * 7) % 11),
          ),
      }
    })
    .filter((question) => question.options.length >= 2)
  const weightedTotal =
    (Math.max(0, Math.min(100, Number(mark) || 0)) *
      Math.max(0, Math.min(100, Number(weight) || 0))) /
    100
  const remainingWeight = 100 - Math.max(0, Math.min(100, Number(weight) || 0))
  const needed =
    remainingWeight > 0
      ? (Number(target) - weightedTotal) / (remainingWeight / 100)
      : NaN

  function ask(text: string) {
    const q = text.trim()
    if (!q || thinking) return
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text: q }])
    setDraft('')
    setThinking(true)
    timer.current = setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: nextId.current++,
          role: 'assistant',
          text: demoReply(q, university),
        },
      ])
      setThinking(false)
    }, 650)
  }

  function toolPanel() {
    if (!activeTool) return null
    const selected = tools.find((item) => item.key === activeTool)
    if (!selected) return null
    const ToolIcon = selected.icon
    return (
      <section
        className="mt-5 rounded-2xl border bg-card p-4 sm:p-6"
        aria-label={selected.title}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <ToolIcon className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold">
                {selected.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                Free browser-based tool
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setActiveTool(null)
              setFile(null)
              setUploadedFile(null)
              setError('')
            }}
            aria-label="Close tool"
          >
            <X />
          </Button>
        </div>
        {(activeTool === 'pdf-word' ||
          activeTool === 'word-pdf' ||
          activeTool === 'editor') && (
          <>
            <div
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ')
                  inputRef.current?.click()
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                void handleFile(e.dataTransfer.files[0])
              }}
              className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-7 text-center hover:border-primary"
            >
              {busy ? (
                <Clock3 className="size-7 animate-spin text-primary" />
              ) : (
                <UploadCloud className="size-7 text-primary" />
              )}
              <strong>
                {busy
                  ? 'Processing document…'
                  : 'Drop a file here or click to browse'}
              </strong>
              <span className="text-xs text-muted-foreground">
                {activeTool === 'pdf-word' || activeTool === 'editor'
                  ? 'PDF files'
                  : 'DOCX files'}{' '}
                · Max 20 MB
              </span>
              <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept={
                  activeTool === 'pdf-word' || activeTool === 'editor'
                    ? '.pdf'
                    : '.docx'
                }
                onChange={(e) => void handleFile(e.target.files?.[0])}
              />
            </div>
            {file && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-secondary p-3 text-sm">
                <FileText className="size-4" />
                <span className="min-w-0 flex-1 truncate">{file.name}</span>
                <span className="text-xs text-muted-foreground">
                  {file.pages
                    ? `${file.pages} pages`
                    : `${file.text.length.toLocaleString()} chars`}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setFile(null)
                    setUploadedFile(null)
                  }}
                  aria-label="Remove file"
                >
                  <X className="size-4" />
                </Button>
              </div>
            )}
            {file && activeTool === 'pdf-word' && (
              <p className="mt-3 rounded-lg bg-secondary/70 p-3 text-xs leading-relaxed text-muted-foreground">
                Exact layout mode: each PDF page is preserved as a
                high-resolution image in Word. This keeps the visual layout and
                word positions, but the page text will not be directly editable.
              </p>
            )}
            {file && activeTool !== 'editor' && (
              <Button
                className="mt-3"
                onClick={() => void runConversion()}
                disabled={busy}
              >
                <Download className="mr-2 size-4" />
                {activeTool === 'pdf-word'
                  ? 'Download Word document'
                  : 'Download PDF'}
              </Button>
            )}
            {file && activeTool === 'editor' && (
              <div className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    Text to add
                    <textarea
                      className="mt-1 min-h-24 w-full rounded-lg border bg-background p-3"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      placeholder="Type a note, correction or annotation…"
                    />
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="text-sm">
                      Page
                      <input
                        className="mt-1 h-10 w-full rounded-lg border bg-background px-2"
                        type="number"
                        min="1"
                        max={file.pages ?? 999}
                        value={editPage}
                        onChange={(e) => setEditPage(e.target.value)}
                      />
                    </label>
                    <label className="text-sm">
                      X (pt)
                      <input
                        className="mt-1 h-10 w-full rounded-lg border bg-background px-2"
                        type="number"
                        min="0"
                        value={editX}
                        onChange={(e) => setEditX(e.target.value)}
                      />
                    </label>
                    <label className="text-sm">
                      Y (pt)
                      <input
                        className="mt-1 h-10 w-full rounded-lg border bg-background px-2"
                        type="number"
                        min="0"
                        value={editY}
                        onChange={(e) => setEditY(e.target.value)}
                      />
                    </label>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Adds text at the selected page and coordinates. PDF
                  coordinates are measured in points from the bottom-left
                  corner.
                </p>
                <Button
                  disabled={!editText.trim() || busy}
                  onClick={async () => {
                    setBusy(true)
                    setError('')
                    try {
                      const { PDFDocument, StandardFonts, rgb } =
                        await import('pdf-lib')
                      const source = uploadedFile
                      if (!source)
                        throw new Error(
                          'Please upload the PDF again before exporting.',
                        )
                      const pdf = await PDFDocument.load(
                        await source.arrayBuffer(),
                      )
                      const pageNumber = Math.floor(Number(editPage))
                      if (
                        !Number.isFinite(pageNumber) ||
                        pageNumber < 1 ||
                        pageNumber > pdf.getPageCount()
                      )
                        throw new Error('Choose a valid page number.')
                      const page = pdf.getPage(pageNumber - 1)
                      const font = await pdf.embedFont(StandardFonts.Helvetica)
                      const x = Math.max(0, Number(editX) || 0)
                      const y = Math.max(0, Number(editY) || 0)
                      page.drawText(editText, {
                        x,
                        y,
                        size: 11,
                        font,
                        color: rgb(0.08, 0.18, 0.28),
                        maxWidth: Math.max(40, page.getWidth() - x - 24),
                        lineHeight: 14,
                      })
                      const bytes = await pdf.save()
                      downloadBlob(
                        new Blob([bytes as BlobPart], {
                          type: 'application/pdf',
                        }),
                        file.name.replace(/\.pdf$/i, '') + '-edited.pdf',
                      )
                    } catch (e) {
                      setError(
                        e instanceof Error
                          ? e.message
                          : 'Could not edit this PDF.',
                      )
                    } finally {
                      setBusy(false)
                    }
                  }}
                >
                  <Download className="mr-2 size-4" />
                  Download edited PDF
                </Button>
                <div className="max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-secondary/60 p-4 text-sm leading-relaxed">
                  <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                    Extracted PDF text preview
                  </p>
                  {file.text.slice(0, 12000)}
                </div>
              </div>
            )}
          </>
        )}
        {activeTool === 'quiz' && (
          <div className="space-y-4">
            <label className="block text-sm font-medium" htmlFor="quiz-notes">
              Paste your notes. For best results, write each definition on a
              separate line as “Term: definition”.
            </label>
            <Textarea
              id="quiz-notes"
              rows={7}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value)
                setQuizAnswers({})
                setQuizSubmitted(false)
              }}
              placeholder={
                'Photosynthesis: The process plants use to convert light energy into chemical energy.\nMitochondria: The organelle where most cellular respiration occurs.'
              }
            />
            {quizQuestions.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold">
                    Multiple-choice quiz · {quizQuestions.length} questions
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {Object.keys(quizAnswers).length} answered
                  </span>
                </div>
                {quizQuestions.map((question, index) => (
                  <fieldset
                    key={question.prompt + index}
                    className="rounded-xl border p-4"
                  >
                    <legend className="px-1 text-sm font-semibold">
                      {index + 1}. What does “{question.prompt}” mean?
                    </legend>
                    <div className="mt-2 space-y-2">
                      {question.options.map((option, optionIndex) => {
                        const correct = option.label === question.answer
                        const chosen = quizAnswers[index] === optionIndex
                        return (
                          <label
                            key={optionIndex}
                            className={cn(
                              'flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm hover:border-primary',
                              chosen && 'border-primary bg-primary/5',
                              quizSubmitted &&
                                correct &&
                                'border-emerald-500 bg-emerald-500/10',
                              quizSubmitted &&
                                chosen &&
                                !correct &&
                                'border-destructive bg-destructive/5',
                            )}
                          >
                            <input
                              type="radio"
                              name={'quiz-' + index}
                              className="mt-0.5 size-4 accent-primary"
                              checked={chosen}
                              disabled={quizSubmitted}
                              onChange={() =>
                                setQuizAnswers((answers) => ({
                                  ...answers,
                                  [index]: optionIndex,
                                }))
                              }
                            />
                            <span className="flex-1">{option.label}</span>
                            {quizSubmitted && correct && (
                              <span className="shrink-0 text-xs font-semibold text-emerald-700">
                                Correct answer
                              </span>
                            )}
                          </label>
                        )
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="mt-3 text-sm font-medium">
                        {quizAnswers[index] !== undefined &&
                        question.options[quizAnswers[index]]?.label ===
                          question.answer
                          ? 'Correct'
                          : 'Review this definition'}{' '}
                        — {question.answer}
                      </p>
                    )}
                  </fieldset>
                ))}
                {quizSubmitted ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary p-4">
                    <p className="font-semibold">
                      Your score:{' '}
                      {
                        quizQuestions.filter(
                          (q, i) =>
                            quizAnswers[i] !== undefined &&
                            q.options[quizAnswers[i]]?.label === q.answer,
                        ).length
                      }{' '}
                      / {quizQuestions.length}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setQuizAnswers({})
                        setQuizSubmitted(false)
                      }}
                    >
                      Try again
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => setQuizSubmitted(true)}
                    disabled={
                      Object.keys(quizAnswers).length !== quizQuestions.length
                    }
                  >
                    Check answers
                  </Button>
                )}
              </div>
            ) : (
              <p className="rounded-lg bg-secondary p-3 text-sm text-muted-foreground">
                Add at least two notes written as “Term: definition” (one per
                line) to generate a multiple-choice quiz. Select one answer for
                each question, then check your answers.
              </p>
            )}
          </div>
        )}{' '}
        {activeTool === 'planner' && (
          <div className="space-y-4">
            <form
              className="grid gap-2 sm:grid-cols-[1fr_180px_auto]"
              onSubmit={(e) => {
                e.preventDefault()
                if (!taskDraft.trim()) return
                setTasks((t) => [
                  ...t,
                  {
                    id: crypto.randomUUID(),
                    title: taskDraft.trim(),
                    date: taskDate,
                    done: false,
                  },
                ])
                setTaskDraft('')
              }}
            >
              <input
                className="h-10 rounded-lg border bg-background px-3 text-sm"
                value={taskDraft}
                onChange={(e) => setTaskDraft(e.target.value)}
                placeholder="Module or study task"
                aria-label="Study task"
              />
              <input
                className="h-10 rounded-lg border bg-background px-3 text-sm"
                type="date"
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                aria-label="Deadline"
              />
              <Button type="submit" disabled={!taskDraft.trim()}>
                Add task
              </Button>
            </form>
            {tasks.length === 0 ? (
              <p className="rounded-lg bg-secondary p-4 text-sm text-muted-foreground">
                Your planner is empty. Add a module, assignment or revision
                session above.
              </p>
            ) : (
              <ul className="space-y-2">
                {tasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex items-center gap-3 rounded-lg border p-3"
                  >
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={(e) =>
                        setTasks((all) =>
                          all.map((t) =>
                            t.id === task.id
                              ? { ...t, done: e.target.checked }
                              : t,
                          ),
                        )
                      }
                      aria-label={'Mark ' + task.title + ' complete'}
                    />
                    <span
                      className={cn(
                        'flex-1 text-sm',
                        task.done && 'line-through text-muted-foreground',
                      )}
                    >
                      {task.title}
                      <span className="ml-2 text-xs text-muted-foreground">
                        {task.date}
                      </span>
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setTasks((all) => all.filter((t) => t.id !== task.id))
                      }
                      aria-label="Delete task"
                    >
                      <X className="size-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs text-muted-foreground">
              Tasks are saved in this browser when storage is available. They
              aren’t synced to an account.
            </p>
          </div>
        )}
        {activeTool === 'budget' && <BudgetTool />}
        {activeTool === 'study-prompt' && <StudyPromptTool />}
        {activeTool === 'grades' && (
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="text-sm">
              Current mark (%)
              <input
                type="number"
                min="0"
                max="100"
                className="mt-1 h-10 w-full rounded-lg border bg-background px-3"
                value={mark}
                onChange={(e) => setMark(e.target.value)}
              />
            </label>
            <label className="text-sm">
              Weight completed (%)
              <input
                type="number"
                min="0"
                max="100"
                className="mt-1 h-10 w-full rounded-lg border bg-background px-3"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </label>
            <label className="text-sm">
              Target final mark (%)
              <input
                type="number"
                min="0"
                max="100"
                className="mt-1 h-10 w-full rounded-lg border bg-background px-3"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />
            </label>
            <div className="sm:col-span-3 rounded-xl bg-secondary p-4">
              <p className="text-sm text-muted-foreground">
                Required mark on the remaining {remainingWeight.toFixed(1)}% of
                assessments
              </p>
              <p className="font-display text-3xl font-extrabold">
                {Number.isFinite(needed)
                  ? needed.toFixed(1) + '%'
                  : 'Not available'}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {needed > 100
                  ? 'Your target is not reachable with the remaining weighting.'
                  : needed < 0
                    ? 'You have already reached this target.'
                    : 'Assumes the entered current mark applies to the completed weighting.'}
              </p>
            </div>
          </div>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
      </section>
    )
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
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
              {toolsOnly ? 'Student tools' : 'CampusAI'}
            </h1>
          </div>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {toolsOnly
              ? 'Work with documents, plan your semester and organise your revision. No student account required.'
              : 'Ask about university life, find campus resources and explore your study tools.'}
          </p>
          {university && (
            <p className="mt-3 text-sm text-white/65">
              Your selected campus:{' '}
              <strong className="text-white">{university.name}</strong>
            </p>
          )}
          {toolsOnly ? (
            <Link
              to="/assistant"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-ink"
            >
              Try the CampusAI preview <ArrowRight className="size-4" />
            </Link>
          ) : (
            <a
              href="#campusai-chat"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-ink"
            >
              Ask CampusAI <ArrowRight className="size-4" />
            </a>
          )}
        </div>
      </section>

      {!toolsOnly && (
        <section aria-labelledby="tools-heading" className="mb-9">
          <div className="mb-4">
            <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
              Explore
            </p>
            <h2 id="tools-heading" className="font-display text-2xl font-bold">
              Your student tools
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Open any available feature inside Student Companion.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {availableTools.map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <tool.icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    Available
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">
                  {tool.title}
                </h3>
                <p className="mt-1 min-h-10 text-sm text-muted-foreground">
                  {tool.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Open feature <ArrowRight className="size-4" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {toolsOnly && <CampusStudyExtras />}
      <section aria-labelledby="coming-heading" className="mb-9">
        <div className="mb-4">
          <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
            More in CampusAI
          </p>
          <h2 id="coming-heading" className="font-display text-2xl font-bold">
            Study and document tools
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a tool to open it. Document conversion is processed by your
            browser without uploading the file to a conversion service.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <button
              type="button"
              key={tool.key}
              aria-expanded={activeTool === tool.key}
              disabled={busy}
              onClick={() => {
                setActiveTool(tool.key)
                setFile(null)
                setUploadedFile(null)
                setError('')
              }}
              className={cn(
                'rounded-2xl border bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                activeTool === tool.key && 'border-primary ring-1 ring-primary',
              )}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-secondary text-foreground">
                  <tool.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{tool.title}</h3>
                  <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    Open tool
                  </span>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tool.description}
              </p>
            </button>
          ))}
        </div>
        {toolPanel()}
      </section>

      {!toolsOnly && (
        <section
          id="campusai-chat"
          aria-labelledby="chat-heading"
          className="scroll-mt-24"
        >
          <div className="mb-4 flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-sun">
              <Bot className="size-5" />
            </span>
            <div className="flex-1">
              <h2 id="chat-heading" className="font-display text-2xl font-bold">
                Ask the CampusAI assistant
              </h2>
              <p className="text-sm text-muted-foreground">
                Get started with questions about funding, learning resources,
                campus places or student wellbeing.
              </p>
            </div>
            {messages.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setMessages([])}>
                <RotateCcw /> New chat
              </Button>
            )}
          </div>
          <div className="mb-4 flex gap-3 rounded-xl border border-sun bg-sun/20 p-3 text-sm">
            <span className="font-bold">Preview:</span>
            <p className="text-muted-foreground">
              The chat still uses demonstration replies and is not connected to
              a live AI model. Don’t share personal information.
            </p>
          </div>
          <section
            aria-label="Conversation"
            aria-live="polite"
            className="flex min-h-[360px] flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-6"
          >
            {messages.length === 0 && (
              <div className="m-auto max-w-md py-8 text-center">
                <p className="font-display text-xl font-bold">
                  Sawubona! How can I help?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Choose a suggested question or type your own.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {assistantSuggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-full border bg-background px-3.5 py-2 text-sm hover:border-primary hover:bg-accent"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  'flex gap-3',
                  m.role === 'user' && 'flex-row-reverse',
                )}
              >
                {m.role === 'assistant' && (
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-sun">
                    <Bot className="size-4" />
                  </span>
                )}
                <p
                  className={cn(
                    'max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 leading-relaxed',
                    m.role === 'user'
                      ? 'rounded-br-sm bg-primary text-primary-foreground'
                      : 'rounded-bl-sm bg-secondary',
                  )}
                >
                  {m.text}
                </p>
              </div>
            ))}
            {thinking && (
              <p className="text-sm text-muted-foreground" role="status">
                CampusAI is preparing a reply…
              </p>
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
            <Button
              type="submit"
              size="icon-lg"
              className="rounded-xl"
              disabled={!draft.trim() || thinking}
              aria-label="Send"
            >
              <SendHorizontal />
            </Button>
          </form>
        </section>
      )}
    </div>
  )
}
