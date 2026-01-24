import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'

// ✅ STABLE CONTEXT (null instead of empty object for better error detection)
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [roles, setRoles] = useState([])
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)

  // ✅ SINGLE DECLARATION - Load user profile, roles, and company
  // ✅ Takes optional email to avoid unnecessary getUser() call
  const fetchUserProfile = async (userId, userEmail = null) => {
    try {
      // Load profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (profileError) {
        console.error('Profile error:', profileError)
        // If profile doesn't exist, create a minimal one
        if (profileError.code === 'PGRST116') {
          // ✅ Use provided email or get from current user state (avoid getUser() if possible)
          let email = userEmail
          if (!email && user?.email) {
            email = user.email
          } else if (!email) {
            // Only call getUser() as last resort
            const { data: { user: authUser } } = await supabase.auth.getUser()
            email = authUser?.email || ''
          }
          
          const { data: newProfile, error: createError } = await supabase
            .from('profiles')
            .insert({
              id: userId,
              email: email,
              is_first_login: true,
              is_active: true,
            })
            .select()
            .single()

          if (createError) {
            console.error('Error creating profile:', createError)
            // Set minimal profile to allow app to continue
            setProfile({
              id: userId,
              email: authUser?.email || '',
              is_first_login: true,
              is_active: true,
            })
          } else {
            setProfile(newProfile)
            // Load company if exists in new profile
            if (newProfile?.company_id) {
              const { data: companyData } = await supabase
                .from('companies')
                .select('*')
                .eq('id', newProfile.company_id)
                .single()
              if (companyData) setCompany(companyData)
            }
          }
        } else {
          // For other errors, set minimal profile
          console.warn('Profile load error, using minimal profile:', profileError)
          // ✅ Use provided email or get from current user state
          let email = userEmail
          if (!email && user?.email) {
            email = user.email
          } else if (!email) {
            // Only call getUser() as last resort
            const { data: { user: authUser } } = await supabase.auth.getUser()
            email = authUser?.email || ''
          }
          setProfile({
            id: userId,
            email: email,
            is_first_login: true,
            is_active: true,
          })
        }
      } else {
        setProfile(profileData)

        // Load company if exists
        if (profileData?.company_id) {
          const { data: companyData, error: companyError } = await supabase
            .from('companies')
            .select('*')
            .eq('id', profileData.company_id)
            .single()

          if (!companyError && companyData) {
            setCompany(companyData)
          }
        }
      }

      // Load user roles
      const { data: rolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select(`
          role_id,
          roles (
            name,
            display_name
          )
        `)
        .eq('user_id', userId)

      if (rolesError) {
        console.error('Roles error:', rolesError)
        setRoles([])
      } else {
        const userRoles = rolesData?.map(ur => ur.roles?.name).filter(Boolean) || []
        setRoles(userRoles)
      }
    } catch (error) {
      console.error('Error loading user data:', error)
      // Ensure we don't block the app
    }
  }

  // ✅ SINGLE useEffect - Initialize auth and listen for changes
  useEffect(() => {
    let mounted = true

    const initAuth = async () => {
      setLoading(true)
      console.log('🔵 AuthContext: Initializing auth...')

      try {
        const { data: { session } } = await supabase.auth.getSession()
        console.log('🔵 AuthContext: Session check:', { hasSession: !!session, userId: session?.user?.id })

        if (session?.user && mounted) {
          setUser(session.user)
          console.log('🔵 AuthContext: User set, fetching profile in background...')
          // ✅ DON'T await - let profile/roles/company load in background
          // ✅ Pass email to avoid unnecessary getUser() call
          fetchUserProfile(session.user.id, session.user.email).catch(err => {
            console.error('❌ AuthContext: Error fetching profile (non-blocking):', err)
          })
        } else {
          console.log('🔵 AuthContext: No session found')
        }
      } catch (error) {
        console.error('❌ AuthContext: Error initializing auth:', error)
      } finally {
        // ✅ END AUTH LOADING IMMEDIATELY - don't wait for business data
        if (mounted) {
          setLoading(false)
          console.log('🟢 AuthContext: Loading set to false (auth complete, business data loading in background)')
        }
      }
    }

    initAuth()

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return

      console.log('🔵 AuthContext: Auth state changed:', { event, hasSession: !!session, userId: session?.user?.id })

      if (session?.user) {
        setUser(session.user)
        // ✅ DON'T await - let profile/roles/company load in background
        // ✅ Pass email to avoid unnecessary getUser() call
        fetchUserProfile(session.user.id, session.user.email).catch(err => {
          console.error('❌ AuthContext: Error fetching profile (non-blocking):', err)
        })
        // ✅ END AUTH LOADING IMMEDIATELY
        setLoading(false)
        console.log('🟢 AuthContext: Auth state change - loading false (logged in, business data loading in background)')
      } else {
        setUser(null)
        setProfile(null)
        setRoles([])
        setCompany(null)
        setLoading(false)
        console.log('🟢 AuthContext: Auth state change - loading false (logged out)')
      }
    })

    return () => {
      mounted = false
      subscription?.unsubscribe()
    }
  }, []) // ✅ Empty deps - only run once on mount

  const signIn = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      if (data.user) {
        setUser(data.user)
        // ✅ DON'T await - let profile/roles/company load in background
        // ✅ Pass email to avoid unnecessary getUser() call
        fetchUserProfile(data.user.id, data.user.email).catch(err => {
          console.error('❌ AuthContext: Error fetching profile after sign in (non-blocking):', err)
        })
      }

      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error

      setUser(null)
      setProfile(null)
      setRoles([])
      setCompany(null)

      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (error) throw error
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const refreshUserData = async () => {
    if (user?.id) {
      await fetchUserProfile(user.id)
    }
  }

  const value = {
    user,
    profile,
    roles,
    company,
    loading,
    signIn,
    signOut,
    resetPassword,
    refreshUserData,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ✅ STABLE EXPORT (important for Fast Refresh)
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
