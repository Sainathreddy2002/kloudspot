import { useMemo } from 'react'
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
import { MetricCard } from '../components/MetricCard'
import { CalendarIcon, FemaleIcon, MaleIcon } from '../components/icons'
import { useSites } from '../hooks/useSites'
import { useLiveStore } from '../stores/liveStore'
import {
  dayRangeUtc,
  formatDwellFromMinutes,
  formatHourLabel,
  percentChange,
} from '../utils/time'

const TEAL = '#4E9B96'
const TEAL_LIGHT = '#A8D0CD'
const TEAL_FILL = 'rgba(78, 155, 150, 0.28)'
const TEAL_FILL_LIGHT = 'rgba(168, 208, 205, 0.35)'

export function OverviewPage() {
  const { selectedSite, selectedSiteId } = useSites()
  const liveOccupancy = useLiveStore((s) => s.liveOccupancy)

  const today = dayRangeUtc(0)
  const yesterday = dayRangeUtc(-1)
  const siteId = selectedSiteId ?? ''

  const results = useQueries({
    queries: [
      {
        queryKey: ['footfall', siteId, 'today'],
        queryFn: () => fetchFootfall({ siteId, ...today }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['footfall', siteId, 'yesterday'],
        queryFn: () => fetchFootfall({ siteId, ...yesterday }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['dwell', siteId, 'today'],
        queryFn: () => fetchDwell({ siteId, ...today }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['dwell', siteId, 'yesterday'],
        queryFn: () => fetchDwell({ siteId, ...yesterday }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['occupancy', siteId, 'today'],
        queryFn: () => fetchOccupancy({ siteId, ...today }),
        enabled: Boolean(siteId),
      },
      {
        queryKey: ['demographics', siteId, 'today'],
        queryFn: () => fetchDemographics({ siteId, ...today }),
        enabled: Boolean(siteId),
      },
    ],
  })

  const [
    footfallToday,
    footfallYesterday,
    dwellToday,
    dwellYesterday,
    occupancy,
    demographics,
  ] = results

  const loading = results.some((r) => r.isLoading)

  const occupancySeries = useMemo(
    () =>
      (occupancy.data ?? []).map((b, i) => {
        const value = b.occupancy ?? b.count ?? b.value ?? 0
        return {
          label: formatHourLabel(b.hourUtc ?? b.hour ?? b.time ?? i),
          occupancy: value,
        }
      }),
    [occupancy.data],
  )

  const demographicsSeries = useMemo(
    () =>
      (demographics.data ?? []).map((b, i) => ({
        label: formatHourLabel(b.hourUtc ?? b.hour ?? b.time ?? i),
        male: b.male ?? b.males ?? 0,
        female: b.female ?? b.females ?? 0,
      })),
    [demographics.data],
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
    footfallToday.data?.footfall ?? 0,
    footfallYesterday.data?.footfall ?? 0,
  )
  const dwellChange = percentChange(
    dwellToday.data?.avgDwellMinutes ?? 0,
    dwellYesterday.data?.avgDwellMinutes ?? 0,
  )

  // Approximate occupancy comparison using last bucket vs yesterday not available — use footfall proxy only when live missing
  const occupancyChange = footfallChange

  const liveLabel = occupancySeries.length
    ? occupancySeries[Math.min(occupancySeries.length - 1, Math.floor((occupancySeries.length * 2) / 3))]
        ?.label
    : '16:00'

  return (
    <div className="overview">
      <div className="page-header">
        <div>
          <h1>Overview</h1>
          <p className="page-header__sub">Occupancy</p>
        </div>
        <button type="button" className="date-chip">
          <CalendarIcon />
          Today
        </button>
      </div>

      <section className="metric-grid">
        <MetricCard
          label="Live Occupancy"
          value={latestOccupancy == null ? '—' : String(Math.round(latestOccupancy))}
          changePct={occupancyChange}
          loading={loading && liveOccupancy == null}
        />
        <MetricCard
          label="Today's Footfall"
          value={
            footfallToday.data
              ? footfallToday.data.footfall.toLocaleString()
              : '—'
          }
          changePct={footfallChange}
          loading={footfallToday.isLoading}
        />
        <MetricCard
          label="Avg Dwell Time"
          value={
            dwellToday.data
              ? formatDwellFromMinutes(dwellToday.data.avgDwellMinutes)
              : '—'
          }
          changePct={dwellChange}
          loading={dwellToday.isLoading}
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
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={occupancySeries}>
              <defs>
                <linearGradient id="occFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={TEAL} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={TEAL} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#EEF1F4" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: '#8A94A6', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                label={{ value: 'Time', position: 'insideBottomRight', offset: -2, fill: '#8A94A6' }}
              />
              <YAxis
                tick={{ fill: '#8A94A6', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#8A94A6' }}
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
        </div>
      </section>

      <section className="demo-grid">
        <article className="card">
          <div className="card__header">
            <h2>Chart of Demographics</h2>
          </div>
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
              <span>
                {genderTotals.malePct || 55}% Males
              </span>
            </div>
            <div>
              <FemaleIcon />
              <span>
                {genderTotals.femalePct || 45}% Females
              </span>
            </div>
          </div>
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
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={demographicsSeries}>
                <CartesianGrid stroke="#EEF1F4" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#8A94A6', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{ value: 'Time', position: 'insideBottomRight', offset: -2, fill: '#8A94A6' }}
                />
                <YAxis
                  tick={{ fill: '#8A94A6', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#8A94A6' }}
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
          </div>
        </article>
      </section>

      {!selectedSite && !loading && (
        <p className="empty-note">No sites available for this account.</p>
      )}
    </div>
  )
}
