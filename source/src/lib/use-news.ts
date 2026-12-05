import { useEffect, useState } from 'react'

import { fallbackNews, type NewsItem } from '@/data/fixtures'
import { getNews } from '@/lib/news.functions'

type NewsState =
  | { status: 'loading'; items: NewsItem[]; live: false }
  | { status: 'ready'; items: NewsItem[]; live: boolean; fetchedAt?: string; provider?: string }

const AUTO_REFRESH_MS = 5 * 60 * 1000

/** Loads live headlines after first paint and refreshes them every five minutes. */
export function useNews(): NewsState & { refresh: () => void } {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<NewsState>({ status: 'loading', items: [], live: false })

  useEffect(() => {
    let alive = true
    getNews()
      .then((data) => {
        if (alive) setState({ status: 'ready', ...data })
      })
      .catch((error) => {
        console.error('[CampusAI news] Unable to load live headlines:', error)
        if (alive) setState({ status: 'ready', items: fallbackNews, live: false })
      })
    return () => {
      alive = false
    }
  }, [attempt])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAttempt((value) => value + 1)
    }, AUTO_REFRESH_MS)
    return () => window.clearInterval(timer)
  }, [])

  return { ...state, refresh: () => setAttempt((value) => value + 1) }
}

export function timeAgo(iso?: string) {
  if (!iso) return 'Guide'
  const diff = Date.now() - new Date(iso).getTime()
  const h = Math.round(diff / 3_600_000)
  if (h < 1) return 'Just now'
  if (h < 24) return `${h}h ago`
  const d = Math.round(h / 24)
  if (d < 7) return `${d}d ago`
  return new Date(iso).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })
}
