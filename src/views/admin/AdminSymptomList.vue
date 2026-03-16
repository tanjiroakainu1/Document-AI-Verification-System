<template>
  <div>
    <h1 class="page-title mb-6">Symptom checks (all users)</h1>
    <div v-if="symptomStore.all.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
      No symptom checks yet.
    </div>
    <ul v-else class="space-y-4">
      <li
        v-for="s in sorted"
        :key="s.id"
        class="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div class="min-w-0 flex-1">
          <p class="font-medium text-candy-ink line-clamp-2">{{ s.symptoms }}</p>
          <p class="text-sm text-candy-inkMuted mt-1">
            {{ formatDate(s.createdAt) }}
            <span v-if="s.aiResponse" class="badge-success ml-2">AI responded</span>
            <span v-else class="badge-neutral ml-2">No response</span>
          </p>
        </div>
        <div class="flex gap-2 flex-shrink-0">
          <router-link :to="{ name: 'admin-symptom-detail', params: { id: s.id } }" class="btn-primary">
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

const symptomStore = useSymptomStore()
const sorted = computed(() => [...symptomStore.all].sort((a, b) => b.createdAt - a.createdAt))

function formatDate(ts: number) {
  return new Date(ts).toLocaleString()
}
</script>
