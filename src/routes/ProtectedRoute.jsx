import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { hasRole, hasAnyRole } from '../utils/roles'

export const ProtectedRoute = ({ children, requiredRole, allowedRoles }) => {
  const { user, profile, roles, loading } = useAuth()
  const location = useLocation()

  // ✅ 1️⃣ ALWAYS CHECK LOADING FIRST (CRITICAL ORDER)
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  // ✅ 2️⃣ ONLY CHECK USER AFTER LOADING IS FALSE
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // ✅ 3️⃣ Profile/role checks - DON'T block if profile doesn't exist yet
  // Only redirect to setup if profile exists AND has is_first_login flag
  // BUT: Don't redirect if we're already on the setup page (prevent loops)
  const isSetupPage = location.pathname === '/profile-setup' || location.pathname === '/company-setup'
  
  if (!isSetupPage && profile?.is_first_login === true) {
    return <Navigate to="/profile-setup" replace />
  }

  // Check if company setup is required (for Super Admin/Admin)
  // Only check if profile exists and has roles
  // BUT: Don't redirect if we're already on the setup page
  if (
    !isSetupPage &&
    profile &&
    (roles.includes('super_admin') || roles.includes('admin')) &&
    !profile?.company_id
  ) {
    return <Navigate to="/company-setup" replace />
  }

  // Check role-based access
  if (requiredRole && !hasRole(roles, requiredRole)) {
    return <Navigate to="/dashboard" replace />
  }

  if (allowedRoles && !hasAnyRole(roles, allowedRoles)) {
    return <Navigate to="/dashboard" replace />
  }

  // ✅ 4️⃣ RENDER PROTECTED CONTENT
  return children
}
