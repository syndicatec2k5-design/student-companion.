export type AreaCategory =
  | 'library'
  | 'health'
  | 'transport'
  | 'shopping'
  | 'culture'
  | 'recreation'
  | 'services'

export type CampusArea = {
  locality: string
  officialUrl: string
  places: readonly {
    label: string
    category: AreaCategory
    url: string
    context?: string
  }[]
}

export type CampusAreas = Record<string, Record<string, CampusArea>>
