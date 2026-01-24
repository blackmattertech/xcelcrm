import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ProtectedRoute } from './ProtectedRoute'

// Auth pages
import Login from '../pages/auth/Login'
import ForgotPassword from '../pages/auth/ForgotPassword'

// Setup pages
import CompanySetup from '../pages/company/CompanySetup'
import ProfileSetup from '../pages/profile/ProfileSetup'

// Main pages
import Dashboard from '../pages/dashboard/Dashboard'
import Team from '../pages/team/Team'
import Leads from '../pages/leads/Leads'

// Layout
import Layout from '../components/layout/Layout'

const AppRoutes = () => {
  const { user, loading, profile } = useAuth()

  // 🧪 DEBUG LOG (TEMPORARY - Remove after testing)
  console.log('AppRoutes render:', { loading, user: user?.id, profile: profile?.id, hasProfile: !!profile })

  // ✅ 1️⃣ Global loading gate
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={!user ? <Login /> : <Navigate to="/" replace />}
      />
      <Route
        path="/forgot-password"
        element={!user ? <ForgotPassword /> : <Navigate to="/" replace />}
      />

      {/* Setup routes - Must be accessible even without profile */}
      <Route
        path="/profile-setup"
        element={
          <ProtectedRoute>
            <ProfileSetup />
          </ProtectedRoute>
        }
      />
      <Route
        path="/company-setup"
        element={
          <ProtectedRoute allowedRoles={['super_admin', 'admin']}>
            <CompanySetup />
          </ProtectedRoute>
        }
      />

      {/* Main app routes with layout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route
          path="team"
          element={
            <ProtectedRoute allowedRoles={['super_admin', 'admin']}>
              <Team />
            </ProtectedRoute>
          }
        />
        <Route path="leads" element={<Leads />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
