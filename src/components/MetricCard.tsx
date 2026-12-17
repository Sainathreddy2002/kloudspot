import { useT } from '../i18n/useT'
import { Loader } from './Loader'
import { TrendDownIcon, TrendUpIcon } from './icons'

type MetricCardProps = {
  label: string
  value: string
  changePct: number | null
  changeSuffix?: string
  loading?: boolean
}

export function MetricCard({
  label,
  value,
  changePct,
  changeSuffix,
  loading,
}: MetricCardProps) {
  const t = useT()
  const up = changePct != null && changePct >= 0
  const down = changePct != null && changePct < 0
  const suffix = changeSuffix ?? t('metric.thanYesterday')

  return (
    <article className="metric-card">
      <p className="metric-card__label">{label}</p>
      {loading ? (
        <div className="metric-card__value metric-card__value--loading">
          <Loader size="md" />
        </div>
      ) : (
        <p className="metric-card__value">{value}</p>
      )}
      <div
        className={`metric-card__trend${up ? ' is-up' : ''}${down ? ' is-down' : ''}`}
      >
        {loading || changePct == null ? (
          <span className="metric-card__trend-text">{t('metric.vsPrevious')}</span>
        ) : (
          <>
            {up ? <TrendUpIcon /> : <TrendDownIcon />}
            <span className="metric-card__trend-text">
              {Math.abs(Math.round(changePct))}% {up ? t('metric.more') : t('metric.less')}{' '}
              {suffix}
            </span>
          </>
        )}
      </div>
    </article>
  )
}
