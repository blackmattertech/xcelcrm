import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LayoutDashboard, Users, FileText, Menu, X } from 'lucide-react'
import { hasAnyRole } from '../../utils/roles'

const MobileMenu = () => {
  const { roles } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    {
      path: '/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      allowedRoles: null,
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
      allowedRoles: null,
    },
  ]

  const filteredMenuItems = menuItems.filter((item) => {
    if (!item.allowedRoles) return true
    return hasAnyRole(roles, item.allowedRoles)
  })

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
          <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-200 z-50 lg:hidden transform transition-transform">
            <nav className="p-4 space-y-2">
              {filteredMenuItems.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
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
        </>
      )}
    </>
  )
}

export default MobileMenu
