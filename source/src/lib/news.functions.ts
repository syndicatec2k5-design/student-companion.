import { createServerFn } from '@tanstack/react-start'
import { fallbackNews, type NewsItem, type NewsTopic } from '@/data/fixtures'

type NewsPayload = { items: NewsItem[]; live: boolean; fetchedAt: string; provider?: string }
type FeedItem = { title: string; link: string; source: string; pubDate: string; guid: string }
type GdeltArticle = { title?: string; url?: string; domain?: string; seendate?: string; language?: string; sourcecountry?: string }

const TOPIC_QUERIES: Record<NewsTopic, string> = {
  Funding: 'NSFAS OR bursary OR "student funding" South Africa',
  Universities: '"South African university" OR university students South Africa announcement',
  Policy: '"higher education" South Africa DHET OR "Universities South Africa" OR "higher education minister"',
  'Student life': 'students campus South Africa residence OR SRC OR "student life"',
}
const REQUEST_TIMEOUT_MS = 12_000
const CACHE_TTL_MS = 3 * 60 * 1000
let cached: { at: number; data: NewsPayload } | null = null

function clean(value: string): string {
  return value
    .replace(/<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\\da-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\\s+/g, ' ').trim()
}

function tag(xml: string, name: string): string {
  const escaped = name.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')
  const match = xml.match(new RegExp('<(?:[\\w.-]+:)?' + escaped + '\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?' + escaped + '\\s*>', 'i'))
  return clean(match?.[1] ?? '')
}

function parseFeed(xml: string): FeedItem[] {
  const blocks = xml.match(/<(?:[\\w.-]+:)?(?:item|entry)\\b[\\s\\S]*?<\\/(?:[\\w.-]+:)?(?:item|entry)\\s*>/gi) ?? []
  return blocks.map((block) => {
    const linkTag = block.match(/<(?:[\\w.-]+:)?link\\b([^>]*)>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?link\\s*>|<(?:[\\w.-]+:)?link\\b([^>]*)\\/?\\s*>/i)
    const href = (linkTag?.[1] ?? linkTag?.[3] ?? '').match(/\\bhref=["']([^"']+)["']/i)?.[1]
    const link = clean(linkTag?.[2] ?? '') || href || tag(block, 'link')
    return {
      title: tag(block, 'title'),
      link,
      source: tag(block, 'source') || 'News source',
      pubDate: tag(block, 'pubDate') || tag(block, 'published') || tag(block, 'updated') || tag(block, 'date'),
      guid: tag(block, 'guid') || tag(block, 'id') || link,
    }
  }).filter((item) => item.title && /^https?:\\/\\//i.test(item.link))
}

function topicFor(title: string): NewsTopic {
  if (/nsfas|bursar|funding|scholarship|financial aid|student loan/i.test(title)) return 'Funding'
  if (/policy|minister|dhet|higher education|parliament|legislation/i.test(title)) return 'Policy'
  if (/campus|residence|student life|src|student union|protest/i.test(title)) return 'Student life'
  return 'Universities'
}

function isoDate(value?: string): string | undefined {
  if (!value) return undefined
  // GDELT dates are commonly formatted as YYYYMMDDTHHmmssZ.
  const normalised = /^\\d{8}T\\d{6}Z$/.test(value)
    ? value.replace(/^(\\d{4})(\\d{2})(\\d{2})T/, '$1-$2-$3T').replace('Z', '.000Z')
    : value
  const time = Date.parse(normalised)
  return Number.isNaN(time) ? undefined : new Date(time).toISOString()
}

async function request(url: string): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json, application/rss+xml, application/atom+xml, application/xml, text/xml' },
    })
    if (!response.ok) throw new Error('Provider returned HTTP ' + response.status)
    return await response.text()
  } finally {
    clearTimeout(timer)
  }
}

/** Primary provider: GDELT's public news index, queried from the Cloudflare server. */
async function fetchGdelt(): Promise<NewsItem[]> {
  const query = '("South Africa" OR South African) (university OR universities OR student OR NSFAS OR bursary OR "higher education")'
  const params = new URLSearchParams({
    query,
    mode: 'ArtList',
    format: 'json',
    maxrecords: '50',
    sort: 'DateDesc',
    timespan: '7d',
  })
  const raw = await request('https://api.gdeltproject.org/api/v2/doc/doc?' + params.toString())
  const payload = JSON.parse(raw) as { articles?: GdeltArticle[] }
  const articles = Array.isArray(payload.articles) ? payload.articles : []
  const seen = new Set<string>()
  return articles.flatMap((article, index) => {
    const url = article.url ?? ''
    const title = clean(article.title ?? '')
    if (!title || !/^https?:\\/\\//i.test(url) || seen.has(url)) return []
    seen.add(url)
    return [{
      id: 'gdelt-' + index + '-' + url.slice(-24),
      title,
      source: article.domain || 'News publisher',
      url,
      topic: topicFor(title),
      published: isoDate(article.seendate),
    }]
  })
}

function feedUrls(query: string): string[] {
  const q = encodeURIComponent(query + ' when:7d')
  return [
    'https://news.google.com/rss/search?q=' + q + '&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://www.bing.com/news/search?q=' + encodeURIComponent(query) + '&format=rss&setlang=en-ZA&cc=ZA',
  ]
}

async function fetchTopic(topic: NewsTopic): Promise<NewsItem[]> {
  for (const url of feedUrls(TOPIC_QUERIES[topic])) {
    try {
      const xml = await request(url)
      if (!/<(?:[\\w.-]+:)?(?:item|entry)\\b/i.test(xml)) continue
      return parseFeed(xml).slice(0, 10).map((entry, index) => {
        const source = entry.source.replace(/\\s+-\\s+Google News$/i, '').trim() || 'News'
        let title = entry.title
        if (title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3))
        return {
          id: topic + '-' + index + '-' + entry.guid.slice(-24),
          title,
          source,
          url: entry.link,
          topic,
          published: isoDate(entry.pubDate),
        }
      })
    } catch (error) {
      console.warn('[CampusAI news] RSS provider failed:', error)
    }
  }
  return []
}

/** Live South African higher-education headlines; official guides are outage fallback only. */
export const getNews = createServerFn({ method: 'GET' }).handler(async (): Promise<NewsPayload> => {
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.data

  let liveItems: NewsItem[] = []
  let provider = ''
  try {
    liveItems = await fetchGdelt()
    if (liveItems.length) provider = 'GDELT'
  } catch (error) {
    console.warn('[CampusAI news] GDELT failed; trying RSS providers:', error)
  }

  if (!liveItems.length) {
    const topics = Object.keys(TOPIC_QUERIES) as NewsTopic[]
    const results = await Promise.allSettled(topics.map(fetchTopic))
    const seen = new Set<string>()
    for (const result of results) {
      if (result.status !== 'fulfilled') continue
      for (const item of result.value) {
        if (seen.has(item.url)) continue
        seen.add(item.url)
        liveItems.push(item)
      }
    }
    if (liveItems.length) provider = 'RSS'
  }

  liveItems.sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))
  const data: NewsPayload = {
    items: liveItems.length ? liveItems : fallbackNews,
    live: liveItems.length > 0,
    fetchedAt: new Date().toISOString(),
    provider: provider || undefined,
  }
  if (data.live) cached = { at: Date.now(), data }
  return data
})
