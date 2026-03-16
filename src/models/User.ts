export type UserRole = 'admin' | 'staff' | 'client'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}
