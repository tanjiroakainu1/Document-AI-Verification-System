<template>
  <div>
    <h1 class="page-title mb-6">AI Symptom Checker</h1>
    <p class="text-candy-inkMuted mb-6">
      Describe your symptoms and get AI-powered insights. This is for informational purposes only; always consult a healthcare professional for medical advice.
    </p>
    <router-link to="/client/symptom-checker/new" class="btn-primary mb-6 inline-block">
      New symptom check
    </router-link>
    <div v-if="myChecks.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
      No symptom checks yet. Create one to get started.
    </div>
    <ul v-else class="space-y-4">
      <li
        v-for="s in myChecks"
        :key="s.id"
        class="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div class="min-w-0 flex-1">
          <p class="font-medium text-candy-ink line-clamp-2">{{ s.symptoms }}</p>
          <p class="text-sm text-candy-inkMuted mt-1">
            {{ formatDate(s.createdAt) }}
            <span v-if="s.aiResponse" class="badge-success ml-2">AI responded</span>
            <span v-else class="badge-neutral ml-2">No response yet</span>
          </p>
        </div>
        <div class="flex gap-2 flex-shrink-0">
          <router-link :to="{ name: 'client-symptom-detail', params: { id: s.id } }" class="btn-primary">
            View
          </router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSymptomStore } from '@/stores/symptomStore'
import { useAuthStore } from '@/stores/authStore'

const symptomStore = useSymptomStore()
const auth = useAuthStore()

const myChecks = computed(() =>
  symptomStore.getByUserId(auth.currentUser?.id ?? '').sort((a, b) => b.createdAt - a.createdAt)
)

function formatDate(ts: number) {
  return new Date(ts).toLocaleString()
}
</script>
