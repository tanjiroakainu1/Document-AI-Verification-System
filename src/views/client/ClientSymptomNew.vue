<template>
  <div>
    <router-link :to="{ name: 'client-symptom-list' }" class="link-back mb-6 inline-block">← Symptom checker</router-link>
    <h1 class="page-title mb-6">New symptom check</h1>
    <form @submit.prevent="onSubmit" class="card-lg space-y-5">
      <div>
        <label class="auth-label" for="symptoms">Describe your symptoms *</label>
        <textarea
          id="symptoms"
          v-model="symptoms"
          class="input-field min-h-[120px]"
          placeholder="e.g. Headache for 2 days, worse in the morning..."
          required
        />
      </div>
      <div>
        <label class="auth-label" for="notes">Additional notes (optional)</label>
        <textarea
          id="notes"
          v-model="notes"
          class="input-field min-h-[80px]"
          placeholder="Medications, other relevant info..."
        />
      </div>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <div class="flex gap-3">
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? 'Running AI…' : 'Save & run AI check' }}
        </button>
        <router-link :to="{ name: 'client-symptom-list' }" class="btn-secondary">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSymptomStore } from '@/stores/symptomStore'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const symptomStore = useSymptomStore()
const auth = useAuthStore()

const symptoms = ref('')
const notes = ref('')
const loading = ref(false)
const error = ref('')

async function onSubmit() {
  const userId = auth.currentUser?.id
  if (!userId) return
  error.value = ''
  loading.value = true
  try {
    const record = symptomStore.add({ symptoms: symptoms.value.trim(), notes: notes.value.trim() || undefined }, userId)
    await symptomStore.runAICheck(record.id)
    router.replace({ name: 'client-symptom-detail', params: { id: record.id } })
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to run AI check.'
  } finally {
    loading.value = false
  }
}
</script>
