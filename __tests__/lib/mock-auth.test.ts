import { mockSignIn, mockSignOut, getMockUser } from '@/lib/mock-auth'

beforeEach(() => {
  localStorage.clear()
})

test('getMockUser retorna null quando não há usuário', () => {
  expect(getMockUser()).toBeNull()
})

test('mockSignIn salva usuário e retorna ele', () => {
  const user = mockSignIn('test@example.com', 'password123')
  expect(user).not.toBeNull()
  expect(user!.email).toBe('test@example.com')
  expect(getMockUser()).toEqual(user)
})

test('mockSignIn retorna null para credenciais inválidas', () => {
  const user = mockSignIn('wrong@example.com', 'wrongpass')
  expect(user).toBeNull()
})

test('mockSignOut limpa o usuário', () => {
  mockSignIn('test@example.com', 'password123')
  mockSignOut()
  expect(getMockUser()).toBeNull()
})
