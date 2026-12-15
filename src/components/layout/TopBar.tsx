import { useUiStore } from '../../stores/uiStore'
import { useSites } from '../../hooks/useSites'
import { BellIcon, PinIcon } from '../icons'
import { useAuthStore } from '../../stores/authStore'
import { useLiveStore } from '../../stores/liveStore'

export function TopBar() {
  const { sites, selectedSite } = useSites()
  const setSelectedSiteId = useUiStore((s) => s.setSelectedSiteId)
  const email = useAuthStore((s) => s.email)
  const alerts = useLiveStore((s) => s.alerts)
  const connected = useLiveStore((s) => s.connected)

  return (
    <header className="topbar">
      <div className="topbar__left">
        <span className="topbar__product">Crowd Solutions</span>
        <span className="topbar__divider" />
        <label className="topbar__site">
          <PinIcon />
          <select
            value={selectedSite?.siteId ?? ''}
            onChange={(e) => setSelectedSiteId(e.target.value)}
            aria-label="Select site"
          >
            {sites.map((site) => (
              <option key={site.siteId} value={site.siteId}>
                {site.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="topbar__right">
        <div className="topbar__lang" aria-label="Language">
          <button type="button" className="is-active">
            En
          </button>
          <button type="button">ع</button>
        </div>
        <button type="button" className="topbar__bell" aria-label="Notifications">
          <BellIcon />
          {alerts.length > 0 && <span className="topbar__dot" />}
          {!connected && <span className="topbar__socket-off" title="Socket disconnected" />}
        </button>
        <div className="topbar__avatar" title={email ?? 'User'}>
          {(email?.[0] ?? 'U').toUpperCase()}
        </div>
      </div>
    </header>
  )
}
