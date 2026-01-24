// Role hierarchy and permissions
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  SOCIAL_MEDIA_MANAGER: 'social_media_manager',
  TELECALLER: 'telecaller',
  SALES_MANAGER: 'sales_manager',
  ACCOUNTS: 'accounts'
}

export const ROLE_DISPLAY_NAMES = {
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.ADMIN]: 'Admin',
  [ROLES.SOCIAL_MEDIA_MANAGER]: 'Social Media Manager',
  [ROLES.TELECALLER]: 'Telecaller',
  [ROLES.SALES_MANAGER]: 'Sales Manager',
  [ROLES.ACCOUNTS]: 'Accounts'
}

// Role hierarchy (higher number = more permissions)
export const ROLE_HIERARCHY = {
  [ROLES.SUPER_ADMIN]: 6,
  [ROLES.ADMIN]: 5,
  [ROLES.SALES_MANAGER]: 4,
  [ROLES.SOCIAL_MEDIA_MANAGER]: 3,
  [ROLES.ACCOUNTS]: 2,
  [ROLES.TELECALLER]: 1
}

// Check if user has required role or higher
export function hasRole(userRoles, requiredRole) {
  if (!userRoles || userRoles.length === 0) return false
  
  const userMaxHierarchy = Math.max(
    ...userRoles.map(role => ROLE_HIERARCHY[role] || 0)
  )
  const requiredHierarchy = ROLE_HIERARCHY[requiredRole] || 0
  
  return userMaxHierarchy >= requiredHierarchy
}

// Check if user has exact role
export function hasExactRole(userRoles, role) {
  return userRoles && userRoles.includes(role)
}

// Check if user has any of the specified roles
export function hasAnyRole(userRoles, roles) {
  if (!userRoles || userRoles.length === 0) return false
  return roles.some(role => userRoles.includes(role))
}
