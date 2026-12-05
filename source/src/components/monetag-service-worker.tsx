import { useEffect } from 'react'

/**
 * Registers Monetag's publisher service worker at the site root.
 * The service worker is only registered on HTTPS-capable browsers.
 */
export function MonetagServiceWorker() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

    let cancelled = false

    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then(() => {
        if (cancelled) return
      })
      .catch((error) => {
        console.error('Monetag service worker registration failed:', error)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return null
}
