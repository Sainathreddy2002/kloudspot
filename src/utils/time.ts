import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)
dayjs.extend(timezone)

export const DEFAULT_TIMEZONE = 'UTC'

export function siteTz(timezoneName?: string | null): string {
  return timezoneName?.trim() || DEFAULT_TIMEZONE
}

/** Start/end of a calendar day in the site timezone, returned as UTC epoch millis for the API. */
export function dayRangeInTimezone(
  offsetDays = 0,
  timezoneName?: string | null,
): { fromUtc: number; toUtc: number } {
  const tz = siteTz(timezoneName)
  const day = dayjs().tz(tz).add(offsetDays, 'day')
  return {
    fromUtc: day.startOf('day').valueOf(),
    toUtc: day.endOf('day').valueOf(),
  }
}

export type DatePeriod = 'today' | 'yesterday' | 'last7'

export const DATE_PERIOD_OPTIONS: { id: DatePeriod; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'yesterday', label: 'Yesterday' },
  { id: 'last7', label: 'Last 7 days' },
]

export function rangeForPeriod(
  period: DatePeriod,
  timezoneName?: string | null,
): { fromUtc: number; toUtc: number } {
  if (period === 'yesterday') return dayRangeInTimezone(-1, timezoneName)
  if (period === 'last7') {
    const end = dayRangeInTimezone(0, timezoneName).toUtc
    const start = dayRangeInTimezone(-6, timezoneName).fromUtc
    return { fromUtc: start, toUtc: end }
  }
  return dayRangeInTimezone(0, timezoneName)
}

/** Previous comparable window for % change vs selected period (site-local days). */
export function compareRangeForPeriod(
  period: DatePeriod,
  timezoneName?: string | null,
): { fromUtc: number; toUtc: number } {
  if (period === 'yesterday') return dayRangeInTimezone(-2, timezoneName)
  if (period === 'last7') {
    const end = dayRangeInTimezone(-7, timezoneName).toUtc
    const start = dayRangeInTimezone(-13, timezoneName).fromUtc
    return { fromUtc: start, toUtc: end }
  }
  return dayRangeInTimezone(-1, timezoneName)
}

export function footfallLabelForPeriod(period: DatePeriod): string {
  if (period === 'yesterday') return "Yesterday's Footfall"
  if (period === 'last7') return '7-day Footfall'
  return "Today's Footfall"
}

export function compareLabelForPeriod(period: DatePeriod): string {
  if (period === 'yesterday') return 'than day before'
  if (period === 'last7') return 'than prior 7 days'
  return 'than yesterday'
}

export function formatDwellFromMinutes(avgDwellMinutes: number): string {
  const mins = Math.floor(avgDwellMinutes)
  const secs = Math.round((avgDwellMinutes - mins) * 60)
  return `${String(mins).padStart(2, '0')}min ${String(secs).padStart(2, '0')}sec`
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null
  return ((current - previous) / previous) * 100
}

export function formatHourLabel(
  value: string | number | undefined,
  timezoneName?: string | null,
): string {
  if (value == null) return ''
  if (typeof value === 'string' && value.includes(':') && Number.isNaN(Number(value))) {
    return value
  }
  const n = typeof value === 'number' ? value : Number(value)
  if (Number.isNaN(n)) return String(value)

  const tz = siteTz(timezoneName)

  // epoch millis → site-local hour
  if (n > 1e12) {
    return dayjs(n).tz(tz).format('HH:00')
  }
  // epoch seconds
  if (n > 1e9) {
    return dayjs.unix(n).tz(tz).format('HH:00')
  }
  // hour index 0-23 (already site-bucketed)
  if (n >= 0 && n <= 23) return `${String(n).padStart(2, '0')}:00`
  return String(value)
}

/** Format an epoch (ms preferred) or ISO/local string in the site timezone. */
export function formatInTimezone(
  value: string | number | null | undefined,
  timezoneName?: string | null,
  pattern = 'YYYY-MM-DD HH:mm',
): string {
  if (value == null || value === '') return '—'
  const tz = siteTz(timezoneName)

  if (typeof value === 'number') {
    const ms = value > 1e12 ? value : value * 1000
    return dayjs(ms).tz(tz).format(pattern)
  }

  const parsed = dayjs(value)
  if (!parsed.isValid()) return String(value)
  // If string already looks timezone-naive local from API, still reinterpret via utc→site when Z present
  if (/Z$|[+-]\d{2}:\d{2}$/.test(value)) {
    return parsed.tz(tz).format(pattern)
  }
  return dayjs.tz(value, tz).format(pattern)
}
