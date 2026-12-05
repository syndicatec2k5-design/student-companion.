import { useEffect } from 'react'

/**
 * Loads the Monetag zone script once for the whole site.
 * The network determines the ad format and placement for this zone.
 */
export function MonetagZoneAd() {
  useEffect(() => {
    const id = 'monetag-zone-321271'
    if (document.getElementById(id)) return

    const script = document.createElement('script')
    script.id = id
    script.src = 'https://quge5.com/88/tag.min.js'
    script.async = true
    script.setAttribute('data-zone', '321271')
    script.setAttribute('data-cfasync', 'false')
    document.head.appendChild(script)
  }, [])

  return null
}
