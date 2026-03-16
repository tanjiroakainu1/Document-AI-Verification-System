import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { SymptomCheck, SymptomCheckCreate } from '@/models/SymptomCheck'
import { analyzeSymptoms } from '@/controllers/openRouterService'

const STORAGE_KEY = 'document-verification-symptom-checks'

function loadFromStorage(): SymptomCheck[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveToStorage(items: SymptomCheck[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const useSymptomStore = defineStore('symptom', () => {
  const items = ref<SymptomCheck[]>(loadFromStorage())

  const all = computed(() => items.value)
  function getByUserId(userId: string): SymptomCheck[] {
    return items.value.filter((s) => s.userId === userId)
  }

  function add(create: SymptomCheckCreate, userId: string): SymptomCheck {
    const id = crypto.randomUUID()
    const record: SymptomCheck = {
      id,
      userId,
      symptoms: create.symptoms,
      notes: create.notes,
      createdAt: Date.now(),
    }
    items.value = [record, ...items.value]
    saveToStorage(items.value)
    return record
  }

  function getById(id: string): SymptomCheck | undefined {
    return items.value.find((s) => s.id === id)
  }

  function update(id: string, patch: Partial<Pick<SymptomCheck, 'symptoms' | 'notes' | 'aiResponse'>>) {
    const idx = items.value.findIndex((s) => s.id === id)
    if (idx === -1) return
    items.value[idx] = { ...items.value[idx], ...patch }
    saveToStorage(items.value)
  }

  function setAiResponse(id: string, aiResponse: string) {
    update(id, { aiResponse })
  }

  function remove(id: string) {
    items.value = items.value.filter((s) => s.id !== id)
    saveToStorage(items.value)
  }

  async function runAICheck(id: string): Promise<string> {
    const record = getById(id)
    if (!record) throw new Error('Symptom check not found')
    const response = await analyzeSymptoms(record.symptoms, record.notes)
    setAiResponse(id, response)
    return response
  }

  return {
    items,
    all,
    getByUserId,
    add,
    getById,
    update,
    setAiResponse,
    remove,
    runAICheck,
  }
})
