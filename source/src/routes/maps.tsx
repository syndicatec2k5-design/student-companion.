import { createFileRoute } from '@tanstack/react-router'
import { Map } from 'lucide-react'

import { CampusDirectory } from '@/components/campus-directory'
import {
  CampusSwitcher,
  PageHeader,
  PickUniversityPrompt,
} from '@/components/page-header'
import { CampusAreaGuide } from '@/components/campus-area-guide'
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
  const { university, campusIndex, ready } = useCompanion()
  const campus = university?.campuses[campusIndex] ?? university?.campuses[0]
  return (
    <>
      <PageHeader
        eyebrow="Campus maps"
        icon={<Map className="size-4" />}
        title={
          university
            ? `Find your way around ${university.short}`
            : 'Find your way around campus'
        }
      >
        Find official campus links and explore useful places nearby, including
        libraries, transport, clinics and food.
      </PageHeader>
      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        {!ready ? (
          <Skeleton className="h-[480px] w-full rounded-xl" />
        ) : !university || !campus ? (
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
            <CampusDirectory university={university} campus={campus} />
            <CampusAreaGuide university={university} campus={campus} />
            <PlaceExplorer
              key={`${university.id}:${campus.name}`}
              categories={campusCategories}
              radius={1200}
              zoom={16}
            />
          </div>
        )}
      </div>
    </>
  )
}
