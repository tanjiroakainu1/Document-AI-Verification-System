<template>
  <div class="min-h-screen bg-candy-bg/95">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      <!-- Hero -->
      <section class="text-center mb-10 sm:mb-14">
        <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-candy-ink tracking-tight mb-3 sm:mb-4 px-1">
          Document Verification & AI Symptom Checker
        </h1>
        <p class="text-candy-inkMuted text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 px-1">
          Verify documents with AI and get symptom insights. Authenticity checks for PDFs and images, plus an AI symptom checker for informational health guidance.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <router-link to="/login" class="btn-primary py-3 sm:py-3.5 px-8 sm:px-10 text-sm sm:text-base font-semibold w-full sm:w-auto touch-target sm:min-h-0">
            Login
          </router-link>
          <router-link to="/register" class="btn-secondary py-3 sm:py-3.5 px-8 sm:px-10 text-sm sm:text-base font-semibold w-full sm:w-auto touch-target sm:min-h-0">
            Register as client
          </router-link>
        </div>
        <p class="mt-4 text-xs sm:text-sm text-candy-inkMuted max-w-md mx-auto">
          Use the <strong class="text-candy-ink">AI assistant</strong> (chat icon at bottom right) to ask anything—including what this system does and its scope.
        </p>
      </section>

      <!-- AI Symptom Checker (for non-users) -->
      <section class="card-lg p-4 sm:p-6 mb-10 sm:mb-14">
        <h2 class="text-lg sm:text-xl font-bold text-candy-ink mb-2">Try AI Symptom Checker</h2>
        <p class="text-candy-inkMuted text-xs sm:text-sm mb-4">
          Describe your symptoms below for AI-powered insights. This is for information only; always consult a healthcare professional for medical advice. No login required.
        </p>
        <form @submit.prevent="runSymptomCheck" class="space-y-4">
          <div>
            <label for="home-symptoms" class="auth-label">Symptoms *</label>
            <textarea
              id="home-symptoms"
              v-model="guestSymptoms"
              class="input-field min-h-[100px]"
              placeholder="e.g. Headache for 2 days, worse in the morning..."
              required
            />
          </div>
          <div>
            <label for="home-notes" class="auth-label">Additional notes (optional)</label>
            <input id="home-notes" v-model="guestNotes" type="text" class="input-field" placeholder="Medications, other context..." />
          </div>
          <p v-if="guestError" class="auth-error text-sm">{{ guestError }}</p>
          <button type="submit" class="btn-primary w-full sm:w-auto" :disabled="guestLoading">
            {{ guestLoading ? 'Getting AI insight…' : 'Get AI insight' }}
          </button>
        </form>
        <div v-if="guestResult" class="mt-6 pt-6 border-t-2 border-candy-border">
          <p class="text-sm font-medium text-candy-inkMuted mb-2">AI response</p>
          <p class="text-candy-ink whitespace-pre-wrap text-sm">{{ guestResult }}</p>
          <p class="mt-4 text-xs text-candy-inkMuted">
            <router-link to="/register" class="auth-link">Register</router-link> or <router-link to="/login" class="auth-link">login</router-link> to save symptom checks and access full features.
          </p>
        </div>
      </section>

      <!-- Public courses (for non-users) -->
      <section class="card-lg p-4 sm:p-6 mb-10 sm:mb-14">
        <h2 class="text-lg sm:text-xl font-bold text-candy-ink mb-2">Browse courses</h2>
        <p class="text-candy-inkMuted text-xs sm:text-sm mb-6">
          Photo courses and tutorials with AI Q&A. Register or login to open courses, view tutorials, and ask the AI questions.
        </p>
        <div v-if="publicCourses.length === 0" class="text-center text-candy-inkMuted py-8">
          No courses yet. Register as a client or login to see courses once they are added.
        </div>
        <ul v-else class="space-y-4">
          <li
            v-for="c in publicCourses"
            :key="c.id"
            class="card p-5 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <img
              v-if="c.photoUrl"
              :src="c.photoUrl"
              :alt="c.title"
              class="w-24 h-24 rounded-xl object-cover border-2 border-candy-border flex-shrink-0"
            />
            <div class="min-w-0 flex-1">
              <p class="font-medium text-candy-ink">{{ c.title }}</p>
              <p class="text-sm text-candy-inkMuted line-clamp-2 mt-0.5">{{ c.description }}</p>
            </div>
            <span class="text-sm text-candy-inkMuted flex-shrink-0">
              <router-link to="/register" class="auth-link">Register</router-link> or <router-link to="/login" class="auth-link">Login</router-link> to open
            </span>
          </li>
        </ul>
        <div class="mt-6 pt-6 border-t-2 border-candy-border flex flex-wrap gap-3 justify-center">
          <router-link to="/register" class="btn-secondary">Register to access courses</router-link>
          <router-link to="/login" class="btn-outline">Login</router-link>
        </div>
      </section>

      <!-- How it works -->
      <section class="card-lg p-4 sm:p-6">
        <h2 class="text-lg sm:text-xl font-bold text-candy-ink mb-2">How it works</h2>
        <p class="text-candy-inkMuted text-xs sm:text-sm mb-6 sm:mb-8">Document verification and symptom checker for clients and staff.</p>
        <ol class="space-y-4 sm:space-y-6">
          <li class="flex gap-3 sm:gap-4">
            <span class="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-candy-primary text-white font-bold flex items-center justify-center text-lg">1</span>
            <div>
              <h3 class="font-semibold text-candy-ink mb-1">Register or login</h3>
              <p class="text-sm text-candy-inkMuted">Clients register or sign in. Staff and admin use existing accounts.</p>
            </div>
          </li>
          <li class="flex gap-3 sm:gap-4">
            <span class="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-candy-primary text-white font-bold flex items-center justify-center text-lg">2</span>
            <div>
              <h3 class="font-semibold text-candy-ink mb-1">Verify documents or check symptoms</h3>
              <p class="text-sm text-candy-inkMuted">Upload a PDF or image for authenticity check, or use the AI symptom checker and save your checks.</p>
            </div>
          </li>
          <li class="flex gap-3 sm:gap-4">
            <span class="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-candy-primary text-white font-bold flex items-center justify-center text-lg">3</span>
            <div>
              <h3 class="font-semibold text-candy-ink mb-1">AI verification & insights</h3>
              <p class="text-sm text-candy-inkMuted">Documents get an authentic/not authentic result with a summary. Symptom checks get AI-powered health insights (informational only).</p>
            </div>
          </li>
          <li class="flex gap-3 sm:gap-4">
            <span class="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-candy-primary text-white font-bold flex items-center justify-center text-lg">4</span>
            <div>
              <h3 class="font-semibold text-candy-ink mb-1">History, courses & chat</h3>
              <p class="text-sm text-candy-inkMuted">View verification history with hashes, browse courses and tutorials, use per-verification and global AI chat.</p>
            </div>
          </li>
        </ol>
        <div class="mt-6 sm:mt-8 pt-6 border-t-2 border-candy-border flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
          <router-link to="/login" class="btn-outline w-full sm:w-auto touch-target sm:min-h-0">Login</router-link>
          <router-link to="/register" class="btn-primary w-full sm:w-auto touch-target sm:min-h-0">Register</router-link>
        </div>
      </section>
      <div class="mt-8 sm:mt-10 pb-6 flex justify-center">
        <div class="developer-byline">
          <span class="developer-byline__role">Developer</span>
          <span class="developer-byline__name">Raminder Jangao</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { analyzeSymptoms } from '@/controllers/openRouterService'
import { useCourseStore } from '@/stores/courseStore'

const courseStore = useCourseStore()
const publicCourses = computed(() => courseStore.allCourses)

const guestSymptoms = ref('')
const guestNotes = ref('')
const guestLoading = ref(false)
const guestError = ref('')
const guestResult = ref('')

async function runSymptomCheck() {
  if (!guestSymptoms.value.trim()) return
  guestError.value = ''
  guestResult.value = ''
  guestLoading.value = true
  try {
    guestResult.value = await analyzeSymptoms(
      guestSymptoms.value.trim(),
      guestNotes.value.trim() || undefined
    )
  } catch (e) {
    guestError.value = e instanceof Error ? e.message : 'Failed to get AI insight. Check your connection and try again.'
  } finally {
    guestLoading.value = false
  }
}
</script>
