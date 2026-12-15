import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchEntryExit } from '../api/analytics'
import { CalendarIcon } from '../components/icons'
import { useSites } from '../hooks/useSites'
import { dayRangeUtc, formatDwellFromMinutes, formatLocalDateTime } from '../utils/time'

const PAGE_SIZE = 10

export function CrowdEntriesPage() {
  const { selectedSiteId } = useSites()
  const [page, setPage] = useState(1)
  const range = dayRangeUtc(0)
  const siteId = selectedSiteId ?? ''

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['entry-exit', siteId, page, range.fromUtc, range.toUtc],
    queryFn: () =>
      fetchEntryExit({
        siteId,
        ...range,
        pageNumber: page,
        pageSize: PAGE_SIZE,
      }),
    enabled: Boolean(siteId),
  })

  const totalPages = data?.totalPages ?? 1

  return (
    <div className="entries">
      <div className="page-header">
        <div>
          <h1>Crowd Entries</h1>
          <p className="page-header__sub">Visit-level entry and exit records</p>
        </div>
        <button type="button" className="date-chip">
          <CalendarIcon />
          Today
        </button>
      </div>

      <section className="card table-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Visitor</th>
                <th>Gender</th>
                <th>Zone</th>
                <th>Entry time</th>
                <th>Exit time</th>
                <th>Dwell time</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={6} className="table-msg">
                    Loading entries…
                  </td>
                </tr>
              )}
              {isError && (
                <tr>
                  <td colSpan={6} className="table-msg is-error">
                    {(error as Error)?.message || 'Failed to load entries'}
                  </td>
                </tr>
              )}
              {!isLoading && data?.records?.length === 0 && (
                <tr>
                  <td colSpan={6} className="table-msg">
                    No entry/exit records for this period.
                  </td>
                </tr>
              )}
              {data?.records?.map((row) => (
                <tr key={`${row.personId}-${row.entryUtc}`}>
                  <td>
                    <div className="visitor-cell">
                      <span className="visitor-cell__avatar">
                        {(row.personName?.[0] ?? '?').toUpperCase()}
                      </span>
                      <span>{row.personName || row.personId}</span>
                    </div>
                  </td>
                  <td className="capitalize">{row.gender || '—'}</td>
                  <td>{row.zoneName || row.zoneId || '—'}</td>
                  <td>{formatLocalDateTime(row.entryLocal)}</td>
                  <td>{formatLocalDateTime(row.exitLocal)}</td>
                  <td>
                    {row.dwellMinutes == null
                      ? 'Inside'
                      : formatDwellFromMinutes(row.dwellMinutes)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span>
            Page {data?.pageNumber ?? page} of {totalPages}
            {data?.totalRecords != null ? ` · ${data.totalRecords} records` : ''}
          </span>
          <div className="pagination__actions">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
