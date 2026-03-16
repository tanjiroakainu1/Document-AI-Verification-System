<template>
  <div class="min-h-screen bg-candy-bg/95 flex items-center justify-center p-3 sm:p-6 py-8">
    <div class="w-full max-w-md auth-card mx-1">
      <div class="auth-card-header">
        <router-link to="/" class="auth-card-back">← Home</router-link>
      </div>
      <div class="p-6 sm:p-8">
        <h1 class="page-title mb-1">Client registration</h1>
        <p class="text-candy-inkMuted text-sm mb-6">Create an account to verify documents and use the AI symptom checker as a client.</p>
        <form @submit.prevent="onSubmit" class="space-y-5">
          <div>
            <label for="name" class="auth-label">Full name</label>
            <input
              id="name"
              v-model="name"
              type="text"
              required
              autocomplete="name"
              class="input-field"
              placeholder="Jane Doe"
            />
          </div>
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
              minlength="6"
              autocomplete="new-password"
              class="input-field"
              placeholder="••••••••"
            />
            <p class="mt-1.5 text-xs text-candy-inkMuted">At least 6 characters</p>
          </div>
          <p v-if="error" class="auth-error">{{ error }}</p>
          <button type="submit" :disabled="loading" class="btn-primary w-full py-3.5 text-base">
            {{ loading ? 'Creating account...' : 'Register' }}
          </button>
        </form>
        <p class="mt-6 text-center text-sm text-candy-inkMuted">
          Already have an account?
          <router-link to="/login" class="auth-link">Sign in</router-link>
        </p>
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
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const auth = useAuthStore()
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function onSubmit() {
  error.value = ''
  loading.value = true
  try {
    auth.register(email.value, password.value, name.value, 'client')
    auth.login(email.value, password.value)
    router.replace('/client')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>
