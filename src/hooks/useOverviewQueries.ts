import { useQueries } from '@tanstack/react-query'
import { overviewQueries } from '../queries'
import type { DatePeriod } from '../utils/time'

export function useOverviewQueries(
  siteId: string,
  period: DatePeriod,
  timezone: string | undefined,
) {
  const results = useQueries({
    queries: overviewQueries(siteId, period, timezone),
  })

  const [
    footfallCurrent,
    footfallCompare,
    dwellCurrent,
    dwellCompare,
    occupancy,
    demographics,
  ] = results

  return {
    footfallCurrent,
    footfallCompare,
    dwellCurrent,
    dwellCompare,
    occupancy,
    demographics,
    loading: results.some((r) => r.isLoading),
  }
}
