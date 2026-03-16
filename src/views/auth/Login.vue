<template>
  <div class="min-h-screen bg-candy-bg/95 flex items-center justify-center p-3 sm:p-6 py-8">
    <div class="w-full max-w-md auth-card mx-1">
      <div class="auth-card-header">
        <router-link to="/" class="auth-card-back">← Home</router-link>
      </div>
      <div class="p-6 sm:p-8">
        <h1 class="page-title mb-1">Sign in</h1>
        <p class="text-candy-inkMuted text-sm mb-6">Document Verification & AI Symptom Checker</p>
        <form @submit.prevent="onSubmit" class="space-y-5">
          <div>
            <label for="email" class="auth-label">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              required
              autocomplete="email"
              class="input-field"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label for="password" class="auth-label">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              autocomplete="current-password"
              class="input-field"
              placeholder="••••••••"
            />
          </div>
          <p v-if="error" class="auth-error">{{ error }}</p>
          <button type="submit" :disabled="loading" class="btn-primary w-full py-3.5 text-base">
            {{ loading ? 'Signing in...' : 'Sign in' }}
          </button>
        </form>
        <p class="mt-6 text-center text-sm text-candy-inkMuted">
          No account?
          <router-link to="/register" class="auth-link">Register as client</router-link>
        </p>
        <div class="mt-6 pt-6 border-t-2 border-candy-border">
          <p class="text-xs font-semibold text-candy-ink mb-3">Quick login (demo)</p>
          <div class="flex flex-col gap-2">
            <button type="button" :disabled="loading" class="btn-secondary w-full py-2.5 text-sm" @click="quickLogin('admin')">
              Login as Admin
            </button>
            <button type="button" :disabled="loading" class="btn-secondary w-full py-2.5 text-sm" @click="quickLogin('staff')">
              Login as Staff
            </button>
            <button type="button" :disabled="loading" class="btn-secondary w-full py-2.5 text-sm" @click="quickLogin('client')">
              Login as Client
            </button>
          </div>
        </div>
        <div class="mt-6 pt-4 flex justify-center">
          <div class="developer-byline">
            <span class="developer-byline__role">Developer</span>
            <span class="developer-byline__name">Raminder Jangao</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const DEMO_ACCOUNTS = {
  admin: { email: 'admin@gmail.com', password: 'admin123' },
  staff: { email: 'staff@gmail.com', password: 'staff123' },
  client: { email: 'client@gmail.com', password: 'client123' },
} as const

function getDefaultRedirect(): string {
  const role = auth.userRole
  if (role === 'admin') return '/admin'
  if (role === 'staff') return '/staff'
  return '/client'
}

function quickLogin(role: keyof typeof DEMO_ACCOUNTS) {
  const { email: e, password: p } = DEMO_ACCOUNTS[role]
  email.value = e
  password.value = p
  onSubmit()
}

async function onSubmit() {
  error.value = ''
  loading.value = true
  try {
    auth.login(email.value, password.value)
    const role = auth.userRole
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : ''
    const allowed = (role === 'admin' && redirect.startsWith('/admin')) || (role === 'staff' && redirect.startsWith('/staff')) || (role === 'client' && redirect.startsWith('/client'))
    if (redirect && allowed) router.replace(redirect)
    else router.replace(getDefaultRedirect())
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Sign in failed'
  } finally {
    loading.value = false
  }
}
</script>
