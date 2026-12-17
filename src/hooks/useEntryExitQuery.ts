import { useQuery } from '@tanstack/react-query'
import { entryExitQuery } from '../queries'
import type { DatePeriod } from '../utils/time'

export function useEntryExitQuery(
  siteId: string,
  page: number,
  period: DatePeriod,
  timezone: string | undefined,
) {
  return useQuery(entryExitQuery(siteId, page, period, timezone))
}
