export function startOfDayUtc(date = new Date()): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}

export function endOfDayUtc(date = new Date()): number {
  return startOfDayUtc(date) + 24 * 60 * 60 * 1000 - 1
}

export function dayRangeUtc(offsetDays = 0): { fromUtc: number; toUtc: number } {
  const d = new Date()
  d.setUTCDate(d.getUTCDate() + offsetDays)
  return { fromUtc: startOfDayUtc(d), toUtc: endOfDayUtc(d) }
}

export function formatDwell(minutes: number | null | undefined): string {
  if (minutes == null || Number.isNaN(minutes)) return '—'
  const total = Math.max(0, Math.round(minutes))
  const m = Math.floor(total % 60)
  const h = Math.floor(total / 60)
  if (h > 0) return `${String(h).padStart(2, '0')}hr ${String(m).padStart(2, '0')}min`
  return `${String(m).padStart(2, '0')}min ${String(Math.round((minutes % 1) * 60))
    .padStart(2, '0')}sec`.replace(/NaN/g, '00')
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

export function formatHourLabel(value: string | number | undefined): string {
  if (value == null) return ''
  if (typeof value === 'string' && value.includes(':')) return value
  const n = typeof value === 'number' ? value : Number(value)
  if (Number.isNaN(n)) return String(value)
  // epoch millis
  if (n > 1e12) {
    const d = new Date(n)
    return `${String(d.getUTCHours()).padStart(2, '0')}:00`
  }
  // hour index 0-23
  if (n >= 0 && n <= 23) return `${String(n).padStart(2, '0')}:00`
  return String(value)
}

export function formatLocalDateTime(isoOrLocal: string | null | undefined): string {
  if (!isoOrLocal) return '—'
  return isoOrLocal.replace('T', ' ').replace(/\.\d+Z?$/, '')
}
