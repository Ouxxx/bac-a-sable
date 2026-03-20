import { Outlet } from 'react-router-dom'
import { AppHeader } from '../components/common/AppHeader'

export function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <AppHeader />
      <Outlet />
    </div>
  )
}
