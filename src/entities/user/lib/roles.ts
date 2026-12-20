import { ROLE_WEIGHTS } from '../config/constants'
import { type User, type UserRole, type UserSwitchableRole } from '../model/types'

export const getHighestRole = (roles: UserRole[]): UserRole => {
  if (!roles.length) return { type: 'Default', weight: ROLE_WEIGHTS.Default }
  return roles.reduce((highest, current) => (current.weight > highest.weight ? current : highest))
}

export const getSwitchableRoles = (roles: UserRole[]): UserSwitchableRole[] => {
  return roles
    .filter(r => r.type === 'Student' || r.type === 'Curator' || r.type === 'Mentor' || r.type === 'Moderator')
    .sort((a, b) => a.weight - b.weight)
}

export const isManagerRole = (roleType: UserSwitchableRole['type'] | null | undefined): boolean => {
  return roleType === 'Curator' || roleType === 'Mentor'
}

export const canCreateProjects = (user?: Pick<User, 'capabilities'> | null): boolean => {
  return Boolean(user?.capabilities?.includes('CanCreateProjects'))
}
