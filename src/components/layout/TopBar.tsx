import { useEffect } from 'react'
import { useAuthStore } from '../../stores/authStore'
import { useLocaleStore } from '../../stores/localeStore'
import { useUiStore } from '../../stores/uiStore'
import { useSites } from '../../hooks/useSites'
import { useT } from '../../i18n/useT'
import { NotificationBell } from '../NotificationBell'
import { SiteSelect } from '../SiteSelect'

export function TopBar() {
  const t = useT()
  const { sites, selectedSite } = useSites()
  const setSelectedSiteId = useUiStore((s) => s.setSelectedSiteId)
  const email = useAuthStore((s) => s.email)
  const locale = useLocaleStore((s) => s.locale)
  const setLocale = useLocaleStore((s) => s.setLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  return (
    <header className="topbar">
      <div className="topbar__left">
        <span className="topbar__product">{t('app.crowdSolutions')}</span>
        <span className="topbar__divider" />
        <SiteSelect
          sites={sites}
          value={selectedSite?.siteId ?? null}
          onChange={setSelectedSiteId}
        />
      </div>

      <div className="topbar__right">
        <div className="topbar__lang" role="group" aria-label={t('lang.label')}>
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
        <NotificationBell />
        <div className="topbar__avatar" title={email ?? t('common.user')}>
          {(email?.[0] ?? 'U').toUpperCase()}
        </div>
      </div>
    </header>
  )
}
