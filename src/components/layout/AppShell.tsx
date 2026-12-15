import { Outlet } from 'react-router-dom'
import { useSocket } from '../../hooks/useSocket'
import { useSites } from '../../hooks/useSites'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function AppShell() {
  useSocket()
  useSites()

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-shell__main">
        <div className="app-shell__panel">
          <TopBar />
          <div className="app-shell__content">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
