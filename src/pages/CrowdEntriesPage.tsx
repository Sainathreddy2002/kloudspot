import { useEffect, useState, type FormEvent } from 'react'
import { DateRangeChip } from '../components/DateRangeChip'
import { Loader } from '../components/Loader'
import { ChevronLeftIcon, ChevronRightIcon } from '../components/icons'
import { useEntryExitQuery } from '../hooks/useEntryExitQuery'
import { useSites } from '../hooks/useSites'
import { useT } from '../i18n/useT'
import {
  formatDwellFromMinutes,
  formatInTimezone,
  type DatePeriod,
} from '../utils/time'

export function CrowdEntriesPage() {
  const t = useT()
  const { selectedSite, selectedSiteId } = useSites()
  const [page, setPage] = useState(1)
  const [period, setPeriod] = useState<DatePeriod>('today')
  const timezone = selectedSite?.timezone
  const siteId = selectedSiteId ?? ''

  const { data, isLoading, isError, error, isFetching } = useEntryExitQuery(
    siteId,
    page,
    period,
    timezone,
  )

  const totalPages = Math.max(1, data?.totalPages ?? 1)
  const [jumpValue, setJumpValue] = useState(String(page))

  useEffect(() => {
    setJumpValue(String(page))
  }, [page])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  function clampPage(value: number) {
    return Math.min(totalPages, Math.max(1, value))
  }

  function onJumpChange(raw: string) {
    const digits = raw.replace(/\D/g, '')
    if (digits === '') {
      setJumpValue('')
      return
    }
    setJumpValue(String(clampPage(Number(digits))))
  }

  function jumpToPage() {
    const next = jumpValue === '' ? page : clampPage(Number(jumpValue))
    setJumpValue(String(next))
    setPage(next)
  }

  function onJumpSubmit(e: FormEvent) {
    e.preventDefault()
    jumpToPage()
  }

  return (
    <div className="entries">
      <div className="page-header">
        <div>
          <h1>{t('entries.title')}</h1>
          <p className="page-header__sub">{t('entries.subtitle')}</p>
        </div>
        <DateRangeChip
          value={period}
          onChange={(next) => {
            setPeriod(next)
            setPage(1)
          }}
        />
      </div>

      <section className="card table-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('entries.visitor')}</th>
                <th>{t('entries.gender')}</th>
                <th>{t('entries.severity')}</th>
                <th>{t('entries.zone')}</th>
                <th>{t('entries.entryTime')}</th>
                <th>{t('entries.exitTime')}</th>
                <th>{t('entries.dwellTime')}</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={7} className="table-msg">
                    <Loader size="md" />
                  </td>
                </tr>
              )}
              {isError && (
                <tr>
                  <td colSpan={7} className="table-msg is-error">
                    {(error as Error)?.message || t('entries.loadFailed')}
                  </td>
                </tr>
              )}
              {!isLoading && data?.records?.length === 0 && (
                <tr>
                  <td colSpan={7} className="table-msg">
                    {t('entries.empty')}
                  </td>
                </tr>
              )}
              {data?.records?.map((row) => {
                const gender = row.gender?.toLowerCase() ?? ''
                const genderClass =
                  gender === 'male' || gender === 'm'
                    ? 'is-male'
                    : gender === 'female' || gender === 'f'
                      ? 'is-female'
                      : ''
                const severity = row.severity?.toLowerCase() ?? ''
                const severityClass =
                  severity === 'high'
                    ? 'is-high'
                    : severity === 'medium'
                      ? 'is-medium'
                      : severity === 'low'
                        ? 'is-low'
                        : ''
                return (
                  <tr key={`${row.personId}-${row.entryUtc}`}>
                    <td>
                      <div className="visitor-cell">
                        <span className="visitor-cell__avatar">
                          {(row.personName?.[0] ?? '?').toUpperCase()}
                        </span>
                        <span className="visitor-cell__name">{row.personName || row.personId}</span>
                      </div>
                    </td>
                    <td>
                      {row.gender ? (
                        <span className={`table-pill capitalize${genderClass ? ` ${genderClass}` : ''}`}>
                          {row.gender}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td>
                      {row.severity ? (
                        <span className={`table-pill capitalize${severityClass ? ` ${severityClass}` : ''}`}>
                          {row.severity}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td>
                      {row.zoneName || row.zoneId ? (
                        <span className="table-chip">{row.zoneName || row.zoneId}</span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="table-time">
                      {formatInTimezone(row.entryUtc ?? row.entryLocal, timezone)}
                    </td>
                    <td className="table-time">
                      {row.exitUtc == null && !row.exitLocal
                        ? '—'
                        : formatInTimezone(row.exitUtc ?? row.exitLocal, timezone)}
                    </td>
                    <td>
                      {row.dwellMinutes == null ? (
                        <span className="table-pill is-inside">{t('entries.inside')}</span>
                      ) : (
                        <span className="table-dwell">{formatDwellFromMinutes(row.dwellMinutes)}</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span className="pagination__meta">
            {t('entries.page')} {data?.pageNumber ?? page} {t('entries.of')} {totalPages}
            {data?.totalRecords != null
              ? ` · ${data.totalRecords} ${t('entries.records')}`
              : ''}
            {isFetching && !isLoading ? <Loader size="sm" className="pagination__spinner" /> : null}
          </span>
          <div className="pagination__actions">
            <form className="pagination__jump" onSubmit={onJumpSubmit}>
              <label htmlFor="entries-jump-page">{t('entries.jump')}</label>
              <input
                id="entries-jump-page"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-label={t('entries.jumpPage')}
                value={jumpValue}
                disabled={isFetching}
                onChange={(e) => onJumpChange(e.target.value)}
                onBlur={() => {
                  if (jumpValue === '') setJumpValue(String(page))
                }}
              />
              <button type="submit" disabled={isFetching || jumpValue === '' || Number(jumpValue) === page}>
                {t('entries.go')}
              </button>
            </form>
            <button
              type="button"
              aria-label={t('entries.prev')}
              title={t('entries.prev')}
              disabled={page <= 1 || isFetching}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label={t('entries.next')}
              title={t('entries.next')}
              disabled={page >= totalPages || isFetching}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
