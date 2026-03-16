<template>
  <div>
    <h1 class="page-title mb-6">Admin dashboard</h1>
    <div class="grid gap-4 md:grid-cols-3">
      <div class="card p-5">
        <p class="text-sm font-medium text-candy-inkMuted">Total verifications</p>
        <p class="text-2xl font-bold text-candy-ink mt-1">{{ store.all.length }}</p>
      </div>
      <div class="card p-5">
        <p class="text-sm font-medium text-candy-inkMuted">Authentic</p>
        <p class="text-2xl font-bold text-candy-mintDark mt-1">{{ authenticCount }}</p>
      </div>
      <div class="card p-5">
        <p class="text-sm font-medium text-candy-inkMuted">Not authentic</p>
        <p class="text-2xl font-bold text-candy-peachDark mt-1">{{ notAuthenticCount }}</p>
      </div>
    </div>
    <div class="mt-6">
      <router-link to="/admin/verifications" class="btn-primary">View all verifications →</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useVerificationStore } from '@/stores/verificationStore'
const store = useVerificationStore()
const authenticCount = computed(() => store.all.filter((v) => v.status === 'authentic').length)
const notAuthenticCount = computed(() => store.all.filter((v) => v.status === 'not_authentic').length)
</script>
