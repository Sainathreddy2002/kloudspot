import { api } from './client'
import type {
  DemographicsBucket,
  DwellResponse,
  EntryExitResponse,
  FootfallResponse,
  OccupancyBucket,
  TimeRangeQuery,
} from '../types/api'

export async function fetchFootfall(query: TimeRangeQuery) {
  const { data } = await api.post<FootfallResponse>('/api/analytics/footfall', query)
  return data
}

export async function fetchDwell(query: TimeRangeQuery) {
  const { data } = await api.post<DwellResponse>('/api/analytics/dwell', query)
  return data
}

function asBuckets<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[]
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>
    for (const key of ['buckets', 'data', 'series', 'points', 'occupancy', 'demographics']) {
      if (Array.isArray(obj[key])) return obj[key] as T[]
    }
  }
  return []
}

export async function fetchOccupancy(query: TimeRangeQuery) {
  const { data } = await api.post<unknown>('/api/analytics/occupancy', query)
  return asBuckets<OccupancyBucket>(data)
}

export async function fetchDemographics(query: TimeRangeQuery) {
  const { data } = await api.post<unknown>('/api/analytics/demographics', query)
  return asBuckets<DemographicsBucket>(data)
}

export async function fetchEntryExit(
  query: TimeRangeQuery & { pageNumber?: number; pageSize?: number },
) {
  const { data } = await api.post<EntryExitResponse>('/api/analytics/entry-exit', {
    pageSize: 10,
    pageNumber: 1,
    ...query,
  })
  return data
}
