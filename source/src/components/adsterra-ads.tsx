import { useEffect } from 'react'

const AD_SCRIPTS = [
  'https://bicea.org/14/675516993107042f40c1966d622b9f29',
  'https://afders.org/1/e056b3e012af0f2963acdc28d5da9d96',
]

const BANNER_SCRIPT = 'https://bicea.org/21/a3ee2d8ce196d4d2118fbbeaadaa4261'
const DIRECT_LINK = 'https://arwf.org/4/8304ee3c04428ba408c2678bf1ed7869'

export function AdsterraAds() {
  useEffect(() => {
    for (const [index, src] of AD_SCRIPTS.entries()) {
      const id = `adsterra-global-${index + 1}`
      if (document.getElementById(id)) continue

      const script = document.createElement('script')
      script.id = id
      script.src = src
      script.async = true
      script.setAttribute('data-cfasync', 'false')
      document.head.appendChild(script)
    }

    if (!document.getElementById('adsterra-banner-script')) {
      const script = document.createElement('script')
      script.id = 'adsterra-banner-script'
      script.src = BANNER_SCRIPT
      script.async = true
      script.setAttribute('data-cfasync', 'false')
      document.body.appendChild(script)
    }
  }, [])

  return (
    <aside
      aria-label="Sponsored content"
      className="mx-auto my-8 w-full max-w-content space-y-3 px-4 sm:px-6"
    >
      <div className="rounded-2xl border bg-card p-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Advertisement
        </p>
        <div id="container-a3ee2d8ce196d4d2118fbbeaadaa4261" />
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Sponsored link:{' '}
        <a
          href={DIRECT_LINK}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="font-medium text-primary underline underline-offset-4"
        >
          View sponsored offer
        </a>
      </p>
    </aside>
  )
}
