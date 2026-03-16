<template>
  <div>
    <router-link to="/client" class="link-back">← Back to dashboard</router-link>
    <h1 class="page-title mt-4 mb-2">Verification history</h1>
    <p class="text-sm text-candy-inkMuted mb-6">All verifications with hash codes. Use “AI Chat Bot” to open the full verification record and Q&A for each.</p>
    <div v-if="store.completed.length === 0" class="card-lg text-center text-candy-inkMuted">
      <p>No verification history yet.</p>
      <router-link to="/client/verify" class="btn-primary mt-4 inline-flex">Verify a document</router-link>
    </div>
    <div v-else class="card overflow-hidden">
      <div class="overflow-x-auto -mx-1 px-1">
        <table class="w-full text-left text-xs sm:text-sm min-w-[640px]">
          <thead class="bg-candy-primaryLight/50 border-b-2 border-candy-border">
            <tr>
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 font-semibold text-candy-ink">Document</th>
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 font-semibold text-candy-ink">Date</th>
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 font-semibold text-candy-ink">Status</th>
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 font-semibold text-candy-ink">Hash</th>
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 font-semibold text-candy-ink">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="v in store.completed"
              :key="v.id"
              class="border-b border-candy-border hover:bg-candy-primaryLight/40 transition-colors"
            >
              <td class="px-3 sm:px-5 py-3 sm:py-3.5 font-medium text-candy-ink max-w-[120px] sm:max-w-none truncate sm:whitespace-normal" :title="v.documentName">{{ v.documentName }}</td>
              <td class="px-3 sm:px-5 py-3 sm:py-3.5 text-candy-inkMuted whitespace-nowrap">{{ v.dateOfVerification }}</td>
              <td class="px-3 sm:px-5 py-3 sm:py-3.5">
                <span :class="v.status === 'authentic' ? 'badge-success' : 'badge-warning'">
                  {{ v.status === 'authentic' ? 'Authentic' : 'Not authentic' }}
                </span>
              </td>
              <td class="px-3 sm:px-5 py-3 sm:py-3.5">
                <span v-if="v.verificationHash" class="font-mono text-xs text-candy-inkMuted truncate max-w-[80px] sm:max-w-[180px] md:max-w-none sm:overflow-visible sm:whitespace-normal break-all inline-block" :title="v.verificationHash">{{ v.verificationHash }}</span>
                <span v-else class="text-candy-inkMuted">—</span>
                <button v-if="v.verificationHash" type="button" @click="copyHash(v.verificationHash!)" class="btn-copy ml-1 sm:ml-2 touch-target sm:min-h-0 sm:min-w-0">Copy</button>
              </td>
              <td class="px-3 sm:px-5 py-3 sm:py-3.5">
                <div class="flex flex-wrap gap-1.5 sm:gap-2">
                  <router-link :to="{ name: 'client-result', params: { id: v.id } }" class="btn-link touch-target sm:min-h-0 sm:min-w-0">Result</router-link>
                  <router-link :to="{ name: 'client-chat', params: { id: v.id } }" class="btn-link touch-target sm:min-h-0 sm:min-w-0" title="Verification record">Chat</router-link>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useVerificationStore } from '@/stores/verificationStore'

const store = useVerificationStore()

function copyHash(hash: string) {
  navigator.clipboard.writeText(hash).catch(() => {})
}
</script>
