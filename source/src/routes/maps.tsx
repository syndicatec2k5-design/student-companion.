import { createFileRoute } from '@tanstack/react-router'
import { Map } from 'lucide-react'

import { CampusSwitcher, PageHeader, PickUniversityPrompt } from '@/components/page-header'
import { PlaceExplorer } from '@/components/place-explorer'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { UniversityPicker } from '@/components/university-picker'
import { useCompanion } from '@/lib/companion-store'
import { campusCategories } from '@/lib/osm-places'

export const Route = createFileRoute('/maps')({
  head: () => ({ meta: [{ title: 'Campus maps · Student Companion' }] }),
  component: CampusMaps,
})

function CampusMaps() {
  const { university, ready } = useCompanion()
  return (
    <>
      <PageHeader
        eyebrow="Campus maps"
        icon={<Map className="size-4" />}
        title={university ? `Find your way around ${university.short}` : 'Find your way around campus'}
      >
        Libraries, lecture venues, residences, cafeterias, clinics and sports facilities — mapped
        by the OpenStreetMap community.
      </PageHeader>
      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        {!ready ? (
          <Skeleton className="h-[480px] w-full rounded-xl" />
        ) : !university ? (
          <PickUniversityPrompt what="libraries, lecture venues, residences and food" />
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CampusSwitcher />
              <UniversityPicker>
                <Button variant="ghost" size="sm" className="rounded-full">
                  Not {university.short}? Change university
                </Button>
              </UniversityPicker>
            </div>
            <PlaceExplorer categories={campusCategories} radius={1200} zoom={16} />
          </div>
        )}
      </div>
    </>
  )
}
