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
