import { createServerFn } from '@tanstack/react-start'

import { fallbackNews, type NewsItem, type NewsTopic } from '@/data/fixtures'

const TOPIC_QUERIES: Record<NewsTopic, string> = {
  Funding: 'NSFAS OR bursary OR "student funding" South Africa',
  Universities: '"South African university" OR "university" students South Africa announcement',
  Policy: '"higher education" South Africa DHET OR "Universities South Africa" OR "higher education minister"',
  'Student life': 'students campus South Africa residence OR SRC OR "student life"',
}

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCharCode(Number(n)))
    .trim()

const pick = (xml: string, tag: string) =>
  decode(xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] ?? '')

async function fetchTopic(topic: NewsTopic): Promise<NewsItem[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(
    `${TOPIC_QUERIES[topic]} when:14d`,
  )}&hl=en-ZA&gl=ZA&ceid=ZA:en`
  const res = await fetch(url, {
    headers: { 'User-Agent': 'StudentCompanion/1.0 (news reader)' },
    signal: AbortSignal.timeout(6000),
  })
  if (!res.ok) throw new Error(`News feed responded ${res.status}`)
  const xml = await res.text()
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
  return items.slice(0, 12).map((item, i) => {
    const source = pick(item, 'source') || 'News'
    let title = pick(item, 'title')
    if (title.endsWith(` - ${source}`)) title = title.slice(0, -(source.length + 3))
    const date = new Date(pick(item, 'pubDate'))
    return {
      id: `${topic}-${i}-${pick(item, 'guid').slice(-16)}`,
      title,
      source,
      url: pick(item, 'link'),
      topic,
      published: Number.isNaN(date.getTime()) ? undefined : date.toISOString(),
    }
  })
}

type NewsPayload = { items: NewsItem[]; live: boolean; fetchedAt: string }

let cached: { at: number; data: NewsPayload } | null = null
const TTL = 15 * 60 * 1000

/** Latest education headlines for South African students, grouped by topic. */
export const getNews = createServerFn({ method: 'GET' }).handler(async (): Promise<NewsPayload> => {
  if (cached && Date.now() - cached.at < TTL) return cached.data

  const topics = Object.keys(TOPIC_QUERIES) as NewsTopic[]
  const results = await Promise.allSettled(topics.map(fetchTopic))
  const seen = new Set<string>()
  const items: NewsItem[] = []
  for (const r of results) {
    if (r.status !== 'fulfilled') continue
    for (const item of r.value) {
      const key = item.title.toLowerCase()
      if (!item.url || seen.has(key)) continue
      seen.add(key)
      items.push(item)
    }
  }
  items.sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))

  const data: NewsPayload =
    items.length > 0
      ? { items, live: true, fetchedAt: new Date().toISOString() }
      : { items: fallbackNews, live: false, fetchedAt: new Date().toISOString() }
  if (data.live) cached = { at: Date.now(), data }
  return data
})
