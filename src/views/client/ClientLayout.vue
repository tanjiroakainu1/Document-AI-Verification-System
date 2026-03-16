<template>
  <div class="min-h-screen bg-candy-bg/95">
    <nav class="bg-candy-card border-b-2 border-candy-border shadow-card sticky top-0 z-10">
      <div class="max-w-5xl mx-auto px-3 sm:px-6">
        <div class="flex items-center justify-between h-14 min-h-[3.5rem]">
          <router-link to="/client" class="text-base sm:text-lg font-semibold text-candy-ink hover:text-candy-primary transition-colors truncate pr-2">
            Doc Verify & Symptom Check
          </router-link>
          <div class="flex items-center gap-1 sm:gap-2">
            <div class="hidden md:flex items-center gap-1">
              <router-link to="/client" class="btn-ghost py-2.5" exact-active-class="!bg-candy-primaryLight !text-candy-ink">Dashboard</router-link>
              <router-link to="/client/verify" class="btn-ghost py-2.5">Verify document</router-link>
              <router-link to="/client/symptom-checker" class="btn-ghost py-2.5">Symptom checker</router-link>
              <router-link to="/client/courses" class="btn-ghost py-2.5">Courses</router-link>
              <router-link to="/client/history" class="btn-ghost py-2.5">History</router-link>
            </div>
            <span class="hidden md:inline-block h-4 w-px bg-candy-border mx-1" aria-hidden="true" />
            <span class="hidden sm:inline-block text-sm text-candy-inkMuted truncate max-w-[100px] md:max-w-[160px]">{{ auth.currentUser?.name ?? auth.currentUser?.email }}</span>
            <button type="button" @click="logout" class="btn-ghost py-2.5 text-candy-inkMuted touch-target">Logout</button>
            <button
              type="button"
              aria-label="Toggle menu"
              :aria-expanded="navOpen"
              class="md:hidden btn-ghost p-2.5 touch-target rounded-xl"
              @click="navOpen = !navOpen"
            >
              <span class="text-xl">{{ navOpen ? '✕' : '☰' }}</span>
            </button>
          </div>
        </div>
        <Transition name="slide">
          <div v-show="navOpen" class="md:hidden border-t-2 border-candy-border py-3 flex flex-col gap-1">
            <router-link to="/client" class="nav-mobile-link rounded-lg px-4 py-3" exact-active-class="!bg-candy-primaryLight !text-candy-ink" @click="navOpen = false">Dashboard</router-link>
            <router-link to="/client/verify" class="nav-mobile-link rounded-lg px-4 py-3" @click="navOpen = false">Verify document</router-link>
            <router-link to="/client/symptom-checker" class="nav-mobile-link rounded-lg px-4 py-3" @click="navOpen = false">Symptom checker</router-link>
            <router-link to="/client/courses" class="nav-mobile-link rounded-lg px-4 py-3" @click="navOpen = false">Courses</router-link>
            <router-link to="/client/history" class="nav-mobile-link rounded-lg px-4 py-3" @click="navOpen = false">Verification history</router-link>
            <p class="px-4 py-2 text-sm text-candy-inkMuted truncate">{{ auth.currentUser?.name ?? auth.currentUser?.email }}</p>
          </div>
        </Transition>
      </div>
    </nav>
    <main class="max-w-4xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
      <router-view />
    </main>
    <footer class="max-w-4xl mx-auto px-3 sm:px-6 py-4 flex justify-center">
      <div class="developer-byline">
        <span class="developer-byline__role">Developer</span>
        <span class="developer-byline__name">Raminder Jangao</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const auth = useAuthStore()
const navOpen = ref(false)

function logout() {
  auth.logout()
  router.replace('/login')
}
</script>
