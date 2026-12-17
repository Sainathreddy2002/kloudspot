export type SiteZone = {
  zoneId: string
  name: string
  securityLevel: 'high' | 'medium' | 'low'
}

export type Site = {
  siteId: string
  name: string
  timezone: string
  country: string
  city: string
  zones: SiteZone[]
}

export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  token?: string
  accessToken?: string
  jwt?: string
  message?: string
}

export type TimeRangeQuery = {
  siteId: string
  fromUtc: number
  toUtc: number
}

export type FootfallResponse = {
  siteId: string
  fromUtc: number
  toUtc: number
  footfall: number
}

export type DwellResponse = {
  siteId: string
  fromUtc: number
  toUtc: number
  avgDwellMinutes: number
  dwellRecords: number
}

export type OccupancyBucket = {
  utc?: number
  local?: string
  avg?: number
  hourUtc?: number
  hour?: number
  time?: string | number
  occupancy?: number
  count?: number
  value?: number
}

export type DemographicsBucket = {
  utc?: number
  local?: string
  hourUtc?: number
  hour?: number
  time?: string | number
  male?: number
  female?: number
  males?: number
  females?: number
}

export type EntryExitRecord = {
  personId: string
  personName: string
  zoneId: string
  zoneName: string
  severity: string
  gender?: string
  entryUtc: number
  entryLocal: string
  exitUtc: number | null
  exitLocal: string | null
  dwellMinutes: number | null
}

export type EntryExitResponse = {
  siteId: string
  totalRecords: number
  totalPages: number
  pageNumber: number
  pageSize: number
  records: EntryExitRecord[]
}

export type AlertEvent = {
  action?: string
  type?: string
  zoneId?: string
  zone?: string
  zoneName?: string
  siteId?: string
  site?: string
  severity?: string
  receivedAt?: number
  [key: string]: unknown
}

export type LiveOccupancyEvent = {
  siteId?: string
  zoneId?: string
  zone?: string
  floor?: string
  occupancy?: number
  count?: number
  [key: string]: unknown
}
