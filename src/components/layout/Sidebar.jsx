import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LayoutDashboard, Users, FileText, Building2 } from 'lucide-react'
import { hasAnyRole } from '../../utils/roles'

const Sidebar = () => {
  const { roles } = useAuth()

  const menuItems = [
    {
      path: '/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      allowedRoles: null, // All authenticated users
    },
    {
      path: '/team',
      icon: Users,
      label: 'Team',
      allowedRoles: ['super_admin', 'admin'],
    },
    {
      path: '/leads',
      icon: FileText,
      label: 'Leads',
      allowedRoles: null, // All authenticated users
    },
  ]

  const filteredMenuItems = menuItems.filter((item) => {
    if (!item.allowedRoles) return true
    return hasAnyRole(roles, item.allowedRoles)
  })

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] hidden lg:block">
      <nav className="p-4 space-y-2">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
