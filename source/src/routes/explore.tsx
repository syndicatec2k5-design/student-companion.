import { createFileRoute } from '@tanstack/react-router'
import { CalendarDays, Compass } from 'lucide-react'

import {
  CampusSwitcher,
  PageHeader,
  PickUniversityPrompt,
} from '@/components/page-header'
import { CampusAreaGuide } from '@/components/campus-area-guide'
import { PlaceExplorer } from '@/components/place-explorer'
import { Skeleton } from '@/components/ui/skeleton'
import { EventList } from '@/components/event-list'
import { useCompanion } from '@/lib/companion-store'
import { nearbyCategories } from '@/lib/osm-places'

export const Route = createFileRoute('/explore')({
  head: () => ({ meta: [{ title: 'Explore nearby · Student Companion' }] }),
  component: Explore,
})

function Explore() {
  const { university, campusIndex, ready } = useCompanion()
  const campus = university?.campuses[campusIndex] ?? university?.campuses[0]
  return (
    <>
      <PageHeader
        eyebrow="Explore nearby"
        icon={<Compass className="size-4" />}
        title={
          university ? `Life around ${university.short}` : 'Life around campus'
        }
      >
        Restaurants, shopping centres, transport, gyms and entertainment within
        about 2.5 km of your campus — plus what’s on for students this week.
      </PageHeader>
      <div className="mx-auto max-w-content space-y-12 px-4 py-8 sm:px-6">
        {!ready ? (
          <Skeleton className="h-[480px] w-full rounded-xl" />
        ) : !university ? (
          <PickUniversityPrompt what="food, transport, gyms and things to do" />
        ) : (
          <>
            <div className="space-y-5">
              <CampusSwitcher />
              {campus && (
                <CampusAreaGuide university={university} campus={campus} />
              )}
              <PlaceExplorer
                categories={nearbyCategories}
                radius={2500}
                zoom={15}
              />
            </div>
            <section aria-labelledby="events">
              <div className="mb-4 flex items-center gap-2">
                <CalendarDays className="size-5 text-primary" />
                <h2 id="events" className="text-2xl font-bold">
                  Student events this week
                </h2>
              </div>
              <EventList />
            </section>
          </>
        )}
      </div>
    </>
  )
}
