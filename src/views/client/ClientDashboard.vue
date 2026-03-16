<template>
  <div>
    <h1 class="page-title mb-6">My verifications</h1>
    <div v-if="store.completed.length === 0" class="card-lg text-center text-candy-inkMuted">
      <p>No verifications yet.</p>
      <router-link to="/client/verify" class="btn-primary mt-4 inline-flex">Verify a document</router-link>
    </div>
    <ul v-else class="space-y-4">
      <li
        v-for="v in store.completed"
        :key="v.id"
        class="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-cardHover transition"
      >
        <div class="min-w-0 flex-1">
          <p class="font-medium text-candy-ink truncate">{{ v.documentName }}</p>
          <p class="text-sm text-candy-inkMuted mt-0.5">{{ v.dateOfVerification }}</p>
          <div class="flex flex-wrap items-center gap-2 mt-2">
            <span :class="v.status === 'authentic' ? 'badge-success' : 'badge-warning'">
              {{ v.status === 'authentic' ? 'Authentic' : 'Not authentic' }}
            </span>
            <span v-if="v.verificationHash" class="text-xs font-mono text-candy-inkMuted truncate max-w-[200px]" :title="v.verificationHash">Hash: {{ v.verificationHash.slice(0, 12) }}…</span>
          </div>
        </div>
        <div class="flex gap-2 flex-shrink-0">
          <router-link :to="{ name: 'client-result', params: { id: v.id } }" class="btn-secondary">
            View result
          </router-link>
          <router-link
            :to="{ name: 'client-chat', params: { id: v.id } }"
            class="btn-outline"
            title="View verification record and chat"
          >
            AI Chat Bot (record)
          </router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useVerificationStore } from '@/stores/verificationStore'

const store = useVerificationStore()
</script>
