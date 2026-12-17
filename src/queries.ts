import { queryOptions } from '@tanstack/react-query'
import {
  fetchDemographics,
  fetchDwell,
  fetchEntryExit,
  fetchFootfall,
  fetchOccupancy,
} from './api/analytics'
import { fetchSites } from './api/sites'
import type { DatePeriod } from './utils/time'
import { compareRangeForPeriod, rangeForPeriod } from './utils/time'

export const ENTRY_PAGE_SIZE = 10

export const queryKeys = {
  sites: ['sites'] as const,
  footfall: (
    siteId: string,
    period: DatePeriod,
    timezone: string | undefined,
    window: 'current' | 'compare',
  ) => ['footfall', siteId, period, timezone, window] as const,
  dwell: (
    siteId: string,
    period: DatePeriod,
    timezone: string | undefined,
    window: 'current' | 'compare',
  ) => ['dwell', siteId, period, timezone, window] as const,
  occupancy: (siteId: string, period: DatePeriod, timezone: string | undefined) =>
    ['occupancy', siteId, period, timezone] as const,
  demographics: (siteId: string, period: DatePeriod, timezone: string | undefined) =>
    ['demographics', siteId, period, timezone] as const,
  entryExit: (
    siteId: string,
    page: number,
    period: DatePeriod,
    timezone: string | undefined,
    fromUtc: number,
    toUtc: number,
  ) => ['entry-exit', siteId, page, period, timezone, fromUtc, toUtc] as const,
}

export function sitesQuery(enabled: boolean) {
  return queryOptions({
    queryKey: queryKeys.sites,
    queryFn: fetchSites,
    enabled,
  })
}

export function overviewQueries(
  siteId: string,
  period: DatePeriod,
  timezone: string | undefined,
) {
  const range = rangeForPeriod(period, timezone)
  const compareRange = compareRangeForPeriod(period, timezone)
  const enabled = Boolean(siteId)

  return [
    queryOptions({
      queryKey: queryKeys.footfall(siteId, period, timezone, 'current'),
      queryFn: () => fetchFootfall({ siteId, ...range }),
      enabled,
    }),
    queryOptions({
      queryKey: queryKeys.footfall(siteId, period, timezone, 'compare'),
      queryFn: () => fetchFootfall({ siteId, ...compareRange }),
      enabled,
    }),
    queryOptions({
      queryKey: queryKeys.dwell(siteId, period, timezone, 'current'),
      queryFn: () => fetchDwell({ siteId, ...range }),
      enabled,
    }),
    queryOptions({
      queryKey: queryKeys.dwell(siteId, period, timezone, 'compare'),
      queryFn: () => fetchDwell({ siteId, ...compareRange }),
      enabled,
    }),
    queryOptions({
      queryKey: queryKeys.occupancy(siteId, period, timezone),
      queryFn: () => fetchOccupancy({ siteId, ...range }),
      enabled,
    }),
    queryOptions({
      queryKey: queryKeys.demographics(siteId, period, timezone),
      queryFn: () => fetchDemographics({ siteId, ...range }),
      enabled,
    }),
  ] as const
}

export function entryExitQuery(
  siteId: string,
  page: number,
  period: DatePeriod,
  timezone: string | undefined,
) {
  const range = rangeForPeriod(period, timezone)
  return queryOptions({
    queryKey: queryKeys.entryExit(
      siteId,
      page,
      period,
      timezone,
      range.fromUtc,
      range.toUtc,
    ),
    queryFn: () =>
      fetchEntryExit({
        siteId,
        ...range,
        pageNumber: page,
        pageSize: ENTRY_PAGE_SIZE,
      }),
    enabled: Boolean(siteId),
  })
}
