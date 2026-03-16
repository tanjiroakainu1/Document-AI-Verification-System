import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, UserRole } from '@/models/User'

const AUTH_KEY = 'document-verification-auth'
const USERS_KEY = 'document-verification-users'

interface StoredUser extends User {
  passwordHash: string
}

function loadStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveStoredUser(user: User | null) {
  if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user))
  else localStorage.removeItem(AUTH_KEY)
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function hashPassword(password: string): string {
  return btoa(encodeURIComponent(password))
}

const SEED_EMAILS = ['admin@gmail.com', 'staff@gmail.com', 'client@gmail.com'] as const

function getSeedUsers(): StoredUser[] {
  return [
    { id: 'seed-admin', email: 'admin@gmail.com', name: 'Admin', role: 'admin', passwordHash: hashPassword('admin123') },
    { id: 'seed-staff', email: 'staff@gmail.com', name: 'Staff', role: 'staff', passwordHash: hashPassword('staff123') },
    { id: 'seed-client', email: 'client@gmail.com', name: 'Client', role: 'client', passwordHash: hashPassword('client123') },
  ]
}

function loadUsers(): StoredUser[] {
  const stored = loadFromStorage()
  if (stored.length === 0) {
    const seed = getSeedUsers()
    saveUsers(seed)
    return seed
  }
  const hasAllSeed = SEED_EMAILS.every((email) => stored.some((u) => u.email === email))
  if (hasAllSeed) return stored
  const seed = getSeedUsers()
  const merged = [...seed]
  for (const u of stored) {
    if (!seed.some((s) => s.email === u.email)) merged.push(u)
  }
  saveUsers(merged)
  return merged
}

function loadFromStorage(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<User | null>(loadStoredUser())
  const users = ref<StoredUser[]>(loadUsers())

  const isAuthenticated = computed(() => currentUser.value != null)
  const userRole = computed(() => currentUser.value?.role ?? null)

  function register(email: string, password: string, name: string, role: UserRole = 'client') {
    const normalized = email.trim().toLowerCase()
    if (users.value.some((u) => u.email.toLowerCase() === normalized)) {
      throw new Error('An account with this email already exists.')
    }
    const id = crypto.randomUUID()
    const user: StoredUser = {
      id,
      email: normalized,
      name: name.trim(),
      role,
      passwordHash: hashPassword(password),
    }
    users.value = [...users.value, user]
    saveUsers(users.value)
    return { id, email: user.email, name: user.name, role: user.role }
  }

  function login(email: string, password: string): User {
    const normalized = email.trim().toLowerCase()
    const stored = users.value.find((u) => u.email.toLowerCase() === normalized)
    if (!stored || stored.passwordHash !== hashPassword(password)) {
      throw new Error('Invalid email or password.')
    }
    const user: User = { id: stored.id, email: stored.email, name: stored.name, role: stored.role }
    currentUser.value = user
    saveStoredUser(user)
    return user
  }

  function logout() {
    currentUser.value = null
    saveStoredUser(null)
  }

  function hasRole(role: UserRole): boolean {
    return currentUser.value?.role === role
  }

  return {
    currentUser,
    isAuthenticated,
    userRole,
    register,
    login,
    logout,
    hasRole,
  }
})
