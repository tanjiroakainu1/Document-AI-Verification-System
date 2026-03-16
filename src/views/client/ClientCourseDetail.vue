<template>
  <div>
    <router-link :to="backLink" class="link-back mb-6 inline-block">← Courses</router-link>
    <template v-if="course">
      <div class="card-lg mb-6">
        <img
          v-if="course.photoUrl"
          :src="course.photoUrl"
          :alt="course.title"
          class="w-full max-h-48 object-cover rounded-t-2xl border-b-2 border-candy-border"
        />
        <div class="p-5">
          <h1 class="page-title mb-2">{{ course.title }}</h1>
          <p class="text-candy-inkMuted whitespace-pre-wrap">{{ course.description }}</p>
        </div>
      </div>

      <h2 class="text-lg font-semibold text-candy-ink mb-3">Tutorials</h2>
      <div v-if="tutorials.length === 0" class="card-lg text-center text-candy-inkMuted py-8 mb-8">
        No tutorials for this course.
      </div>
      <ul v-else class="space-y-3 mb-8">
        <li v-for="t in tutorials" :key="t.id" class="card p-4">
          <p class="font-medium text-candy-ink">{{ t.title }}</p>
          <p class="text-sm text-candy-inkMuted whitespace-pre-wrap line-clamp-3 mt-1">{{ t.content }}</p>
        </li>
      </ul>

      <h2 class="text-lg font-semibold text-candy-ink mb-3">AI Q&A</h2>
      <p class="text-candy-inkMuted mb-4">Ask a question about this course. The AI will answer using the course content.</p>
      <div class="card-lg mb-6">
        <div class="flex gap-2 mb-4">
          <input
            v-model="question"
            type="text"
            class="input-field flex-1"
            placeholder="Your question..."
            @keydown.enter.prevent="askAI"
          />
          <button type="button" class="btn-primary" :disabled="loading" @click="askAI">
            {{ loading ? 'Asking…' : 'Ask AI' }}
          </button>
        </div>
        <p v-if="askError" class="auth-error text-sm">{{ askError }}</p>
      </div>

      <div v-if="qaList.length > 0">
        <h3 class="text-base font-semibold text-candy-ink mb-2">Saved Q&A</h3>
        <ul class="space-y-4">
          <li v-for="q in qaList" :key="q.id" class="card p-4">
            <p class="font-medium text-candy-ink">{{ q.question }}</p>
            <p class="text-sm text-candy-inkMuted whitespace-pre-wrap mt-1">{{ q.answer }}</p>
            <span :class="q.source === 'ai' ? 'badge-success' : 'badge-neutral'" class="mt-2 inline-block">{{ q.source }}</span>
          </li>
        </ul>
      </div>
    </template>
    <div v-else class="card-lg text-center text-candy-inkMuted py-12">
      Course not found.
      <router-link :to="backLink" class="auth-link ml-1">Back to courses</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'
import { answerCourseQuestion } from '@/controllers/openRouterService'

const route = useRoute()
const courseStore = useCourseStore()

const question = ref('')
const loading = ref(false)
const askError = ref('')

const courseId = computed(() => route.params.id as string)
const course = computed(() => courseStore.getCourseById(courseId.value))
const tutorials = computed(() => (course.value ? courseStore.getTutorialsByCourseId(course.value.id) : []))
const qaList = computed(() => (course.value ? courseStore.getQAByCourseId(course.value.id) : []))

const backLink = computed(() => (route.path.startsWith('/staff') ? '/staff/courses' : '/client/courses'))

async function askAI() {
  if (!course.value || !question.value.trim()) return
  askError.value = ''
  loading.value = true
  try {
    const context = [course.value.title, course.value.description]
      .concat(tutorials.value.map((t) => `${t.title}\n${t.content}`))
      .join('\n\n')
    const answer = await answerCourseQuestion(context, question.value.trim())
    courseStore.addQA({
      courseId: course.value.id,
      question: question.value.trim(),
      answer,
      source: 'ai',
    })
    question.value = ''
  } catch (e) {
    askError.value = e instanceof Error ? e.message : 'Failed to get AI answer.'
  } finally {
    loading.value = false
  }
}
</script>
