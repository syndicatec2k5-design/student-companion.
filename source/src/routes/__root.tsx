import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { NotFoundPage } from '@/components/error-pages'
import { CompanionProvider } from '@/lib/companion-store'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { AdsterraAds } from '@/components/adsterra-ads'
import { MonetagServiceWorker } from '@/components/monetag-service-worker'
import { MonetagZoneAd } from '@/components/monetag-zone-ad'

import '../styles.css'

const testSite = import.meta.env.VITE_CAMPUS_TEST === true

const siteName = 'Student Companion'
const siteDescription =
  'A free online companion that brings campus maps, study resources, student news and nearby places together for South African university students.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      ...(testSite ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: siteName,
      },
      {
        name: 'description',
        content: siteDescription,
      },
      {
        property: 'og:title',
        content: siteName,
      },
      {
        property: 'og:description',
        content: siteDescription,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Figtree:wght@400..700&display=swap',
      },
    ],
    scripts: testSite
      ? []
      : [
          {
            async: true,
            src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8727622635840251',
            crossOrigin: 'anonymous',
          },
        ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <head>
        <HeadContent />
      </head>
      <body>
        <TooltipProvider>
          <CompanionProvider>
            {!testSite && (
              <>
                <MonetagServiceWorker />
                <MonetagZoneAd />
              </>
            )}
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              {testSite && (
                <p className="border-b bg-muted px-4 py-2 text-center text-xs text-muted-foreground">
                  CampusAI test site · Separate from the live Student Companion
                  app
                </p>
              )}
              <main className="flex-1">{children}</main>
              {!testSite && <AdsterraAds />}
              <SiteFooter />
            </div>
          </CompanionProvider>
        </TooltipProvider>
        <Toaster />
        <Scripts />
      </body>
    </html>
  )
}
