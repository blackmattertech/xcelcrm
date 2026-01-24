import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { hasRole, hasAnyRole } from '../utils/roles'

export const ProtectedRoute = ({ children, requiredRole, allowedRoles }) => {
  const { user, profile, roles, loading } = useAuth()
  const location = useLocation()

  // 🧪 DEBUG LOG (TEMPORARY - Remove after testing)
  console.log('ProtectedRoute:', { 
    loading, 
    user: user?.id, 
    profile: profile ? {
      id: profile.id,
      is_first_login: profile.is_first_login,
      company_id: profile.company_id,
      email: profile.email
    } : null, 
    roles,
    requiredRole,
    allowedRoles
  })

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
    console.log('🔄 ProtectedRoute: Redirecting to profile-setup (is_first_login=true)')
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
    console.log('🔄 ProtectedRoute: Redirecting to company-setup (admin without company)')
    return <Navigate to="/company-setup" replace />
  }

  // Check role-based access
  if (requiredRole && !hasRole(roles, requiredRole)) {
    console.log('🔄 ProtectedRoute: Redirecting to dashboard (missing required role)')
    return <Navigate to="/dashboard" replace />
  }

  if (allowedRoles && !hasAnyRole(roles, allowedRoles)) {
    console.log('🔄 ProtectedRoute: Redirecting to dashboard (not in allowed roles)')
    return <Navigate to="/dashboard" replace />
  }

  console.log('✅ ProtectedRoute: Rendering children')

  // ✅ 4️⃣ RENDER PROTECTED CONTENT
  return children
}
