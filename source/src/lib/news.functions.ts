import { createServerFn } from '@tanstack/react-start'
import { fallbackNews, type NewsItem, type NewsTopic } from '@/data/fixtures'

type NewsPayload = {
  items: NewsItem[]
  live: boolean
  fetchedAt: string
}

type FeedItem = {
  title: string
  link: string
  source: string
  pubDate: string
  guid: string
}

const TOPIC_QUERIES: Record<NewsTopic, string> = {
  Funding: 'NSFAS OR bursary OR "student funding" South Africa',
  Universities: '"South African university" OR university students South Africa announcement',
  Policy: '"higher education" South Africa DHET OR "Universities South Africa" OR "higher education minister"',
  'Student life': 'students campus South Africa residence OR SRC OR "student life"',
}

const REQUEST_TIMEOUT_MS = 8_000
const TTL = 15 * 60 * 1000

let cached: { at: number; data: NewsPayload } | null = null

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, number: string) => String.fromCodePoint(Number(number)))
    .replace(/&#x([\da-f]+);/gi, (_, number: string) => String.fromCodePoint(parseInt(number, 16)))
    .trim()
}

function tag(xml: string, name: string): string {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = xml.match(
    new RegExp(
      `<(?:[\\w.-]+:)?${escaped}\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?${escaped}\\s*>`,
      'i',
    ),
  )
  return decode(match?.[1] ?? '')
}

function parseFeed(xml: string): FeedItem[] {
  const entries = xml.match(/<(?:[\w.-]+:)?(?:item|entry)\b[\s\S]*?<\/(?:[\w.-]+:)?(?:item|entry)\s*>/gi) ?? []

  return entries
    .map((entry) => {
      const linkTag = entry.match(/<(?:[\w.-]+:)?link\b([^>]*)\/?\s*>/i)
      const href = linkTag?.[1]?.match(/\bhref=["']([^"']+)["']/i)?.[1]
      const link = href || tag(entry, 'link')

      return {
        title: tag(entry, 'title'),
        link,
        source: tag(entry, 'source') || tag(entry, 'name') || tag(entry, 'author') || 'News',
        pubDate: tag(entry, 'pubDate') || tag(entry, 'published') || tag(entry, 'updated'),
        guid: tag(entry, 'guid') || tag(entry, 'id') || link,
      }
    })
    .filter((item) => item.title && /^https?:\/\//i.test(item.link))
}

function feedUrls(query: string): string[] {
  const googleQuery = encodeURIComponent(`${query} when:30d`)
  const bingQuery = encodeURIComponent(query)

  return [
    `https://news.google.com/rss/search?q=${googleQuery}&hl=en-ZA&gl=ZA&ceid=ZA:en`,
    `https://www.bing.com/news/search?q=${bingQuery}&format=rss&setlang=en-ZA&cc=ZA`,
  ]
}

async function fetchFeed(url: string): Promise<FeedItem[]> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
        'User-Agent': 'Mozilla/5.0 (compatible; StudentCompanionNews/1.0)',
      },
      signal: controller.signal,
    })

    if (!response.ok) throw new Error(`Feed returned HTTP ${response.status}`)

    const xml = await response.text()
    if (!xml.includes('<') || (!xml.includes('<item') && !xml.includes('<entry'))) {
      throw new Error('Feed response was not RSS or Atom XML')
    }

   return parseFeed(xml)
  } finally {
    clearTimeout(timer)
  }
}

async function fetchTopic(topic: NewsTopic): Promise<NewsItem[]> {
  const query = TOPIC_QUERIES[topic]

  // Try Google News first, then Bing News if Google is unavailable or returns no items.
  for (const url of feedUrls(query)) {
    try {
      const feedItems = await fetchFeed(url)
      if (feedItems.length > 0) {
        return feedItems.slice(0, 12).map((entry, index) => {
          const source = entry.source.replace(/<[^>]*>/g, '').trim() || 'News'
          let title = entry.title.replace(/<[^>]*>/g, '').trim()
          if (title.endsWith(` - ${source}`)) {
            title = title.slice(0, -(source.length + 3))
          }

          const date = new Date(entry.pubDate)
          return {
            id: `${topic}-${index}-${entry.guid.slice(-24)}`,
            title,
            source,
            url: entry.link,
            topic,
            published: Number.isNaN(date.getTime()) ? undefined : date.toISOString(),
          }
        })
      }
    } catch (error) {
      // A provider failure should not prevent trying the backup feed.
      console.warn(`[Student Companion news] ${topic} feed failed:`, error)
    }
  }

  return []
}

/** Latest education headlines for South African students, grouped by topic. */
export const getNews = createServerFn({ method: 'GET' }).handler(
  async (): Promise<NewsPayload> => {
    if (cached && Date.now() - cached.at < TTL) return cached.data

    const topics = Object.keys(TOPIC_QUERIES) as NewsTopic[]
    const results = await Promise.allSettled(topics.map(fetchTopic))
    const seen = new Set<string>()
    const items: NewsItem[] = []

    for (const result of results) {
      if (result.status !== 'fulfilled') continue

      for (const item of result.value) {
        const key = item.title.toLocaleLowerCase()
        if (!item.url || seen.has(key)) continue
        seen.add(key)
        items.push(item)
      }
    }

    items.sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))

    const data: NewsPayload = {
      items: items.length > 0 ? items : fallbackNews,
      live: items.length > 0,
      fetchedAt: new Date().toISOString(),
    }

// Cache live responses only, allowing temporary provider outages to recover quickly.
    if (data.live) cached = { at: Date.now(), data }

    return data
  },
)
