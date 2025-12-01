import { User } from '@/types/auth.type'

export function isStepCompleted(user: User, stepKey: string): boolean {
  switch (stepKey) {
    case 'setupAccount':
      return !!user?.email
    case 'uploadAvatar':
      return !!user?.avatar
    case 'personalInfo':
      return !!user?.fullName && !!user?.email
    case 'location':
      return !!user?.address
    default:
      return false
  }
}
