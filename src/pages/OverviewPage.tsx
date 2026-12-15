import { useMemo, useState } from 'react'
import { useQueries } from '@tanstack/react-query'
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
import {
  fetchDemographics,
  fetchDwell,
  fetchFootfall,
  fetchOccupancy,
} from '../api/analytics'
import { DateRangeChip } from '../components/DateRangeChip'
import { Loader } from '../components/Loader'
import { MetricCard } from '../components/MetricCard'
import { FemaleIcon, MaleIcon } from '../components/icons'
import { useSites } from '../hooks/useSites'
import { useLiveStore } from '../stores/liveStore'
import {
  compareLabelForPeriod,
  compareRangeForPeriod,
  footfallLabelForPeriod,
  formatDwellFromMinutes,
  formatHourLabel,
  percentChange,
  rangeForPeriod,
  type DatePeriod,
} from '../utils/time'

const TEAL = '#4E9B96'
const TEAL_LIGHT = '#A8D0CD'
const TEAL_FILL = 'rgba(78, 155, 150, 0.28)'
const TEAL_FILL_LIGHT = 'rgba(168, 208, 205, 0.35)'

export function OverviewPage() {
  const { selectedSite, selectedSiteId } = useSites()
  const liveOccupancy = useLiveStore((s) => s.liveOccupancy)
  const [period, setPeriod] = useState<DatePeriod>('today')

  const timezone = selectedSite?.timezone
  const range = rangeForPeriod(period, timezone)
  const compareRange = compareRangeForPeriod(period, timezone)
  const siteId = selectedSiteId ?? ''

  const results = useQueries({
    queries: [
      {
        queryKey: ['footfall', siteId, period, timezone, 'current'],
        queryFn: () => fetchFootfall({ siteId, ...range }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['footfall', siteId, period, timezone, 'compare'],
        queryFn: () => fetchFootfall({ siteId, ...compareRange }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['dwell', siteId, period, timezone, 'current'],
        queryFn: () => fetchDwell({ siteId, ...range }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['dwell', siteId, period, timezone, 'compare'],
        queryFn: () => fetchDwell({ siteId, ...compareRange }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['occupancy', siteId, period, timezone],
        queryFn: () => fetchOccupancy({ siteId, ...range }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['demographics', siteId, period, timezone],
        queryFn: () => fetchDemographics({ siteId, ...range }),
        enabled: Boolean(siteId),
      },
    ],
  })

  const [
    footfallCurrent,
    footfallCompare,
    dwellCurrent,
    dwellCompare,
    occupancy,
    demographics,
  ] = results

  const loading = results.some((r) => r.isLoading)
  const occupancyLoading = occupancy.isLoading
  const demographicsLoading = demographics.isLoading

  const occupancySeries = useMemo(
    () =>
      (occupancy.data ?? []).map((b, i) => {
        const value = b.occupancy ?? b.count ?? b.value ?? 0
        return {
          label: formatHourLabel(b.hourUtc ?? b.hour ?? b.time ?? i, timezone),
          occupancy: value,
        }
      }),
    [occupancy.data, timezone],
  )

  const demographicsSeries = useMemo(
    () =>
      (demographics.data ?? []).map((b, i) => ({
        label: formatHourLabel(b.hourUtc ?? b.hour ?? b.time ?? i, timezone),
        male: b.male ?? b.males ?? 0,
        female: b.female ?? b.females ?? 0,
      })),
    [demographics.data, timezone],
  )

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
    { name: 'Males', value: genderTotals.malePct || 55 },
    { name: 'Females', value: genderTotals.femalePct || 45 },
  ]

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
  const changeSuffix = compareLabelForPeriod(period)

  const liveLabel = occupancySeries.length
    ? occupancySeries[
        Math.min(occupancySeries.length - 1, Math.floor((occupancySeries.length * 2) / 3))
      ]?.label
    : '16:00'

  return (
    <div className="overview">
      <div className="page-header">
        <div>
          <h1>Overview</h1>
          <p className="page-header__sub">Occupancy</p>
        </div>
        <DateRangeChip value={period} onChange={setPeriod} />
      </div>

      <section className="metric-grid">
        <MetricCard
          label="Live Occupancy"
          value={latestOccupancy == null ? '—' : String(Math.round(latestOccupancy))}
          changePct={occupancyChange}
          changeSuffix={changeSuffix}
          loading={loading && liveOccupancy == null}
        />
        <MetricCard
          label={footfallLabelForPeriod(period)}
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
          label="Avg Dwell Time"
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
          <h2>Overall Occupancy</h2>
          <div className="legend">
            <span className="legend__dot" style={{ background: TEAL }} />
            Occupancy
          </div>
        </div>
        <div className="chart-card__body">
          {occupancyLoading ? (
            <Loader className="chart-loader" size="lg" />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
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
                    value: 'Time',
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
                    value: 'Count',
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
                    label={{ value: 'LIVE', fill: '#fff', position: 'top', fontSize: 11 }}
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
            <h2>Chart of Demographics</h2>
          </div>
          {demographicsLoading ? (
            <Loader className="chart-loader" size="lg" />
          ) : (
            <>
              <div className="donut">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      innerRadius={70}
                      outerRadius={95}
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
                  <strong>Total Crowd</strong>
                  <span>100%</span>
                </div>
              </div>
              <div className="donut__legend">
                <div>
                  <MaleIcon />
                  <span>{genderTotals.malePct || 55}% Males</span>
                </div>
                <div>
                  <FemaleIcon />
                  <span>{genderTotals.femalePct || 45}% Females</span>
                </div>
              </div>
            </>
          )}
        </article>

        <article className="card">
          <div className="card__header">
            <h2>Demographics Analysis</h2>
            <div className="legend">
              <span className="legend__dot" style={{ background: TEAL }} />
              Male
              <span className="legend__dot" style={{ background: TEAL_LIGHT }} />
              Female
            </div>
          </div>
          <div className="chart-card__body">
            {demographicsLoading ? (
              <Loader className="chart-loader" size="lg" />
            ) : (
              <ResponsiveContainer width="100%" height={240}>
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
                      value: 'Time',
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
                      value: 'Count',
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
                    name="Male"
                    stroke={TEAL}
                    fill={TEAL_FILL}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="female"
                    name="Female"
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
        <p className="empty-note">No sites available for this account.</p>
      )}
    </div>
  )
}
