<template>
  <div>
    <router-link to="/admin/symptom-checks" class="link-back mb-6 inline-block">← Symptom checks</router-link>
    <template v-if="record">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 class="page-title mb-0">Symptom check</h1>
        <button type="button" class="btn-outline text-candy-peachDark border-candy-peachDark hover:bg-candy-peach hover:text-white" @click="confirmDelete">
          Delete
        </button>
      </div>
      <div class="card-lg space-y-5">
        <div>
          <p class="text-sm font-medium text-candy-inkMuted">Symptoms</p>
          <p class="text-candy-ink whitespace-pre-wrap">{{ record.symptoms }}</p>
        </div>
        <div v-if="record.notes">
          <p class="text-sm font-medium text-candy-inkMuted">Notes</p>
          <p class="text-candy-ink whitespace-pre-wrap">{{ record.notes }}</p>
        </div>
        <div>
          <p class="text-sm font-medium text-candy-inkMuted">AI response</p>
          <p v-if="record.aiResponse" class="text-candy-ink whitespace-pre-wrap">{{ record.aiResponse }}</p>
          <p v-else class="text-candy-inkMuted">No response.</p>
        </div>
        <p class="text-xs text-candy-inkMuted">User ID: {{ record.userId }} · {{ formatDate(record.createdAt) }}</p>
      </div>
    </template>
    <div v-else class="card-lg text-center text-candy-inkMuted py-12">
      Symptom check not found.
      <router-link to="/admin/symptom-checks" class="auth-link ml-1">Back to list</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSymptomStore } from '@/stores/symptomStore'

const route = useRoute()
const router = useRouter()
const symptomStore = useSymptomStore()

const record = computed(() => symptomStore.getById(route.params.id as string))

function formatDate(ts: number) {
  return new Date(ts).toLocaleString()
}

function confirmDelete() {
  if (!record.value || !confirm('Delete this symptom check?')) return
  symptomStore.remove(record.value.id)
  router.replace({ name: 'admin-symptom-list' })
}
</script>
