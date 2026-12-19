import { eastCampusAreas } from './campus-areas-east'
import { gautengCampusAreas } from './campus-areas-gauteng'
import { westCampusAreas } from './campus-areas-west'
import type { CampusAreas } from './campus-area-types'

export const campusAreas: CampusAreas = {
  ...westCampusAreas,
  ...eastCampusAreas,
  ...gautengCampusAreas,
}
