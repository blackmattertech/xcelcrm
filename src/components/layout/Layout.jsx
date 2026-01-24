import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import NotificationBanner from '../notifications/NotificationBanner'

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-8">
          <NotificationBanner />
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
