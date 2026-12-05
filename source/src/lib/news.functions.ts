import { createServerFn } from '@tanstack/react-start'
import { fallbackNews, type NewsItem, type NewsTopic } from '@/data/fixtures'

type NewsPayload = { items: NewsItem[]; live: boolean; fetchedAt: string }
type FeedItem = { title: string; link: string; source: string; pubDate: string; guid: string }

const TOPIC_QUERIES: Record<NewsTopic, string> = {
  Funding: 'NSFAS OR bursary OR "student funding" South Africa',
  Universities: '"South African university" OR university students South Africa announcement',
  Policy: '"higher education" South Africa DHET OR "Universities South Africa" OR "higher education minister"',
  'Student life': 'students campus South Africa residence OR SRC OR "student life"',
}
const REQUEST_TIMEOUT_MS = 10_000
const CACHE_TTL_MS = 5 * 60 * 1000
let cached: { at: number; data: NewsPayload } | null = null

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, ' ').trim()
}

function readTag(xml: string, name: string): string {
  const safe = name.replace(/[.*+?^$()|[\]\\]/g, '\\$&')
  const pattern = '<(?:[\\w.-]+:)?' + safe + '\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?' + safe + '\\s*>'
  const match = xml.match(new RegExp(pattern, 'i'))
  return decode(match?.[1] ?? '')
}

function parseFeed(xml: string): FeedItem[] {
  const blocks = xml.match(/<(?:[\w.-]+:)?(?:item|entry)\b[\s\S]*?<\/(?:[\w.-]+:)?(?:item|entry)\s*>/gi) ?? []
  return blocks.map((block) => {
    const linkMatches = [...block.matchAll(/<(?:[\w.-]+:)?link\b([^>]*)>([\s\S]*?)<\/(?:[\w.-]+:)?link\s*>|<(?:[\w.-]+:)?link\b([^>]*)\/?\s*>/gi)]
    const hrefs = linkMatches.map((m) => (m[1] ?? m[3] ?? '').match(/\bhref=["']([^"']+)["']/i)?.[1]).filter(Boolean) as string[]
    const bodyLink = linkMatches.map((m) => decode(m[2] ?? '')).find((v) => /^https?:\/\//i.test(v))
    const link = bodyLink || hrefs.find((v) => /^https?:\/\//i.test(v)) || readTag(block, 'link')
    const date = readTag(block, 'pubDate') || readTag(block, 'published') || readTag(block, 'updated') || readTag(block, 'date')
    return {
      title: readTag(block, 'title'),
      link,
      source: readTag(block, 'source') || readTag(block, 'name') || 'News source',
      pubDate: date,
      guid: readTag(block, 'guid') || readTag(block, 'id') || link,
    }
  }).filter((item) => item.title && /^https?:\/\//i.test(item.link))
}

function feedUrls(query: string): string[] {
  const q = encodeURIComponent(query + ' when:30d')
  return [
    'https://news.google.com/rss/search?q=' + q + '&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://www.bing.com/news/search?q=' + encodeURIComponent(query) + '&format=rss&setlang=en-ZA&cc=ZA',
  ]
}

async function fetchFeed(url: string): Promise<FeedItem[]> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    // Avoid custom headers: some serverless runtimes reject browser-controlled headers.
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' } })
    if (!response.ok) throw new Error('News provider returned HTTP ' + response.status)
    const xml = await response.text()
    if (!/<(?:[\w.-]+:)?(?:item|entry)\b/i.test(xml)) throw new Error('News provider did not return RSS or Atom XML')
    return parseFeed(xml)
  } finally {
    clearTimeout(timer)
  }
}

async function fetchTopic(topic: NewsTopic): Promise<NewsItem[]> {
  for (const url of feedUrls(TOPIC_QUERIES[topic])) {
    try {
      const entries = await fetchFeed(url)
      if (!entries.length) continue
      return entries.slice(0, 12).map((entry, index) => {
        const source = entry.source.replace(/\s+-\s+Google News$/i, '').trim() || 'News'
        let title = entry.title
        if (title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3))
        const timestamp = Date.parse(entry.pubDate)
        return {
          id: topic + '-' + index + '-' + entry.guid.slice(-32),
          title,
          source,
          url: entry.link,
          topic,
          published: Number.isNaN(timestamp) ? undefined : new Date(timestamp).toISOString(),
        }
      })
    } catch (error) {
      console.warn('[Student Companion news] ' + topic + ' feed failed:', error)
    }
  }
  return []
}

/** Live South African higher-education headlines with curated guides as outage fallback. */
export const getNews = createServerFn({ method: 'GET' }).handler(async (): Promise<NewsPayload> => {
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.data
  const topics = Object.keys(TOPIC_QUERIES) as NewsTopic[]
  const results = await Promise.allSettled(topics.map(fetchTopic))
  const seen = new Set<string>()
  const liveItems: NewsItem[] = []
  for (const result of results) {
    if (result.status !== 'fulfilled') continue
    for (const item of result.value) {
      const key = item.url.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      liveItems.push(item)
    }
  }
  liveItems.sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))
  const data: NewsPayload = {
    items: liveItems.length ? liveItems : fallbackNews,
    live: liveItems.length > 0,
    fetchedAt: new Date().toISOString(),
  }
  // Do not cache provider outages; retry on the next page request.
  if (data.live) cached = { at: Date.now(), data }
  return data
})
