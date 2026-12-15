import { useEffect } from 'react'
import { useAuthStore } from '../../stores/authStore'
import { useLiveStore } from '../../stores/liveStore'
import { useLocaleStore } from '../../stores/localeStore'
import { useUiStore } from '../../stores/uiStore'
import { useSites } from '../../hooks/useSites'
import { BellIcon } from '../icons'
import { SiteSelect } from '../SiteSelect'

export function TopBar() {
  const { sites, selectedSite } = useSites()
  const setSelectedSiteId = useUiStore((s) => s.setSelectedSiteId)
  const email = useAuthStore((s) => s.email)
  const alerts = useLiveStore((s) => s.alerts)
  const connected = useLiveStore((s) => s.connected)
  const locale = useLocaleStore((s) => s.locale)
  const setLocale = useLocaleStore((s) => s.setLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  return (
    <header className="topbar">
      <div className="topbar__left">
        <span className="topbar__product">Crowd Solutions</span>
        <span className="topbar__divider" />
        <SiteSelect
          sites={sites}
          value={selectedSite?.siteId ?? null}
          onChange={setSelectedSiteId}
        />
      </div>

      <div className="topbar__right">
        <div className="topbar__lang" role="group" aria-label="Language">
          <button
            type="button"
            className={locale === 'en' ? 'is-active' : undefined}
            aria-pressed={locale === 'en'}
            onClick={() => setLocale('en')}
          >
            En
          </button>
          <button
            type="button"
            className={locale === 'ar' ? 'is-active' : undefined}
            aria-pressed={locale === 'ar'}
            onClick={() => setLocale('ar')}
          >
            ع
          </button>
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
