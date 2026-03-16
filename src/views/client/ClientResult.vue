<template>
  <div v-if="verification" class="space-y-6">
    <router-link to="/client" class="link-back">← Back to dashboard</router-link>
    <div class="card-lg">
      <h1 class="page-title mb-4">Verification result</h1>
      <div
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mb-6 font-semibold"
        :class="verification.status === 'authentic' ? 'bg-candy-mint text-candy-mintDark' : 'bg-candy-peach text-candy-peachDark'"
      >
        <span v-if="verification.status === 'authentic'">✅</span>
        <span v-else>⚠️</span>
        {{ verification.status === 'authentic' ? 'Authentic' : 'Not authentic' }}
      </div>
      <dl class="space-y-3 text-candy-ink">
        <div>
          <dt class="text-sm font-medium text-candy-inkMuted">Document</dt>
          <dd class="mt-0.5 font-medium text-candy-ink">{{ verification.documentName }}</dd>
        </div>
        <div>
          <dt class="text-sm font-medium text-candy-inkMuted">Date of verification</dt>
          <dd class="mt-0.5">{{ verification.dateOfVerification }}</dd>
        </div>
        <div>
          <dt class="text-sm font-medium text-candy-inkMuted">What the document says</dt>
          <dd class="mt-0.5 text-candy-ink leading-relaxed">{{ verification.summary }}</dd>
        </div>
        <div>
          <dt class="text-sm font-medium text-candy-inkMuted">Verification hash</dt>
          <dd class="mt-1 flex flex-wrap items-center gap-2">
            <code class="text-xs bg-candy-cream px-2.5 py-1.5 rounded-lg break-all font-mono text-candy-ink border border-candy-border">{{ verification.verificationHash ?? '—' }}</code>
            <button
              v-if="verification.verificationHash"
              type="button"
              @click="copyHash(verification.verificationHash)"
              class="btn-copy"
            >
              Copy
            </button>
          </dd>
        </div>
      </dl>
      <p class="text-sm text-candy-inkMuted mt-5">The AI Chat Bot stores the full verification record and any Q&A about this document.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        <button type="button" @click="downloadPdf" class="btn-secondary">Download PDF report</button>
        <router-link
          :to="{ name: 'client-chat', params: { id: verification.id } }"
          class="btn-primary"
        >
          View in AI Chat Bot (verification record)
        </router-link>
      </div>
    </div>
  </div>
  <div v-else class="card-lg text-center text-candy-inkMuted py-12">Verification not found.</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useVerificationStore } from '@/stores/verificationStore'

const route = useRoute()
const store = useVerificationStore()
const verification = computed(() => store.getById(route.params.id as string))

function copyHash(hash: string) {
  navigator.clipboard.writeText(hash).catch(() => {})
}

function downloadPdf() {
  if (!verification.value) return
  const blob = new Blob(
    [
      `Document Verification & AI Symptom Checker — Report\n\nDocument: ${verification.value.documentName}\nDate: ${verification.value.dateOfVerification}\nStatus: ${verification.value.status}\nVerification hash: ${verification.value.verificationHash ?? '—'}\n\nSummary:\n${verification.value.summary}`,
    ],
    { type: 'text/plain' }
  )
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `verification-${verification.value.documentName.replace(/\.[^.]+$/, '')}.txt`
  a.click()
  URL.revokeObjectURL(url)
}
</script>
