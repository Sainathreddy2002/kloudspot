import { TrendDownIcon, TrendUpIcon } from './icons'

type MetricCardProps = {
  label: string
  value: string
  changePct: number | null
  loading?: boolean
}

export function MetricCard({ label, value, changePct, loading }: MetricCardProps) {
  const up = changePct != null && changePct >= 0
  const down = changePct != null && changePct < 0

  return (
    <article className="metric-card">
      <p className="metric-card__label">{label}</p>
      <p className="metric-card__value">{loading ? '…' : value}</p>
      <div
        className={`metric-card__trend${up ? ' is-up' : ''}${down ? ' is-down' : ''}`}
      >
        {changePct == null || loading ? (
          <span className="metric-card__trend-text">vs yesterday</span>
        ) : (
          <>
            {up ? <TrendUpIcon /> : <TrendDownIcon />}
            <span className="metric-card__trend-text">
              {Math.abs(Math.round(changePct))}% {up ? 'More' : 'Less'} than yesterday
            </span>
          </>
        )}
      </div>
    </article>
  )
}
