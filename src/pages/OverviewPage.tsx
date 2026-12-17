import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from 'recharts'
import { DateRangeChip } from '../components/DateRangeChip'
import { Loader } from '../components/Loader'
import { MetricCard } from '../components/MetricCard'
import { FemaleIcon, MaleIcon } from '../components/icons'
import { useOverviewQueries } from '../hooks/useOverviewQueries'
import { useSites } from '../hooks/useSites'
import { useT } from '../i18n/useT'
import { useLiveStore } from '../stores/liveStore'
import {
  bucketTime,
  formatDwellFromMinutes,
  formatHourLabel,
  percentChange,
  type DatePeriod,
} from '../utils/time'

const TEAL = '#4E9B96'
const TEAL_LIGHT = '#A8D0CD'
const TEAL_FILL = 'rgba(78, 155, 150, 0.28)'
const TEAL_FILL_LIGHT = 'rgba(168, 208, 205, 0.35)'

export function OverviewPage() {
  const t = useT()
  const { selectedSite, selectedSiteId } = useSites()
  const liveOccupancy = useLiveStore((s) => s.liveOccupancy)
  const [period, setPeriod] = useState<DatePeriod>('today')

  const timezone = selectedSite?.timezone
  const siteId = selectedSiteId ?? ''

  const {
    footfallCurrent,
    footfallCompare,
    dwellCurrent,
    dwellCompare,
    occupancy,
    demographics,
    loading,
  } = useOverviewQueries(siteId, period, timezone)

  const occupancyLoading = occupancy.isLoading
  const demographicsLoading = demographics.isLoading

  const withDate = period === 'last7'

  const occupancySeries = useMemo(() => {
    const now = Date.now()
    const rows = occupancy.data ?? []
    const visible =
      period === 'today'
        ? rows.filter((b) => {
            const stamp = b.utc ?? b.hourUtc
            return stamp == null || stamp <= now
          })
        : rows
    return visible.map((b, i) => ({
      label: formatHourLabel(bucketTime(b) ?? i, timezone, withDate),
      occupancy: b.avg ?? b.occupancy ?? b.count ?? b.value ?? 0,
    }))
  }, [occupancy.data, timezone, period, withDate])

  const demographicsSeries = useMemo(() => {
    const now = Date.now()
    const rows = demographics.data ?? []
    const visible =
      period === 'today'
        ? rows.filter((b) => {
            const stamp = b.utc ?? b.hourUtc
            return stamp == null || stamp <= now
          })
        : rows
    return visible.map((b, i) => ({
      label: formatHourLabel(bucketTime(b) ?? i, timezone, withDate),
      male: b.male ?? b.males ?? 0,
      female: b.female ?? b.females ?? 0,
    }))
  }, [demographics.data, timezone, period, withDate])

  const genderTotals = useMemo(() => {
    const male = demographicsSeries.reduce((s, d) => s + d.male, 0)
    const female = demographicsSeries.reduce((s, d) => s + d.female, 0)
    const total = male + female
    return {
      male,
      female,
      total,
      malePct: total ? Math.round((male / total) * 100) : 0,
      femalePct: total ? Math.round((female / total) * 100) : 0,
    }
  }, [demographicsSeries])

  const pieData = [
    { name: t('overview.males'), value: genderTotals.malePct || 55 },
    { name: t('overview.females'), value: genderTotals.femalePct || 45 },
  ]

  const footfallLabel =
    period === 'yesterday'
      ? t('overview.footfallYesterday')
      : period === 'last7'
        ? t('overview.footfallLast7')
        : t('overview.footfallToday')

  const changeSuffix =
    period === 'yesterday'
      ? t('metric.thanDayBefore')
      : period === 'last7'
        ? t('metric.thanPrior7')
        : t('metric.thanYesterday')

  const latestOccupancy =
    liveOccupancy ??
    (occupancySeries.length ? occupancySeries[occupancySeries.length - 1].occupancy : null)

  const footfallChange = percentChange(
    footfallCurrent.data?.footfall ?? 0,
    footfallCompare.data?.footfall ?? 0,
  )
  const dwellChange = percentChange(
    dwellCurrent.data?.avgDwellMinutes ?? 0,
    dwellCompare.data?.avgDwellMinutes ?? 0,
  )
  const occupancyChange = footfallChange

  const liveLabel =
    period === 'today' && occupancySeries.length
      ? occupancySeries[occupancySeries.length - 1]?.label
      : undefined

  return (
    <div className="overview">
      <div className="page-header">
        <div>
          <h1>{t('overview.title')}</h1>
          <p className="page-header__sub">{t('overview.occupancy')}</p>
        </div>
        <DateRangeChip value={period} onChange={setPeriod} />
      </div>

      <section className="metric-grid">
        <MetricCard
          label={t('overview.liveOccupancy')}
          value={latestOccupancy == null ? '—' : String(Math.round(latestOccupancy))}
          changePct={occupancyChange}
          changeSuffix={changeSuffix}
          loading={loading && liveOccupancy == null}
        />
        <MetricCard
          label={footfallLabel}
          value={
            footfallCurrent.data
              ? footfallCurrent.data.footfall.toLocaleString()
              : '—'
          }
          changePct={footfallChange}
          changeSuffix={changeSuffix}
          loading={footfallCurrent.isLoading}
        />
        <MetricCard
          label={t('overview.avgDwell')}
          value={
            dwellCurrent.data
              ? formatDwellFromMinutes(dwellCurrent.data.avgDwellMinutes)
              : '—'
          }
          changePct={dwellChange}
          changeSuffix={changeSuffix}
          loading={dwellCurrent.isLoading}
        />
      </section>

      <section className="card chart-card">
        <div className="card__header">
          <h2>{t('overview.overallOccupancy')}</h2>
          <div className="legend">
            <span className="legend__dot" style={{ background: TEAL }} />
            {t('overview.occupancyLegend')}
          </div>
        </div>
        <div className="chart-card__body">
          {occupancyLoading ? (
            <Loader className="chart-loader" size="lg" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={occupancySeries}>
                <defs>
                  <linearGradient id="occFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={TEAL} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={TEAL} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="#DCE3EA"
                  strokeDasharray="0"
                  vertical={false}
                  horizontal
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#8A94A6', fontSize: 12 }}
                  axisLine={{ stroke: '#DCE3EA' }}
                  tickLine={false}
                  label={{
                    value: t('overview.time'),
                    position: 'insideBottomRight',
                    offset: -2,
                    fill: '#8A94A6',
                  }}
                />
                <YAxis
                  tick={{ fill: '#8A94A6', fontSize: 12 }}
                  axisLine={{ stroke: '#DCE3EA' }}
                  tickLine={false}
                  label={{
                    value: t('overview.count'),
                    angle: -90,
                    position: 'insideLeft',
                    fill: '#8A94A6',
                  }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="occupancy"
                  stroke={TEAL}
                  fill="url(#occFill)"
                  strokeWidth={2}
                />
                {liveLabel && (
                  <ReferenceLine
                    x={liveLabel}
                    stroke="#E45656"
                    strokeDasharray="4 4"
                    label={{ value: t('overview.live'), fill: '#fff', position: 'top', fontSize: 11 }}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      <section className="demo-grid">
        <article className="card">
          <div className="card__header">
            <h2>{t('overview.demographicsChart')}</h2>
          </div>
          {demographicsLoading ? (
            <Loader className="chart-loader" size="lg" />
          ) : (
            <>
              <div className="donut">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      innerRadius="74%"
                      outerRadius="90%"
                      startAngle={90}
                      endAngle={-270}
                      paddingAngle={1}
                    >
                      <Cell fill={TEAL} />
                      <Cell fill={TEAL_LIGHT} />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut__center">
                  <strong>{t('overview.totalCrowd')}</strong>
                  <span>100%</span>
                </div>
              </div>
              <div className="donut__legend">
                <div>
                  <MaleIcon />
                  <span>
                    {genderTotals.malePct || 55}% {t('overview.males')}
                  </span>
                </div>
                <div>
                  <FemaleIcon />
                  <span>
                    {genderTotals.femalePct || 45}% {t('overview.females')}
                  </span>
                </div>
              </div>
            </>
          )}
        </article>

        <article className="card">
          <div className="card__header">
            <h2>{t('overview.demographicsAnalysis')}</h2>
            <div className="legend">
              <span className="legend__dot" style={{ background: TEAL }} />
              {t('overview.male')}
              <span className="legend__dot" style={{ background: TEAL_LIGHT }} />
              {t('overview.female')}
            </div>
          </div>
          <div className="chart-card__body">
            {demographicsLoading ? (
              <Loader className="chart-loader" size="lg" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={demographicsSeries}>
                  <CartesianGrid
                    stroke="#DCE3EA"
                    strokeDasharray="0"
                    vertical={false}
                    horizontal
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#8A94A6', fontSize: 12 }}
                    axisLine={{ stroke: '#DCE3EA' }}
                    tickLine={false}
                    label={{
                      value: t('overview.time'),
                      position: 'insideBottomRight',
                      offset: -2,
                      fill: '#8A94A6',
                    }}
                  />
                  <YAxis
                    tick={{ fill: '#8A94A6', fontSize: 12 }}
                    axisLine={{ stroke: '#DCE3EA' }}
                    tickLine={false}
                    label={{
                      value: t('overview.count'),
                      angle: -90,
                      position: 'insideLeft',
                      fill: '#8A94A6',
                    }}
                  />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="male"
                    name={t('overview.male')}
                    stroke={TEAL}
                    fill={TEAL_FILL}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="female"
                    name={t('overview.female')}
                    stroke={TEAL_LIGHT}
                    fill={TEAL_FILL_LIGHT}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </article>
      </section>

      {!selectedSite && !loading && (
        <p className="empty-note">{t('overview.noSites')}</p>
      )}
    </div>
  )
}
