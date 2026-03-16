<template>
  <div>
    <h1 class="page-title mb-6">Verify document</h1>
    <form @submit.prevent="onSubmit" class="card-lg space-y-5">
      <div>
        <label class="block text-sm font-medium text-candy-ink mb-2">Choose file (PDF or image)</label>
        <input
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.gif,.webp,application/pdf,image/*"
          @change="onFileChange"
          class="block w-full text-sm text-candy-ink file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-2 file:border-candy-border file:bg-candy-cream file:text-candy-ink hover:file:bg-candy-primaryLight file:transition-colors"
        />
        <p v-if="selectedFile" class="mt-2 text-sm text-candy-inkMuted font-medium">{{ selectedFile.name }}</p>
      </div>
      <p v-if="error" class="text-sm text-candy-peachDark bg-candy-peach px-3 py-2 rounded-xl">{{ error }}</p>
      <p v-if="loading" class="text-sm text-candy-inkMuted flex items-center gap-2">
        <span class="inline-block w-4 h-4 border-2 border-candy-primary border-t-transparent rounded-full animate-spin" aria-hidden="true" />
        Verifying with AI…
      </p>
      <button type="submit" :disabled="!selectedFile || loading" class="btn-primary">
        {{ loading ? 'Verifying…' : 'Verify document' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useVerificationStore } from '@/stores/verificationStore'
import type { VerificationResult } from '@/models/Verification'
import { verifyDocument, generateId, computeVerificationHash } from '@/controllers/verificationController'

const router = useRouter()
const store = useVerificationStore()
const selectedFile = ref<File | null>(null)
const loading = ref(false)
const error = ref('')

function onFileChange(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  selectedFile.value = file ?? null
  error.value = ''
}

async function onSubmit() {
  if (!selectedFile.value) return
  loading.value = true
  error.value = ''
  try {
    const result = await verifyDocument(selectedFile.value)
    const id = generateId()
    const createdAt = Date.now()
    const record: VerificationResult = { ...result, id, createdAt }
    record.verificationHash = await computeVerificationHash(record)
    store.add(record)
    router.push({ name: 'client-result', params: { id } })
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Verification failed'
  } finally {
    loading.value = false
  }
}
</script>
