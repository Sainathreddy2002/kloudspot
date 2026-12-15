import { NavLink } from 'react-router-dom'
import logo from '../../assets/kloudspot-logo.svg'
import { useAuthStore } from '../../stores/authStore'
import { useLiveStore } from '../../stores/liveStore'
import { CrowdIcon, HomeIcon, LogoutIcon } from '../icons'

export function Sidebar() {
  const logout = useAuthStore((s) => s.logout)
  const resetLive = useLiveStore((s) => s.reset)

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img src={logo} alt="kloudspot" className="sidebar__logo" />
      </div>

      <nav className="sidebar__nav">
        <NavLink to="/" end className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}>
          <HomeIcon />
          <span>Overview</span>
        </NavLink>
        <NavLink
          to="/crowd-entries"
          className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
        >
          <CrowdIcon />
          <span>Crowd Entries</span>
        </NavLink>
      </nav>

      <button
        type="button"
        className="sidebar__logout"
        onClick={() => {
          resetLive()
          logout()
        }}
      >
        <LogoutIcon />
        <span>Logout</span>
      </button>
    </aside>
  )
}
