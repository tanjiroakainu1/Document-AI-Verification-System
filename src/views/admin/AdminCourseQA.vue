<template>
  <div>
    <router-link to="/admin/courses" class="link-back mb-6 inline-block">← Courses</router-link>
    <template v-if="course">
      <h1 class="page-title mb-2">{{ course.title }} · Q&A</h1>
      <p class="text-candy-inkMuted mb-6">Manage AI and manual Q&A for this course.</p>
      <button type="button" class="btn-primary mb-6" @click="showForm = true">
        Add Q&A
      </button>
      <div v-if="showForm" class="card-lg mb-6 space-y-5">
        <h2 class="text-lg font-semibold text-candy-ink">New Q&A</h2>
        <div>
          <label class="auth-label" for="q">Question *</label>
          <input id="q" v-model="newQuestion" type="text" class="input-field" />
        </div>
        <div>
          <label class="auth-label" for="a">Answer *</label>
          <textarea id="a" v-model="newAnswer" class="input-field min-h-[100px]" />
        </div>
        <div class="flex gap-3">
          <button type="button" class="btn-primary" @click="addQA">Save</button>
          <button type="button" class="btn-secondary" @click="showForm = false; newQuestion = ''; newAnswer = ''">Cancel</button>
        </div>
      </div>
      <div v-if="qaList.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
        No Q&A yet.
      </div>
      <ul v-else class="space-y-4">
        <li
          v-for="q in qaList"
          :key="q.id"
          class="card p-5 flex flex-col gap-3"
        >
          <p class="font-medium text-candy-ink">{{ q.question }}</p>
          <p class="text-sm text-candy-inkMuted whitespace-pre-wrap">{{ q.answer }}</p>
          <div class="flex items-center gap-2">
            <span :class="q.source === 'ai' ? 'badge-success' : 'badge-neutral'">{{ q.source }}</span>
            <router-link :to="{ name: 'admin-course-qa', params: { id: course.id } }" class="btn-ghost py-1.5 text-sm" @click="editQA(q)">
              Edit
            </router-link>
            <button type="button" class="btn-ghost py-1.5 text-sm text-candy-peachDark" @click="confirmDelete(q)">
              Delete
            </button>
          </div>
        </li>
      </ul>
    </template>
    <div v-else class="card-lg text-center text-candy-inkMuted py-12">
      Course not found.
      <router-link to="/admin/courses" class="auth-link ml-1">Back to courses</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'
import type { CourseQA } from '@/models/Course'

const route = useRoute()
const courseStore = useCourseStore()

const showForm = ref(false)
const newQuestion = ref('')
const newAnswer = ref('')

const course = computed(() => courseStore.getCourseById(route.params.id as string))
const qaList = computed(() => (course.value ? courseStore.getQAByCourseId(course.value.id) : []))

function addQA() {
  if (!course.value || !newQuestion.value.trim() || !newAnswer.value.trim()) return
  courseStore.addQA({
    courseId: course.value.id,
    question: newQuestion.value.trim(),
    answer: newAnswer.value.trim(),
    source: 'manual',
  })
  newQuestion.value = ''
  newAnswer.value = ''
  showForm.value = false
}

function editQA(q: CourseQA) {
  const question = prompt('Question', q.question)
  const answer = prompt('Answer', q.answer)
  if (question != null && answer != null) {
    courseStore.updateQA(q.id, { question, answer })
  }
}

function confirmDelete(q: CourseQA) {
  if (!confirm('Delete this Q&A?')) return
  courseStore.removeQA(q.id)
}
</script>
