<template>
  <div class="min-h-screen bg-candy-bg">
    <FloatingCandies />
    <div class="relative z-10">
      <router-view />
    </div>
    <GlobalChatBot v-if="showChatBot" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import FloatingCandies from '@/components/FloatingCandies.vue'
import GlobalChatBot from '@/components/GlobalChatBot.vue'

const route = useRoute()
const auth = useAuthStore()

const showChatBot = computed(() => !!auth.currentUser || route.name === 'home')
</script>
