import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { VerificationResult, ChatMessage, VerificationStatus } from '@/models/Verification'

const STORAGE_KEY = 'document-verification-results'

function loadFromStorage(): VerificationResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveToStorage(items: VerificationResult[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const useVerificationStore = defineStore('verification', () => {
  const items = ref<VerificationResult[]>(loadFromStorage())

  const all = computed(() => items.value)
  const pending = computed(() => items.value.filter((v) => v.status === 'pending'))
  const completed = computed(() => items.value.filter((v) => v.status !== 'pending'))

  function add(result: VerificationResult) {
    items.value = [result, ...items.value]
    saveToStorage(items.value)
  }

  function update(id: string, patch: Partial<VerificationResult>) {
    const idx = items.value.findIndex((v) => v.id === id)
    if (idx === -1) return
    items.value[idx] = { ...items.value[idx], ...patch }
    saveToStorage(items.value)
  }

  function updateStatus(id: string, status: VerificationStatus) {
    update(id, { status })
  }

  function appendChatMessage(id: string, message: ChatMessage) {
    const idx = items.value.findIndex((x) => x.id === id)
    if (idx === -1) return
    const v = items.value[idx]
    const next = { ...v, chatMessages: [...(v.chatMessages || []), message] }
    items.value = items.value.slice(0, idx).concat(next, items.value.slice(idx + 1))
    saveToStorage(items.value)
  }

  function getById(id: string): VerificationResult | undefined {
    return items.value.find((v) => v.id === id)
  }

  function remove(id: string) {
    items.value = items.value.filter((v) => v.id !== id)
    saveToStorage(items.value)
  }

  return {
    items,
    all,
    pending,
    completed,
    add,
    update,
    updateStatus,
    appendChatMessage,
    getById,
    remove,
  }
})
