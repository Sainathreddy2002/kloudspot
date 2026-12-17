import { NavLink } from 'react-router-dom'
import logo from '../../assets/kloudspot-logo.svg'
import { useT } from '../../i18n/useT'
import { logoutEverywhere } from '../../utils/logout'
import { CrowdIcon, HomeIcon, LogoutIcon } from '../icons'

export function Sidebar() {
  const t = useT()

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img src={logo} alt="kloudspot" className="sidebar__logo" />
      </div>

      <nav className="sidebar__nav">
        <NavLink to="/" end className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}>
          <HomeIcon />
          <span>{t('nav.overview')}</span>
        </NavLink>
        <NavLink
          to="/crowd-entries"
          className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
        >
          <CrowdIcon />
          <span>{t('nav.crowdEntries')}</span>
        </NavLink>
      </nav>

      <button type="button" className="sidebar__logout" onClick={logoutEverywhere}>
        <LogoutIcon />
        <span>{t('nav.logout')}</span>
      </button>
    </aside>
  )
}
