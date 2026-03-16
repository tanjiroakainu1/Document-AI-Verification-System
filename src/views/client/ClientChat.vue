<template>
  <div v-if="verification" class="space-y-6">
    <router-link to="/client" class="link-back">← Back to dashboard</router-link>
    <div class="card p-5">
      <h2 class="font-semibold text-candy-ink">{{ verification.documentName }}</h2>
      <p class="text-sm text-candy-inkMuted mt-1">Result: {{ verification.status === 'authentic' ? 'Authentic' : 'Not authentic' }}</p>
      <p class="text-sm text-candy-inkMuted mt-2 leading-relaxed">{{ verification.summary }}</p>
    </div>
    <div class="card p-5">
      <h3 class="font-semibold text-candy-ink mb-1">AI Chat Bot — Verification record</h3>
      <p class="text-xs text-candy-inkMuted mb-4">This conversation records everything that was verified for this document and any follow-up Q&A.</p>
      <div class="space-y-3 mb-4 max-h-96 overflow-y-auto rounded-lg bg-candy-primaryLight/50 p-3">
        <div
          v-for="m in visibleMessages"
          :key="m.id"
          class="p-3.5 rounded-lg text-sm leading-relaxed"
          :class="m.role === 'user' ? 'bg-candy-primaryLight ml-6 border-2 border-candy-border' : m.role === 'assistant' ? 'bg-candy-card mr-6 border-2 border-candy-border shadow-card' : 'bg-candy-lavender/80 text-candy-inkMuted italic border-2 border-candy-border'"
        >
          <span class="font-medium text-candy-inkMuted">{{ m.role === 'system' ? 'Verification record' : m.role === 'assistant' ? 'AI Bot' : 'You' }}:</span>
          <span class="ml-1">{{ m.content }}</span>
        </div>
      </div>
      <form @submit.prevent="sendMessage" class="flex gap-2">
        <input
          v-model="input"
          type="text"
          placeholder="Ask the AI about this verification..."
          class="input-field flex-1"
        />
        <button type="submit" :disabled="!input.trim() || sending" class="btn-primary flex-shrink-0">
          {{ sending ? 'Sending...' : 'Send' }}
        </button>
      </form>
    </div>
  </div>
  <div v-else class="card-lg text-center text-candy-inkMuted py-12">Verification not found.</div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useVerificationStore } from '@/stores/verificationStore'
import { sendChatMessage } from '@/controllers/verificationController'

const route = useRoute()
const store = useVerificationStore()
const verification = computed(() => store.getById(route.params.id as string))
const visibleMessages = computed(() => verification.value?.chatMessages ?? [])
const input = ref('')
const sending = ref(false)

watch(verification, (v) => { if (!v) input.value = '' }, { immediate: true })

async function sendMessage() {
  const v = verification.value
  if (!v?.id || !input.value.trim()) return
  const userContent = input.value.trim()
  input.value = ''
  sending.value = true
  try {
    const assistantMsg = await sendChatMessage(v.id, v.chatMessages || [], userContent)
    store.appendChatMessage(v.id, { role: 'user', id: crypto.randomUUID(), content: userContent, timestamp: Date.now() })
    store.appendChatMessage(v.id, assistantMsg)
  } catch (e) {
    console.error(e)
    store.appendChatMessage(v.id, { role: 'assistant', id: crypto.randomUUID(), content: 'Sorry, the AI could not respond. Please check your connection and try again.', timestamp: Date.now() })
  } finally {
    sending.value = false
  }
}
</script>
