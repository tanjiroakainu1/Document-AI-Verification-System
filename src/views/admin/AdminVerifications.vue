<template>
  <div>
    <h1 class="page-title mb-6">Verifications (admin)</h1>
    <div v-if="store.all.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
      No verifications yet.
    </div>
    <ul v-else class="space-y-4">
      <li
        v-for="v in store.all"
        :key="v.id"
        class="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-cardHover transition"
      >
        <div class="min-w-0 flex-1">
          <p class="font-medium text-candy-ink">{{ v.documentName }}</p>
          <p class="text-sm text-candy-inkMuted mt-0.5">{{ v.dateOfVerification }}</p>
          <div class="flex flex-wrap items-center gap-2 mt-2">
            <span :class="v.status === 'authentic' ? 'badge-success' : v.status === 'not_authentic' ? 'badge-warning' : 'badge-neutral'">
              {{ v.status === 'authentic' ? 'Authentic' : v.status === 'not_authentic' ? 'Not authentic' : 'Pending' }}
            </span>
            <span v-if="v.verificationHash" class="text-xs font-mono text-candy-inkMuted truncate max-w-[200px]" :title="v.verificationHash">{{ v.verificationHash.slice(0, 12) }}…</span>
          </div>
        </div>
        <router-link :to="{ name: 'admin-chat', params: { id: v.id } }" class="btn-primary flex-shrink-0">
          AI Chat Bot
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useVerificationStore } from '@/stores/verificationStore'
const store = useVerificationStore()
</script>
