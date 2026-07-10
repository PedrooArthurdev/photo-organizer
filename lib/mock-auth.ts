import type { User } from '@/types'

const STORAGE_KEY = 'photo_organizer_mock_user'
const VALID_EMAIL = 'test@example.com'
const VALID_PASSWORD = 'password123'

export function getMockUser(): User | null {
  if (typeof window === 'undefined') return null
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : null
}

export function mockSignIn(email: string, password: string): User | null {
  if (email !== VALID_EMAIL || password !== VALID_PASSWORD) return null
  const user: User = { id: 'u1', email }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  return user
}

export function mockSignUp(email: string, _password: string): User {
  const user: User = { id: 'u1', email }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  return user
}

export function mockSignOut(): void {
  localStorage.removeItem(STORAGE_KEY)
}
